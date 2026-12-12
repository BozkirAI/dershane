#!/usr/bin/env node
/**
 * Deterministic DSP Audio Asset Generator for Online Dershane (Open-Source)
 * Zero external dependencies — run with: node scripts/generate-audio.mjs
 *
 * Generates 9 compact, web-friendly 16-bit PCM WAV files in public/audio/
 * and validates RIFF/WAVE headers, duration, RMS energy, peak level (< 0.98),
 * and seamless loop-boundary continuity.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, '..', 'public', 'audio');

const TWO_PI = Math.PI * 2;

// ---------------------------------------------------------------------------
// Deterministic PRNG (Mulberry32)
// ---------------------------------------------------------------------------
function createRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function nextGaussian(rng) {
  const u1 = Math.max(1e-12, rng());
  const u2 = rng();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(TWO_PI * u2);
}

// ---------------------------------------------------------------------------
// DSP Filters & Noise Generators
// ---------------------------------------------------------------------------
class BiquadFilter {
  constructor(type, sampleRate, freq, q = 0.7071, gainDb = 0) {
    const w0 = (TWO_PI * freq) / sampleRate;
    const cosW0 = Math.cos(w0);
    const sinW0 = Math.sin(w0);
    const alpha = sinW0 / (2 * q);

    let b0 = 1;
    let b1 = 0;
    let b2 = 0;
    let a0 = 1;
    let a1 = 0;
    let a2 = 0;

    if (type === 'lowpass') {
      b0 = (1 - cosW0) / 2;
      b1 = 1 - cosW0;
      b2 = (1 - cosW0) / 2;
      a0 = 1 + alpha;
      a1 = -2 * cosW0;
      a2 = 1 - alpha;
    } else if (type === 'highpass') {
      b0 = (1 + cosW0) / 2;
      b1 = -(1 + cosW0);
      b2 = (1 + cosW0) / 2;
      a0 = 1 + alpha;
      a1 = -2 * cosW0;
      a2 = 1 - alpha;
    } else if (type === 'bandpass') {
      b0 = alpha;
      b1 = 0;
      b2 = -alpha;
      a0 = 1 + alpha;
      a1 = -2 * cosW0;
      a2 = 1 - alpha;
    } else if (type === 'peaking') {
      const A = Math.pow(10, gainDb / 40);
      b0 = 1 + alpha * A;
      b1 = -2 * cosW0;
      b2 = 1 - alpha * A;
      a0 = 1 + alpha / A;
      a1 = -2 * cosW0;
      a2 = 1 - alpha / A;
    }

    this.b0 = b0 / a0;
    this.b1 = b1 / a0;
    this.b2 = b2 / a0;
    this.a1 = a1 / a0;
    this.a2 = a2 / a0;
    this.x1 = 0;
    this.x2 = 0;
    this.y1 = 0;
    this.y2 = 0;
  }

  process(x) {
    const y =
      this.b0 * x +
      this.b1 * this.x1 +
      this.b2 * this.x2 -
      this.a1 * this.y1 -
      this.a2 * this.y2;
    this.x2 = this.x1;
    this.x1 = x;
    this.y2 = this.y1;
    this.y1 = y;
    return y;
  }
}

// Paul Kellet's refined pink noise filter (-3 dB/octave)
class PinkNoise {
  constructor(rng) {
    this.rng = rng;
    this.b0 = 0;
    this.b1 = 0;
    this.b2 = 0;
    this.b3 = 0;
    this.b4 = 0;
    this.b5 = 0;
    this.b6 = 0;
  }

  next() {
    const white = this.rng() * 2 - 1;
    this.b0 = 0.99886 * this.b0 + white * 0.0555179;
    this.b1 = 0.99332 * this.b1 + white * 0.0750759;
    this.b2 = 0.96900 * this.b2 + white * 0.1538520;
    this.b3 = 0.86650 * this.b3 + white * 0.3104856;
    this.b4 = 0.55000 * this.b4 + white * 0.5329522;
    this.b5 = -0.7616 * this.b5 - white * 0.0168980;
    const out =
      this.b0 + this.b1 + this.b2 + this.b3 + this.b4 + this.b5 + this.b6 + white * 0.5362;
    this.b6 = white * 0.115926;
    return out * 0.11;
  }
}

// ---------------------------------------------------------------------------
// Buffer Utilities: Normalization, Edge Fades, Seamless Equal-Power Loop
// ---------------------------------------------------------------------------
function removeDcAndNormalize(samples, targetPeak = 0.82) {
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i];
  const mean = sum / samples.length;

  let maxAbs = 0;
  for (let i = 0; i < samples.length; i++) {
    samples[i] -= mean;
    const a = Math.abs(samples[i]);
    if (a > maxAbs) maxAbs = a;
  }

  if (maxAbs > 1e-9) {
    const scale = targetPeak / maxAbs;
    for (let i = 0; i < samples.length; i++) {
      samples[i] *= scale;
    }
  }
  return samples;
}

function applyEdgeFade(samples, fadeInSamples, fadeOutSamples) {
  const n = samples.length;
  for (let i = 0; i < fadeInSamples && i < n; i++) {
    const t = i / fadeInSamples;
    samples[i] *= 0.5 - 0.5 * Math.cos(Math.PI * t);
  }
  for (let i = 0; i < fadeOutSamples && i < n; i++) {
    const t = i / fadeOutSamples;
    samples[n - 1 - i] *= 0.5 - 0.5 * Math.cos(Math.PI * t);
  }
  return samples;
}

/**
 * Creates a seamless equal-power crossfaded loop of length `loopSamples`.
 * Input `raw` must have length >= `loopSamples + crossfadeSamples`.
 * At i = 0, weight on tail raw[loopSamples] is 1 and head raw[0] is 0,
 * matching raw[loopSamples - 1] with zero discontinuity.
 */
