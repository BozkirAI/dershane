<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/bozkiredu-white.png" />
    <source media="(prefers-color-scheme: light)" srcset="./public/brand/bozkiredu-black.png" />
    <img alt="BozkırEdu" src="./public/brand/bozkiredu-black.png" width="320" />
  </picture>
</p>

<h3 align="center">BozkırEdu Dershane — 9, 10 ve 11. sınıf ücretsiz, çevrimdışı açık kaynak çalışma platformu</h3>

<p align="center">
  <strong>Canlı Site:</strong> <a href="https://dershane.bozkiredu.org">https://dershane.bozkiredu.org</a> ·
  <strong>Depo:</strong> <a href="https://github.com/bozkirai/dershane">github.com/bozkirai/dershane</a> ·
  <strong>Geliştirici:</strong> Deniz Çınar Güven (BozkırAI / BozkırEdu)
</p>

<p align="center">
  <img src="https://img.shields.io/badge/S%C4%B1n%C4%B1flar-9--11.%20S%C4%B1n%C4%B1f-000000?style=flat-square" alt="9-11. Sınıf" />
  <img src="https://img.shields.io/badge/Ders-29%20Ders-000000?style=flat-square" alt="29 Ders" />
  <img src="https://img.shields.io/badge/%C3%9Cnite-146%20%C3%9Cnite-000000?style=flat-square" alt="146 Ünite" />
  <img src="https://img.shields.io/badge/Soru-206%2B%20%26%20Sonsuz%20%C4%B0kiz-000000?style=flat-square" alt="206+ Soru ve Sonsuz İkiz" />
  <img src="https://img.shields.io/badge/Sim%C3%BClasyon-10%20SVG%20%2B%2018%20PhET-000000?style=flat-square" alt="10 SVG Simülasyon" />
  <img src="https://img.shields.io/badge/Tema-17%20Tema-000000?style=flat-square" alt="17 Tema" />
  <img src="https://img.shields.io/badge/PWA-%C3%87evrimd%C4%B1%C5%9F%C4%B1%20Yerel-000000?style=flat-square" alt="Çevrimdışı PWA" />
  <img src="https://img.shields.io/badge/Kod-MIT-000000?style=flat-square" alt="MIT Lisansı (Kod)" />
  <img src="https://img.shields.io/badge/%C4%B0%C3%A7erik-CC%20BY--SA%204.0-000000?style=flat-square" alt="CC BY-SA 4.0 (Özgün İçerik)" />
</p>

<p align="center">
  <img src="./docs/assets/demo.gif" alt="BozkırEdu Dershane canlı arayüz önizlemesi" width="840" />
</p>

> **Amaç:** Türkiye'deki 9, 10 ve 11. sınıf Anadolu ve Fen Lisesi öğrencilerinin okul yazılılarına ve erken YKS (TYT–AYT) temeline ücretsiz, reklamsız, sunucusuz ve internetsiz hazırlanabilmesini sağlamak.

BozkırEdu Dershane, tamamen tarayıcı üzerinde (`IndexedDB` + `localStorage`) çalışan açık kaynaklı bir çalışma ortamıdır. Giriş ekranında ad (soyad ve okul isteğe bağlı) ve sınıf seçerek profil açabilir ya da tek tıkla **Konuk** olarak devam edebilirsin. Her gün ilk girişte dünkü çalışmalarını özetleyen ve günlük hedef seçmeni sağlayan **Hoş geldin** ekranı karşılar (aynı gün ikinci kez çıkmaz). Tüm verilerin cihazında kalır; istediğin zaman Ayarlar'dan tek bir `.json` dosyasına yedekleyebilirsin.

---

## Öne Çıkan Özellikler

