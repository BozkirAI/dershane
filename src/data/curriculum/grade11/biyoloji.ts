import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Biyoloji: SubjectCurriculum = {
  id: 'biyoloji',
  name: 'Biyoloji',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'sayisal',
  description:
    '11. sınıf Anadolu ve Fen Lisesi biyoloji müfredatı: insan fizyolojisi (denetleyici sistemler, duyu organları, destek-hareket, sindirim, dolaşım, solunum, üriner sistem, üreme) ve komünite-popülasyon ekolojisi.',
  units: [
    {
      id: 'biyo11-u1',
      title: 'İnsan Fizyolojisi',
      order: 1,
      topics: [
        {
          id: 'biyo11-u1-t1',
          unitId: 'biyo11-u1',
          title: 'Denetleyici ve Düzenleyici Sistemler ile Duyu Organları',
          kazanimlar: [
            '11.1.1.1. Sinir sisteminin yapısını, impuls iletimini ve merkezî sinir sistemi bölümlerini açıklar.',
            '11.1.1.2. Endokrin bezleri, hormonları ve geri bildirim (feed-back) mekanizmasını açıklar.',
            '11.1.1.3. Duyu organlarının yapısını ve göz-kulak kusurlarını inceler.',
          ],
          ozet:
            'Nöronda impuls iletimi elektrokimyasal (aksiyon potansiyeli), sinapslarda ise nörotransmitterlerle kimyasal olarak gerçekleşir. Hormonlar kanla taşınarak yalnızca uygun reseptöre sahip hedef dokuları etkiler.',
          konuAnlatimi:
            'Sinir dokusu nöronlar ve destekleyici glia hücrelerinden oluşur. Bir nöronda uyarı dendritten hücre gövdesine, oradan akson ucuna doğru iletilir. Dinlenme hâlindeki (polarize) nöronda dış yüzey pozitif, iç yüzey negatiftir; bu farkı Na+/K+ pompası ATP harcayarak korur. Eşik değer veya üzerinde uyarı geldiğinde Na+ kanalları açılır, hücre içi pozitifleşir (depolarizasyon); ardından K+ kanalları açılarak hücre yeniden negatifleşir (repolarizasyon). Miyelin kılıflı nöronlarda impuls Ranvier boğumlarından atlayarak çok daha hızlı iletilir. İmpuls şiddeti uyarının şiddetiyle değişmez (ya hep ya hiç prensibi); uyarının şiddeti arttıkça birim zamanda oluşan impuls sayısı (frekansı) artar.\n\nMerkezî sinir sisteminde uç beyin bilinçli hareketleri ve hafızayı, talamus koku hariç duyuların dağıtımını, hipotalamus homeostaziyi (vücut ısısı, açlık, hipofiz denetimi), beyincik kas dengesini, omurilik soğanı solunum ve dolaşım gibi hayati refleksleri, omurilik ise alışkanlık ve refleks hareketlerini yönetir.\n\nEndokrin bezler salgılarını doğrudan kana verir. Hipofiz bezinin ön lobu STH, TSH, ACTH, FSH, LH, LTH hormonlarını salgılar; arka lob ise hipotalamusun ürettiği ADH (böbreklerde su geri emilimi) ve oksitosini depolar. Pankreas kan şekerini insülin (düşürür) ve glukagon (yükseltir) hormonlarıyla dengeler. Gözde görüntü sarı benekte ters oluşur; miyopluk kalın kenarlı, hipermetropluk ince kenarlı, astigmatizm silindirik mercekle düzeltilir. Kulakta işitme salyangozdaki Corti organında, denge ise yarım daire kanalları, tulumcuk ve kesecikte sağlanır.',
          anahtarKavramlar: [
            {
              term: 'Ya Hep Ya Hiç Prensibi',
              definition:
                'Tek bir sinir telinin eşik değerin altındaki uyarılara hiç tepki vermemesi, eşik değer ve üzerindeki uyarılara ise hep aynı şiddette impulsla tepki vermesidir.',
            },
            {
              term: 'Geri Bildirim (Feed-back)',
              definition:
                'Bir hormonun kandaki düzeyinin kendi salgılanmasını artırması (pozitif) veya baskılaması (negatif) mekanizmasıdır.',
            },
            {
              term: 'Sinaps',
              definition:
                'Bir nöronun akson ucu ile diğer nöronun dendriti veya hedef organ arasındaki nörotransmitterlerle iletim yapılan bağlantı boşluğudur.',
            },
          ],
          ornekler: [
            {
              soru: 'Kan şekeri normalin üzerine çıkan sağlıklı bir bireyde hangi hormonun salgısı artar ve bu hormon karaciğeri nasıl etkiler?',
              cozum:
                'Pankreasın Langerhans adacıklarından insülin salgılanır. İnsülin, kandaki fazla glikozun karaciğer ve kas hücrelerine geçerek glikojen şeklinde depolanmasını sağlar.',
            },
          ],
        },
        {
          id: 'biyo11-u1-t2',
          unitId: 'biyo11-u1',
          title: 'Destek ve Hareket Sistemi ile Sindirim Sistemi',
          kazanimlar: [
            '11.1.2.1. Kemik, kıkırdak ve kas dokusunun yapısını ile çizgili kasın kasılma mekanizmasını açıklar.',
            '11.1.3.1. Sindirim kanalı organlarını, karbonhidrat, protein ve yağların kimyasal sindirimini ve emilimini açıklar.',
          ],
          ozet:
            'Huxley kayan iplikler hipotezine göre kasılma sırasında aktin iplikleri miyozin üzerine kayar; I bandı ve H bandı daralır, A bandı değişmez. Sindirim ince bağırsakta tamamlanır ve villuslardan emilir.',
          konuAnlatimi:
            'Uzun kemiklerin dışını saran periost kemiğin enine büyümesini ve onarımını, epifiz plağı ise boyca uzamasını sağlar. Çizgili kasların temel kasılma birimi olan sarkomerde (iki Z çizgisi arası) kasılma sırasında Ca2+ iyonları sarkoplazmik retikulumdan sitoplazmaya geçer ve aktin iplikleri miyozin iplikleri üzerinde kayar. Bu sırada Z çizgileri birbirine yaklaşır, I bandı ve H bandı daralır, sarkomerin boyu kısalır; A bandının boyu, aktin-miyozin uzunlukları ve kasın toplam hacmi değişmez. Kas kasılmasında enerji sırasıyla mevcut ATP, kreatin fosfat, glikozun oksijenli solunumu ve yoğun egzersizde laktik asit fermantasyonundan sağlanır.\n\nSindirim sisteminde karbonhidratların kimyasal sindirimi ağızda (tükürük amilazı) başlar ve ince bağırsakta tamamlanır. Proteinlerin sindirimi midede (pepsin + HCl) başlar, ince bağırsakta pankreasın tripsin, kimotripsin ve bağırsağın aminopeptidaz enzimleriyle amino asitlere ayrılır. Yağların fiziksel (mekanik) sindirimini karaciğerin ürettiği safra sıvısı, kimyasal sindirimini ise pankreas lipazı ince bağırsakta yapar. Glikoz, amino asit, B ve C vitaminleri ince bağırsak villuslarından kan kılcallarıyla kapı toplardamarı üzerinden karaciğere; yağ asidi, gliserol ve A, D, E, K vitaminleri ise şilomikron hâlinde lenf kılcalları üzerinden sol köprücük altı toplardamarına taşınır.',
          anahtarKavramlar: [
            {
              term: 'Sarkomer',
              definition:
                'Çizgili kas lifinde ardışık iki Z çizgisi arasında kalan fonksiyonel kasılma birimidir.',
            },
            {
              term: 'Safra',
              definition:
                'Karaciğerde üretilip safra kesesinde depolanan, sindirim enzimi içermeyen ancak yağları küçük damlacıklara ayıran salgıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Midede pepsinojen enziminin aktif pepsine dönüşmesini sağlayan salgı nedir?',
              cozum:
                'Mide bezlerinden salgılanan hidroklorik asit (HCl), inaktif pepsinojeni aktif pepsin enzimine dönüştürür.',
            },
          ],
        },
        {
          id: 'biyo11-u1-t3',
          unitId: 'biyo11-u1',
          title: 'Dolaşım, Solunum, Üriner ve Üreme Sistemleri',
          kazanimlar: [
            '11.1.4.1. Kalbin çalışmasını, büyük-küçük kan dolaşımını, Starling hipotezini ve bağışıklığı açıklar.',
            '11.1.5.1. Soluk alıp verme mekanizmasını ve O2 ile CO2 gazlarının kanda taşınmasını açıklar.',
            '11.1.6.1. Nefronun yapısını, süzülme, geri emilim ve salgılama olaylarını açıklar.',
            '11.1.7.1. İnsanda üreme sistemi, menstrual döngü ve embriyonik gelişimi inceler.',
          ],
          ozet:
            'Küçük dolaşım kalp ile akciğerler arasında kanı temizler, büyük dolaşım temiz kanı tüm vücuda dağıtır. Nefronda idrar oluşumu süzülme, geri emilim ve salgılama basamaklarıyla tamamlanır.',
          konuAnlatimi:
            'İnsan kalbi dört odacıklıdır: sağ kulakçık ve sağ karıncık oksijence fakir (kirli) kanı, sol kulakçık ve sol karıncık oksijence zengin (temiz) kanı taşır. Kalp atışını sağ kulakçıktaki sinoatriyal (SA) düğüm başlatır. Kılcal damarlarda madde alışverişi Starling hipotezine göre kan basıncı ile protein ozmotik basıncı arasındaki farkla gerçekleşir: atardamar ucunda kan basıncı yüksek olduğundan süzülme, toplardamar ucunda ozmotik basınç baskın olduğundan geri emilim olur.\n\nSolunumda oksijenin %98 kadarı alyuvarlardaki hemoglobine bağlanarak (HbO2) taşınır. Karbondioksitin büyük kısmı (%70-75) alyuvarlarda karbonik anhidraz enzimiyle bikarbonat iyonlarına (HCO3-) dönüştürülüp kan plazmasında taşınır. Kan pH değeri CO2 artışıyla düştüğünde omurilik soğanı solunum hızını artırır.\n\nBöbreğin işlevsel birimi nefrondur. Glomerulus kılcalları iki atardamar arasında yer aldığı için kan basıncı yüksektir ve Bowman kapsülüne doğru tek yönlü pasif süzülme olur (ATP harcanmaz, büyük kan proteinleri ve kan hücreleri geçmez). Proksimal tüpte sağlıklı insanda glikoz ve amino asitlerin tamamı aktif taşımayla geri emilir; Henle kulpunun inen kolu suya, çıkan kolu ise tuza geçirgendir. Distal tüpte ve idrar toplama kanalında ADH suyu, aldosteron ise Na+ geri emilimini düzenler. Üreme sisteminde menstrual döngü FSH, östrojen, LH ve progesteron hormonlarının etkileşimiyle ortalama 28 günde bir tekrarlanır.',
          anahtarKavramlar: [
            {
              term: 'Starling Hipotezi',
              definition:
                'Kılcal damar ile doku sıvısı arasındaki madde geçişinin kan basıncı ve ozmotik basınç farkıyla gerçekleşmesidir.',
            },
            {
              term: 'Nefron',
              definition:
                'Malpighi cisimciği (glomerulus + Bowman kapsülü) ve boşaltım kanallarından oluşan böbrek süzme birimidir.',
            },
            {
              term: 'Bohr Etkisi',
              definition:
                'Kandaki CO2 artışı ve pH düşüşüne bağlı olarak hemoglobinin oksijeni bırakma eğiliminin artmasıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Sağlıklı bir insanın nefronunda glikozun tamamı hangi bölümde kana geri emilir?',
              cozum:
                'Bowman kapsülüne süzülen glikozun tamamı proksimal tüpte difüzyon ve aktif taşımayla kana geri emilir; sağlıklı bireyin idrarında glikoz bulunmaz.',
            },
          ],
        },
      ],
    },
    {
      id: 'biyo11-u2',
      title: 'Komünite ve Popülasyon Ekolojisi',
      order: 2,
      topics: [
        {
          id: 'biyo11-u2-t1',
          unitId: 'biyo11-u2',
          title: 'Komünite Ekolojisi ve Popülasyon Dinamikleri',
          kazanimlar: [
            '11.2.1.1. Komünitedeki tür içi ve türler arası rekabeti, av-avcı ve simbiyotik ilişkileri açıklar.',
            '11.2.1.2. Komünitelerde birincil ve ikincil süksesyonu örneklerle açıklar.',
            '11.2.2.1. Popülasyon büyüme eğrilerini (J tipi ve S tipi), taşıma kapasitesini ve yaş piramitlerini yorumlar.',
          ],
          ozet:
            'Komünite aynı alandaki farklı tür popülasyonlarından oluşur. Çevre direnci arttıkça S tipi büyüme eğrisi taşıma kapasitesinde dengelenir.',
          konuAnlatimi:
            'Belirli bir coğrafi alanda yaşayan ve birbiriyle etkileşim hâlindeki farklı tür popülasyonlarının toplamına komünite denir. İki komünitenin kesişim bölgesi olan ekotonlarda tür çeşitliliği fazladır ancak birey sayısı azdır. Komünitenin yapısını belirleyen baskın türün yanında, ortamdan uzaklaştırıldığında tüm ekosistemi çökerten türlere kilit taşı tür denir.\n\nSimbiyotik ilişkiler üç ana biçimde görülür: mutualizmde her iki tür fayda sağlar (+,+; örneğin liken birliği), kommensalizmde bir tür fayda sağlarken diğeri etkilenmez (+,0), parazitizmde bir tür fayda sağlarken konak zarar görür (+,-). Ekolojik nişleri aynı olan iki tür uzun süre aynı habitatta rekabet ederse biri elenir veya kaynak paylaşımına gider. Canlıların hiç bulunmadığı çıplak kaya gibi bir ortamda toprak oluşumuyla başlayan sıralı değişime birincil süksesyon, yangın gibi bir tahribat sonrası toprağın korunduğu ortamda gelişen değişime ikincil süksesyon denir.\n\nAynı tür bireylerin oluşturduğu popülasyonda büyüme hızı = (doğum + içe göç) - (ölüm + dışa göç) formülüyle belirlenir. Çevre direncinin sınırlayıcı olmadığı ideal koşullarda J tipi (üstel) büyüme, doğal ortamlarda kaynak sınırlamasıyla taşıma kapasitesinde dengelenen S tipi (lojistik) büyüme görülür. Tabanı geniş yaş piramitleri büyüyen popülasyonu, tabanı dar piramitler ise küçülen popülasyonu gösterir.',
          anahtarKavramlar: [
            {
              term: 'Kilit Taşı Tür',
              definition:
                'Sayıca çok fazla olmasa bile ekosistemin dengesini koruyan ve yok olduğunda komünite yapısını bozan türdür.',
            },
            {
              term: 'Taşıma Kapasitesi',
              definition:
                'Bir habitatın mevcut kaynaklarıyla uzun süre destekleyebileceği en fazla birey sayısıdır.',
            },
            {
              term: 'Süksesyon (Sıralı Değişim)',
              definition:
                'Bir komünitede zaman içinde baskın türlerin yerini başka türlerin alarak kararlı klimaks topluluğa ulaşması sürecidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Orman yangını sonrası toprağın hâlâ mevcut olduğu bir alanda yeni bitki örtüsünün gelişmesi hangi süksesyon türüdür?',
              cozum:
                'Toprak yapısı ve bazı tohumlar korunduğu için bu süreç ikincil süksesyon olarak adlandırılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'biyo11-u3',
      title: 'Tepki: Bitkilerde Uyaranlara Tepki ve Bağışıklık (2026 Maarif)',
      order: 3,
      topics: [
        {
          id: 'biyo11-u3-t1',
          unitId: 'biyo11-u3',
          title: 'Bitkilerde Tropizma, Nasti, Hormonlar ve İnsanda Bağışıklık Tepkileri',
          kazanimlar: [
            'BIY.11.1.1. Bitkilerin iç ve dış uyaranlara tropizma ve nasti hareketleriyle verdiği tepkileri bitkisel hormonlarla ilişkilendirebilme',
            'BIY.11.1.5. Özgül ve özgül olmayan bağışıklık mekanizmalarını ve alerjik tepkileri açıklayabilme',
          ],
          ozet:
            'Tropizma uyaranın yönüne bağlı asimetrik büyüme (oksin), nasti ise uyaranın yönünden bağımsız turgor basıncı değişimidir. Bağışıklık özgül olmayan bariyerlerle başlar, B ve T lenfositlerle hafıza kazanır.',
          konuAnlatimi:
            '2026-2027 Maarif Modeli 11. sınıf Biyoloji programının 1. Teması (Tepki), canlıların uyaranlara tepkisini bütüncül biçimde ele alır. Bitkilerde ışığa yönelim (pozitif fototropizma) oksin hormonunun gölgede kalan tarafta birikip hücre uzamasını hızlandırmasıyla gerçekleşir. Buna karşılık küstüm otunun dokunulduğunda yapraklarını kapatması (sismonasti) uyaranın yönünden bağımsızdır ve turgor basıncı değişimine dayanır.\n\nİnsanda bağışıklık üç savunma hattından oluşur: 1. hat (deri, mukus, mide asidi) ve 2. hat (fagositler, ateş, iltihaplanma) özgül değildir; 3. hat ise antijene özgü antikor üreten B lenfositleri (humoral) ile enfekte hücreleri yok eden T lenfositlerini (hücresel) içerir.',
          anahtarKavramlar: [
            { term: 'Tropizma vs Nasti', definition: 'Tropizma uyaranın yönüne bağlı büyüme hareketi; nasti uyaranın yönünden bağımsız turgor hareketidir.' },
            { term: 'Oksin Hormonu', definition: 'Bitki uç meristemlerinden salgılanarak fototropizma ve hücre uzamasını düzenleyen hormon.' },
          ],
          ornekler: [
            {
              soru: 'Akşamsefası çiçeğinin karanlıkta açılıp aydınlıkta kapanması tropizma mı yoksa nasti hareketi midir?',
              cozum: 'Işığın geldiği yöne değil yalnızca ışık şiddetine bağlı turgor değişimi olduğu için fotonasti hareketidir.',
            },
          ],
        },
      ],
    },
    {
      id: 'biyo11-u4',
      title: 'Homeostazi ve Geri Bildirim Mekanizmaları (2026 Maarif)',
      order: 4,
      topics: [
        {
          id: 'biyo11-u4-t1',
          unitId: 'biyo11-u4',
          title: 'İç Dengenin Korunması: Pozitif ve Negatif Geri Bildirim',
          kazanimlar: [
            'BIY.11.2.1. Endokrin, dolaşım, solunum ve boşaltım sistemlerinin homeostaziyi geri bildirim mekanizmalarıyla nasıl koruduğunu analiz edebilme',
          ],
          ozet:
            'Negatif geri bildirimde bir değişim zıt yönde tepki doğurarak dengeyi geri kurar (kan şekeri, vücut sıcaklığı, tiroksin); pozitif geri bildirim ise başlatılan süreci tamamlanana kadar güçlendirir (doğumda oksitosin).',
          konuAnlatimi:
            'Homeostazi, değişen dış koşullara rağmen organizmanın kan pH değeri, glikoz düzeyi, su-iyon dengesi ve vücut sıcaklığı gibi iç ortam parametrelerini dar bir aralıkta sabit tutmasıdır.\n\nEn yaygın düzenleme biçimi negatif geri bildirimdir: Örneğin yemek sonrası kan glikozu yükseldiğinde pankreas insülin salgılar, hücrelere glikoz girişi artar ve kan şekeri normale dönünce insülin salınımı azalır. Benzer biçimde hipofizin TSH salgısı tiroidden tiroksin üretimini uyarır; kanda tiroksin artınca hipofiz baskılanır. Pozitif geri bildirimde ise etki kendi artışını tetikler (örneğin doğum kasılmalarında oksitosin artışı).',
          anahtarKavramlar: [
            { term: 'Negatif Geri Bildirim', definition: 'Hedef değerden sapmayı ters yönde tepkiyle dengeleyen düzenleme döngüsü.' },
            { term: 'Homeostazi', definition: 'Canlının kararlı iç dengeyi koruma yeteneği.' },
          ],
          ornekler: [
            {
              soru: 'Kanda tiroksin hormonu aşırı yükseldiğinde hipofiz bezinin TSH salgısını azaltması hangi mekanizmaya örnektir?',
              cozum: 'Son ürünün kendi üretimini uyaran hormonu baskılaması negatif geri bildirim (negative feedback) mekanizmasıdır.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'biyo11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t1',
      kazanimCode: '11.1.1.1',
      difficulty: 'kazanim',
      stem: 'Bir nöronda uyarının eşik değerin çok üzerine çıkarılarak uygulanması durumunda aşağıdakilerden hangisi artar?',
      options: [
        { key: 'A', text: 'Aksiyon potansiyelinin (impulsun) genliği' },
        { key: 'B', text: 'İmpulsun akson boyunca iletim hızı' },
        { key: 'C', text: 'Birim zamanda oluşturulan impuls sayısı (frekansı)' },
        { key: 'D', text: 'Nöronun eşik değeri' },
        { key: 'E', text: 'Ranvier boğumlarının sayısı' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Tek bir nöronda ya hep ya hiç prensibi geçerlidir; bu nedenle uyarının şiddeti artsa da impulsun şiddeti (genliği) ve iletim hızı değişmez.',
        'Uyarının şiddeti arttıkça birim zamanda oluşan impuls sayısı (frekans) ve uyarılan nöron sayısı artar, böylece beyin uyarının daha şiddetli olduğunu algılar.',
      ],
      hint: 'İmpuls hızı miyelin kılıf ve akson çapına bağlıdır, uyarı şiddetine değil.',
      tags: ['sinir-sistemi', 'impuls'],
      source: 'core',
    },
    {
      id: 'biyo11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t2',
      kazanimCode: '11.1.2.1',
      difficulty: 'standart',
      stem: 'Çizgili bir iskelet kasının kasılması sırasında sarkomerde meydana gelen değişimlerle ilgili aşağıdakilerden hangisi yanlıştır?',
      options: [
        { key: 'A', text: 'Z çizgileri birbirine yaklaşır.' },
        { key: 'B', text: 'I bandı daralır.' },
        { key: 'C', text: 'H bandı daralarak kaybolabilir.' },
        { key: 'D', text: 'A bandının uzunluğu kısalır.' },
        { key: 'E', text: 'Kasın toplam hacmi değişmez.' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Kayan iplikler hipotezine göre kasılma sırasında aktin iplikleri miyozin iplikleri arasına doğru kayar.',
        'A bandı miyozin ipliğinin boyuna eşittir; miyozin ipliğinin boyu değişmediği için A bandının uzunluğu da değişmez.',
        'I bandı ve H bandı daralır, Z çizgileri yaklaşır, kasın hacmi ise sabit kalır.',
      ],
      hint: 'Hangi bant doğrudan miyozin ipliğinin uzunluğuna karşılık gelir?',
      tags: ['kas-sistemi', 'sarkomer'],
      source: 'core',
    },
    {
      id: 'biyo11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t2',
      kazanimCode: '11.1.3.1',
      difficulty: 'standart',
      stem: 'İnsan sindirim sisteminde ince bağırsaktan emilen yağ asidi ve gliserol molekülleri, kan dolaşımına ilk olarak hangi damar aracılığıyla katılır?',
      options: [
        { key: 'A', text: 'Kapı toplardamarı' },
        { key: 'B', text: 'Karaciğer üstü toplardamarı' },
        { key: 'C', text: 'Sol köprücük altı toplardamarı' },
        { key: 'D', text: 'Alt ana toplardamar' },
        { key: 'E', text: 'Akciğer toplardamarı' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Yağ asidi ve gliserol epitel hücrelerinde trigliseritlere ve ardından şilomikronlara dönüştürülerek lenf kılcallarına geçer.',
        'Peke sarnıcı ve göğüs lenf kanalı üzerinden taşınan lenf sıvısı, kan dolaşımına ilk kez sol köprücük altı toplardamarından katılır.',
      ],
      hint: 'Glikoz ve amino asitler kan yoluyla karaciğere, yağ türevleri ise lenf yoluyla dolaşıma geçer.',
      tags: ['sindirim', 'emilim', 'lenf'],
      source: 'core',
    },
    {
      id: 'biyo11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      kazanimCode: '11.1.4.1',
      difficulty: 'yeni_nesil',
      stem: 'Aşağıdaki grafik bir kılcal damar boyunca kan basıncı (KB) ve kan protein ozmotik basıncının (OB) değişimini göstermektedir. Buna göre I. bölgede (KB > OB) ve II. bölgede (OB > KB) gerçekleşen olaylar ve doku sıvısında ödem oluşma nedeni hangi seçenekte doğru verilmiştir?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 155"><line x1="30" y1="130" x2="245" y2="130" stroke="#0f172a" stroke-width="1.5"/><line x1="30" y1="130" x2="30" y2="15" stroke="#0f172a" stroke-width="1.5"/><line x1="35" y1="75" x2="235" y2="75" stroke="#2563eb" stroke-width="2"/><line x1="35" y1="35" x2="235" y2="112" stroke="#dc2626" stroke-width="2"/><line x1="138" y1="130" x2="138" y2="75" stroke="#94a3b8" stroke-dasharray="4 3"/><text x="40" y="30" font-size="10" fill="#dc2626">KB (40 mmHg)</text><text x="165" y="122" font-size="10" fill="#dc2626">KB (15 mmHg)</text><text x="155" y="68" font-size="10" fill="#2563eb">OB (25 mmHg)</text><text x="72" y="144" font-size="10" fill="#0f172a">I (Atardamar ucu)</text><text x="150" y="144" font-size="10" fill="#0f172a">II (Toplardamar ucu)</text></svg>',
      options: [
        { key: 'A', text: 'I: Geri emilim, II: Süzülme; kan proteinlerinin artması ödem yapar.' },
        { key: 'B', text: 'I: Süzülme, II: Geri emilim; kan ozmotik basıncının düşmesi ödem yapar.' },
        { key: 'C', text: 'I: Süzülme, II: Geri emilim; kan basıncının düşmesi ödem yapar.' },
        { key: 'D', text: 'Her iki bölgede de yalnızca pasif emilim olur; lenf tıkanması ödemi azaltır.' },
        { key: 'E', text: 'I: Geri emilim, II: Süzülme; doku sıvısı ozmotik basıncının düşmesi ödem yapar.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Atardamar ucunda (I) kan basıncı ozmotik basınçtan büyük olduğu için su ve besinler kılcaldan doku sıvısına geçer (süzülme).',
        'Toplardamar ucunda (II) ozmotik basınç kan basıncını aştığı için atıklar ve su tekrar kılcala döner (geri emilim).',
        'Kan proteinlerinin azalması kanın ozmotik basıncını düşürür; geri emilim aksadığı için doku sıvısında aşırı sıvı birikerek ödem oluşturur.',
      ],
      hint: 'Starling hipotezinde sıvı her zaman yüksek basınçtan düşük basınca doğru itilir.',
      tags: ['dolasim', 'starling', 'odem'],
      source: 'core',
    },
    {
      id: 'biyo11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      kazanimCode: '11.1.6.1',
      difficulty: 'yeni_nesil',
      stem: 'Aşırı su kaybetmiş (dehidrasyon yaşayan) sağlıklı bir bireyde kanın ozmotik basıncı yükseldiğinde aşağıdakilerden hangisi gerçekleşir?',
      options: [
        { key: 'A', text: 'Hipofizden ADH salgısı azalır, seyreltik idrar oluşur.' },
        { key: 'B', text: 'Hipofizden ADH salgısı artar, böbrek kanallarından su geri emilimi artar.' },
        { key: 'C', text: 'Glomerulus kan basıncı iki katına çıkar ve idrar miktarı artar.' },
        { key: 'D', text: 'Proksimal tüpten glikoz geri emilimi durur.' },
        { key: 'E', text: 'Pankreastan glukagon salgısı tamamen durur.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Kanın ozmotik basıncı yükseldiğinde hipotalamustaki ozmoreseptörler uyarılır ve hipofizin arka lobundan ADH (vazopressin) salgısı artar.',
        'ADH, distal tüp ve idrar toplama kanalının suya geçirgenliğini artırarak daha fazla suyun kana geri emilmesini sağlar.',
        'Böylece kanın ozmotik basıncı normale döner ve daha yoğun (hipertonik) idrar oluşur.',
      ],
      hint: 'ADH hormonunun temel görevi vücutta su tutmaktır.',
      tags: ['uriner-sistem', 'adh', 'homeostazi'],
      source: 'core',
    },
    {
      id: 'biyo11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      kazanimCode: '11.1.5.1',
      difficulty: 'derece',
      stem: 'Doku kılcallarından geçmekte olan bir alyuvar hücresinin içinde, karbondioksitin taşınması sürecinde gerçekleşen aşağıdaki tepkimelerden hangisi doğrudan karbonik anhidraz enzimi tarafından katalizlenir?',
      options: [
        { key: 'A', text: 'Hb + O2 -> HbO2' },
        { key: 'B', text: 'CO2 + H2O -> H2CO3' },
        { key: 'C', text: 'H2CO3 -> H+ + HCO3-' },
        { key: 'D', text: 'Hb + H+ -> HbH' },
        { key: 'E', text: 'Hb + CO2 -> HbCO2' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Doku kılcallarında alyuvara giren CO2, su ile birleşerek karbonik asit (H2CO3) oluşturur; bu tersinir tepkimeyi karbonik anhidraz enzimi hızlandırır.',
        'H2CO3 -> H+ + HCO3- ayrışması enzimsiz olarak kendiliğinden gerçekleşir.',
        'Oluşan HCO3- plazmaya geçerken H+ iyonu pH düşüşünü önlemek için hemoglobine bağlanır.',
      ],
      hint: 'Karbonik anhidraz su ile CO2 birleşmesini (ve akciğerde tersini) katalizler.',
      tags: ['solunum', 'co2-tasinmasi'],
      source: 'core',
    },
    {
      id: 'biyo11-q7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u2',
      topicId: 'biyo11-u2-t1',
      kazanimCode: '11.2.2.1',
      difficulty: 'derece',
      stem: 'Doğal bir ekosistemde yeni bir alana yerleşen bir popülasyonun S tipi büyüme eğrisi aşağıda verilmiştir. Eğrinin II. evresinde (logaritmik artış) ve IV. evresinde (denge evresi) çevre direnci ve büyüme hızı nasıl değişir?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 155"><line x1="30" y1="130" x2="245" y2="130" stroke="#0f172a" stroke-width="1.5"/><line x1="30" y1="130" x2="30" y2="15" stroke="#0f172a" stroke-width="1.5"/><line x1="30" y1="35" x2="240" y2="35" stroke="#dc2626" stroke-dasharray="5 3" stroke-width="1.4"/><path d="M 32 125 C 75 123, 85 110, 120 72 C 150 40, 175 36, 235 36" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="148" y="28" font-size="10" fill="#dc2626">Taşıma Kapasitesi (K)</text><text x="50" y="118" font-size="10" fill="#0f172a">I</text><text x="108" y="75" font-size="10" fill="#0f172a">II</text><text x="148" y="54" font-size="10" fill="#0f172a">III</text><text x="200" y="50" font-size="10" fill="#0f172a">IV</text><text x="120" y="146" font-size="10" fill="#0f172a">Zaman</text><text x="35" y="24" font-size="10" fill="#0f172a">Birey Sayısı</text></svg>',
      options: [
        { key: 'A', text: 'II. evrede büyüme hızı en yüksektir; IV. evrede çevre direnci maksimuma ulaşır ve net büyüme hızı sıfıra yaklaşır.' },
        { key: 'B', text: 'II. evrede çevre direnci en yüksektir; IV. evrede doğum oranı sıfırdır.' },
        { key: 'C', text: 'III. evrede birey sayısı azalmaktadır; IV. evrede popülasyon yok olur.' },
        { key: 'D', text: 'I. evrede taşıma kapasitesi aşılmıştır; II. evrede büyüme hızı negatiftir.' },
        { key: 'E', text: 'IV. evrede çevre direnci ortadan kalktığı için eğri yataylaşır.' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'S tipi eğride I. evre kuruluş, II. evre kaynakların bol olduğu logaritmik artış (büyüme hızının en yüksek olduğu dönem), III. evre negatif artış (birey sayısı artmaya devam eder ama artış hızı yavaşlar), IV. evre ise denge evresidir.',
        'IV. evrede popülasyon taşıma kapasitesine (K) ulaşmıştır; çevre direnci maksimumdur ve doğum-ölüm dengelendiği için net büyüme hızı sıfır civarındadır.',
      ],
      hint: 'III. evrede birey sayısı azalmaz, yalnızca artış hızı yavaşlar; IV. evrede popülasyon K değerinde dengelenir.',
      tags: ['ekoloji', 'populasyon', 's-tipi-egri'],
      source: 'core',
    },
    {
      id: 'biyo11-q8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u3',
      topicId: 'biyo11-u3-t1',
      kazanimCode: 'BIY.11.1.1',
      difficulty: 'standart',
      stem: 'Bitkilerde görülen tropizma ve nasti hareketlerini karşılaştıran aşağıdaki ifadelerden hangisi doğrudur?',
      options: [
        { key: 'A', text: 'Tropizma uyaranın yönüne bağlı asimetrik büyümedir; nasti ise uyaranın yönünden bağımsız turgor değişimidir.' },
        { key: 'B', text: 'Her iki hareket türü de yalnızca kök hücrelerinde görülür.' },
        { key: 'C', text: 'Nasti hareketi kalıcı hücre bölünmesiyle oluşur ve geri dönüşümsüzdür.' },
        { key: 'D', text: 'Tropizma hareketinde bitkisel hormonların hiçbir etkisi yoktur.' },
        { key: 'E', text: 'Küstüm otunun dokununca yapraklarını kapatması pozitif fototropizma örneğidir.' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Tropizma (örneğin ışığa yönelim) uyaranın yönüne bağlıdır ve oksin dağılımına bağlı asimetrik büyümeyle oluşur.',
        'Nasti (örneğin küstüm otunda sismonasti) uyaranın yönünden bağımsızdır ve suyun hücreler arası hareketiyle oluşan turgor basıncı değişimine dayanır.',
      ],
      hint: 'Tropizma = yön + oksin/büyüme; Nasti = yönsüz + turgor.',
      tags: ['bitki-biyolojisi', 'tropizma', 'maarif-2026'],
      source: 'core',
    },
    {
      id: 'biyo11-q9',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u4',
      topicId: 'biyo11-u4-t1',
      kazanimCode: 'BIY.11.2.1',
      difficulty: 'yeni_nesil',
      stem: 'Kan şekeri yükselen sağlıklı bir bireyde pankreastan insülin salgılanması, glikozun hücrelere geçmesi ve kan şekeri normale inince insülin salgısının azaltılması aşağıdaki kavramlardan hangisiyle açıklanır?',
      options: [
        { key: 'A', text: 'Pozitif geri bildirim' },
        { key: 'B', text: 'Negatif geri bildirim' },
        { key: 'C', text: 'Birincil süksesyon' },
        { key: 'D', text: 'Pasif bağışıklık' },
        { key: 'E', text: 'Fotonasti tepkisi' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Başlangıçtaki artışı (yüksek glikoz) zıt yönde tepkiyle (insülin aracılığıyla düşürme) dengeye getirip salınımı durduran döngü negatif geri bildirimdir.',
      ],
      hint: 'Dengeyi eski hâline döndüren zıt yönlü kontrol döngüsünü düşün.',
      tags: ['homeostazi', 'geri-bildirim', 'maarif-2026'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'biyo11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t1',
      kazanimCode: '11.1.1.1',
      prompt:
        'Bir nöronda aksiyon potansiyelinin (polarizasyon, depolarizasyon, repolarizasyon) oluşumunda Na+ ve K+ iyon kanallarının rolünü sırasıyla açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Polarizasyonda dış yüzeyin (+), iç yüzeyin (-) olduğunu ve Na+/K+ pompasının ATP harcadığını yazma', points: 3 },
        { step: 'Depolarizasyonda Na+ kapılarının açılıp Na+ iyonlarının hücre içine difüzyonla girdiğini açıklama', points: 4 },
        { step: 'Repolarizasyonda Na+ kapılarının kapanıp K+ kapılarının açılmasıyla K+ iyonlarının dışarı çıktığını belirtme', points: 3 },
      ],
      modelAnswer:
        'Dinlenme (polarizasyon) hâlinde Na+/K+ pompası ATP harcayarak hücre dışına 3 Na+, içine 2 K+ pompalar; dış kısım (+), iç kısım (-) yüklüdür. Eşik değerde uyarı geldiğinde voltaj kapılı Na+ kanalları açılır ve Na+ iyonları difüzyonla hücre içine akarak içi (+) yapar (depolarizasyon). Ardından Na+ kanalları kapanır, K+ kanalları açılır ve K+ iyonları dışarı çıkarak zar potansiyelini yeniden eski yük dağılımına döndürür (repolarizasyon).',
    },
    {
      id: 'biyo11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      kazanimCode: '11.1.6.1',
      prompt:
        'Böbrekteki glomerulus kılcalları ile vücut doku kılcalları arasındaki üç yapısal veya işlevsel farkı yazınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Glomerulusun iki atardamar arasında, doku kılcalının atardamar-toplardamar arasında bulunması', points: 4 },
        { step: 'Glomerulusta kan basıncının daha yüksek ve damar boyunca neredeyse sabit olması', points: 3 },
        { step: 'Glomerulusta yalnızca tek yönlü süzülme yapılması ve yüksek basınca dayanıklı çift katlı epitel bulunması', points: 3 },
      ],
      modelAnswer:
        '1) Glomerulus iki atardamar (getirici ve götürücü) arasında yer alırken, doku kılcalları atardamar ile toplardamar arasındadır. 2) Glomerulus kılcallarında kan basıncı doku kılcallarının yaklaşık iki katıdır ve damar boyunca yüksek kalır. 3) Doku kılcallarında hem süzülme hem geri emilim olurken, glomerulusta yalnızca Bowman kapsülüne doğru tek yönlü süzülme gerçekleşir ve yüksek basınca dayanmak için çift katlı yassı epitel bulunur.',
    },
    {
      id: 'biyo11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u2',
      topicId: 'biyo11-u2-t1',
      kazanimCode: '11.2.1.1',
      prompt:
        'Mutualizm, kommensalizm ve parazitizm simbiyotik ilişkilerini tanımlayarak her birine doğadan birer örnek veriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'Mutualizmi (+,+) olarak tanımlayıp doğru örnek verme (örn. liken, baklagil-Rhizobium)', points: 3 },
        { step: 'Kommensalizmi (+,0) olarak tanımlayıp doğru örnek verme (örn. köpek balığı-Echeneis)', points: 3 },
        { step: 'Parazitizmi (+,-) olarak tanımlayıp doğru örnek verme (örn. tenya, ökse otu, kene)', points: 4 },
      ],
      modelAnswer:
        'Mutualizmde birlikte yaşayan iki tür de yarar görür (+,+); örneğin alg ve mantarın oluşturduğu liken birliği ya da baklagil köklerindeki Rhizobium bakterileri. Kommensalizmde bir tür fayda sağlarken diğeri etkilenmez (+,0); örneğin köpek balığının artık besinleriyle beslenen vantuzlu balık (Echeneis). Parazitizmde parazit yarar görürken konak zarar görür (+,-); örneğin insan bağırsağında yaşayan tenya veya ağaçların odun borularından su alan yarı parazit ökse otu.',
    },
  ],
  flashcards: [
    {
      id: 'biyo11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t1',
      front: 'Talamusa uğramadan doğrudan uç beyne giden tek duyu hangisidir?',
      back: 'Koku duyusudur. Görme, işitme, tatma ve dokunma duyuları talamustan geçerek ilgili beyin kabuğu bölgelerine dağılır.',
      hint: 'Burun reseptörlerinden gelen sinirler doğrudan kortekse gider.',
      tags: ['sinir-sistemi', 'duyu-organlari'],
    },
    {
      id: 'biyo11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t1',
      front: 'Kandaki Ca2+ miktarını düzenleyen zıt etkili (antagonist) iki hormon hangisidir?',
      back: 'Kalsitonin (tiroit bezi; kandan kemiğe Ca2+ geçirir) ve Parathormon (paratiroit bezi; kemikten kana Ca2+ geçirir).',
      hint: 'Tiroit ve paratiroit bezlerinden salgılanırlar.',
      tags: ['endokrin'],
    },
    {
      id: 'biyo11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t2',
      front: 'Safra sıvısı yağların kimyasal sindirimini yapar mı?',
      back: 'Hayır. Safra sindirim enzimi içermez; yağları küçük damlacıklara ayırarak mekanik (fiziksel) sindirim yapar ve lipazın yüzey alanını artırır.',
      hint: 'Kimyasal sindirimi pankreastan gelen lipaz enzimi yapar.',
      tags: ['sindirim'],
    },
    {
      id: 'biyo11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      front: 'Atardamarlardan hangisi oksijence fakir (kirli) kan taşır?',
      back: 'Akciğer atardamarı (sağ karıncıktan akciğerlere gider). Akciğer toplardamarı ise oksijence zengin temiz kan taşır.',
      hint: 'Küçük kan dolaşımındaki damarlar genel kuralın tersidir.',
      tags: ['dolasim'],
    },
    {
      id: 'biyo11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      front: 'Aktif bağışıklık ile pasif bağışıklık arasındaki fark nedir?',
      back: 'Aktif bağışıklıkta vücut kendi antikorunu üretir (hastalık geçirme veya aşı, uzun süreli). Pasif bağışıklıkta hazır antikor verilir (serum veya anne sütü, kısa süreli).',
      hint: 'Aşı koruyucudur, serum tedavi edicidir.',
      tags: ['bagisiklik'],
    },
    {
      id: 'biyo11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      front: 'Nefronda süzülme sırasında ATP harcanır mı?',
      back: 'Hayır. Süzülme yüksek glomerulus kan basıncının etkisiyle pasif olarak gerçekleşir; ATP geri emilim ve salgılama sırasında harcanır.',
      hint: 'Süzülme basınç farkıyla gerçekleşen fiziksel bir olaydır.',
      tags: ['uriner-sistem'],
    },
    {
      id: 'biyo11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u1',
      topicId: 'biyo11-u1-t3',
      front: 'Menstrual döngüde ovulasyonu (yumurtlamayı) hangi hormon tetikler?',
      back: 'LH (Luteinize edici hormon) düzeyindeki ani artış yaklaşık 14. günde olgun folikülün yırtılmasını ve ovulasyonu sağlar.',
      hint: 'Hipofizin ön lobundan salgılanır ve korpus luteum oluşumunu başlatır.',
      tags: ['ureme'],
    },
    {
      id: 'biyo11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u2',
      topicId: 'biyo11-u2-t1',
      front: 'Ekoton bölgelerinin temel özelliği nedir?',
      back: 'İki farklı komünitenin geçiş alanı olduğu için tür çeşitliliği ve rekabet fazla, her türden birey sayısı ise nispeten azdır.',
      hint: 'Kesişim kümesi gibi düşün.',
      tags: ['ekoloji', 'komunite'],
    },
    {
      id: 'biyo11-fc9',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u3',
      topicId: 'biyo11-u3-t1',
      front: 'Tropizma ile nasti hareketi arasındaki temel mekanizma farkı nedir?',
      back: 'Tropizma uyaranın yönüne bağlı oksin/asimetrik büyüme hareketidir; nasti uyaranın yönünden bağımsız turgor basıncı değişimine dayanır.',
      hint: 'Biri hormonla büyüme, diğeri su basıncı değişimi.',
      tags: ['tropizma', 'nasti', 'maarif-2026'],
    },
    {
      id: 'biyo11-fc10',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'biyoloji',
      unitId: 'biyo11-u4',
      topicId: 'biyo11-u4-t1',
      front: 'Homeostazide negatif geri bildirime iki örnek ver.',
      back: '1) Kan glikozunun insülin-glukagon ile dengelenmesi, 2) Kanda tiroksin artınca hipofizin TSH salgısını azaltması.',
      hint: 'Hedef değerden sapmayı ters yönde düzelten döngüler.',
      tags: ['homeostazi', 'maarif-2026'],
    },
  ],
};