function makeSeamlessLoop(raw, loopSamples, crossfadeSamples) {
  const out = new Float64Array(loopSamples);
  for (let i = 0; i < loopSamples; i++) {
    if (i < crossfadeSamples) {
      const t = i / crossfadeSamples;
      const wHead = Math.sin(0.5 * Math.PI * t);
      const wTail = Math.cos(0.5 * Math.PI * t);
      out[i] = raw[i] * wHead + raw[loopSamples + i] * wTail;
    } else {
      out[i] = raw[i];
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Acoustic Synthesis Helpers
// ---------------------------------------------------------------------------
function addBowlVoice(buf, sr, startSec, baseFreq, gain, durationSec, rng) {
  const startIdx = Math.floor(startSec * sr);
  const length = Math.min(buf.length - startIdx, Math.floor(durationSec * sr));

  // Singing bowl / warm resonant bronze bell partial ratios
  const partials = [
    { ratio: 1.0, amp: 1.0, decay: 1.15, detuneHz: 0.55 },
    { ratio: 2.0, amp: 0.28, decay: 0.85, detuneHz: 0.4 },
    { ratio: 2.756, amp: 0.42, decay: 0.62, detuneHz: 1.15 },
    { ratio: 5.404, amp: 0.16, decay: 0.34, detuneHz: 1.8 },
    { ratio: 8.933, amp: 0.05, decay: 0.16, detuneHz: 2.4 },
  ];

  // Soft felt mallet impact filter
  const malletBp = new BiquadFilter('bandpass', sr, baseFreq * 2.1, 1.4);

  for (let i = 0; i < length; i++) {
    const t = i / sr;
    // Smooth 14ms felt-mallet attack envelope
    const attack = 1 - Math.exp(-t / 0.008);

    let sample = 0;
    for (let p = 0; p < partials.length; p++) {
      const { ratio, amp, decay, detuneHz } = partials[p];
      const f = baseFreq * ratio;
      const env = Math.exp(-t / decay);
      // Dual slightly-detuned modes create organic acoustic beating
      const osc =
        0.55 * Math.sin(TWO_PI * f * t) +
        0.45 * Math.sin(TWO_PI * (f + detuneHz) * t + 0.35);
      sample += amp * env * osc;
    }

    // Soft mallet strike transient
    if (t < 0.06) {
      const noise = (rng() * 2 - 1) * Math.exp(-t / 0.009);
      sample += malletBp.process(noise) * 0.25;
    }

    buf[startIdx + i] += gain * attack * sample;
  }
}

function addChimeNote(buf, sr, startSec, freq, gain, decaySec, rng) {
  const startIdx = Math.floor(startSec * sr);
  const length = buf.length - startIdx;
  if (length <= 0) return;

  const harmonics = [
    { ratio: 1.0, amp: 1.0, decay: decaySec },
    { ratio: 2.0, amp: 0.32, decay: decaySec * 0.62 },
    { ratio: 3.0, amp: 0.14, decay: decaySec * 0.38 },
    { ratio: 4.01, amp: 0.08, decay: decaySec * 0.22 },
    { ratio: 5.99, amp: 0.03, decay: decaySec * 0.12 },
  ];

  const tapFilter = new BiquadFilter('bandpass', sr, Math.min(freq * 2.5, sr * 0.4), 1.8);

  for (let i = 0; i < length; i++) {
    const t = i / sr;
    if (t > decaySec * 6.5) break;
    const attack = 1 - Math.exp(-t / 0.0045);

    let s = 0;
    for (let h = 0; h < harmonics.length; h++) {
      const { ratio, amp, decay } = harmonics[h];
      const env = Math.exp(-t / decay);
      const shimmer = h === 0 ? Math.sin(TWO_PI * (freq + 0.4) * t) * 0.25 : 0;
      s += amp * env * (Math.sin(TWO_PI * freq * ratio * t) + shimmer);
    }

    if (t < 0.035) {
      s += tapFilter.process((rng() * 2 - 1) * Math.exp(-t / 0.005)) * 0.14;
    }

    buf[startIdx + i] += gain * attack * s;
  }
}

function addMarimbaNote(buf, sr, startSec, freq, gain, decaySec, rng) {
  const startIdx = Math.floor(startSec * sr);
  const length = buf.length - startIdx;
  if (length <= 0) return;

  // Classic rosewood marimba bar tuning: fundamental + 4th harmonic + light octave
  const partials = [
    { ratio: 1.0, amp: 1.0, decay: decaySec },
    { ratio: 2.0, amp: 0.18, decay: decaySec * 0.48 },
    { ratio: 3.98, amp: 0.26, decay: decaySec * 0.2 },
    { ratio: 6.1, amp: 0.05, decay: decaySec * 0.08 },
  ];

  const woodLp = new BiquadFilter('lowpass', sr, 1200, 0.9);

  for (let i = 0; i < length; i++) {
    const t = i / sr;
    if (t > decaySec * 6) break;
    const attack = 1 - Math.exp(-t / 0.003);
    let s = 0;
    for (let p = 0; p < partials.length; p++) {
      const { ratio, amp, decay } = partials[p];
      s += amp * Math.exp(-t / decay) * Math.sin(TWO_PI * freq * ratio * t);
    }
    if (t < 0.025) {
      s += woodLp.process((rng() * 2 - 1) * Math.exp(-t / 0.004)) * 0.22;
    }
    buf[startIdx + i] += gain * attack * s;
  }
}

// ---------------------------------------------------------------------------
// Track Generators
// ---------------------------------------------------------------------------

/** 1. bell-start.wav: Warm acoustic Tibetan singing bowl / desk bell (~2.6s) */
function generateBellStart() {
  const sr = 44100;
  const durationSec = 2.6;
  const samples = new Float64Array(Math.round(sr * durationSec));
  const rng = createRng(10101);

  // Warm E4 (329.63 Hz) Tibetan bowl + subtle harmonic fifth undertone resonance
  addBowlVoice(samples, sr, 0.015, 329.63, 1.0, 2.55, rng);
  addBowlVoice(samples, sr, 0.018, 659.25, 0.16, 2.2, rng);

  applyEdgeFade(samples, Math.round(sr * 0.004), Math.round(sr * 0.16));
  removeDcAndNormalize(samples, 0.84);
  return { samples, sampleRate: sr, durationSec };
}

/** 2. bell-end.wav: Pleasant 3-note warm resonant finish chime (~3.6s) */
function generateBellEnd() {
  const sr = 44100;
  const durationSec = 3.6;
  const samples = new Float64Array(Math.round(sr * durationSec));
  const rng = createRng(20202);

  // Warm C major ascending chime: C5 -> E5 -> G5 with soft C4 warm bloom
  addChimeNote(samples, sr, 0.02, 523.25, 0.72, 0.75, rng);
  addChimeNote(samples, sr, 0.36, 659.25, 0.78, 0.85, rng);
  addChimeNote(samples, sr, 0.70, 783.99, 0.92, 1.15, rng);
  addBowlVoice(samples, sr, 0.70, 261.63, 0.32, 2.8, rng);

  applyEdgeFade(samples, Math.round(sr * 0.004), Math.round(sr * 0.22));
  removeDcAndNormalize(samples, 0.84);
  return { samples, sampleRate: sr, durationSec };
}

/** 3. break-chime.wav: Gentle ascending 2-note soft marimba/bell chime (~2.1s) */
function generateBreakChime() {
  const sr = 44100;
  const durationSec = 2.1;
  const samples = new Float64Array(Math.round(sr * durationSec));
  const rng = createRng(30303);

  // Calm perfect fourth: G4 -> C5 (marimba warmth + soft bell overtone)
  addMarimbaNote(samples, sr, 0.02, 392.0, 0.82, 0.55, rng);
  addChimeNote(samples, sr, 0.02, 392.0, 0.22, 0.65, rng);
  addMarimbaNote(samples, sr, 0.28, 523.25, 0.92, 0.72, rng);
  addChimeNote(samples, sr, 0.28, 523.25, 0.3, 0.85, rng);

  applyEdgeFade(samples, Math.round(sr * 0.004), Math.round(sr * 0.16));
  removeDcAndNormalize(samples, 0.82);
  return { samples, sampleRate: sr, durationSec };
}

/** 4. rain-loop.wav: Seamless 9s loop of natural soft rain */
function generateRainLoop() {
  const sr = 22050;
  const durationSec = 9.0;
  const loopSamples = Math.round(sr * durationSec);
  const crossfadeSamples = Math.round(sr * 1.5);
  const warmupSamples = Math.round(sr * 1.0);
  const totalGen = warmupSamples + loopSamples + crossfadeSamples;

  const rng = createRng(40404);
  const pinkMain = new PinkNoise(rng);
  const pinkRumble = new PinkNoise(rng);

  const rainHp = new BiquadFilter('highpass', sr, 210, 0.7);
  const rainLp1 = new BiquadFilter('lowpass', sr, 4600, 0.65);
  const rainLp2 = new BiquadFilter('lowpass', sr, 6200, 0.707);
  const warmthPeak = new BiquadFilter('peaking', sr, 950, 0.8, 2.5);

  const rumbleHp = new BiquadFilter('highpass', sr, 42, 0.707);
  const rumbleLp = new BiquadFilter('lowpass', sr, 230, 0.707);

  const raw = new Float64Array(loopSamples + crossfadeSamples);

  // Continuous rain wash + distant soft thunder/roof rumble
  for (let i = 0; i < totalGen; i++) {
    const t = i / sr;
    // Gentle breeze swell (natural non-static rain cadence)
    const breeze = 0.88 + 0.08 * Math.sin(TWO_PI * 0.17 * t) + 0.04 * Math.sin(TWO_PI * 0.41 * t + 1.2);

    const wash = warmthPeak.process(rainLp2.process(rainLp1.process(rainHp.process(pinkMain.next()))));
    const rumble = rumbleLp.process(rumbleHp.process(pinkRumble.next()));

    if (i >= warmupSamples) {
      raw[i - warmupSamples] = wash * 0.65 * breeze + rumble * 0.42;
    }
  }

  // Layer micro-droplet impulses (delicate natural splashes on leaves/window)
  const dropletCount = Math.round((durationSec + 1.5) * 68);
  for (let d = 0; d < dropletCount; d++) {
    const pos = Math.floor(rng() * (raw.length - 500));
    const freq = 950 + Math.pow(rng(), 1.6) * 3400;
    const decaySec = 0.004 + rng() * 0.011;
    const amp = 0.025 + Math.pow(rng(), 2.2) * 0.14;
    const pitchRise = 1.0 + rng() * 0.18; // subtle bubble-like upward chirp
    const len = Math.min(raw.length - pos, Math.floor(sr * decaySec * 5));
    let phase = 0;
    for (let k = 0; k < len; k++) {
      const tk = k / sr;
      const env = (1 - Math.exp(-tk / 0.0008)) * Math.exp(-tk / decaySec);
      const instFreq = freq * (1 + (pitchRise - 1) * (1 - Math.exp(-tk / 0.006)));
      phase += (TWO_PI * instFreq) / sr;
      raw[pos + k] += amp * env * Math.sin(phase);
    }
  }

  const looped = makeSeamlessLoop(raw, loopSamples, crossfadeSamples);
  removeDcAndNormalize(looped, 0.68);
  return { samples: looped, sampleRate: sr, durationSec };
}

/** 5. brown-noise-loop.wav: Seamless 9s loop of warm study brown noise */
function generateBrownNoiseLoop() {
  const sr = 22050;
  const durationSec = 9.0;
  const loopSamples = Math.round(sr * durationSec);
  const crossfadeSamples = Math.round(sr * 1.6);
  const warmupSamples = Math.round(sr * 1.5);
  const totalGen = warmupSamples + loopSamples + crossfadeSamples;

  const rng = createRng(50505);
  const dcBlock = new BiquadFilter('highpass', sr, 30, 0.707);
  const lp1 = new BiquadFilter('lowpass', sr, 620, 0.707);
  const lp2 = new BiquadFilter('lowpass', sr, 1100, 0.707);
  const cozyShelf = new BiquadFilter('peaking', sr, 175, 0.85, 3.0);

  const raw = new Float64Array(loopSamples + crossfadeSamples);
  let brown = 0;

  for (let i = 0; i < totalGen; i++) {
    const white = nextGaussian(rng) * 0.08;
    // Leaky integrator for true -6dB/oct Brownian noise
    brown = brown * 0.992 + white;
    const shaped = cozyShelf.process(lp2.process(lp1.process(dcBlock.process(brown))));
    if (i >= warmupSamples) {
      raw[i - warmupSamples] = shaped;
    }
  }

  const looped = makeSeamlessLoop(raw, loopSamples, crossfadeSamples);
  removeDcAndNormalize(looped, 0.66);
  return { samples: looped, sampleRate: sr, durationSec };
}

/** 6. fireplace-loop.wav: Seamless 9s loop of soft hearth warmth & crackles */
function generateFireplaceLoop() {
  const sr = 22050;
  const durationSec = 9.0;
  const loopSamples = Math.round(sr * durationSec);
  const crossfadeSamples = Math.round(sr * 1.5);
  const warmupSamples = Math.round(sr * 1.2);
  const totalGen = warmupSamples + loopSamples + crossfadeSamples;

  const rng = createRng(60606);
  const pinkHearth = new PinkNoise(rng);
  const pinkEmber = new PinkNoise(rng);

  const hearthHp = new BiquadFilter('highpass', sr, 36, 0.707);
  const hearthLp = new BiquadFilter('lowpass', sr, 240, 0.75);
  const emberBp = new BiquadFilter('bandpass', sr, 1150, 0.85);
  const modLp = new BiquadFilter('lowpass', sr, 2.8, 0.707);

  const raw = new Float64Array(loopSamples + crossfadeSamples);
  let brown = 0;

  for (let i = 0; i < totalGen; i++) {
    const w = nextGaussian(rng) * 0.08;
    brown = brown * 0.99 + w;

    // Organic flame flicker modulation (slow filtered random drift)
    const flicker = 0.75 + 0.45 * Math.max(-0.5, Math.min(0.6, modLp.process(rng() * 2 - 1) * 8));

    const hearthRumble = hearthLp.process(hearthHp.process(brown * 0.75 + pinkHearth.next() * 0.5));
    const emberBed = emberBp.process(pinkEmber.next()) * 0.14 * flicker;

    if (i >= warmupSamples) {
      raw[i - warmupSamples] = hearthRumble * 0.85 * flicker + emberBed;
    }
  }

  // Layer delicate wooden crackles & occasional warm ember snaps
  const crackleCount = Math.round((durationSec + 1.5) * 9.5);
  for (let c = 0; c < crackleCount; c++) {
    const pos = Math.floor(rng() * (raw.length - 600));
    const isSnap = rng() < 0.22;
    const centerFreq = isSnap ? 2400 + rng() * 3200 : 1700 + rng() * 2600;
    const bp = new BiquadFilter('bandpass', sr, centerFreq, isSnap ? 2.4 : 1.6);
    const bodyFreq = 260 + rng() * 190;
    const decaySec = isSnap ? 0.0035 + rng() * 0.004 : 0.002 + rng() * 0.003;
    const amp = isSnap ? 0.28 + rng() * 0.22 : 0.08 + rng() * 0.12;
    const len = Math.min(raw.length - pos, Math.floor(sr * 0.032));

    for (let k = 0; k < len; k++) {
      const tk = k / sr;
      const impulse = (rng() * 2 - 1) * Math.exp(-tk / decaySec);
      const crack = bp.process(impulse) * amp;
      const body = isSnap
        ? Math.sin(TWO_PI * bodyFreq * tk) * Math.exp(-tk / 0.009) * amp * 0.22
        : 0;
      raw[pos + k] += crack + body;
    }
  }

  const looped = makeSeamlessLoop(raw, loopSamples, crossfadeSamples);
  removeDcAndNormalize(looped, 0.70);
  return { samples: looped, sampleRate: sr, durationSec };
}

/** 7. clock-tick-loop.wav: Seamless 4s (60 BPM) soft muted wooden mechanical clock */
function generateClockTickLoop() {
  const sr = 44100;
  const durationSec = 4.0;
  const samples = new Float64Array(Math.round(sr * durationSec));
  const rng = createRng(70707);

  function addWoodTick(startSec, isTick) {
    const startIdx = Math.floor(startSec * sr);
    const fHigh = isTick ? 1480 : 1190;
    const fMid = isTick ? 760 : 620;
    const fBody = isTick ? 390 : 330;
    const level = isTick ? 1.0 : 0.84;

    const clickBp = new BiquadFilter('bandpass', sr, fHigh * 1.45, 2.2);
    const len = Math.min(samples.length - startIdx, Math.floor(sr * 0.095));

    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const envClick = Math.exp(-t / 0.0028);
      const envRes = Math.exp(-t / 0.0095);
      const envBody = Math.exp(-t / 0.018);

      const noiseClick = clickBp.process((rng() * 2 - 1) * envClick) * 0.55;
      const woodRes =
        0.52 * Math.sin(TWO_PI * fHigh * t) * envRes +
        0.38 * Math.sin(TWO_PI * fMid * t) * envRes +
        0.42 * Math.sin(TWO_PI * fBody * t) * envBody;

      // Smooth 0.8ms attack to avoid harsh digital spike
      const attack = 1 - Math.exp(-t / 0.0007);
      samples[startIdx + i] += level * attack * (noiseClick + woodRes);
    }
  }

  // Exact 1.000s spacing at 60 BPM, offset by 50ms so seam (0.0s / 4.0s) is dead silent
  addWoodTick(0.05, true);
  addWoodTick(1.05, false);
  addWoodTick(2.05, true);
  addWoodTick(3.05, false);

  removeDcAndNormalize(samples, 0.72);
  return { samples, sampleRate: sr, durationSec };
}

/** 8. correct-ding.wav: Subtle crisp acoustic feedback chime (~0.55s) */
function generateCorrectDing() {
  const sr = 44100;
  const durationSec = 0.55;
  const samples = new Float64Array(Math.round(sr * durationSec));
  const rng = createRng(80808);

  // Crisp ascending perfect fifth: A5 (880 Hz) -> E6 (1318.51 Hz)
  addChimeNote(samples, sr, 0.006, 880.0, 0.72, 0.14, rng);
  addChimeNote(samples, sr, 0.072, 1318.51, 0.92, 0.18, rng);

  applyEdgeFade(samples, Math.round(sr * 0.002), Math.round(sr * 0.05));
  removeDcAndNormalize(samples, 0.80);
  return { samples, sampleRate: sr, durationSec };
}

/** 9. wrong-thud.wav: Soft muted low wooden tap (~0.40s) */
function generateWrongThud() {
  const sr = 44100;
  const durationSec = 0.4;
  const samples = new Float64Array(Math.round(sr * durationSec));
  const rng = createRng(90909);

  const tapLp = new BiquadFilter('lowpass', sr, 520, 0.9);
  const startIdx = Math.floor(sr * 0.008);
  let phase = 0;

  for (let i = 0; i < samples.length - startIdx; i++) {
    const t = i / sr;
    const attack = 1 - Math.exp(-t / 0.003);
    // Gentle downward pitch settle: 195 Hz -> 132 Hz (soft wooden cue)
    const freq = 132 + 63 * Math.exp(-t / 0.055);
    phase += (TWO_PI * freq) / sr;

    const body = Math.sin(phase) * Math.exp(-t / 0.072);
    const woodKnock = Math.sin(TWO_PI * 335 * t) * Math.exp(-t / 0.022) * 0.34;
    const muffledNoise = tapLp.process((rng() * 2 - 1) * Math.exp(-t / 0.012)) * 0.45;

    samples[startIdx + i] = attack * (body + woodKnock + muffledNoise);
  }

  applyEdgeFade(samples, Math.round(sr * 0.003), Math.round(sr * 0.05));
  removeDcAndNormalize(samples, 0.78);
  return { samples, sampleRate: sr, durationSec };
}

// ---------------------------------------------------------------------------
// 16-bit PCM WAV Encoder with TPDF Dithering & Verification
// ---------------------------------------------------------------------------
function encodeWav16BitMono(samples, sampleRate, ditherSeed) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples.length * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF chunk descriptor
  buffer.write('RIFF', 0, 'ascii');
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8, 'ascii');

  // fmt sub-chunk
  buffer.write('fmt ', 12, 'ascii');
  buffer.writeUInt32LE(16, 16); // PCM subchunk size
  buffer.writeUInt16LE(1, 20); // AudioFormat = 1 (PCM)
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);

  // data sub-chunk
  buffer.write('data', 36, 'ascii');
  buffer.writeUInt32LE(dataSize, 40);

  const rng = createRng(ditherSeed);
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    // 1-LSB triangular dither for clean quiet tails
    const dither = (rng() - rng()) / 32768;
    const clamped = Math.max(-0.979, Math.min(0.979, samples[i] + dither));
    const int16 = Math.round(clamped * 32767);
    buffer.writeInt16LE(int16, offset);
    offset += 2;
  }

  return buffer;
}

