import { Link } from 'react-router-dom';
import {
  Badge,
  IconAlertTriangle,
  IconArrowLeft,
  IconArrowUpRight,
  IconBookOpen,
  IconSettings,
  IconShield,
} from '../components/ui';
import { useStorage } from '../hooks/useStorage';
import { usePageSeo } from '../seo';

export function LegalPage() {
  usePageSeo('/yasal');
  const { preferences } = useStorage();

  return (
    <article
      className="stack-lg ds-panel-enter"
      style={{ maxWidth: '52rem', marginInline: 'auto', paddingBlock: 'var(--space-4)' }}
    >
      <header className="stack-sm">
        <div className="cluster-sm">
          <Badge tone="neutral" icon={<IconShield size={13} />}>
            Bağımsız Açık Kaynak Proje
          </Badge>
          <span className="ds-course-code">dershane.bozkiredu.org</span>
        </div>
        <h1>
          <span className="ds-brand-light">Yasal Uyarı, </span>
          <span className="ds-brand-emphasis">Gizlilik ve Lisanslar</span>
        </h1>
        <p className="text-sm text-muted prose">
          BozkırEdu Dershane’nin resmî kurumlarla bağımsızlık durumu, 6698 sayılı KVKK
          kapsamında yerel veri işleme yaklaşımı, telif politikası ve açık kaynak atıfları.
        </p>
      </header>

      {/* 1. MEB / 5580 Non-Affiliation Disclaimer (TR & EN) */}
      <section className="ds-panel stack-sm" aria-labelledby="meb-feragat-baslik">
        <div className="cluster-sm">
          <IconAlertTriangle size={18} />
          <h2 id="meb-feragat-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Resmî Kurum Bağımsızlık Bildirimi (5580 Sayılı Kanun &amp; MEB Şerhi)
          </h2>
        </div>
        <p className="text-sm prose">
          <strong>BozkırEdu Dershane</strong>, T.C. Millî Eğitim Bakanlığı (MEB) veya
          herhangi bir resmi kurum ile bağlantılı değildir; 5580 sayılı Kanun kapsamında
          ticari/özel öğretim kurumu (kurs/dershane) hizmeti sunmaz. Tamamen ücretsiz,
          açık kaynak ve bağımsız bir bireysel çalışma aracıdır.
        </p>
        <p className="text-sm text-muted prose" lang="en">
          BozkırEdu Dershane is not affiliated with the Ministry of National Education
          (MEB) or any official authority, and does not operate as a licensed tutoring
          institution. It is a free, open-source, independent self-study tool.
        </p>
        <p className="text-sm text-muted prose">
          Platformdaki tüm ders içerikleri Türkiye Yüzyılı Maarif Modeli / MEB konularıyla
          uyumlu bağımsız çalışma içeriği olarak özgün biçimde hazırlanmıştır; resmî MEB
          materyali veya MEB onaylı yayın değildir. Uygulama üzerinden üretilen deneme,
          yazılı provası ve PDF kitapçıklar yalnızca çalışma denemesi ve pratik çıktısı
          niteliğindedir; resmî sınav, sertifika veya diploma yerine geçmez.
        </p>
      </section>

      {/* 2. KVKK & Zero-Server Local Privacy */}
      <section className="ds-panel stack-sm" aria-labelledby="kvkk-gizlilik-baslik">
        <div className="cluster-sm">
          <IconShield size={18} />
          <h2 id="kvkk-gizlilik-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Gizlilik ve 6698 Sayılı KVKK Bildirimi (0 KB Bulut Yüklemesi)
          </h2>
        </div>
        <div className="ds-ledger">
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Varsayılan Yerel Mod (0 KB Bulut Yüklemesi)</strong>
              <p className="text-xs text-muted prose">
                Varsayılan modda 0 KB bulut yüklemesi vardır; veriler yalnızca cihazınızda (
                <code>IndexedDB</code> ve <code>localStorage</code>) saklanır. Reklam ağı,
                üçüncü taraf takip çerezi, analitik pikseli veya harici veritabanı yoktur.
              </p>
            </div>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">BYOK Yapay Zekâ ve Harici Bağlantılar Uyarısı</strong>
              <p className="text-xs text-muted prose">
                Varsayılan yerel modda 0 KB dış veri çıkışı vardır; veriler yalnızca
                cihazınızda (IndexedDB) saklanır. İsteğe bağlı harici bağlantılar
                (PhET/GeoGebra) açıldığında ilgili üçüncü taraf sitenin gizlilik politikası
                geçerlidir. İsteğe bağlı BYOK AI (OpenRouter / Gemini / OpenAI)
                etkinleştirilirse — 18 yaş altı öğrencilerde veli bilgisi dahilinde —
                yalnızca yazılan metin seçilen API sağlayıcısına iletilir.
              </p>
            </div>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Harici Bağlantılar ve Gömülü Simülasyonlar</strong>
              <p className="text-xs text-muted prose">
                PhET Colorado veya GeoGebra gibi harici bağlantılar açıldığında ilgili üçüncü
                taraf sitenin gizlilik politikası geçerlidir.
              </p>
            </div>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Tam Silme ve Taşınabilirlik Hakkı</strong>
              <p className="text-xs text-muted prose">
                Ayarlar sayfasından tüm yerel verilerini tek tıkla <code>.json</code> olarak
                indirebilir veya kalıcı olarak silebilirsin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Source Licenses & Attributions */}
      <section className="ds-panel stack-sm" aria-labelledby="lisans-baslik">
        <div className="cluster-sm">
          <IconBookOpen size={18} />
          <h2 id="lisans-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Çift Lisans Yapısı ve Açık Kaynak Atıfları
          </h2>
        </div>
        <div className="ds-ledger">
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Kaynak Kodu — MIT Lisansı (LICENSE)</strong>
              <p className="text-xs text-muted">
                BozkırEdu Dershane uygulama kaynak kodu (TypeScript, React, CSS, motorlar)
                yalnızca <code>LICENSE</code> dosyasında yer alan MIT Lisansı kapsamındadır.
              </p>
            </div>
            <span className="ds-course-code">MIT</span>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">
                Özgün Ders İçerikleri &amp; SVG Diyagramlar — CC BY-SA 4.0 (CONTENT_LICENSE.md)
              </strong>
              <p className="text-xs text-muted">
                Kod lisansı: MIT · Özgün ders içeriği lisansı: CC BY-SA 4.0 (yalnızca
                BozkırEdu ekibi tarafından üretilen özgün içerikler için geçerlidir; MEB,
                ÖSYM veya yayınevlerine ait telifli soru/metin/görsel barındırmaz).
              </p>
            </div>
            <span className="ds-course-code">CC BY-SA 4.0</span>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Yazı Tipleri (Çevrimdışı Yerel Barındırma)</strong>
              <p className="text-xs text-muted">
                Bricolage Grotesque, Atkinson Hyperlegible Next ve JetBrains Mono — SIL Open
                Font License 1.1.
              </p>
            </div>
            <span className="ds-course-code">OFL 1.1</span>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Harici Simülasyon Bağlantıları</strong>
              <p className="text-xs text-muted">
                PhET Interactive Simulations (University of Colorado Boulder, CC BY 4.0) ve
                GeoGebra bağlantıları ilgili kurumların kendi sayfalarına yönlendirir;
                harici bağlantılar açıldığında ilgili üçüncü taraf sitenin gizlilik
                politikası geçerlidir.
              </p>
            </div>
            <span className="ds-course-code">CC BY 4.0</span>
          </div>
        </div>
      </section>

      {/* 4. Takedown / Corrections Contact */}
      <section className="ds-panel stack-sm" aria-labelledby="bildirim-baslik">
        <h2 id="bildirim-baslik" style={{ fontSize: 'var(--text-lg)' }}>
          Hatalı Soru veya Telif Bildirimi
        </h2>
        <p className="text-sm text-muted prose">
          Bir soruda bilimsel hata, müfredat uyumsuzluğu veya telif hakkı ihlali
          düşünüyorsan açık kaynak depomuz üzerinden bildirim oluşturabilirsin; bildirilen
          içerikler hızla incelenip düzeltilir veya kaldırılır.
        </p>
        <div className="cluster-sm">
          <a
            href="https://github.com/BozkirAI/dershane"
            target="_blank"
            rel="noopener noreferrer"
            className="ds-btn ds-btn--primary ds-btn--sm"
          >
            <span>GitHub / BozkırAI/dershane</span>
            <IconArrowUpRight size={14} />
          </a>
          <Link to="/ayarlar" className="ds-btn ds-btn--secondary ds-btn--sm">
            <IconSettings size={14} />
            <span>Veri ve Yedek Ayarları</span>
          </Link>
          <Link to="/" className="ds-btn ds-btn--ghost ds-btn--sm">
            <IconArrowLeft size={14} />
            <span>{preferences.profile.onboarded ? 'Kampüse Dön' : 'Ana Sayfaya Dön'}</span>
          </Link>
        </div>
      </section>
    </article>
  );
}

export default LegalPage;
