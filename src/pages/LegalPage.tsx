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

      {/* 1. MEB / ÖSYM / MEBİ Non-Affiliation Disclaimer */}
      <section className="ds-panel stack-sm" aria-labelledby="meb-feragat-baslik">
        <div className="cluster-sm">
          <IconAlertTriangle size={18} />
          <h2 id="meb-feragat-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Resmî Kurum Bağımsızlık Bildirimi (MEB Feragatnamesi)
          </h2>
        </div>
        <p className="text-sm prose">
          <strong>BozkırEdu Dershane</strong>; Türkiye Cumhuriyeti Millî Eğitim Bakanlığı
          (MEB), Ölçme, Seçme ve Yerleştirme Merkezi (ÖSYM), Eğitim Bilişim Ağı (EBA), OGM
          Materyal veya MEBİ ile <strong>hiçbir resmî bağı, kurumsal ortaklığı, sponsorluğu
          veya temsili bulunmayan</strong> bağımsız ve gönüllü bir açık kaynak eğitim
          projesidir.
        </p>
        <p className="text-sm text-muted prose">
          9 ve 10. sınıflar için Türkiye Yüzyılı Maarif Modeli, 11. sınıflar için AYT
          temelli müfredat başlıkları yalnızca eğitim amaçlı referans çerçevesi olarak
          kullanılmıştır. Sitedeki tüm konu özetleri, anlatımlar, çoktan seçmeli sorular,
          parametrik soru şablonları, yazılı rubrikleri ve SVG simülasyonlar özgün olarak
          yazılmıştır; MEB veya ticari yayınevlerine ait telifli soru metinleri kopyalanmaz.
        </p>
      </section>

      {/* 2. KVKK & Zero-Server Local Privacy */}
      <section className="ds-panel stack-sm" aria-labelledby="kvkk-gizlilik-baslik">
        <div className="cluster-sm">
          <IconShield size={18} />
          <h2 id="kvkk-gizlilik-baslik" style={{ fontSize: 'var(--text-lg)' }}>
            Gizlilik ve 6698 Sayılı KVKK Bildirimi (%100 Yerel Veri)
          </h2>
        </div>
        <div className="ds-ledger">
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Sunucu, Hesap ve Çerez Yoktur</strong>
              <p className="text-xs text-muted prose">
                Uygulama statik olarak çalışır. Reklam ağı, üçüncü taraf takip çerezi,
                analitik pikseli veya kullanıcı verisi toplayan harici bir veritabanı yoktur.
              </p>
            </div>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Veriler Yalnızca Kendi Cihazında Saklanır</strong>
              <p className="text-xs text-muted prose">
                İsteğe bağlı girdiğin ad, soyad, okul bilgisi, soru geçmişi, hata kutusu,
                flashkart tekrarları ve Pomodoro kayıtları yalnızca kendi tarayıcının{' '}
                <code>localStorage</code> ve <code>IndexedDB</code> deposunda tutulur.
              </p>
            </div>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">BYOK Yapay Zekâ İsteğe Bağlıdır</strong>
              <p className="text-xs text-muted prose">
                Açık uçlu yazılı değerlendirmesi için Ayarlar’dan kendi API anahtarını
                (Gemini, OpenAI-uyumlu veya yerel Ollama) girersen, yalnızca değerlendirme
                isteklerin doğrudan tarayıcından seçtiğin sağlayıcıya gönderilir. BozkırEdu
                sunucuları bu anahtarı veya metni asla görmez.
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
            Açık Kaynak Lisansları ve Atıflar
          </h2>
        </div>
        <div className="ds-ledger">
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Kaynak Kod — MIT Lisansı</strong>
              <p className="text-xs text-muted">
                BozkırEdu Dershane kaynak kodu MIT Lisansı altında özgürce incelenebilir,
                kopyalanabilir ve geliştirilebilir.
              </p>
            </div>
            <span className="ds-course-code">MIT</span>
          </div>
          <div className="ds-ledger-row">
            <div className="stack-xs">
              <strong className="text-sm">Özgün Ders İçerikleri &amp; SVG Diyagramlar</strong>
              <p className="text-xs text-muted">
                Konu özetleri, flashkartlar, sorular ve vektör çizimler atıf ve aynı lisansla
                paylaşım koşuluyla sunulur.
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
                GeoGebra bağlantıları ilgili kurumların kendi sayfalarına yönlendirir.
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
            href="https://github.com/bozkirai"
            target="_blank"
            rel="noopener noreferrer"
            className="ds-btn ds-btn--primary ds-btn--sm"
          >
            <span>GitHub / BozkırAI</span>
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
