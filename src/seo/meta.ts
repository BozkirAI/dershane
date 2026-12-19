import type { Grade, SubjectId } from '../types/curriculum';

export const SITE_URL = 'https://dershane.bozkiredu.org';
export const SITE_NAME = 'BozkırEdu Dershane';
export const SITE_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const SUBJECT_LABELS: Record<SubjectId, string> = {
  matematik: 'Matematik',
  fizik: 'Fizik',
  kimya: 'Kimya',
  biyoloji: 'Biyoloji',
  edebiyat: 'Türk Dili ve Edebiyatı',
  tarih: 'Tarih',
  cografya: 'Coğrafya',
  felsefe: 'Felsefe',
  ingilizce: 'İngilizce',
  din_kulturu: 'Din Kültürü ve Ahlak Bilgisi',
};

export const SUBJECT_SEO_SHORT_LABELS: Record<SubjectId, string> = {
  matematik: 'Matematik',
  fizik: 'Fizik',
  kimya: 'Kimya',
  biyoloji: 'Biyoloji',
  edebiyat: 'Edebiyat',
  tarih: 'Tarih',
  cografya: 'Coğrafya',
  felsefe: 'Felsefe',
  ingilizce: 'İngilizce',
  din_kulturu: 'Din Kültürü',
};

export const GRADE_SUBJECT_IDS: Record<Grade, SubjectId[]> = {
  9: [
    'matematik',
    'fizik',
    'kimya',
    'biyoloji',
    'edebiyat',
    'tarih',
    'cografya',
    'ingilizce',
    'din_kulturu',
  ],
  10: [
    'matematik',
    'fizik',
    'kimya',
    'biyoloji',
    'edebiyat',
    'tarih',
    'cografya',
    'felsefe',
    'ingilizce',
    'din_kulturu',
  ],
  11: [
    'matematik',
    'fizik',
    'kimya',
    'biyoloji',
    'edebiyat',
    'tarih',
    'cografya',
    'felsefe',
    'ingilizce',
    'din_kulturu',
  ],
};

export function subjectIdToSlug(subjectId: SubjectId): string {
  return subjectId.replace(/_/g, '-');
}

export function slugToSubjectId(raw: string | undefined): SubjectId | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase().replace(/-/g, '_');
  if (normalized in SUBJECT_LABELS) {
    return normalized as SubjectId;
  }
  return null;
}

export function parseGradeParam(raw: string | undefined): Grade | null {
  if (raw === '9') return 9;
  if (raw === '10') return 10;
  if (raw === '11') return 11;
  return null;
}

