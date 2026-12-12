import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Cografya: SubjectCurriculum = {
  id: 'cografya',
  name: 'Coğrafya',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'esit_agirlik',
  description:
    '11. sınıf Coğrafya müfredatı: doğal sistemler (biyoçeşitlilik, ekosistemler, madde döngüleri), beşerî sistemler (nüfus politikaları, şehirler, Türkiye ekonomisi), küresel ortam ve çevre-toplum.',
  units: [
    {
      id: 'cog11-u1',
      title: 'Doğal Sistemler: Ekosistem ve Madde Döngüleri',
      order: 1,
      topics: [
        {
          id: 'cog11-u1-t1',
          unitId: 'cog11-u1',
          title: 'Biyoçeşitlilik, Ekosistemlerin İşleyişi, Enerji Akışı ve Madde Döngüleri',
          kazanimlar: [
            '11.1.1. Biyoçeşitliliğin oluşumu ve yeryüzündeki dağılışını etkileyen faktörleri açıklar.',
            '11.1.2. Ekosistemin canlı ve cansız unsurlarını, enerji akışını ve karbon-azot-su döngülerini inceler.',
            '11.1.3. Su ekosistemlerinin (okyanus, deniz, akarsu, göl, sulak alan) işleyişini açıklar.',
          ],
          ozet:
            'Biyoçeşitlilik sıcaklık ve yağışın yüksek olduğu tropikal yağmur ormanlarında en fazladır. Besin piramidinde bir üst basamağa enerjinin yalnızca yaklaşık %10 kadarı aktarılır.',
          konuAnlatimi:
            'Bir bölgedeki gen, tür ve ekosistem çeşitliliğinin toplamına biyoçeşitlilik denir. Biyoçeşitliliği fiziki faktörler (iklim, yer şekilleri, toprak, su), paleocoğrafya (kıtaların kayması ve iklim değişiklikleri) ve biyolojik faktörler (insan ve diğer canlılar) belirler. Benzer bitki ve hayvan topluluklarını barındıran geniş yaşam kuşaklarına biyom denir. Karasal biyomlar arasında tür çeşitliliği en zengin olan tropikal yağmur ormanları biyomu, en fakir olanlar ise çöl ve kutup biyomlarıdır.\n\nEkosistemde enerji akışı üreticilerden tüketicilere doğru tek yönlüdür ve her trofik basamakta enerjinin ortalama %10 kadarı bir üst basamağa geçer (%10 yasası); kalanı ısı ve yaşam faaliyetlerinde harcanır. Buna karşılık karbon, azot, oksijen ve su doğada sürekli döngü hâlindedir. Karbon, fotosentezle ve deniz canlılarının kabuk oluşumuyla tüketilir; solunum, yanma, fosil yakıt kullanımı ve volkanizmayla atmosfere geri döner. Havadaki serbest azot (%78) doğrudan kullanılamaz; şimşek-yıldırım olayları ve baklagil köklerindeki azot bağlayıcı bakterilerle nitrata dönüşerek bitkilerce alınır.\n\nSu ekosistemlerinde okyanusların güneş ışığını alan ilk 200 metrelik üst katmanı ile akarsu ağızları (haliç ve deltalar) plankton zenginliği nedeniyle biyoçeşitliliğin en yoğun olduğu alanlardır.',
          anahtarKavramlar: [
            {
              term: 'Biyom',
              definition:
                'Benzer iklim koşullarına ve benzer bitki-hayvan topluluklarına sahip geniş ekosistem kuşağıdır.',
            },
            {
              term: 'Enerji Akışı (%10 Yasası)',
              definition:
                'Besin zincirinde bir basamaktan üst basamağa enerjinin yaklaşık yüzde onunun aktarılması ve geri kalanının ısı olarak kaybolmasıdır.',
            },
            {
              term: 'Azot Fiksasyonu',
              definition:
                'Atmosferdeki serbest azotun bakteriler veya yıldırım aracılığıyla bitkilerin alabileceği azotlu bileşiklere dönüştürülmesidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Besin piramidinin üretici basamağında 10.000 kcal enerji bulunuyorsa üçüncü tüketici (dördüncü trofik düzey) basamağa yaklaşık kaç kcal enerji ulaşır?',
              cozum:
                'Her basamakta enerjinin %10 kadarı aktarılır: Üretici 10.000 -> Birincil tüketici 1.000 -> İkincil tüketici 100 -> Üçüncül tüketici 10 kcal.',
            },
          ],
        },
      ],
    },
    {
      id: 'cog11-u2',
      title: 'Beşerî Sistemler ve Türkiye Ekonomisi',
      order: 2,
      topics: [
        {
          id: 'cog11-u2-t1',
          unitId: 'cog11-u2',
          title: 'Nüfus Politikaları, Şehirlerin Fonksiyonları ve Türkiye Ekonomisi',
          kazanimlar: [
            '11.2.1. Ülkelerin ve Türkiyenin tarihsel süreçteki nüfus politikalarını karşılaştırır.',
            '11.2.2. Şehirlerin küresel, bölgesel ve yerel etki alanlarını fonksiyonlarına göre sınıflandırır.',
            '11.2.3. Üretim, dağıtım, tüketim ilişkilerini ile Türkiyenin tarım, hayvancılık, maden, enerji ve sanayi yapısını analiz eder.',
          ],
          ozet:
            'Nüfus artış hızı çok düşük gelişmiş ülkeler (Japonya, Avrupa) nüfus artışını teşvik ederken, yüksek artışlı gelişmekte olan ülkeler (Hindistan) azaltıcı politikalar izler.',
          konuAnlatimi:
            'Ülkeler ekonomik ve demografik yapılarına göre üç tür nüfus politikası uygular: nüfus artış hızını azaltmaya yönelik (Hindistan, geçmişte Çin), artırmaya yönelik (Japonya, Fransa, Rusya gibi yaşlanan ülkeler) ve nüfusun niteliğini iyileştirmeye yönelik politikalar. Türkiyede 1923-1965 arasında savaş kayıplarını telafi etmek için nüfusu artırıcı politika, 1965-2005 arasında kalkınma hızını korumak için azaltıcı (aile planlaması) politika, 2005 sonrasında ise doğurganlık hızının düşmesiyle yeniden artırıcı ve niteliği geliştirici politika benimsenmiştir.\n\nŞehirler baskın ekonomik işlevlerine göre sınıflandırılır: finans ve ticaret (New York, Londra, Tokyo, İstanbul), sanayi (Essen, Detroit, Kocaeli), idari (Ankara, Washington, Brüksel), dinî (Mekke, Kudüs, Roma), maden (Zonguldak, Batman, Essen), üniversite (Oxford, Eskişehir). Küresel etki alanına sahip şehirlerde alınan kararlar tüm dünya ekonomisini etkiler.\n\nTürkiye ekonomisinde 1923 İzmir İktisat Kongresiyle millî ekonomi hedeflenmiş, 1930larda devletçilikle sanayileşme hızlanmıştır. Günümüzde millî gelirde en büyük pay hizmetler sektörüne, ardından sanayi ve tarıma aittir. Türkiye dünya bor rezervlerinin yaklaşık %73 kadarına sahiptir; bunun yanında krom, bakır, demir, mermer ve feldspat önemli yer altı kaynaklarıdır. GAP, DAP, DOKAP ve KOP gibi bölgesel kalkınma projeleri bölgeler arası gelişmişlik farklarını azaltmayı hedefler.',
          anahtarKavramlar: [
            {
              term: 'Sakin Şehir (Cittaslow)',
              definition:
                'Yerel kimliğini, doğasını ve geleneksel yaşam hızını koruyan 50 bin altı nüfuslu kentler ağıdır (Türkiyede ilk: Seferihisar).',
            },
            {
              term: 'İntansif (Modern) Tarım',
              definition:
                'Sulama, gübreleme, kaliteli tohum ve makineleşmeyle birim alandan yüksek verim alınan tarım yöntemidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Türkiyede 1965 yılında yürürlüğe giren Nüfus Planlaması Kanunu hangi politika değişimini gösterir?',
              cozum:
                '1923-1965 arasındaki nüfus artışını teşvik eden dönemden nüfus artış hızını dengeleyen/azaltan döneme geçildiğini gösterir.',
            },
          ],
        },
      ],
    },
    {
      id: 'cog11-u3',
      title: 'Küresel Ortam: Bölgeler ve Ülkeler',
      order: 3,
      topics: [
        {
          id: 'cog11-u3-t1',
          unitId: 'cog11-u3',
          title: 'İlk Kültür Merkezleri, Türk Kültürü, Küresel Ticaret ve Örgütler',
          kazanimlar: [
            '11.3.1. Mezopotamya, Mısır, Hint, Çin, Akdeniz, İnka, Maya ve Aztek uygarlıklarının kuruluş koşullarını açıklar.',
            '11.3.2. Türk kültürünün ocağı Orta Asyadan yayılışını ve kültürel simgelerini tanır.',
            '11.3.3. Küresel ticaret, uluslararası turizm ve küresel-bölgesel örgütlerin (BM, NATO, AB, OECD, OPEC, KEİ, İİT) görevlerini ayırt eder.',
          ],
          ozet:
            'İlk medeniyetlerin çoğu ılıman iklim ve verimli akarsu vadilerinde (Fırat-Dicle, Nil, İndus, Sarıırmak) kurulmuştur; yalnızca İnka medeniyeti yüksek And Dağlarında gelişmiştir.',
          konuAnlatimi:
            'Mezopotamya (Fırat ve Dicle), Mısır (Nil), Hint (İndus ve Ganj) ve Çin (Sarıırmak ve Gökırmak) medeniyetleri verimli alüvyal ovalar, su kaynakları ve elverişli iklim sayesinde orta kuşak ile subtropikal kuşakta doğmuştur. Ekvatora yakın bölgelerde yer alan İnka uygarlığı ise yüksek sıcaklık ve nemden kaçınmak için And Dağlarının yüksek kesimlerine yerleşmiştir. Türk kültürünün ocağı Orta Asyadır; bozkır iklimi göçebe hayvancılığı, çadır (otağ), at, halı-kilim ve demircilik kültürünü şekillendirmiş, göçlerle Anadoluda yerleşik tarım ve İslam kültürüyle sentezlenmiştir.\n\nKüresel ticarette ham madde üretim alanları, yüksek teknolojili sanayi bölgeleri (Batı Avrupa, Kuzey Amerika, Doğu Asya) ve geniş pazar alanları sürekli etkileşim hâlindedir. Uluslararası örgütler amaçlarına göre ayrılır: küresel siyasi (BM, İİT), askerî (NATO), küresel ekonomik (IMF, Dünya Bankası, OECD, OPEC, G20), bölgesel ekonomik-siyasi (Avrupa Birliği, Karadeniz Ekonomik İşbirliği - KEİ, NAFTA/USMCA) ve çevre örgütü (Greenpeace).',
          anahtarKavramlar: [
            {
              term: 'OPEC',
              definition:
                'Petrol İhraç Eden Ülkeler Örgütüdür; petrol üretim kotaları ve fiyat istikrarı üzerinde etkilidir.',
            },
            {
              term: 'KEİ (Karadeniz Ekonomik İşbirliği)',
              definition:
                '1992 yılında Türkiyenin öncülüğünde İstanbulda kurulan bölgesel ekonomik iş birliği örgütüdür.',
            },
          ],
          ornekler: [
            {
              soru: 'BM Güvenlik Konseyinde veto hakkına sahip 5 daimî üye (FIRÇA) hangi ülkelerdir?',
              cozum:
                'Fransa, İngiltere, Rusya, Çin ve ABD (Amerika Birleşik Devletleri).',
            },
          ],
        },
      ],
    },
    {
      id: 'cog11-u4',
      title: 'Çevre ve Toplum',
      order: 4,
      topics: [
        {
          id: 'cog11-u4-t1',
          unitId: 'cog11-u4',
          title: 'Çevre Sorunları, Doğal Kaynak Kullanımı ve Sürdürülebilir Kalkınma',
          kazanimlar: [
            '11.4.1. Hava, su, toprak, ses ve radyoaktif kirlilik ile küresel ısınmanın neden ve sonuçlarını analiz eder.',
            '11.4.2. Yenilenebilir enerji, geri dönüşüm ve sürdürülebilir kalkınma uygulamalarını değerlendirir.',
          ],
          ozet:
            'Sürdürülebilir kalkınma, bugünün kaynak ihtiyaçlarını karşılarken gelecek kuşakların doğal kaynaklardan yararlanma hakkını tehlikeye atmama ilkesidir.',
          konuAnlatimi:
            'Sanayileşme, hızlı nüfus artışı ve plansız kentleşme hava kirliliği, asit yağmurları, ozon seyrelmesi, tatlı su kaynaklarının kirlenmesi ve erozyon gibi çevre sorunlarını büyütmüştür. Fosil yakıtların (kömür, petrol, doğal gaz) aşırı tüketimi atmosferdeki CO2 ve metan gibi sera gazlarını artırarak küresel iklim değişikliğine yol açmaktadır. Madencilik faaliyetleri, nükleer santral kazaları (Çernobil, Fukuşima) ve sulak alanların kurutulması (Aral Gölü örneği) doğal ekosistemlerde uzun vadeli tahribat oluşturur.\n\nÇözüm için fosil yakıtlar yerine güneş, rüzgâr, jeotermal ve biyokütle gibi yenilenebilir kaynaklara geçiş, atıkların kaynağında ayrıştırılarak geri dönüştürülmesi ve uluslararası çevre sözleşmelerine (Kyoto Protokolü, Paris İklim Anlaşması, Ramsar Sulak Alanlar Sözleşmesi) uyum büyük önem taşır.',
          anahtarKavramlar: [
            {
              term: 'Ramsar Sözleşmesi',
              definition:
                'Özellikle su kuşlarının yaşam alanı olan sulak alanların korunmasını amaçlayan uluslararası sözleşmedir.',
            },
            {
              term: 'Karbon Ayak İzi',
              definition:
                'Bireylerin veya kurumların faaliyetleri sonucu atmosfere salınan toplam sera gazı miktarının CO2 eşdeğeri cinsinden ölçüsüdür.',
            },
          ],
          ornekler: [
            {
              soru: 'Sera gazı salınımını azaltarak küresel sıcaklık artışını sınırlandırmayı hedefleyen iki uluslararası anlaşma hangileridir?',
              cozum:
                'Kyoto Protokolü (1997) ve Paris İklim Anlaşması (2015).',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'cog11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u1',
      topicId: 'cog11-u1-t1',
      kazanimCode: '11.1.2',
      difficulty: 'kazanim',
      stem: 'Aşağıdaki olaylardan hangisi doğadaki karbon döngüsünde atmosferdeki karbondioksit (CO2) miktarının azalmasına (tüketilmesine) neden olur?',
      options: [
        { key: 'A', text: 'Fosil yakıtların termik santrallerde yakılması' },
        { key: 'B', text: 'Canlıların hücresel solunum yapması' },
        { key: 'C', text: 'Orman yangınları ve volkanik patlamalar' },
        { key: 'D', text: 'Yeşil bitkilerin fotosentez yapması ve deniz canlılarının kabuk oluşturması' },
        { key: 'E', text: 'Ayrıştırıcıların ölü organizmaları parçalaması' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Solunum, yanma, çürüme ve volkanizma atmosfere CO2 verir.',
        'Fotosentez, karbonatlı kayaç oluşumu ve deniz canlılarının CaCO3 yapılı kabuk üretimi ise karbonu tutarak atmosferdeki CO2 miktarını azaltır.',
      ],
      hint: 'Karbonun atmosfere salındığı değil, bağlandığı süreçleri seç.',
      tags: ['karbon-dongusu', 'ekosistem'],
      source: 'core',
    },
    {
      id: 'cog11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u1',
      topicId: 'cog11-u1-t1',
      kazanimCode: '11.1.2',
      difficulty: 'standart',
      stem: 'Aşağıdaki enerji piramidinde üretici basamakta 50.000 kcal enerji bulunmaktadır. %10 yasasına göre ikincil tüketici basamağına aktarılan enerji miktarı kaç kcal olur?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 155"><polygon points="125,15 35,140 215,140" fill="#ecfdf5" stroke="#15803d" stroke-width="1.8"/><line x1="65" y1="98" x2="185" y2="98" stroke="#15803d" stroke-width="1.3"/><line x1="90" y1="63" x2="160" y2="63" stroke="#15803d" stroke-width="1.3"/><line x1="108" y1="38" x2="142" y2="38" stroke="#15803d" stroke-width="1.3"/><text x="68" y="124" font-size="11" fill="#0f172a">Üreticiler (50.000 kcal)</text><text x="82" y="85" font-size="10" fill="#0f172a">Birincil Tüketiciler</text><text x="95" y="54" font-size="10" fill="#dc2626">İkincil Tüketiciler (?)</text></svg>',
      options: [
        { key: 'A', text: '50' },
        { key: 'B', text: '500' },
        { key: 'C', text: '5.000' },
        { key: 'D', text: '10.000' },
        { key: 'E', text: '25.000' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Üreticilerden birincil tüketicilere %10 aktarılır: 50.000 · 0,1 = 5.000 kcal.',
        'Birincil tüketicilerden ikincil tüketicilere tekrar %10 aktarılır: 5.000 · 0,1 = 500 kcal bulunur.',
      ],
      hint: 'Her üst basamakta bir sıfır silerek ilerle.',
      tags: ['enerji-akisi', 'besin-piramidi'],
      source: 'core',
    },
    {
      id: 'cog11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u2',
      topicId: 'cog11-u2-t1',
      kazanimCode: '11.2.1',
      difficulty: 'standart',
      stem: 'Yaşlı nüfus oranının hızla yükseldiği, çalışma çağındaki nüfusun azaldığı ve doğum oranının yenilenme düzeyinin altına düştüğü bir ülkenin (örneğin Japonya) uyguladığı nüfus politikası aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Nüfus artış hızını azaltıcı aile planlaması politikası' },
        { key: 'B', text: 'Nüfus artış hızını teşvik edici (doğum yardımı, kreş ve vergi indirimi) politikalar' },
        { key: 'C', text: 'Yurt dışına iş gücü göçünü özendiren politika' },
        { key: 'D', text: 'Evlilik yaşını yükselten sınırlayıcı politika' },
        { key: 'E', text: 'Kırsal alandan kente göçü tamamen durduran politika' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Japonya ve pek çok Avrupa ülkesi dinamik iş gücünü kaybetmemek için doğum teşviki, ücretli ebeveyn izni ve çocuk yardımı gibi artırıcı nüfus politikaları uygular.',
      ],
      hint: 'Yaşlanan bir ülke gelecekte çalışacak genç nüfus bulmakta zorlanır.',
      tags: ['nufus-politikalari'],
      source: 'core',
    },
    {
      id: 'cog11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u2',
      topicId: 'cog11-u2-t1',
      kazanimCode: '11.2.3',
      difficulty: 'yeni_nesil',
      stem: 'Türkiyede GAP (Güneydoğu Anadolu Projesi) kapsamında sulama kanallarının hizmete girmesiyle birlikte Şanlıurfa ve çevresinde pamuk, mısır ve sebze üretiminde belirgin artış yaşanmış, nadas alanları daralmıştır. Bu değişim aşağıdaki tarım kavramlarından hangisiyle doğrudan ilgilidir?',
      options: [
        { key: 'A', text: 'Ekstansif tarımdan intansif (modern) tarıma geçiş' },
        { key: 'B', text: 'Plantasyon tarımının tamamen terk edilmesi' },
        { key: 'C', text: 'Mera hayvancılığının sanayi önüne geçmesi' },
        { key: 'D', text: 'Kuru tarım alanlarının genişlemesi' },
        { key: 'E', text: 'Tarımda iklime bağımlılığın artması' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Sulama olanaklarının artmasıyla toprağı boş bırakma (nadas) ihtiyacı azalır, yılda birden fazla ürün alınabilir ve birim alandan yüksek verim sağlayan intansif tarıma geçilir.',
      ],
      hint: 'Sulama, nadası azaltıp verimi yükseltir.',
      tags: ['turkiye-ekonomisi', 'tarim', 'gap'],
      source: 'core',
    },
    {
      id: 'cog11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u3',
      topicId: 'cog11-u3-t1',
      kazanimCode: '11.3.3',
      difficulty: 'yeni_nesil',
      stem: 'Aşağıdaki uluslararası örgütlerden hangisi askerî savunma ittifakı olarak kurulmuştur ve Türkiye bu örgütün 1952 yılından beri üyesidir?',
      options: [
        { key: 'A', text: 'OPEC' },
        { key: 'B', text: 'NATO' },
        { key: 'C', text: 'KEİ' },
        { key: 'D', text: 'OECD' },
        { key: 'E', text: 'İİT' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Kuzey Atlantik Antlaşması Örgütü (NATO) 1949 yılında askerî savunma amacıyla kurulmuş, Türkiye Kore Savaşının ardından 1952 yılında üye olmuştur.',
      ],
      hint: 'Kuzey Atlantik savunma paktını hatırla.',
      tags: ['uluslararasi-orgutler', 'nato'],
      source: 'core',
    },
    {
      id: 'cog11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u3',
      topicId: 'cog11-u3-t1',
      kazanimCode: '11.3.1',
      difficulty: 'derece',
      stem: 'İlk çağ medeniyetlerinden Mezopotamya, Mısır, Hint ve Çin uygarlıkları verimli akarsu ovalarında alçak rakımlarda kurulurken, Güney Amerikadaki İnka uygarlığı yerleşim merkezlerini And Dağlarının 3000 metreyi aşan yüksek kesimlerinde kurmuştur. İnkaların yüksek kesimleri tercih etmesinin temel coğrafi nedeni nedir?',
      options: [
        { key: 'A', text: 'Bölgenin kutup dairesine çok yakın olması' },
        { key: 'B', text: 'Ekvatora yakın konumda alçak yerlerin aşırı sıcak, nemli ve yoğun bitki örtüsüyle kaplı olması' },
        { key: 'C', text: 'And Dağlarında akarsu ve yağışın tamamen yok denecek kadar az olması' },
        { key: 'D', text: 'Büyük Okyanus kıyılarında hiç maden bulunmaması' },
        { key: 'E', text: 'Tarımsal üretimin yalnızca buzulların kenarında yapılabilmesi' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Ekvatoral kuşakta deniz seviyesine yakın yerler yüksek sıcaklık, aşırı nem ve gür Amazon ormanları nedeniyle yerleşmeye elverişsizdir.',
        'Yükseldikçe sıcaklık azaldığından And Dağlarının yüksek platoları daha serin, yaşanabilir ve savunmaya elverişli koşullar sunmuştur.',
      ],
      hint: 'Ekvatora yakın enlemlerde yükselti arttıkça iklim daha yaşanabilir hâle gelir.',
      tags: ['ilk-uygarliklar', 'inka'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'cog11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u1',
      topicId: 'cog11-u1-t1',
      kazanimCode: '11.1.1',
      prompt:
        'Tropikal yağmur ormanları biyomunda biyoçeşitliliğin çöl ve tundra biyomlarına göre çok daha fazla olmasının başlıca coğrafi nedenlerini açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Yıl boyunca yüksek ve dengeli sıcaklık ile bol yağış koşullarını belirtme', points: 4 },
        { step: 'Güneş ışığı ve su bolluğunun fotosentezi ve çok katmanlı bitki örtüsünü desteklediğini açıklama', points: 3 },
        { step: 'Çöl (aşırı kuraklık) ve tundrada (düşük sıcaklık/donmuş toprak) yaşam koşullarının sınırlayıcı olduğunu belirtme', points: 3 },
      ],
      modelAnswer:
        'Tropikal yağmur ormanları Ekvator çevresinde yıl boyu yüksek sıcaklık, bol yağış ve mevsimsel sıcaklık farkının çok düşük olması sayesinde kesintisiz bitki büyümesine olanak tanır. Çok katmanlı orman yapısı farklı canlı türleri için sayısız besin ve barınma nişi oluşturur. Buna karşılık çöllerde şiddetli su kıtlığı ve günlük sıcaklık farkı, tundrada ise yılın büyük bölümünde toprağın donuk kalması yalnızca sınırlı sayıda uyum sağlamış türün yaşamasına izin verir.',
    },
    {
      id: 'cog11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u2',
      topicId: 'cog11-u2-t1',
      kazanimCode: '11.2.2',
      prompt:
        'Şehirlerin küresel, bölgesel ve yerel etki alanları nasıl belirlenir? Her birine birer şehir örneği vererek açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Küresel etkili şehir tanımı ve doğru örnek (New York, Londra, Tokyo, İstanbul vb.)', points: 4 },
        { step: 'Bölgesel etkili şehir tanımı ve doğru örnek (Ankara, İzmir, Kahire, Tahran vb.)', points: 3 },
        { step: 'Yerel etkili şehir tanımı ve doğru örnek (küçük tarım/ilçe merkezleri, örn. Bayburt, Kadirli)', points: 3 },
      ],
      modelAnswer:
        'Bir şehrin etki alanını sahip olduğu ekonomik, siyasi, kültürel ve ulaşım fonksiyonlarının çeşitliliği belirler. Finans, borsa, ticaret ve diplomasi merkezleri olan New York, Londra veya İstanbul küresel etkiye sahiptir; buralardaki gelişmeler tüm dünyayı etkiler. Ankara veya Kahire gibi başkentler ve büyük bölgesel ticaret merkezleri içinde bulundukları ülkeyi ve yakın coğrafyayı etkiler. Tarım veya küçük ölçekli yerel hizmetlere dayanan Bayburt ya da küçük ilçe merkezlerinin etkisi ise yakın çevreleriyle sınırlı (yerel) kalır.',
    },
    {
      id: 'cog11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u4',
      topicId: 'cog11-u4-t1',
      kazanimCode: '11.4.2',
      prompt:
        'Sürdürülebilir doğal kaynak kullanımı nedir? Enerji ve atık yönetimi alanlarından birer somut uygulama örneği veriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'Sürdürülebilirlik kavramını gelecek nesillerin ihtiyacını gözeterek kaynak kullanma biçiminde doğru tanımlama', points: 4 },
        { step: 'Enerji alanında yenilenebilir kaynaklara (güneş, rüzgâr, jeotermal) geçiş örneği verme', points: 3 },
        { step: 'Atık yönetiminde geri dönüşüm, kaynağında ayrıştırma veya yeniden kullanım örneği verme', points: 3 },
      ],
      modelAnswer:
        'Sürdürülebilir doğal kaynak kullanımı, günümüz toplumunun ihtiyaçlarını karşılarken ekosistemlerin yenilenme kapasitesini aşmamak ve gelecek nesillerin kaynak hakkını korumaktır. Enerji alanında kömür gibi fosil yakıtlar yerine güneş ve rüzgâr santrallerinin yaygınlaştırılması sera gazı salınımını azaltır. Atık yönetiminde ise kağıt, cam, metal ve plastiklerin kaynağında ayrıştırılıp geri dönüştürülmesi hem ham madde hem de enerji tasarrufu sağlar.',
    },
  ],
  flashcards: [
    {
      id: 'cog11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u1',
      topicId: 'cog11-u1-t1',
      front: 'Karasal biyomlar arasında tür çeşitliliği en fazla olan biyom hangisidir?',
      back: 'Tropikal yağmur ormanları biyomu (yıl boyu sıcak ve yağışlı iklim).',
      hint: 'Amazon ve Kongo havzalarını düşün.',
      tags: ['biyocesitlilik', 'biyom'],
    },
    {
      id: 'cog11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u1',
      topicId: 'cog11-u1-t1',
      front: 'Havadaki serbest azot (N2) canlıların kullanabileceği hâle nasıl dönüşür?',
      back: 'Yıldırım-şimşek gibi atmosfer olayları ve baklagil köklerindeki azot bağlayıcı bakteriler (fiksasyon) aracılığıyla nitrata dönüşür.',
      hint: 'Bitkiler havadaki gaz azotu doğrudan soluyamaz.',
      tags: ['azot-dongusu'],
    },
    {
      id: 'cog11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u2',
      topicId: 'cog11-u2-t1',
      front: 'Türkiyenin dünya rezervlerinde açık ara birinci (%73 civarı) olduğu stratejik maden hangisidir?',
      back: 'Bor mineralleri (Balıkesir, Bursa, Eskişehir, Kütahya çevresi).',
      hint: 'Cam, seramik, deterjan ve ileri teknoloji yakıtlarında kullanılır.',
      tags: ['turkiye-ekonomisi', 'madenler'],
    },
    {
      id: 'cog11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u2',
      topicId: 'cog11-u2-t1',
      front: 'Türkiyenin ilk "Sakin Şehir (Cittaslow)" unvanlı yerleşimi neresidir?',
      back: 'İzmirin Seferihisar ilçesi (2009).',
      hint: 'Ege kıyısında yer alan bir ilçe.',
      tags: ['yerlesme', 'sehirler'],
    },
    {
      id: 'cog11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u3',
      topicId: 'cog11-u3-t1',
      front: 'Mezopotamya uygarlığı hangi iki akarsu arasında kurulmuştur?',
      back: 'Fırat ve Dicle nehirleri arasında.',
      hint: 'Sümerler, Babiller ve Asurlar burada gelişti.',
      tags: ['ilk-uygarliklar'],
    },
    {
      id: 'cog11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u3',
      topicId: 'cog11-u3-t1',
      front: 'OPEC hangi alanda faaliyet gösteren uluslararası örgüttür?',
      back: 'Petrol İhraç Eden Ülkeler Örgütü; küresel petrol üretimini ve fiyat politikalarını koordine eder.',
      hint: 'Suudi Arabistan, Irak, İran, Venezuela gibi ülkeler üyedir.',
      tags: ['uluslararasi-orgutler'],
    },
    {
      id: 'cog11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u4',
      topicId: 'cog11-u4-t1',
      front: 'Ramsar Sözleşmesi hangi ekosistemlerin korunmasını amaçlar?',
      back: 'Sulak alanların (bataklık, delta, lagün, göl vb.) ve su kuşu habitatlarının korunmasını.',
      hint: 'İranın Ramsar kentinde 1971 yılında imzalandı.',
      tags: ['cevre', 'sozlesmeler'],
    },
    {
      id: 'cog11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'cografya',
      unitId: 'cog11-u4',
      topicId: 'cog11-u4-t1',
      front: 'Yanlış tarımsal sulama nedeniyle su yüzeyinin büyük bölümünü kaybeden Orta Asya gölü hangisidir?',
      back: 'Aral Gölü (Seyhun ve Ceyhun nehirlerinin pamuk sulamasına yönlendirilmesiyle kurumaya yüz tutmuştur).',
      hint: 'Kazakistan ile Özbekistan sınırında yer alır.',
      tags: ['cevre-sorunlari'],
    },
  ],
};
