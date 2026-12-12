import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  AUDIO_CATALOG,
  ALARM_TRACKS,
  AMBIENT_TRACKS,
  SFX_TRACKS,
  getAudioTrackById,
  getAudioTracksByCategory,
} from '../src/data/audioCatalog';
import {
  SITE_URL,
  GRADE_SUBJECT_IDS,
  subjectIdToSlug,
  slugToSubjectId,
  parseGradeParam,
  buildCanonicalUrl,
  getRouteMeta,
  applyDocumentMeta,
} from '../src/seo/meta';
import {
  buildOrganizationAndWebsiteSchema,
  buildCourseSchema,
  buildQuizSchema,
  buildFaqSchema,
  buildBreadcrumbSchema,
  setRouteJsonLd,
} from '../src/seo/schema';
import type { Grade } from '../src/types/curriculum';

const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

interface ParsedWav {
  riff: string;
  wave: string;
  audioFormat: number;
  numChannels: number;
  sampleRate: number;
  bitsPerSample: number;
  dataByteLength: number;
  durationSec: number;
  rms: number;
  peak: number;
}

function parseWavFile(filePath: string): ParsedWav {
  const buf = fs.readFileSync(filePath);
  expect(buf.byteLength).toBeGreaterThan(44);

  const riff = buf.toString('ascii', 0, 4);
  const wave = buf.toString('ascii', 8, 12);

  let offset = 12;
  let audioFormat = 0;
  let numChannels = 0;
  let sampleRate = 0;
  let bitsPerSample = 0;
  let dataOffset = -1;
  let dataByteLength = 0;

  while (offset + 8 <= buf.byteLength) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    const chunkDataStart = offset + 8;

    if (chunkId === 'fmt ') {
      audioFormat = buf.readUInt16LE(chunkDataStart);
      numChannels = buf.readUInt16LE(chunkDataStart + 2);
      sampleRate = buf.readUInt32LE(chunkDataStart + 4);
      bitsPerSample = buf.readUInt16LE(chunkDataStart + 14);
    } else if (chunkId === 'data') {
      dataOffset = chunkDataStart;
      dataByteLength = chunkSize;
      break;
    }

    offset = chunkDataStart + chunkSize + (chunkSize % 2);
  }

  expect(dataOffset).toBeGreaterThan(0);
  expect(dataByteLength).toBeGreaterThan(0);

  const bytesPerSample = bitsPerSample / 8;
  const totalSamples = Math.floor(dataByteLength / bytesPerSample);
  let sumSq = 0;
  let peak = 0;

  for (let i = 0; i < totalSamples; i++) {
    const sample = buf.readInt16LE(dataOffset + i * 2) / 32768;
    const abs = Math.abs(sample);
    if (abs > peak) peak = abs;
    sumSq += sample * sample;
  }

  const rms = Math.sqrt(sumSq / Math.max(1, totalSamples));
  const durationSec = dataByteLength / (sampleRate * numChannels * bytesPerSample);

  return {
    riff,
    wave,
    audioFormat,
    numChannels,
    sampleRate,
    bitsPerSample,
    dataByteLength,
    durationSec,
    rms,
    peak,
  };
}