### Müfredat ve Çalışma Stüdyosu (9, 10 ve 11. Sınıf)
- **Türkiye Yüzyılı Maarif Modeli / MEB Konularıyla Uyumlu Bağımsız Çalışma İçeriği (2024–2027):** 9 ve 10. sınıflar **Türkiye Yüzyılı Maarif Modeli** (`maarif_2024`), 11. sınıflar **AYT alan müfredatı + 2026–2027 Maarif geçiş üniteleri** (Üstel/Logaritmik Fonksiyonlar, Çokgenler & Özel Dörtgenler, İki Değişkenli İstatistik, Bitkilerde Tepki ve Homeostazi) ile uyumlu özgün çalışma içeriği sunar (resmî MEB materyali veya MEB onaylı yayın değildir).
- **29 Ders, 146 Ünite, 184 Konu:** Özgün ve sade dille yazılmış konu özetleri, anlatımlar, kazanım listeleri, anahtar kavramlar ve çözümlü örnekler.
- **Okuma Stüdyosu:** Akış veya adım adım kart modu (`←`/`→`), `A- / A / A+` metin ölçeği, "Anladım" işareti, yer imi, kişisel konu notu ve `.md` Markdown dışa aktarma.
- **A–Z Kavram Sözlüğü & Yazılı Takvimi:** Türkçe `İ/i` ve `I/ı` duyarlı anlık sözlük araması ile yaklaşan yazılılar için geri sayım ve 3 gün kala uyarı bandı.

### Soru Bankası, Yazılı Provası, Sarmal Denemeler ve PDF Kitapçık
- **Özel Soru Seti Üreticisi:** `Sınıf → Ders → Ünite → Konu → Zorluk (Kazanım / Standart / Yeni Nesil / Derece)` filtresi ve **istenen soru sayısı (1–50)** seçimi; sabit havuz yetmezse parametrik ikizlerle otomatik tamamlama ve tek tık **PDF kitapçık** çıktısı.
- **Parametrik İkiz Soru Motoru (24 Şablon):** Matematik, Fizik ve Kimya'da deterministik (Mulberry32) şablonlarla sayıları, şıkları, çözümü ve SVG diyagramı yenilenen **sonsuz ikiz soru** üretimi.
- **Yazılı Öncesi Prova (40 dk · 100 Puan):** `1./2. Dönem 1./2. Yazılı` şablonlarıyla süreli açık uçlu sınav kâğıdı, model cevaplı adım adım rubrikle **100 üzerinden yazılı notu** ve yazdırılabilir A4 yazılı kâğıdı.
- **Sarmal & Özel Deneme Merkezi:** 10. sınıfta `%70 10. sınıf + %30 9. sınıf`, 11. sınıfta `%60 11. sınıf AYT + %40 TYT` sarmal denemeler, YKS `4Y 1D` net hesabı ve **iki sütunlu ÖSYM PDF kitapçığı + optik form + cevap anahtarı**.

### FSRS-5 Tekrar, Analiz, İsteğe Bağlı Ücretsiz BYOK AI & Simülasyonlar
- **FSRS-5 Akıllı Hata Kutusu & 3D Bilgi Kartları:** Yanlış ve boş sorular otomatik Hata Kutusu'na düşer; FSRS-5 unutma eğrisine göre tekrar planlanır. 3D çevrilebilir bilgi kartları `Space` ve `1–4` kısayollarıyla çalışır.
- **İsteğe Bağlı BYOK AI (OpenRouter `:free`, Gemini, OpenAI-uyumlu, Yerel Ollama):**
  - Ayarlar'da **OpenRouter `:free` otomatik filtre**, `openrouter/free` yönlendirici, `429` yedek model geçişi ve **özel mesaj canlı bağlantı test alanı**.
  - **Açık Uçlu Yazılı (`/yazili`):** Rubrik bazlı puanlama ve geri bildirim.
  - **Hata Kutusu (`/hata-kutusu`):** Yanlış şık çeldirici ve kavram yanılgısı analizi.
  - **Kazanım Röntgeni (`/analiz`):** Kişisel bilgi göndermeden yalnızca anonim istatistiklerle **3 günlük telafi planı**.
  - Anahtar girilmeden de her şey %100 çevrimdışı çalışır ve kopyalanabilir yapısal istem sunar.
- **10 Etkileşimli SVG Simülasyon + 18 PhET/GeoGebra:** Birim çember, parabol, eğik atış, Ohm devresi, vektör toplama, dalga, ideal gaz pistonu, Bohr atomu, pH titrasyon ve popülasyon ekolojisi doğrudan tarayıcıda çalışır.
- **Gerçek WAV Sesli Pomodoro, 60 sn Sprint, 1v1 Düello & 404 Yılan Oyunu:** `public/audio/` altında 9 adet 16-bit PCM `.wav` ortam/bildirim sesi, paylaşılabilir `DUEL-v1-...` meydan okuma kodları ve 404 sayfasında canvas **Snake (Yılan)** mola oyunu.

