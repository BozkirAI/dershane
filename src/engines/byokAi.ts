import { getLocalValue, setLocalValue } from '../storage/localStorage';
import type {
  AnalyticsCoachSummary,
  ByokAiConfig,
  Grade,
  MistakeReason,
  OpenRouterFreeModel,
  OptionKey,
  Question,
  QuestionDistractorAnalysis,
} from '../types';

export const OPENROUTER_MODELS_URL = 'https://openrouter.ai/api/v1/models';
export const OPENROUTER_CHAT_URL = 'https://openrouter.ai/api/v1/chat/completions';
export const OPENROUTER_MODELS_CACHE_KEY = 'dershane_openrouter_free_models_v1';

export const OPENROUTER_AUTO_FREE_MODEL: OpenRouterFreeModel = {
  id: 'openrouter/free',
  name: 'OpenRouter Otomatik Ücretsiz Yönlendirici (Önerilen)',
};

export class ByokRateLimitError extends Error {
  readonly status = 429;
  readonly model?: string;

  constructor(message: string, model?: string) {
    super(message);
    this.name = 'ByokRateLimitError';
    this.model = model;
  }
}

interface RawOpenRouterModel {
  id?: unknown;
  name?: unknown;
  context_length?: unknown;
  pricing?: {
    prompt?: unknown;
    completion?: unknown;
  };
}

function isZeroPrice(val: unknown): boolean {
  if (typeof val === 'number') return val === 0;
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return false;
    const num = Number(trimmed);
    return Number.isFinite(num) && num === 0;
  }
  return false;
}

/**
 * Checks whether an OpenRouter catalog item is strictly free (`:free` or 0/0 pricing).
 */
export function isFreeOpenRouterModel(raw: RawOpenRouterModel): boolean {
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  if (!id) return false;
  if (id === 'openrouter/free' || id.endsWith(':free')) return true;
  if (raw.pricing && isZeroPrice(raw.pricing.prompt) && isZeroPrice(raw.pricing.completion)) {
    return true;
  }
  return false;
}

export function getCachedOpenRouterFreeModels(): OpenRouterFreeModel[] {
  const cached = getLocalValue<OpenRouterFreeModel[]>(OPENROUTER_MODELS_CACHE_KEY, []);
  if (!Array.isArray(cached) || cached.length === 0) {
    return [OPENROUTER_AUTO_FREE_MODEL];
  }
  const hasAuto = cached.some((m) => m.id === OPENROUTER_AUTO_FREE_MODEL.id);
  return hasAuto ? cached : [OPENROUTER_AUTO_FREE_MODEL, ...cached];
}

/**
 * Fetches live OpenRouter model catalog directly from browser (CORS-enabled, no key required)
 * and filters strictly to free `:free` / zero-cost models, caching the list locally.
 */
export async function fetchOpenRouterFreeModels(
  fetchImpl: typeof fetch | undefined = typeof fetch === 'function' ? fetch : undefined,
): Promise<OpenRouterFreeModel[]> {
  if (!fetchImpl) {
    throw new Error('Bu ortamda ağ isteği (fetch) kullanılamıyor.');
  }

  const res = await fetchImpl(OPENROUTER_MODELS_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`OpenRouter model listesi alınamadı (HTTP ${res.status}).`);
  }

  const payload = (await res.json()) as { data?: RawOpenRouterModel[] };
  const rawList = Array.isArray(payload.data) ? payload.data : [];

  const dedup = new Map<string, OpenRouterFreeModel>();
  for (const item of rawList) {
    if (!isFreeOpenRouterModel(item)) continue;
    const id = String(item.id).trim();
    if (id === OPENROUTER_AUTO_FREE_MODEL.id) continue;
    const name =
      typeof item.name === 'string' && item.name.trim().length > 0
        ? item.name.trim()
        : id;
    const contextLength =
      typeof item.context_length === 'number' && Number.isFinite(item.context_length)
        ? item.context_length
        : undefined;
    dedup.set(id, { id, name, contextLength });
  }

  const sorted = [...dedup.values()].sort((a, b) => {
    const ctxDiff = (b.contextLength ?? 0) - (a.contextLength ?? 0);
    if (ctxDiff !== 0) return ctxDiff;
    return a.name.localeCompare(b.name, 'tr');
  });

  const finalModels = [OPENROUTER_AUTO_FREE_MODEL, ...sorted];
  setLocalValue(OPENROUTER_MODELS_CACHE_KEY, finalModels);
  return finalModels;
}

