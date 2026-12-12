import type { AudioTrack } from '../types/engines';

export type { AudioTrack };

export const AUDIO_CATALOG: AudioTrack[] = [
  {
    id: 'bell-start',
    name: 'Odak Başlangıç Çanı',
    description: 'Pomodoro çalışma oturumunu başlatan sıcak ve tok akustik çan sesi.',
    category: 'alarm',
    src: '/audio/bell-start.wav',
    durationSec: 2.6,
    loop: false,
    defaultVolume: 0.75,
  },
  {
    id: 'bell-end',
    name: 'Oturum Bitiş Melodisi',
    description: 'Çalışma süresinin tamamlandığını bildiren üç notalı yumuşak çan melodisi.',
    category: 'alarm',
    src: '/audio/bell-end.wav',
    durationSec: 3.6,
    loop: false,
    defaultVolume: 0.8,
  },
  {
    id: 'break-chime',
    name: 'Mola Zil Sesi',
    description: 'Kısa ve uzun molalara geçiş için iki notalı sakin marimba tınısı.',
    category: 'alarm',
    src: '/audio/break-chime.wav',
    durationSec: 2.1,
    loop: false,
    defaultVolume: 0.7,
  },
  {
    id: 'rain-loop',
    name: 'Hafif Yağmur',
    description: 'Odaklanmayı kolaylaştıran, kesintisiz döngülü sakin yağmur ortam sesi.',
    category: 'ambient',
    src: '/audio/rain-loop.wav',
    durationSec: 9.0,
    loop: true,
    defaultVolume: 0.45,
  },
  {
    id: 'brown-noise-loop',
    name: 'Kütüphane Kahverengi Gürültü',
    description: 'Dış sesleri yumuşatan, derin ve kulak yormayan çalışma gürültüsü.',
    category: 'ambient',
    src: '/audio/brown-noise-loop.wav',
    durationSec: 9.0,
    loop: true,
    defaultVolume: 0.4,
  },
  {
    id: 'fireplace-loop',
    name: 'Şömine Çıtırtısı',
    description: 'Hafif kor çıtırtılarıyla sıcak ve sakin bir çalışma atmosferi.',
    category: 'ambient',
    src: '/audio/fireplace-loop.wav',
    durationSec: 9.0,
    loop: true,
    defaultVolume: 0.45,
  },
  {
    id: 'clock-tick-loop',
    name: 'Ahşap Masa Saati',
    description: 'Dakikada 60 vuruş ritminde, kısık ve düzenli mekanik saat tiktakı.',
    category: 'ambient',
    src: '/audio/clock-tick-loop.wav',
    durationSec: 4.0,
    loop: true,
    defaultVolume: 0.35,
  },
  {
    id: 'correct-ding',
    name: 'Doğru Cevap Sesi',
    description: 'Test ve bilgi kartlarında doğru yanıt verildiğinde çalan net tını.',
    category: 'sfx',
    src: '/audio/correct-ding.wav',
    durationSec: 0.55,
    loop: false,
    defaultVolume: 0.65,
  },
  {
    id: 'wrong-thud',
    name: 'Yanlış Cevap Sesi',
    description: 'Yanlış yanıtlarda dikkat dağıtmadan uyaran yumuşak ahşap dokunuş sesi.',
    category: 'sfx',
    src: '/audio/wrong-thud.wav',
    durationSec: 0.4,
    loop: false,
    defaultVolume: 0.6,
  },
];

export const ALARM_TRACKS: AudioTrack[] = AUDIO_CATALOG.filter(
  (track) => track.category === 'alarm'
);

export const AMBIENT_TRACKS: AudioTrack[] = AUDIO_CATALOG.filter(
  (track) => track.category === 'ambient'
);

export const SFX_TRACKS: AudioTrack[] = AUDIO_CATALOG.filter(
  (track) => track.category === 'sfx'
);

export function getAudioTrackById(id: string): AudioTrack | undefined {
  return AUDIO_CATALOG.find((track) => track.id === id);
}

export function getAudioTracksByCategory(
  category: AudioTrack['category']
): AudioTrack[] {
  return AUDIO_CATALOG.filter((track) => track.category === category);
}