### 17 Tema, Güvenlik & Ultra-Düşük RAM Mimarisi
- **17 Hazır Tema (8 Açık · 9 Koyu):** **Saf Beyaz** ve **Saf Siyah (OLED)** dahil göz yormayan 15 kâğıt/gece paleti; tüm koyu temalarda tam kontrastlı SVG diyagram zemini.
- **Düşük Bellek & Hız:** 2-sınıf LRU önbelleği, `React.lazy` rota bölme (`~14.6 kB` gzip CSS, `~40.4 kB` gzip başlangıç JS), yerel `.woff2` fontlar, tam ekran logo dolum yükleyici ve **Animasyonsuz (Düşük RAM)** modu.
- **Güvenlik & Gizlilik:** `DOMParser` beyaz listeli SVG XSS temizleyici, BYOK HTTPS zorunluluğu ve `30 sn` zaman aşımı, `.json` yedekte otomatik API anahtarı maskeleme, `CSP`/`HSTS`/`X-Frame-Options` başlıkları (`public/_headers`, `vercel.json`) ve `npm run check:budget` CI kapısı.

---

## Kapsam Özeti

| Sınıf | Müfredat Modeli | Ders | Ünite | Konu | Çoktan Seçmeli | Açık Uçlu | Flashkart |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **9. Sınıf** | Türkiye Yüzyılı Maarif Modeli (`maarif_2024`) | 9 | 43 | 50 | 54 | 27 | 72 |
| **10. Sınıf** | Türkiye Yüzyılı Maarif Modeli (`maarif_2024`) | 10 | 52 | 74 | 80 | 30 | 80 |
| **11. Sınıf** | AYT + 2026–2027 Maarif Geçiş Üniteleri | 10 | 51 | 60 | 72 | 30 | 84 |
| **Toplam** | **Anadolu & Fen Lisesi** | **29** | **146** | **184** | **206 (+∞ ikiz)** | **87** | **236** |

---

## Teknoloji Yığını

- **Arayüz:** React 19, TypeScript (strict), React Router 7, saf CSS özel değişkenleri (17 tema)
- **Derleme, Test & CI:** Vite 6 (Rollup `manualChunks`), Vitest, React Testing Library, GitHub Actions CI + `check:budget`
- **Depolama:** Yerel `IndexedDB` (11 depo) + `localStorage` (prototip kirliliği korumalı) + `.json` tam yedekleme
- **Çevrimdışı & Dağıtım:** PWA Service Worker (`public/sw.js`), `manifest.webmanifest`, Cloudflare Pages (`https://dershane.bozkiredu.org`)

---

## Yerel Kurulum

```bash
# Depoyu klonla ve bağımlılıkları kur
git clone https://github.com/bozkirai/dershane.git
cd dershane
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Tip kontrolü, 63 test, üretim derlemesi ve bütçe kapısı
npm run typecheck
npm test
npm run build
npm run check:budget

# Gerçek WAV ses dosyalarını sıfırdan üretmek istersen
node scripts/generate-audio.mjs
```

---

## Proje Yapısı