/**
 * Picks a fallback `:free` model when the active OpenRouter model hits HTTP 429.
 */
export function pickNextFreeFallbackModel(
  currentModelId: string | undefined,
  models: OpenRouterFreeModel[] = getCachedOpenRouterFreeModels(),
): string | null {
  const cleanCurrent = (currentModelId ?? '').trim();
  const candidates = models.map((m) => m.id).filter((id) => id !== cleanCurrent);
  if (candidates.length === 0) return null;
  if (candidates.includes(OPENROUTER_AUTO_FREE_MODEL.id)) {
    return OPENROUTER_AUTO_FREE_MODEL.id;
  }
  return candidates[0] ?? null;
}

/**
 * Normalizes an OpenAI-compatible base or full chat completions endpoint without duplicating `/chat/completions`.
 */
export function normalizeOpenAiCompletionsUrl(endpoint?: string): string {
  const raw = (endpoint || 'https://api.openai.com/v1').trim().replace(/\/+$/, '');
  if (raw.endsWith('/chat/completions')) {
    return raw;
  }
  return `${raw}/chat/completions`;
}

const BYOK_FETCH_TIMEOUT_MS = 30_000;

/**
 * Validates user-supplied BYOK endpoints to block unsafe schemes (`javascript:`, `file:`, `data:`)
 * and enforce HTTPS for remote APIs (allowing loopback HTTP only for local Ollama).
 */
export function validateByokEndpointUrl(
  rawUrl: string,
  provider: ByokAiConfig['provider'],
): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Geçersiz API uç nokta (URL) biçimi.');
  }

  const isLoopback =
    parsed.hostname === 'localhost' ||
    parsed.hostname === '127.0.0.1' ||
    parsed.hostname === '[::1]';

  if (parsed.protocol === 'https:') {
    return parsed.toString();
  }
  if (parsed.protocol === 'http:' && (provider === 'ollama' || isLoopback)) {
    return parsed.toString();
  }

  throw new Error(
    'Güvenlik gereği uzak API uç noktaları yalnızca HTTPS protokolünü kullanabilir.',
  );
}

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number = BYOK_FETCH_TIMEOUT_MS,
): Promise<Response> {
  if (typeof AbortController === 'undefined') {
    return fetchImpl(url, init);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...init, signal: controller.signal });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Yapay zekâ sunucusu zaman aşımına uğradı (30 sn).');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Shared client-side BYOK completion runner (OpenRouter `:free`, OpenAI-compatible, Gemini, Ollama).
 */