describe('Audio Assets & Catalog', () => {
  const EXPECTED_WAV_FILES = [
    'bell-start.wav',
    'bell-end.wav',
    'break-chime.wav',
    'rain-loop.wav',
    'brown-noise-loop.wav',
    'fireplace-loop.wav',
    'clock-tick-loop.wav',
    'correct-ding.wav',
    'wrong-thud.wav',
  ];

  it('contains all 9 required WAV tracks in AUDIO_CATALOG with valid metadata', () => {
    expect(AUDIO_CATALOG).toHaveLength(9);
    expect(ALARM_TRACKS.length).toBe(3);
    expect(AMBIENT_TRACKS.length).toBe(4);
    expect(SFX_TRACKS.length).toBe(2);

    const ids = new Set(AUDIO_CATALOG.map((t) => t.id));
    expect(ids.size).toBe(9);

    for (const track of AUDIO_CATALOG) {
      expect(track.src.startsWith('/audio/')).toBe(true);
      expect(track.src.endsWith('.wav')).toBe(true);
      expect(track.durationSec).toBeGreaterThan(0);
      expect(track.defaultVolume).toBeGreaterThan(0);
      expect(track.defaultVolume).toBeLessThanOrEqual(1);
      expect(getAudioTrackById(track.id)).toEqual(track);
    }

    expect(getAudioTracksByCategory('alarm')).toEqual(ALARM_TRACKS);
    expect(getAudioTracksByCategory('ambient')).toEqual(AMBIENT_TRACKS);
    expect(getAudioTracksByCategory('sfx')).toEqual(SFX_TRACKS);

    for (const ambient of AMBIENT_TRACKS) {
      expect(ambient.loop).toBe(true);
    }
  });

  it('verifies every WAV file in public/audio/ exists with valid RIFF/WAVE PCM headers, non-zero RMS, and no clipping', () => {
    for (const filename of EXPECTED_WAV_FILES) {
      const fullPath = path.join(PUBLIC_DIR, 'audio', filename);
      expect(fs.existsSync(fullPath), `Missing audio file: ${filename}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(1000);

      const parsed = parseWavFile(fullPath);
      expect(parsed.riff).toBe('RIFF');
      expect(parsed.wave).toBe('WAVE');
      expect(parsed.audioFormat).toBe(1); // PCM
      expect(parsed.bitsPerSample).toBe(16);
      expect(parsed.sampleRate).toBeGreaterThanOrEqual(22050);
      expect(parsed.rms).toBeGreaterThan(0.005);
      expect(parsed.peak).toBeLessThan(0.98);

      const catalogEntry = AUDIO_CATALOG.find((t) => t.src === `/audio/${filename}`);
      expect(catalogEntry).toBeDefined();
      if (catalogEntry) {
        expect(Math.abs(parsed.durationSec - catalogEntry.durationSec)).toBeLessThan(0.15);
      }
    }
  });
});

describe('SEO Infrastructure & Audit Compliance', () => {
  it('validates index.html technical & on-page SEO tags and JSON-LD', () => {
    const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf-8');

    expect(html).toContain('<html lang="tr">');
    expect(html).toContain('name="viewport"');
    expect(html).toContain('rel="manifest" href="/manifest.webmanifest"');
    expect(html).toMatch(/<link\s+rel="canonical"\s+href="https:\/\/dershane\.bozkiredu\.org\/"\s*\/>/);
    expect(html).toMatch(/<meta\s+name="robots"\s+content="index,\s*follow"\s*\/>/);

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    expect(titleMatch).not.toBeNull();
    const title = titleMatch![1].trim();
    expect(title.length).toBeGreaterThanOrEqual(45);
    expect(title.length).toBeLessThanOrEqual(60);

    const descMatch = html.match(/name="description"[\s\S]*?content="([^"]+)"/);
    expect(descMatch).not.toBeNull();
    const desc = descMatch![1].trim();
    expect(desc.length).toBeGreaterThanOrEqual(140);
    expect(desc.length).toBeLessThanOrEqual(165);

    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
    expect(html).toContain('property="og:url"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('dershane.bozkiredu.org/og-image.png');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('name="twitter:image"');
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'og-image.png'))).toBe(true);
    expect(fs.statSync(path.join(PUBLIC_DIR, 'og-image.png')).size).toBeGreaterThan(5000);

    const jsonLdMatch = html.match(
      /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(jsonLdMatch).not.toBeNull();
    const parsedLd = JSON.parse(jsonLdMatch![1]);
    expect(parsedLd['@context']).toBe('https://schema.org');
    expect(Array.isArray(parsedLd['@graph'])).toBe(true);
    const types = parsedLd['@graph'].map((node: { '@type': string }) => node['@type']);
    expect(types).toContain('EducationalOrganization');
    expect(types).toContain('WebSite');
  });

  it('validates public/robots.txt allows crawling and references sitemap.xml', () => {
    const robots = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf-8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Disallow: /ayarlar');
    expect(robots).not.toMatch(/Disallow:\s*\/\s*$/m);
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it('validates public/sitemap.xml structure, canonical URLs, and grade/subject coverage', () => {
    const xml = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf-8');
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('http://www.sitemaps.org/schemas/sitemap/0.9');

    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBeGreaterThanOrEqual(40);

    // Every URL must be unique, HTTPS, lowercase, hyphenated, and contain no MTAL/MESEM
    const uniqueLocs = new Set(locs);
    expect(uniqueLocs.size).toBe(locs.length);

    for (const loc of locs) {
      expect(loc.startsWith(`${SITE_URL}/`)).toBe(true);
      expect(loc).toBe(loc.toLowerCase());
      expect(loc).not.toContain('_');
      expect(loc).not.toMatch(/mtal|mesem/i);
      expect(loc).not.toContain('/ayarlar'); // noindex route excluded from sitemap
    }

    // Check all grades, legal trust page, and all 29 grade-subject combinations
    expect(locs).toContain(`${SITE_URL}/yasal`);
    for (const grade of [9, 10, 11] as Grade[]) {
      expect(locs).toContain(`${SITE_URL}/sinif/${grade}`);
      for (const subjectId of GRADE_SUBJECT_IDS[grade]) {
        expect(locs).toContain(`${SITE_URL}/ders/${grade}/${subjectIdToSlug(subjectId)}`);
      }
    }
  });

  it('validates public/manifest.webmanifest is valid PWA JSON with Turkish locale', () => {
    const raw = fs.readFileSync(path.join(PUBLIC_DIR, 'manifest.webmanifest'), 'utf-8');
    const manifest = JSON.parse(raw);
    expect(manifest.name).toBeTruthy();
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.lang).toBe('tr');
    expect(raw).not.toMatch(/mtal|mesem/i);
  });

  it('generates unique SEO titles, descriptions, and canonical URLs across all routes', () => {
    const routes: string[] = [
      '/',
      '/tanitim',
      '/sinif/9',
      '/sinif/10',
      '/sinif/11',
      '/deneme',
      '/soru-bankasi',
      '/hata-kutusu',
      '/flashkartlar',
      '/yazili',
      '/sprint',
      '/sozluk',
      '/takvim',
      '/simulasyonlar',
      '/pomodoro',
      '/yetenek-agaci',
      '/topluluk',
      '/duello',
      '/analiz',
      '/ayarlar',
      '/yasal',
    ];

    for (const grade of [9, 10, 11] as Grade[]) {
      for (const subjectId of GRADE_SUBJECT_IDS[grade]) {
        routes.push(`/ders/${grade}/${subjectIdToSlug(subjectId)}`);
      }
    }

    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const canonicals = new Set<string>();

    for (const route of routes) {
      const meta = getRouteMeta(route);
      expect(meta.title.length, `Title too short for ${route}`).toBeGreaterThanOrEqual(30);
      expect(meta.title.length, `Title too long for ${route}`).toBeLessThanOrEqual(60);
      expect(meta.description.length, `Desc too short for ${route}`).toBeGreaterThanOrEqual(120);
      expect(meta.description.length, `Desc too long for ${route}`).toBeLessThanOrEqual(170);
      expect(meta.canonicalUrl.startsWith(SITE_URL)).toBe(true);
      expect(meta.h1.length).toBeGreaterThan(5);

      titles.add(meta.title);
      descriptions.add(meta.description);
      canonicals.add(meta.canonicalUrl);
    }

    expect(titles.size).toBe(routes.length);
    expect(descriptions.size).toBe(routes.length);
    expect(canonicals.size).toBe(routes.length);

    expect(getRouteMeta('/ayarlar').robots).toBe('noindex, follow');
    expect(getRouteMeta('/olmayan-sayfa').robots).toBe('noindex, follow');
    expect(getRouteMeta('/konu/11/matematik/trigonometri', { topicTitle: 'Trigonometri' }).ogType).toBe('article');
    expect(slugToSubjectId('din-kulturu')).toBe('din_kulturu');
    expect(parseGradeParam('10')).toBe(10);
    expect(parseGradeParam('12')).toBeNull();
    expect(buildCanonicalUrl('/Ders/9/Matematik/')).toBe(`${SITE_URL}/ders/9/matematik`);
  });

  describe('DOM meta & JSON-LD injection', () => {
    beforeEach(() => {
      document.head.innerHTML = '';
      document.title = '';
    });

    it('updates document title, meta description, canonical, OG and Twitter tags', () => {
      const meta = getRouteMeta('/ders/10/fizik');
      applyDocumentMeta(meta);

      expect(document.title).toBe(meta.title);
      expect(
        document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
      ).toBe(meta.description);
      expect(
        document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      ).toBe(`${SITE_URL}/ders/10/fizik`);
      expect(
        document.head.querySelector('meta[property="og:url"]')?.getAttribute('content'),
      ).toBe(`${SITE_URL}/ders/10/fizik`);
      expect(
        document.head.querySelector('meta[property="og:image"]')?.getAttribute('content'),
      ).toBe(`${SITE_URL}/og-image.png`);
      expect(
        document.head.querySelector('meta[name="twitter:image"]')?.getAttribute('content'),
      ).toBe(`${SITE_URL}/og-image.png`);
      expect(
        document.head.querySelector('meta[name="twitter:title"]')?.getAttribute('content'),
      ).toBe(meta.title);
    });

    it('builds valid Course, Quiz, FAQPage, BreadcrumbList, and Organization JSON-LD schemas and mounts them in head', () => {
      const org = buildOrganizationAndWebsiteSchema();
      expect(org['@context']).toBe('https://schema.org');

      const course = buildCourseSchema({
        grade: 11,
        subjectId: 'matematik',
        description: '11. sınıf AYT temelli matematik ders içeriği.',
        unitsCount: 7,
      });
      expect(course['@type']).toBe('Course');
      expect(course.isAccessibleForFree).toBe(true);
      expect(course.url).toBe(`${SITE_URL}/ders/11/matematik`);

      const quiz = buildQuizSchema({
        title: '10. Sınıf Sarmal Deneme',
        description: '10. sınıf sarmal deneme sınavı.',
        canonicalPath: '/deneme',
        grade: 10,
        subjectId: 'fizik',
        questionCount: 20,
      });
      expect(quiz['@type']).toBe('Quiz');

      const faq = buildFaqSchema([
        { question: 'Ücretsiz mi?', answer: 'Evet, tamamen ücretsiz ve açık kaynaklıdır.' },
      ]);
      expect(faq['@type']).toBe('FAQPage');

      const breadcrumb = buildBreadcrumbSchema([
        { name: 'Ana Sayfa', path: '/' },
        { name: '11. Sınıf', path: '/sinif/11' },
      ]);
      expect(breadcrumb['@type']).toBe('BreadcrumbList');

      setRouteJsonLd('course', course);
      const script = document.head.querySelector(
        'script[type="application/ld+json"][data-seo-id="course"]',
      );
      expect(script).not.toBeNull();
      expect(JSON.parse(script!.textContent!).name).toBe('11. Sınıf Matematik');

      setRouteJsonLd('course', null);
      expect(
        document.head.querySelector(
          'script[type="application/ld+json"][data-seo-id="course"]',
        ),
      ).toBeNull();
    });
  });
});