export function buildCanonicalUrl(canonicalPath: string): string {
  const clean = canonicalPath.startsWith('/')
    ? canonicalPath
    : `/${canonicalPath}`;
  if (clean === '/') {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}${clean.replace(/\/+$/, '').toLowerCase()}`;
}

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  h1: string;
}

export interface RouteMetaContext {
  grade?: Grade;
  subjectId?: SubjectId;
  topicId?: string;
  topicTitle?: string;
}

function clampTitle(title: string, max = 60): string {
  if (title.length <= max) return title;
  return `${title.slice(0, max - 1).trimEnd()}…`;
}

function createMeta(
  title: string,
  description: string,
  canonicalPath: string,
  h1: string,
  options?: { robots?: string; ogType?: 'website' | 'article' },
): RouteMeta {
  return {
    title: clampTitle(title, 60),
    description,
    canonicalPath,
    canonicalUrl: buildCanonicalUrl(canonicalPath),
    robots: options?.robots ?? 'index, follow',
    ogType: options?.ogType ?? 'website',
    h1,
  };
}

export function getRouteMeta(
  pathname: string,
  context?: RouteMetaContext,
): RouteMeta {
  const cleanPath =
    pathname === '/' ? '/' : pathname.replace(/\/+$/, '').toLowerCase();

  if (cleanPath === '/') {
    return createMeta(
      'BozkırEdu Dershane · 9-11. Sınıf Açık Kaynak Çalışma',
      '9, 10 ve 11. sınıf Anadolu ve Fen Lisesi için ücretsiz, bağımsız açık kaynak çalışma platformu: konu özeti, çalışma denemesi, flashkart ve hata kutusu.',
      '/',
      'BozkırEdu Dershane — 9, 10 ve 11. sınıf ücretsiz, çevrimdışı açık kaynak çalışma platformu.',
    );
  }

  if (cleanPath.startsWith('/sinif/')) {
    const grade = context?.grade ?? parseGradeParam(cleanPath.split('/')[2]) ?? 9;
    const desc =
      grade === 11
        ? '11. sınıf Anadolu ve Fen Lisesi AYT temelli dersler, alan ayrımına uygun konu anlatımları, sarmal deneme, yazılı rubrikleri ve flashkartlarla hemen çalışın.'
        : `${grade}. sınıf Türkiye Yüzyılı Maarif Modeli tüm dersler, özgün konu anlatımları, dört kademeli soru bankası, yazılı rubrikleri ve flashkartlarla hemen çalışın.`;
    return createMeta(
      `${grade}. Sınıf Anadolu ve Fen Lisesi Dersleri | BozkırEdu`,
      desc,
      `/sinif/${grade}`,
      `${grade}. Sınıf Anadolu ve Fen Lisesi Dersleri`,
    );
  }

  if (cleanPath.startsWith('/ders/')) {
    const segments = cleanPath.split('/');
    const grade = context?.grade ?? parseGradeParam(segments[2]) ?? 9;
    const subjectId =
      context?.subjectId ?? slugToSubjectId(segments[3]) ?? 'matematik';
    const label = SUBJECT_LABELS[subjectId];
    const shortLabel = SUBJECT_SEO_SHORT_LABELS[subjectId];
    const slug = subjectIdToSlug(subjectId);
    return createMeta(
      `${grade}. Sınıf ${shortLabel} Konuları ve Test | BozkırEdu`,
      `${grade}. sınıf ${label} ünite özetleri, kazanım bazlı testler, açık uçlu yazılı soruları ve aralıklı tekrar flashkartlarıyla konuları adım adım pekiştirin.`,
      `/ders/${grade}/${slug}`,
      `${grade}. Sınıf ${label}`,
    );
  }

  if (cleanPath.startsWith('/konu/')) {
    const segments = cleanPath.split('/');
    const grade = context?.grade ?? parseGradeParam(segments[2]) ?? 9;
    const subjectId =
      context?.subjectId ?? slugToSubjectId(segments[3]) ?? 'matematik';
    const topicId = context?.topicId ?? segments[4] ?? 'konu';
    const topicTitle = context?.topicTitle ?? topicId;
    const label = SUBJECT_LABELS[subjectId];
    const shortLabel = SUBJECT_SEO_SHORT_LABELS[subjectId];
    const slug = subjectIdToSlug(subjectId);
    return createMeta(
      `${topicTitle} - ${grade}. Sınıf ${shortLabel} | BozkırEdu`,
      `${grade}. sınıf ${label} dersi ${topicTitle} konu özeti, çözümlü örnekler, kazanım testleri ve tekrar kartlarıyla eksiğinizi çevrimdışı tamamlayın.`,
      `/konu/${grade}/${slug}/${topicId}`,
      `${grade}. Sınıf ${label}: ${topicTitle}`,
      { ogType: 'article' },
    );
  }

  const staticRoutes: Record<string, () => RouteMeta> = {
    '/tanitim': () =>
      createMeta(
        'Tanıtım ve Hızlı Başlangıç | BozkırEdu Dershane',
        'Anadolu ve Fen Lisesi 9, 10 ve 11. sınıf öğrencileri için ücretsiz, çevrimdışı ve açık kaynaklı çalışma platformunu keşfedin; konuk olarak hemen başlayın.',
        '/tanitim',
        'BozkırEdu Dershane: Ücretsiz ve Çevrimdışı Çalışma Alanın',
      ),
    '/sprint': () =>
      createMeta(
        '60 Saniye Hız Sprinti | BozkırEdu Dershane',
        '60 saniyelik hızlı soru sprintiyle bilginizi sınayın, seri kombo skorunuzu artırın ve 9, 10 ile 11. sınıf kazanımlarında reflekslerinizi güçlendirin.',
        '/sprint',
        '60 Saniye Hız Sprinti',
      ),
    '/sozluk': () =>
      createMeta(
        'A-Z Lise Kavramlar Sözlüğü | BozkırEdu Dershane',
        '9, 10 ve 11. sınıf Anadolu ve Fen Lisesi derslerindeki tüm anahtar kavramları, tanımları ve kazanım terimlerini alfabetik sözlükte hızla arayın.',
        '/sozluk',
        'A-Z Lise Kavramlar Sözlüğü',
      ),
    '/takvim': () =>
      createMeta(
        'Yazılı Takvimi ve Çalışma Planı | BozkırEdu',
        'Yaklaşan okul yazılılarınızı ve deneme tarihlerinizi yerel takvime ekleyin, kalan gün sayacını izleyin ve eksik konularınızı zamanında planlayın.',
        '/takvim',
        'Yazılı Takvimi ve Çalışma Planı',
      ),
    '/deneme': () =>
      createMeta(
        'Sarmal ve Özel Deneme Sınavı Oluştur | BozkırEdu',
        '9, 10 ve 11. sınıf için sarmal ve özel deneme sınavları oluşturun, YKS net hesabıyla sonucunuzu görün ve iki sütunlu PDF kitapçık çıktısını ücretsiz alın.',
        '/deneme',
        'Sarmal ve Özel Deneme Sınavı',
      ),
    '/soru-bankasi': () =>
      createMeta(
        'Dört Kademeli Ücretsiz Soru Bankası | BozkırEdu',
        'Kazanım, standart, yeni nesil ve derece düzeyindeki sorularla 9, 10 ve 11. sınıf konularını filtreleyip çözün; adım adım çözümlerle bilginizi hemen pekiştirin.',
        '/soru-bankasi',
        'Dört Kademeli Soru Bankası',
      ),
    '/hata-kutusu': () =>
      createMeta(
        'Akıllı Hata Kutusu ve Tekrar Defteri | BozkırEdu',
        'Yanlış ve boş bıraktığınız soruları otomatik kaydedin, hata nedenini etiketleyin ve FSRS aralıklı tekrar planıyla zayıf kazanımları kalıcı olarak kapatın.',
        '/hata-kutusu',
        'Akıllı Hata Kutusu',
      ),
    '/flashkartlar': () =>
      createMeta(
        'FSRS Aralıklı Tekrar Flashkartları | BozkırEdu',
        '9, 10 ve 11. sınıf tüm dersler için hazırlanan sınav odaklı flashkartları FSRS algoritmasıyla doğru zamanda tekrar edin ve bilgilerinizi uzun süre koruyun.',
        '/flashkartlar',
        'Aralıklı Tekrar Flashkartları',
      ),
    '/yazili': () =>
      createMeta(
        'Açık Uçlu Okul Yazılısı Pratiği | BozkırEdu',
        'Türkiye Yüzyılı Maarif Modeli ve MEB konularıyla uyumlu açık uçlu çalışma sorularını çözün, rubrikle kendi cevabınızı değerlendirin ve yazılıya hazırlanın.',
        '/yazili',
        'Açık Uçlu Yazılı Pratiği ve Provası',
      ),
    '/simulasyonlar': () =>
      createMeta(
        'Etkileşimli Fen ve Matematik Simülasyonları | BozkırEdu',
        'Trigonometri birim çember, eğik atış, Ohm devresi, Bohr atom modeli ve pH titrasyonu gibi etkileşimli SVG simülasyonlarıyla soyut kavramları görerek kavrayın.',
        '/simulasyonlar',
        'Etkileşimli Fen ve Matematik Simülasyonları',
      ),
    '/pomodoro': () =>
      createMeta(
        'Odaklanma Pomodoro Sayacı ve Ortam Sesleri | BozkırEdu',
        'Çevrimdışı çalışan Pomodoro zamanlayıcısı, yerel yağmur ve şömine ortam sesleriyle ders çalışma oturumlarınızı planlayın ve günlük odak sürenizi takip edin.',
        '/pomodoro',
        'Pomodoro Zamanlayıcısı ve Ortam Sesleri',
      ),
    '/yetenek-agaci': () =>
      createMeta(
        'Kazanım Yetenek Ağacı ve İlerleme Haritası | BozkırEdu',
        'Her dersin ünite ve kazanımlarını ön koşul sırasıyla izleyin; hata kutusu, test ve kart verilerinizle hangi konularda ustalaştığınızı tek ekranda görün.',
        '/yetenek-agaci',
        'Kazanım Yetenek Ağacı',
      ),
    '/topluluk': () =>
      createMeta(
        'Yerel Topluluk Soru Atölyesi ve Soru-Cevap | BozkırEdu',
        'Kendi özgün sorularınızı hazırlayıp doğrulayın, GitHub katkısı için dışa aktarın ve yerel soru-cevap panosunda çözüm paylaşımlarınızı tarayıcıda saklayın.',
        '/topluluk',
        'Yerel Topluluk Soru Atölyesi ve Soru-Cevap',
      ),
    '/duello': () =>
      createMeta(
        '1v1 Hız Düellosu ve Haftalık Sınav | BozkırEdu',
        'Paylaşılabilir kodla arkadaşlarınızla aynı 10 soruda yarışın veya hedef netli hayalet botlara karşı hızınızı test edip haftalık Türkiye denemesine katılın.',
        '/duello',
        '1v1 Hız Düellosu ve Haftalık Deneme',
      ),
    '/analiz': () =>
      createMeta(
        'Kazanım Röntgeni ve Performans Analizi | BozkırEdu',
        'Soru başına süre, şık değiştirme alışkanlığı ve kazanım bazlı doğruluk oranlarınızı inceleyip uyarlamalı zorluk önerisiyle çalışma stratejinizi güçlendirin.',
        '/analiz',
        'Kazanım Röntgeni ve Performans Analizi',
      ),
    '/yasal': () =>
      createMeta(
        'Yasal Uyarı, MEB Feragatnamesi ve KVKK | BozkırEdu',
        'BozkırEdu Dershane bağımsızlık ve MEB feragatnamesi, 6698 sayılı KVKK yerel veri gizliliği bildirimi, MIT ve CC BY-SA 4.0 açık kaynak lisans bilgileri.',
        '/yasal',
        'Yasal Uyarı, Gizlilik ve Açık Kaynak Lisansları',
      ),
    '/ayarlar': () =>
      createMeta(
        'Yerel Veri Yedekleme ve Tercih Ayarları | BozkırEdu',
        'Sınıf, alan, Pomodoro ve erişilebilirlik tercihlerinizi yönetin; tüm yerel IndexedDB çalışma verilerinizi tek tıkla JSON olarak yedekleyin ve geri yükleyin.',
        '/ayarlar',
        'Yerel Ayarlar ve Veri Yedekleme',
        { robots: 'noindex, follow' },
      ),
  };

  if (cleanPath in staticRoutes) {
    return staticRoutes[cleanPath]();
  }

  return createMeta(
    'Sayfa Bulunamadı | BozkırEdu Dershane',
    'Aradığınız sayfa bulunamadı. 9, 10 ve 11. sınıf Anadolu ve Fen Lisesi derslerine, deneme sınavlarına ve çalışma araçlarına ana sayfadan ulaşabilirsiniz.',
    cleanPath,
    'Sayfa Bulunamadı',
    { robots: 'noindex, follow' },
  );
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyDocumentMeta(meta: RouteMeta): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  upsertMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots);
  upsertCanonicalLink(meta.canonicalUrl);

  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMetaTag(
    'meta[property="og:description"]',
    'property',
    'og:description',
    meta.description,
  );
  upsertMetaTag(
    'meta[property="og:url"]',
    'property',
    'og:url',
    meta.canonicalUrl,
  );
  upsertMetaTag(
    'meta[property="og:image"]',
    'property',
    'og:image',
    SITE_OG_IMAGE,
  );
  upsertMetaTag(
    'meta[name="twitter:title"]',
    'name',
    'twitter:title',
    meta.title,
  );
  upsertMetaTag(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description,
  );
  upsertMetaTag(
    'meta[name="twitter:image"]',
    'name',
    'twitter:image',
    SITE_OG_IMAGE,
  );
}