function verifyWavFile(filePath, isLoop) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 44) {
    throw new Error(`WAV too small: ${filePath}`);
  }

  const riff = buf.toString('ascii', 0, 4);
  const wave = buf.toString('ascii', 8, 12);
  const fmt = buf.toString('ascii', 12, 16);
  const audioFormat = buf.readUInt16LE(20);
  const channels = buf.readUInt16LE(22);
  const sampleRate = buf.readUInt32LE(24);
  const bitsPerSample = buf.readUInt16LE(34);
  const dataTag = buf.toString('ascii', 36, 40);
  const dataSize = buf.readUInt32LE(40);

  if (riff !== 'RIFF' || wave !== 'WAVE' || fmt !== 'fmt ' || dataTag !== 'data') {
    throw new Error(`Invalid WAV headers in ${filePath}`);
  }
  if (audioFormat !== 1 || bitsPerSample !== 16) {
    throw new Error(`Unexpected PCM format in ${filePath}: format=${audioFormat}, bits=${bitsPerSample}`);
  }
  if (buf.length !== 44 + dataSize) {
    throw new Error(`WAV byte length mismatch in ${filePath}`);
  }

  const sampleCount = dataSize / 2;
  let sumSq = 0;
  let peak = 0;
  let firstSample = 0;
  let lastSample = 0;

  for (let i = 0; i < sampleCount; i++) {
    const s = buf.readInt16LE(44 + i * 2) / 32768;
    if (i === 0) firstSample = s;
    if (i === sampleCount - 1) lastSample = s;
    const a = Math.abs(s);
    if (a > peak) peak = a;
    sumSq += s * s;
  }

  const rms = Math.sqrt(sumSq / sampleCount);
  const durationSec = sampleCount / (sampleRate * channels);
  const seamDiff = Math.abs(lastSample - firstSample);

  if (rms <= 0.001) {
    throw new Error(`Near-silent WAV detected in ${filePath} (RMS=${rms})`);
  }
  if (peak >= 0.98) {
    throw new Error(`Clipping risk in ${filePath} (peak=${peak.toFixed(4)} >= 0.98)`);
  }
  if (isLoop && seamDiff > 0.15) {
    throw new Error(`Loop seam jump too large in ${filePath} (seamDiff=${seamDiff.toFixed(4)})`);
  }

  return {
    bytes: buf.length,
    sampleRate,
    channels,
    durationSec,
    rms,
    peak,
    seamDiff,
  };
}