```text
├── .github/workflows/ci.yml       # Typecheck, test, build ve performans bütçesi CI hattı
├── docs/assets/demo.gif           # Canlı arayüz önizleme GIF'i
├── public/
│   ├── audio/                     # 9 adet deterministik 16-bit PCM WAV ses dosyası
│   ├── brand/                     # Tema uyumlu şeffaf BozkırEdu logoları
│   ├── fonts/                     # Yerel WOFF2 Türkçe değişken fontlar (OFL)
│   ├── _headers & _redirects      # Cloudflare Pages güvenlik başlıkları ve SPA yönlendirme
│   ├── favicon.svg & og-image.png # Monogram ikon ve 1200×630 sosyal paylaşım görseli
│   ├── manifest.webmanifest       # Çevrimdışı PWA bildirimi
│   ├── robots.txt & sitemap.xml   # dershane.bozkiredu.org SEO dosyaları
│   └── sw.js                      # Ağ/önbellek Service Worker
├── scripts/
│   ├── check-budget.mjs           # Gzip bütçe, varlık ve kapsam doğrulayıcı
│   └── generate-audio.mjs         # Sıfır bağımlılıklı WAV ses sentezleyici
├── src/
│   ├── assets/svg/                # 23 yeniden kullanılabilir ders SVG diyagramı
│   ├── components/                # Günlük karşılama ekranı, hafif UI bileşenleri ve SVG ikonlar
│   ├── data/
│   │   ├── curriculum/            # 9, 10 ve 11. sınıf müfredat verileri + LRU yükleyici
│   │   ├── audioCatalog.ts        # Pomodoro & geri bildirim ses kataloğu
│   │   └── themes.ts              # 17 tema tanımı ve belge uygulayıcı
│   ├── engines/                   # FSRS-5, Hata Kutusu, Sarmal Deneme, PDF, BYOK AI, Pomodoro, Elo, Parametrik
│   ├── hooks/                     # Başsız React kancaları
│   ├── pages/                     # 21 sayfa (Landing, Kampüs, Sınavlar, Simülasyonlar, Yasal/KVKK, 404 Snake vb.)
│   ├── seo/                       # Dinamik başlık, canonical ve JSON-LD yardımcıları
│   ├── simulations/               # 10 yerleşik SVG simülasyon + 18 PhET/GeoGebra bağlantısı
│   ├── storage/                   # IndexedDB, localStorage ve JSON yedekleme katmanı
│   └── styles/                    # tokens.css, themes.css (17 tema), base.css, components.css
├── tests/                         # 63 Vitest birim, müfredat, güvenlik, SEO ve UI testi
├── CONTENT_LICENSE.md             # Özgün ders içerikleri & SVG diyagramlar lisansı (CC BY-SA 4.0)
├── LICENSE                        # Yazılım kaynak kodu lisansı (MIT)
└── vercel.json                    # Vercel güvenlik başlıkları ve SPA rewrite
```

---

## Yasal Uyarı, Gizlilik ve Çift Lisans

- **Resmî Kurum Bağımsızlığı (TR):** BozkırEdu Dershane, T.C. Millî Eğitim Bakanlığı (MEB) veya herhangi bir resmi kurum ile bağlantılı değildir; 5580 sayılı Kanun kapsamında ticari/özel öğretim kurumu (kurs/dershane) hizmeti sunmaz. Tamamen ücretsiz, açık kaynak ve bağımsız bir bireysel çalışma aracıdır. Ayrıntılar uygulamadaki `/yasal` sayfasında yer alır.
- **Independence Disclaimer (EN):** BozkırEdu Dershane is not affiliated with the Ministry of National Education (MEB) or any official authority, and does not operate as a licensed tutoring institution. It is a free, open-source, independent self-study tool.
- **Varsayılan Yerel Mod & Gizlilik (6698 KVKK):** Varsayılan modda 0 KB bulut yüklemesi vardır; veriler yalnızca cihazınızda (`IndexedDB` ve `localStorage`) saklanır. Sunucu, hesap, reklam ağı veya takip çerezi yoktur.
- **İsteğe Bağlı BYOK AI Uyarısı:** Varsayılan yerel modda 0 KB dış veri çıkışı vardır. Kullanıcı isteğe bağlı olarak kendi API anahtarıyla harici AI (OpenRouter/Gemini/OpenAI) özelliğini etkinleştirirse yazılan soru/metin doğrudan seçilen üçüncü taraf API sağlayıcısına iletilir (18 yaş altı kullanıcıların veli/öğretmen bilgisi dahilinde kullanması önerilir).
- **Harici Simülasyon Bağlantıları (PhET / GeoGebra):** Harici bağlantılar açıldığında ilgili üçüncü taraf sitenin gizlilik politikası geçerlidir.
- **Çift Lisans Yapısı:**
  - **Kaynak Kodu:** [`LICENSE`](./LICENSE) — MIT Lisansı
  - **Özgün Ders İçerikleri & SVG Diyagramlar:** [`CONTENT_LICENSE.md`](./CONTENT_LICENSE.md) — CC BY-SA 4.0 (ticari yayınevi veya telifli sınav soruları kopyalanmaz).