export async function callByokCompletion(
  config: ByokAiConfig,
  systemPrompt: string,
  userPrompt: string,
  fetchImpl: typeof fetch | undefined = typeof fetch === 'function' ? fetch : undefined,
  overrideModel?: string,
): Promise<{ text: string; provider: string; model: string }> {
  if (!fetchImpl) {
    throw new Error('Bu ortamda HTTP istemcisi (fetch) kullanılamıyor.');
  }

  if (config.provider === 'openrouter') {
    if (!config.apiKey?.trim()) {
      throw new Error(
        'OpenRouter için Ayarlar sayfasından kendi ücretsiz API anahtarını eklemelisin.',
      );
    }
    const model = (overrideModel || config.model || OPENROUTER_AUTO_FREE_MODEL.id).trim();
    const url = validateByokEndpointUrl(
      normalizeOpenAiCompletionsUrl(config.endpoint || OPENROUTER_CHAT_URL),
      'openrouter',
    );

    const res = await fetchWithTimeout(fetchImpl, url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey.trim()}`,
        'HTTP-Referer': 'https://dershane.bozkiredu.org',
        'X-Title': 'BozkirEdu Dershane',
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (res.status === 429) {
      throw new ByokRateLimitError(
        `Seçili ücretsiz OpenRouter modeli (${model}) şu an yoğun (HTTP 429). Başka bir :free modelle tekrar deneyebilirsin.`,
        model,
      );
    }
    if (!res.ok) {
      throw new Error(`OpenRouter isteği başarısız oldu (HTTP ${res.status}).`);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return {
      text: data.choices?.[0]?.message?.content ?? '',
      provider: 'openrouter',
      model,
    };
  }

  if (config.provider === 'openai_compatible') {
    const url = validateByokEndpointUrl(
      normalizeOpenAiCompletionsUrl(config.endpoint),
      'openai_compatible',
    );
    const model = (overrideModel || config.model || 'gpt-4o-mini').trim();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (config.apiKey?.trim()) {
      headers.Authorization = `Bearer ${config.apiKey.trim()}`;
    }

    const res = await fetchWithTimeout(fetchImpl, url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        temperature: 0.2,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (res.status === 429) {
      throw new ByokRateLimitError(
        'API hız sınırına ulaşıldı (HTTP 429). Kısa süre sonra tekrar dene.',
        model,
      );
    }
    if (!res.ok) {
      throw new Error(`OpenAI uyumlu uç nokta hatası (${res.status})`);
    }
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return {
      text: data.choices?.[0]?.message?.content ?? '',
      provider: 'openai_compatible',
      model,
    };
  }

  if (config.provider === 'gemini') {
    if (!config.apiKey?.trim()) {
      throw new Error('Gemini değerlendirmesi için yerel API anahtarı gerekli.');
    }
    const model = (overrideModel || config.model || 'gemini-2.5-flash').trim();
    const base = validateByokEndpointUrl(
      (config.endpoint || 'https://generativelanguage.googleapis.com/v1beta').replace(
        /\/+$/,
        '',
      ),
      'gemini',
    ).replace(/\/+$/, '');
    const url = `${base}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(config.apiKey.trim())}`;

    const res = await fetchWithTimeout(fetchImpl, url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
        generationConfig: { temperature: 0.2 },
      }),
    });

    if (res.status === 429) {
      throw new ByokRateLimitError(
        'Gemini ücretsiz kotası geçici olarak doldu (HTTP 429).',
        model,
      );
    }
    if (!res.ok) {
      throw new Error(`Gemini REST API hatası (${res.status})`);
    }
    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    return { text, provider: 'gemini', model };
  }

  if (config.provider === 'ollama') {
    const rawEndpoint = (config.endpoint || 'http://localhost:11434').replace(/\/+$/, '');
    const url = validateByokEndpointUrl(
      rawEndpoint.endsWith('/api/chat') ? rawEndpoint : `${rawEndpoint}/api/chat`,
      'ollama',
    );
    const model = (overrideModel || config.model || 'llama3.2').trim();

    const res = await fetchWithTimeout(fetchImpl, url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: false,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      throw new Error(`Yerel Ollama hatası (${res.status})`);
    }
    const data = (await res.json()) as {
      message?: { content?: string };
      response?: string;
    };
    return {
      text: data.message?.content ?? data.response ?? '',
      provider: 'ollama',
      model,
    };
  }

  throw new Error('Desteklenmeyen yapay zekâ sağlayıcısı.');
}

/* --------------------------------------------------------------------------
   Structured Study Analyzers (NOT a chat wrapper)
   -------------------------------------------------------------------------- */

export interface MistakeAnalysisInput {
  question: Question;
  selectedOption?: OptionKey | null;
  mistakeReason?: MistakeReason;
  studentNote?: string;
}

export function buildMistakeAnalysisPrompt(input: MistakeAnalysisInput): string {
  const { question, selectedOption, mistakeReason, studentNote } = input;
  const optionsText = question.options.map((o) => `${o.key}) ${o.text}`).join('\n');
  const selectedText = selectedOption
    ? `${selectedOption}) ${question.options.find((o) => o.key === selectedOption)?.text ?? ''}`
    : '(Boş bırakıldı veya hatırlanmıyor)';

  return [
    `Sen ${question.grade}. sınıf Anadolu/Fen Lisesi düzeyinde kısa ve net açıklama yapan bir ders öğretmenisin.`,
    'Öğrencinin yanlış yaptığı veya takıldığı soruda çeldirici tuzağını ve kavram yanılgısını açıkla.',
    '',
    `Kazanım: ${question.kazanimCode}`,
    `Soru: ${question.stem}`,
    'Şıklar:',
    optionsText,
    `Doğru Şık: ${question.correctKey}`,
    `Öğrencinin Seçimi: ${selectedText}`,
    mistakeReason ? `Öğrencinin Hata Etiketi: ${mistakeReason}` : '',
    studentNote?.trim() ? `Öğrenci Notu: ${studentNote.trim()}` : '',
    `Referans Çözüm: ${question.solutionSteps.join(' ')}`,
    '',
    'Yalnızca geçerli JSON döndür (ek metin yazma):',
    '{"whyWrong":"Seçilen şık neden yanlış veya boş bırakılan noktada kritik adım ne? (2-3 cümle)","misconception":"Bu hataya yol açan temel kavram yanılgısı (1-2 cümle)","studyTip":"Benzer sorularda tuzağa düşmemek için 1 pratik kontrol adımı"}',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function analyzeQuestionMistakeWithByok(
  input: MistakeAnalysisInput,
  config: ByokAiConfig,
  fetchImpl?: typeof fetch,
  overrideModel?: string,
  now: Date = new Date(),
): Promise<QuestionDistractorAnalysis> {
  const prompt = buildMistakeAnalysisPrompt(input);

  if (config.provider === 'none') {
    return {
      provider: 'none',
      whyWrong:
        'Ayarlar sayfasından ücretsiz OpenRouter (:free) veya başka bir BYOK sağlayıcı bağlayabilir ya da aşağıdaki yapısal istemi kopyalayıp dilediğin araçta çalıştırabilirsin.',
      misconception: '',
      studyTip: '',
      rawPrompt: prompt,
      analyzedAt: now.toISOString(),
    };
  }

  const res = await callByokCompletion(
    config,
    'Yalnızca geçerli Türkçe JSON döndüren bir lise soru analizi öğretmenisin.',
    prompt,
    fetchImpl,
    overrideModel,
  );

  const trimmed = res.text.trim();
  const match = trimmed.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]) as Record<string, unknown>;
      return {
        provider: res.provider,
        model: res.model,
        whyWrong:
          typeof parsed.whyWrong === 'string' && parsed.whyWrong.trim()
            ? parsed.whyWrong.trim()
            : trimmed.slice(0, 400),
        misconception:
          typeof parsed.misconception === 'string' ? parsed.misconception.trim() : '',
        studyTip: typeof parsed.studyTip === 'string' ? parsed.studyTip.trim() : '',
        rawPrompt: prompt,
        analyzedAt: now.toISOString(),
      };
    } catch {
      // fallback to plain text
    }
  }

  return {
    provider: res.provider,
    model: res.model,
    whyWrong: trimmed || 'Analiz yanıtı alınamadı.',
    misconception: '',
    studyTip: '',
    rawPrompt: prompt,
    analyzedAt: now.toISOString(),
  };
}

export interface AnonymousTelemetrySnapshot {
  grade: Grade | 'all';
  totalSolved: number;
  accuracyPercent: number;
  avgTimeSec: number;
  switchRatePercent: number;
  wrongAfterSwitchCount: number;
  weakKazanimlar: Array<{
    code: string;
    subjectLabel: string;
    accuracyPercent: number;
    attempts: number;
  }>;
  recentExamNet?: number;
}

export function buildAnalyticsCoachPrompt(snapshot: AnonymousTelemetrySnapshot): string {
  const weakLines =
    snapshot.weakKazanimlar.length > 0
      ? snapshot.weakKazanimlar
          .map(
            (k, i) =>
              `${i + 1}. ${k.subjectLabel} (${k.code}): %${k.accuracyPercent} doğruluk (${k.attempts} soru)`,
          )
          .join('\n')
      : 'Henüz kritik kazanım yok.';

  return [
    'Sen 9-11. sınıf Anadolu/Fen Lisesi öğrencisine veriye dayalı kısa telafi planı hazırlayan bir eğitim koçusun.',
    'Aşağıdaki ANONİM performans özetini incele (kişisel bilgi içermez):',
    '',
    `Sınıf Filtresi: ${snapshot.grade === 'all' ? 'Tüm Sınıflar (9-11)' : `${snapshot.grade}. Sınıf`}`,
    `Toplam Çözülen Soru: ${snapshot.totalSolved}`,
    `Genel Doğruluk: %${snapshot.accuracyPercent}`,
    `Ortalama Soru Süresi: ${snapshot.avgTimeSec} saniye`,
    `Şık Değiştirme Oranı: %${snapshot.switchRatePercent} (Doğrudan yanlışa çevrilen: ${snapshot.wrongAfterSwitchCount})`,
    snapshot.recentExamNet !== undefined ? `Son Deneme Neti: ${snapshot.recentExamNet}` : '',
    'En Zayıf Kazanımlar:',
    weakLines,
    '',
    'Yalnızca geçerli JSON döndür (ek metin yazma):',
    '{"headline":"Tek cümlelik genel durum teşhisi","focusAreas":["Öncelikli odak 1","Öncelikli odak 2","Öncelikli odak 3"],"threeDayPlan":["1. Gün: Somut görev","2. Gün: Somut görev","3. Gün: Somut görev"]}',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function analyzeStudyTelemetryWithByok(
  snapshot: AnonymousTelemetrySnapshot,
  config: ByokAiConfig,
  fetchImpl?: typeof fetch,
  overrideModel?: string,
  now: Date = new Date(),
): Promise<AnalyticsCoachSummary> {
  const prompt = buildAnalyticsCoachPrompt(snapshot);

  if (config.provider === 'none') {
    return {
      provider: 'none',
      headline:
        'Ayarlar sayfasından ücretsiz OpenRouter (:free) bağlayarak otomatik koç yorumu alabilir veya aşağıdaki anonim istemi kopyalayabilirsin.',
      focusAreas: [],
      threeDayPlan: [],
      rawPrompt: prompt,
      analyzedAt: now.toISOString(),
    };
  }

  const res = await callByokCompletion(
    config,
    'Yalnızca geçerli Türkçe JSON döndüren, kısa ve uygulanabilir öneriler veren bir lise çalışma koçusun.',
    prompt,
    fetchImpl,
    overrideModel,
  );

  const trimmed = res.text.trim();
  const match = trimmed.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]) as Record<string, unknown>;
      return {
        provider: res.provider,
        model: res.model,
        headline:
          typeof parsed.headline === 'string' && parsed.headline.trim()
            ? parsed.headline.trim()
            : trimmed.slice(0, 300),
        focusAreas: Array.isArray(parsed.focusAreas)
          ? parsed.focusAreas.filter((x): x is string => typeof x === 'string')
          : [],
        threeDayPlan: Array.isArray(parsed.threeDayPlan)
          ? parsed.threeDayPlan.filter((x): x is string => typeof x === 'string')
          : [],
        rawPrompt: prompt,
        analyzedAt: now.toISOString(),
      };
    } catch {
      // fallback to plain text
    }
  }

  return {
    provider: res.provider,
    model: res.model,
    headline: trimmed || 'Koç yorumu alınamadı.',
    focusAreas: [],
    threeDayPlan: [],
    rawPrompt: prompt,
    analyzedAt: now.toISOString(),
  };
}