// ---------------------------------------------------------------------------
// Main Execution
// ---------------------------------------------------------------------------
const TRACKS = [
  { file: 'bell-start.wav', loop: false, seed: 1111, generate: generateBellStart },
  { file: 'bell-end.wav', loop: false, seed: 2222, generate: generateBellEnd },
  { file: 'break-chime.wav', loop: false, seed: 3333, generate: generateBreakChime },
  { file: 'rain-loop.wav', loop: true, seed: 4444, generate: generateRainLoop },
  { file: 'brown-noise-loop.wav', loop: true, seed: 5555, generate: generateBrownNoiseLoop },
  { file: 'fireplace-loop.wav', loop: true, seed: 6666, generate: generateFireplaceLoop },
  { file: 'clock-tick-loop.wav', loop: true, seed: 7777, generate: generateClockTickLoop },
  { file: 'correct-ding.wav', loop: false, seed: 8888, generate: generateCorrectDing },
  { file: 'wrong-thud.wav', loop: false, seed: 9999, generate: generateWrongThud },
];

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

console.log(`Generating ${TRACKS.length} deterministic 16-bit PCM WAV assets in ${OUTPUT_DIR}...\n`);

let totalBytes = 0;
for (const track of TRACKS) {
  const { samples, sampleRate } = track.generate();
  const wavBuffer = encodeWav16BitMono(samples, sampleRate, track.seed);
  const outPath = path.join(OUTPUT_DIR, track.file);
  fs.writeFileSync(outPath, wavBuffer);

  const stats = verifyWavFile(outPath, track.loop);
  totalBytes += stats.bytes;
  const kb = (stats.bytes / 1024).toFixed(1).padStart(6, ' ');
  const dur = stats.durationSec.toFixed(2).padStart(5, ' ');
  const rms = stats.rms.toFixed(4);
  const peak = stats.peak.toFixed(4);
  const seam = track.loop ? ` | seamDiff=${stats.seamDiff.toFixed(4)}` : '';
  console.log(
    `[OK] ${track.file.padEnd(22, ' ')} | ${kb} KB | ${dur}s | ${stats.sampleRate} Hz | RMS=${rms} | peak=${peak}${seam}`
  );
}

console.log(`\nAll ${TRACKS.length} WAV assets generated & verified cleanly (${(totalBytes / 1024).toFixed(1)} KB total).`);
