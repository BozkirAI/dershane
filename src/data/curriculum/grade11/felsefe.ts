import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Felsefe: SubjectCurriculum = {
  id: 'felsefe',
  name: 'Felsefe',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'ortak',
  description:
    '11. sınıf Felsefe müfredatı: MÖ 6. yüzyıldan 20. yüzyıla kadar kronolojik felsefe tarihi (İlk Çağ, Orta Çağ Hristiyan ve İslam felsefesi, Rönesans-17. yy, Aydınlanma-19. yy ve 20. yy çağdaş felsefe akımları).',
  units: [
    {
      id: 'fel11-u1',
      title: 'MÖ 6. Yüzyıl - MS 2. Yüzyıl Felsefesi',
      order: 1,
      topics: [
        {
          id: 'fel11-u1-t1',
          unitId: 'fel11-u1',
          title: 'Doğa Filozofları, Sofistler, Sokrates, Platon ve Aristoteles',
          kazanimlar: [
            '11.1.1. Felsefenin ortaya çıkışını ve İlk Çağ doğa filozoflarının arkhe (ilk neden) arayışını açıklar.',
            '11.1.2. Sofistler ile Sokratesin bilgi ve ahlak anlayışlarını karşılaştırır.',
            '11.1.3. Platonun idealar kuramını ve Aristotelesin dört neden ile altın orta anlayışını açıklar.',
          ],
          ozet:
            'İlk Çağ felsefesi Anadolu kıyılarında (Milet) mitoloji yerine akılla evrenin ilk maddesini (arkhe) aramakla başladı; ardından Sokrates, Platon ve Aristotelesle insan, bilgi ve devlet felsefesine yöneldi.',
          konuAnlatimi:
            'Felsefe MÖ 6. yüzyılda Batı Anadoludaki İyonya kentlerinde doğdu. Doğa filozofları evrenin ana maddesini (arkhe) sorguladı: Thales su, Anaksimenes hava, Anaksimandros sınırsız olan apeiron, Herakleitos ateş ve sürekli değişim (logos), Parmenides değişmeyen tek varlık, Demokritos ise bölünmeyen atomlar dedi.\n\nMÖ 5. yüzyılda Atinada demokrasi ve hitabet öne çıkınca Sofistler (Protagoras, Gorgias) bilgi ve ahlakın kişiden kişiye değiştiğini (rölativizm) savundu ("İnsan her şeyin ölçüsüdür"). Sokrates ise değişmez, evrensel ahlak ve bilgi olduğunu ileri sürdü; karşısındakine sorular sorarak doğuştan gelen bilgileri açığa çıkardığı ironi ve maiotik (doğurtma) yöntemini kullandı.\n\nPlaton gerçek varlıkların duyu dünyasında değil akılla kavranan idealar dünyasında olduğunu savundu (İdealar Kuramı); devletin filozoflar tarafından yönetilmesini önerdi. Öğrencisi Aristoteles ideaları ayrı bir evrende aramadı, formun (özün) maddenin içinde olduğunu söyledi. Aristoteles her varlığı dört nedenle (maddi, formel, fail, ereksel) açıkladı; ahlakta ise aşırılıklardan uzak durmayı öğütleyen "altın orta" (ölçülülük) ilkesini geliştirdi.',
          anahtarKavramlar: [
            {
              term: 'Arkhe',
              definition:
                'İlk Çağ doğa filozoflarına göre evrendeki tüm varlıkların kendisinden türediği ilk madde ve temel ilkedir.',
            },
            {
              term: 'Maiotik (Doğurtma) Yöntemi',
              definition:
                'Sokratesin soru-cevap diyaloğuyla muhatabının zihninde gizli olan doğru bilgiyi açığa çıkarma yöntemidir.',
            },
            {
              term: 'Altın Orta',
              definition:
                'Aristotelesin erdemi iki aşırı uç arasındaki dengeli orta nokta olarak tanımlayan ahlak ilkesidir (örneğin cesaret, korkaklık ile çılgınlık arasındadır).',
            },
          ],
          ornekler: [
            {
              soru: 'Herakleitosun "Aynı ırmakta iki kez yıkanılmaz" sözü hangi varlık anlayışını ifade eder?',
              cozum:
                'Evrende hiçbir şeyin sabit kalmadığını, her şeyin zıtların çatışmasıyla sürekli bir akış ve oluş içinde olduğunu (oluşçuluk) ifade eder.',
            },
          ],
        },
      ],
    },
    {
      id: 'fel11-u2',
      title: 'MS 2. Yüzyıl - MS 15. Yüzyıl Felsefesi',
      order: 2,
      topics: [
        {
          id: 'fel11-u2-t1',
          unitId: 'fel11-u2',
          title: 'Hristiyan Felsefesi ve İslam Felsefesi',
          kazanimlar: [
            '11.2.1. Patristik ve Skolastik dönem Hristiyan felsefesinin temel problemlerini (inanç-akıl, tümeller, Tanrının kanıtlanması) açıklar.',
            '11.2.2. İslam felsefesinin temel yaklaşımlarını (Meşşailik, İşrakilik, Gazali, İbn Haldun) ve çeviri faaliyetlerinin etkisini değerlendirir.',
          ],
          ozet:
            'Orta Çağda Hristiyan felsefesi inancı akılla temellendirmeye çalışırken, İslam dünyasında 8-12. yüzyıllar arasında yapılan çeviri ve telif çalışmaları bilim ve felsefeyi Avrupaya aktardı.',
          konuAnlatimi:
            'MS 2-15. yüzyıl Hristiyan felsefesi Patristik (Kilise Babaları, örn. Augustinus) ve Skolastik (manastır ve üniversite okulları, örn. Anselmus, Aquinalı Thomas, Ockhamlı William) olmak üzere ikiye ayrılır. Temel tartışma konuları Tanrının varlığının ontolojik ve kozmolojik kanıtları, kötülük problemi, ruhun ölümsüzlüğü ve tümeller tartışmasıdır (kavram realizmi, kavramsalcılık, adcılık).\n\nİslam felsefesinde Antik Yunan eserlerinin Beytülhikmede Arapçaya çevrilmesiyle canlı bir düşünce geleneği doğdu. El-Kindi ilk İslam filozofu kabul edilir. Farabi (El-Medinetül Fazıla - Erdemli Şehir) ve İbn Sina (Zorunlu Varlık / Mümkün Varlık ayrımı) Aristotelesçi Meşşai geleneği İslam inancıyla uzlaştırdı. Gazali aklın metafizik hakikatlere ulaşmada tek başına yetersiz kaldığını, kalp gözü ve sezginin (tasavvuf) gerektiğini savundu. Endülüslü İbn Rüşd ise din ile felsefenin çelişmediğini, hakikatin tek olduğunu belirterek Aristoteles şerhleriyle Avrupa Rönesansını derinden etkiledi. İbn Haldun Mukaddime adlı eserinde toplum ve devletin canlı organizmalar gibi doğup büyüyüp çöktüğünü ileri sürerek tarih felsefesi ve sosyolojinin öncüsü oldu.',
          anahtarKavramlar: [
            {
              term: 'Skolastik Felsefe',
              definition:
                'Hristiyan dogmalarını Aristoteles mantığıyla savunmaya ve öğretmeye çalışan Orta Çağ okul felsefesidir.',
            },
            {
              term: 'Zorunlu Varlık (Vacibül Vücud)',
              definition:
                'İbn Sinaya göre varlığı başka bir nedene bağlı olmayan, kendiliğinden zorunlu olan tek varlıktır (Tanrı).',
            },
            {
              term: 'Asabiyet',
              definition:
                'İbn Halduna göre bir topluluğu bir arada tutan ve devleti kuran dayanışma ve aidiyet bağıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Anselmusun "Zihinde düşünülebilen en mükemmel varlık olan Tanrı yalnızca zihinde değil gerçeklikte de var olmalıdır" kanıtı hangi kanıt türüdür?',
              cozum:
                'Tanrı kavramının kendi tanımından hareketle varlığını çıkarsayan ontolojik kanıttır.',
            },
          ],
        },
      ],
    },
    {
      id: 'fel11-u3',
      title: '15. Yüzyıl - 17. Yüzyıl Felsefesi',
      order: 3,
      topics: [
        {
          id: 'fel11-u3-t1',
          unitId: 'fel11-u3',
          title: 'Hümanizm, Bilimsel Yöntem, Kartezyen Felsefe ve Hukuk-Ütopya',
          kazanimlar: [
            '11.3.1. Rönesans hümanizmi ve Francis Baconun tümevarım yöntemini açıklar.',
            '11.3.2. Descartesın metodik şüphesini ve düalist varlık anlayışını analiz eder.',
            '11.3.3. Machiavelli, Thomas Hobbes ve Rönesans ütopyalarını (More, Campanella) karşılaştırır.',
          ],
          ozet:
            '15-17. yüzyıllarda felsefe kilise otoritesinden koparak insana, doğaya ve bilimsel deneye yöneldi; Descartes metodik şüpheyle modern rasyonalizmi, Bacon ise deneysel tümevarımı kurdu.',
          konuAnlatimi:
            'Rönesans ile birlikte skolastik düşüncenin yerini insanı ve aklını merkeze alan hümanizm aldı. Kopernik güneş merkezli evren modelini, Galileo deney ve matematiğe dayalı fiziği, Newton ise evrensel kütle çekimini ortaya koydu. Francis Bacon "Bilgi güçtür" diyerek zihni önyargılardan (idollerden) arındırıp gözlem ve deneye dayalı tümevarım yöntemini önerdi.\n\nRene Descartes kesin bilgiye ulaşmak için her şeyden yöntemli biçimde şüphelendi (metodik şüphe); şüphe ederken düşündüğünden şüphe edemeyeceğini görerek "Düşünüyorum, o hâlde varım (Cogito ergo sum)" ilkesine ulaştı. Descartes varlığı ruh (düşünen töz) ve madde (yer kaplayan töz) şeklinde iki ayrı tözle açıkladı (düalizm). Siyaset felsefesinde Thomas Hobbes doğa durumunda "insan insanın kurdudur" diyerek güvenlik için hakların toplumsal sözleşmeyle güçlü bir egemene (Leviathan) devredildiğini savundu. Thomas More (Ütopya) ve Campanella (Güneş Ülkesi) özel mülkiyetin olmadığı eşitlikçi ideal toplum tasarımları yazdı.',
          anahtarKavramlar: [
            {
              term: 'Metodik Şüphe',
              definition:
                'Descartesın kesin ve sarsılmaz doğru bilgiye ulaşmak için geçici bir araç olarak kullandığı yöntemli kuşkudur.',
            },
            {
              term: 'Ütopya',
              definition:
                'Gerçekte henüz var olmayan ancak gelecekte ulaşılması istenen ideal devlet ve toplum tasarımıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Descartesın şüphesi ile İlk Çağ Septiklerinin (kuşkucularının) şüphesi arasındaki temel fark nedir?',
              cozum:
                'Septikler şüpheyi amaç hâline getirip kesin bilginin imkânsız olduğunu savunurken, Descartes şüpheyi kesin bilgiye ulaşmak için geçici bir yöntem (araç) olarak kullanır.',
            },
          ],
        },
      ],
    },
    {
      id: 'fel11-u4',
      title: '18. Yüzyıl - 19. Yüzyıl Felsefesi',
      order: 4,
      topics: [
        {
          id: 'fel11-u4-t1',
          unitId: 'fel11-u4',
          title: 'Aydınlanma, Empirizm, Kritisizm, Ödev Ahlakı ve Diyalektik İdealizm',
          kazanimlar: [
            '11.4.1. Aydınlanma felsefesinin temel ilkelerini, John Lockun empirizmini ve Kantın kritisizmini açıklar.',
            '11.4.2. Kantın ödev ahlakı, Benthamın faydacılığı ve Hegelin diyalektik sistemini karşılaştırır.',
          ],
          ozet:
            'Immanuel Kant, Aydınlanmayı "insanın kendi suçuyla düştüğü ergin olmama durumundan kurtulması" olarak tanımladı ve bilgi felsefesinde rasyonalizm ile empirizmi uzlaştırdı.',
          konuAnlatimi:
            '18. yüzyıl Aydınlanma Çağı, aklın rehberliğinde özgürlük, laiklik ve bilimsel ilerlemeyi savundu. John Locke doğuştan bilgi olmadığını, insan zihninin doğuşta boş bir levha (tabula rasa) olduğunu ve tüm bilgilerin deneyimden geldiğini ileri sürdü (empirizm). Jean-Jacques Rousseau "Toplumsal Sözleşme" eserinde egemenliğin genel iradeye (halka) ait olduğunu savunarak Fransız İhtilaline zemin hazırladı.\n\nImmanuel Kant hem rasyonalizmi hem empirizmi eleştirerek sentezledi (kritisizm): "Görüsüz kavramlar boş, kavramsız görüler kördür." Yani bilgi deneyle başlar ancak zihnin doğuştan gelen a priori formları tarafından işlenir. Ahlakta ise eylemin sonucuna değil iyi niyete ve evrensel ödev bilincine bakan ödev ahlakını geliştirdi. 19. yüzyılda Georg Wilhelm Friedrich Hegel tüm gerçekliği Geist (Evrensel Akıl/Tin) kavramıyla ve tez-antitez-sentez diyalektik süreciyle açıkladı. Auguste Comte ise yalnızca gözlenebilir olgulara dayanan bilimsel bilgiyi geçerli sayan pozitivizmi kurdu.',
          anahtarKavramlar: [
            {
              term: 'Tabula Rasa',
              definition:
                'John Lockea göre insan zihninin doğuştan hiçbir bilgi taşımayan boş bir levha olmasıdır.',
            },
            {
              term: 'Ödev Ahlakı',
              definition:
                'Kantın çıkar veya sonuç gözetmeksizin yalnızca ahlak yasasına saygıdan dolayı yapılan eylemleri ahlaki sayan anlayışıdır.',
            },
            {
              term: 'Diyalektik (Tez-Antitez-Sentez)',
              definition:
                'Hegelin varlık ve düşüncenin karşıtların çatışıp daha üst bir aşamada birleşmesiyle ilerlediğini açıklayan yöntemidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Bir tüccarın müşterisini aldatmamasının nedeni yalnızca "müşteri kaybetmemek" ise Kantın ödev ahlakına göre bu davranış ahlaki sayılır mı?',
              cozum:
                'Hayır. Davranış ödeve uygun görünse de çıkara dayandığı için ödevden dolayı yapılmamıştır; Kant için ahlaki değer yalnızca iyi niyet ve ödev bilincindedir.',
            },
          ],
        },
      ],
    },
    {
      id: 'fel11-u5',
      title: '20. Yüzyıl Felsefesi',
      order: 5,
      topics: [
        {
          id: 'fel11-u5-t1',
          unitId: 'fel11-u5',
          title: 'Çağdaş Felsefe Akımları ve Türkiyede Felsefe',
          kazanimlar: [
            '11.5.1. Fenomenoloji, hermeneutik, varoluşçuluk, diyalektik materyalizm, mantıkçı pozitivizm ve yeni ontolojiyi ayırt eder.',
            '11.5.2. Karl Popperın yanlışlanabilirlik ve Thomas Kuhnun paradigma kavramlarını açıklar.',
          ],
          ozet:
            '20. yüzyıl felsefesi dil analizi, bilim felsefesi, varoluşsal özgürlük ve anlam yorumu etrafında uzmanlaştı.',
          konuAnlatimi:
            '20. yüzyıl felsefesinde birçok özgün akım gelişti:\n- Fenomenoloji (Edmund Husserl): Nesnelerin özüne ulaşmak için önyargıları ve rastlantısal özellikleri paranteze alma yöntemini kullanır.\n- Hermeneutik (Dilthey, Gadamer): İnsan eylemlerini, tarihî olayları ve metinleri kendi bağlamı içinde anlamayı ve yorumlamayı hedefler.\n- Varoluşçuluk / Egzistansiyalizm (Jean-Paul Sartre, Albert Camus): "Varoluş özden önce gelir." İnsan önce dünyaya gelir, sonra kendi özgür seçimleriyle kendi özünü ve sorumluluğunu kurar.\n- Diyalektik Materyalizm (Karl Marx): Hegelin diyalektiğini maddi ve ekonomik üretim ilişkilerine uygular.\n- Mantıkçı Pozitivizm (Carnap, Wittgenstein): Bilimsel önermeleri mantıksal çözümleme ve doğrulanabilirlik ölçütüyle inceler. Bilim felsefesinde Karl Popper doğrulama yerine yanlışlanabilirliği, Thomas Kuhn ise bilim tarihindeki sıçramaları açıklayan paradigma değişimini öne sürdü.\n- Yeni Ontoloji (Nicolai Hartmann): Varlığı inorganik, organik, ruhsal ve tinsel olmak üzere dört katmanda inceler.\n\nTürkiyede 20. yüzyılda Hilmi Ziya Ülken, Nurettin Topçu, Takiyettin Mengüşoğlu, Macit Gökberk, İoanna Kuçuradi ve Uluğ Nutku felsefe tarihine, insan felsefesine ve etik alanına önemli katkılar sağladı.',
          anahtarKavramlar: [
            {
              term: 'Varoluşçuluk',
              definition:
                'İnsanın önceden belirlenmiş bir özü olmadığını, özgür seçimleriyle kendini yarattığını savunan Sartre öncülüğündeki akımdır.',
            },
            {
              term: 'Paradigma',
              definition:
                'Thomas Kuhna göre belirli bir dönemde bilim insanları topluluğunun paylaştığı ortak kuramsal çerçeve ve bakış açısıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Karl Poppera göre bir kuramın bilimsel sayılabilmesinin temel ölçütü nedir?',
              cozum:
                'Yanlışlanabilirliktir; yani hangi gözlem veya deneyin o kuramı çürütebileceğinin önceden belirtilebilmesidir.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'fel11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u1',
      topicId: 'fel11-u1-t1',
      kazanimCode: '11.1.2',
      difficulty: 'kazanim',
      stem: '"İnsan her şeyin ölçüsüdür; rüzgâr üşüyen için soğuk, üşümeyen için ılıktır." sözüyle bilginin ve doğruluğun kişiden kişiye değiştiğini savunan İlk Çağ yaklaşımı aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Sofistlerin göreceliliği (rölativizm)' },
        { key: 'B', text: 'Platonun idealar kuramı' },
        { key: 'C', text: 'Descartesın rasyonalizmi' },
        { key: 'D', text: 'Comteun pozitivizmi' },
        { key: 'E', text: 'Aristotelesin altın orta öğretisi' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Söz, ünlü Sofist Protagorasa aittir ve duyulara dayalı bilginin herkese göre değiştiğini (rölativizm) ifade eder.',
      ],
      hint: 'Protagoras ve Gorgias hangi İlk Çağ grubuna aittir?',
      tags: ['ilk-cag', 'sofistler'],
      source: 'core',
    },
    {
      id: 'fel11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u2',
      topicId: 'fel11-u2-t1',
      kazanimCode: '11.2.2',
      difficulty: 'standart',
      stem: 'Devletlerin tıpkı canlı organizmalar gibi doğduğunu, büyüdüğünü, olgunlaştığını ve asabiyet bağının zayıflamasıyla çöktüğünü "Mukaddime" adlı eserinde dile getiren İslam düşünürü kimdir?',
      options: [
        { key: 'A', text: 'El-Kindi' },
        { key: 'B', text: 'Farabi' },
        { key: 'C', text: 'İbn Sina' },
        { key: 'D', text: 'İbn Haldun' },
        { key: 'E', text: 'Gazali' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'İbn Haldun, Mukaddime eserinde toplumsal dayanışma (asabiyet) kavramıyla devletlerin yükseliş ve çöküş yasalarını incelemiştir.',
      ],
      hint: 'Mukaddime ve asabiyet kavramlarını hatırla.',
      tags: ['islam-felsefesi', 'ibn-haldun'],
      source: 'core',
    },
    {
      id: 'fel11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u3',
      topicId: 'fel11-u3-t1',
      kazanimCode: '11.3.2',
      difficulty: 'standart',
      stem: 'Descartesın "Düşünüyorum, o hâlde varım" sonucuna ulaşırken izlediği metodik şüphe sürecinin amacı aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Hiçbir doğru bilginin bulunamayacağını kanıtlamak' },
        { key: 'B', text: 'Kuşku duyulamayacak kadar açık, seçik ve kesin bir başlangıç bilgisine ulaşmak' },
        { key: 'C', text: 'Duyu verilerinin akıldan daha güvenilir olduğunu göstermek' },
        { key: 'D', text: 'Skolastik otoriteye sorgusuz bağlanmayı sağlamak' },
        { key: 'E', text: 'Dil analizleriyle metafizik cümleleri elenmek' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Descartes kuşkuyu bir amaç olarak değil, tüm zayıf inançları ayıklayıp sarsılmaz bir temel bilgiye (Cogito) ulaşmak için yöntem olarak kullanmıştır.',
      ],
      hint: 'Descartes septik değil, rasyonalist bir filozoftur.',
      tags: ['descartes', 'rasyonalizm'],
      source: 'core',
    },
    {
      id: 'fel11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u4',
      topicId: 'fel11-u4-t1',
      kazanimCode: '11.4.1',
      difficulty: 'yeni_nesil',
      stem: 'Immanuel Kant, "Deneyim olmadan kavramlarımız boş, kavramlar olmadan duyusal algılarımız kördür" derken bilgi felsefesindeki hangi iki akımı uzlaştırmıştır?',
      options: [
        { key: 'A', text: 'Rasyonalizm ve Empirizm' },
        { key: 'B', text: 'Nihilizm ve Varoluşçuluk' },
        { key: 'C', text: 'Pozitivizm ve Hermeneutik' },
        { key: 'D', text: 'Materyalizm ve Dualizm' },
        { key: 'E', text: 'Pragmatizm ve Septisizm' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Rasyonalizm bilgiyi yalnızca akla, empirizm yalnızca deneye dayandırır.',
        'Kant (kritisizm), bilginin ham maddesinin deneyden (duyulardan), düzenleyici biçiminin ise aklın a priori kategorilerinden geldiğini söyleyerek iki akımı uzlaştırır.',
      ],
      hint: 'Kavramlar aklı (rasyonalizm), duyusal algılar deneyi (empirizm) temsil eder.',
      tags: ['kant', 'kritisizm', 'aydinlanma'],
      source: 'core',
    },
    {
      id: 'fel11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u5',
      topicId: 'fel11-u5-t1',
      kazanimCode: '11.5.1',
      difficulty: 'yeni_nesil',
      stem: 'Jean-Paul Sartrea göre bir kâğıt bıçağının önce tasarımı (özü) zihinde belirlenir, sonra üretilir; ancak insanda durum bunun tam tersidir: "Varoluş özden önce gelir." Bu yargıdan aşağıdakilerden hangisine ulaşılır?',
      options: [
        { key: 'A', text: 'İnsanın karakteri doğmadan önce kaderle kesin biçimde çizilmiştir.' },
        { key: 'B', text: 'İnsan özgür seçimleriyle kendini ve kendi değerlerini bizzat oluşturur; bu yüzden eylemlerinden tam sorumludur.' },
        { key: 'C', text: 'İnsan yalnızca içgüdülerinin yönlendirdiği mekanik bir varlıktır.' },
        { key: 'D', text: 'Doğru bilgi yalnızca laboratuvar deneyleriyle elde edilebilir.' },
        { key: 'E', text: 'Toplum kuralları bireyin tüm kararlarını önceden belirlemelidir.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Varoluşçuluğa göre insan önceden tanımlanmış sabit bir doğayla gelmez; yaptığı seçimlerle kim olduğunu belirler ve özgürlüğünün sorumluluğunu taşır.',
      ],
      hint: 'Varoluşçulukta özgürlük ve sorumluluk ayrılmaz ikilidir.',
      tags: ['varoluscuk', 'sartre', '20-yuzyil'],
      source: 'core',
    },
    {
      id: 'fel11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u5',
      topicId: 'fel11-u5-t1',
      kazanimCode: '11.5.2',
      difficulty: 'derece',
      stem: 'Bilim felsefesinde Thomas Kuhn, bilimin düz bir çizgide kesintisiz birikerek ilerlemediğini; mevcut bilimsel çerçevenin açıklayamadığı bunalımlar biriktiğinde köklü bir devrimle yeni bir bakış açısına geçildiğini savunur. Kuhnun bilimsel devrimleri açıklamak için kullandığı temel kavram aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Tabula rasa' },
        { key: 'B', text: 'Paradigma' },
        { key: 'C', text: 'Paranteze alma' },
        { key: 'D', text: 'Arkhe' },
        { key: 'E', text: 'Ödev yasası' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Thomas Kuhn "Bilimsel Devrimlerin Yapısı" eserinde olağan bilim dönemlerinin paylaştığı ortak kuramsal çerçeveye "paradigma" adını verir.',
        'Anomaliler biriktiğinde eski paradigma terk edilir ve yeni bir paradigmaya geçilir (örneğin Batlamyus sisteminden Kopernik sistemine geçiş).',
      ],
      hint: 'Bilim topluluğunun paylaştığı ortak bakış açısı ve kurallar bütünü.',
      tags: ['bilim-felsefesi', 'kuhn', 'paradigma'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'fel11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u1',
      topicId: 'fel11-u1-t1',
      kazanimCode: '11.1.3',
      prompt:
        'Platon ile Aristotelesin varlık (gerçeklik) anlayışları arasındaki temel farkı "idealar" ve "madde-form" kavramları üzerinden açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Platonun gerçek varlıkları duyular üstü ayrı bir İdealar dünyasında konumlandırdığını açıklama', points: 5 },
        { step: 'Aristotelesin özün (formun) ayrı bir dünyada değil, doğrudan duyusal nesnelerin (maddenin) içinde bulunduğunu savunduğunu açıklama', points: 5 },
      ],
      modelAnswer:
        'Platon evreni ikiye ayırır: duyularla algılanan değişken nesneler dünyası (kopyalar) ve yalnızca akılla kavranan değişmez İdealar dünyası (gerçek varlıklar). Aristoteles ise bu ikiliği reddeder; ona göre form (öz) ile madde birbirinden ayrı dünyalarda bulunmaz. Her somut nesne, maddenin belirli bir form kazanmış hâlidir; dolayısıyla gerçeklik bizzat içinde yaşadığımız tekil varlıklardadır.',
    },
    {
      id: 'fel11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u4',
      topicId: 'fel11-u4-t1',
      kazanimCode: '11.4.2',
      prompt:
        'Kantın ödev ahlakı ile Jeremy Benthamın faydacılık (utilitarizm) ahlakını bir eylemin ahlaki değerini belirleyen ölçüt bakımından karşılaştırınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Kantta eylemin değerinin sonucuna değil, arkasındaki iyi niyete ve evrensel ödev yasasına bağlı olduğunu belirtme', points: 5 },
        { step: 'Benthamda eylemin değerinin doğurduğu sonuca (en çok sayıda insana en yüksek fayda/mutluluk) göre ölçüldüğünü belirtme', points: 5 },
      ],
      modelAnswer:
        'Kantın ödev ahlakı niyet ve ilke odaklıdır: bir davranışın ahlaki olması için hiçbir çıkar gözetmeden, herkes için geçerli olmasını isteyebileceğimiz evrensel bir ödev bilinciyle yapılması gerekir; sonucu ne olursa olsun niyet belirleyicidir. Benthamın faydacılığı ise sonuç odaklıdır: bir eylemin iyi ya da kötü olması, en fazla sayıda insana en yüksek düzeyde fayda ve mutluluk üretip üretmemesine göre değerlendirilir.',
    },
    {
      id: 'fel11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u5',
      topicId: 'fel11-u5-t1',
      kazanimCode: '11.5.1',
      prompt:
        'Edmund Husserlin fenomenoloji yönteminde "paranteze alma" ne anlama gelir ve ne amaçla uygulanır?',
      maxPoints: 10,
      rubric: [
        { step: 'Paranteze almayı, önyargıları, gündelik kabulleri ve nesnenin rastlantısal özelliklerini geçici olarak askıya alma şeklinde tanımlama', points: 5 },
        { step: 'Amacın nesnenin değişmeyen saf özüne (fenomenin özüne) bilinç yoluyla ulaşmak olduğunu açıklama', points: 5 },
      ],
      modelAnswer:
        'Husserle göre günlük yaşamda nesnelere kültür, tarih ve alışkanlık kaynaklı önyargılarla bakarız. Paranteze alma (epokhe), nesneye ilişkin bu ön kabulleri ve rastlantısal nitelikleri geçici olarak bir kenara bırakma işlemidir. Amaç, kabukları soyarak nesnenin bilince doğrudan verilen değişmez özünü saf biçimde kavramaktır.',
    },
  ],
  flashcards: [
    {
      id: 'fel11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u1',
      topicId: 'fel11-u1-t1',
      front: 'Tarihte bilinen ilk filozof kabul edilen ve arkhe olarak "su"yu gösteren düşünür kimdir?',
      back: 'Miletli Thales (MÖ 6. yüzyıl).',
      hint: 'İyonya doğa filozoflarının ilkidir.',
      tags: ['ilk-cag', 'arkhe'],
    },
    {
      id: 'fel11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u1',
      topicId: 'fel11-u1-t1',
      front: 'Aristotelesin varlığı açıkladığı "dört neden" nelerdir?',
      back: 'Maddi neden, formel neden, fail (etkin) neden ve ereksel (amaçsal) neden.',
      hint: 'Bir heykelin mermeri, biçimi, heykeltıraşı ve yapılma amacı.',
      tags: ['aristoteles'],
    },
    {
      id: 'fel11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u2',
      topicId: 'fel11-u2-t1',
      front: 'Farabinin ideal devlet tasarımını anlattığı ünlü eseri hangisidir?',
      back: 'El-Medinetül Fazıla (Erdemli Şehir).',
      hint: 'İslam dünyasında Muallim-i Sani (İkinci Öğretmen) unvanıyla anılır.',
      tags: ['islam-felsefesi', 'farabi'],
    },
    {
      id: 'fel11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u3',
      topicId: 'fel11-u3-t1',
      front: '"Bilgi güçtür" diyerek doğayı deney ve tümevarımla incelemeyi öneren Rönesans filozofu kimdir?',
      back: 'Francis Bacon (Novum Organum adlı eserinde idoller kuramını ortaya koymuştur).',
      hint: 'Modern bilimsel tümevarımın kurucusu.',
      tags: ['rönesans', 'bacon'],
    },
    {
      id: 'fel11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u4',
      topicId: 'fel11-u4-t1',
      front: 'John Lockea göre insan zihninin doğuştaki durumunu anlatan Latince kavram nedir?',
      back: 'Tabula rasa (boş levha); tüm bilgiler deneyimle sonradan edinilir.',
      hint: 'Empirizmin temel metaforu.',
      tags: ['empirizm', 'locke'],
    },
    {
      id: 'fel11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u4',
      topicId: 'fel11-u4-t1',
      front: 'Hegelin diyalektik sürecinin üç aşaması nedir?',
      back: 'Tez (sav) -> Antitez (karşı sav) -> Sentez (birleşim).',
      hint: 'Her sentez yeni bir tez hâline gelerek ilerler.',
      tags: ['hegel', 'diyalektik'],
    },
    {
      id: 'fel11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u5',
      topicId: 'fel11-u5-t1',
      front: 'Metinlerin ve tarihî-insani eylemlerin anlamını bağlam içinde yorumlamayı inceleyen 20. yüzyıl akımı hangisidir?',
      back: 'Hermeneutik (Yorumbilim; Dilthey ve Hans-Georg Gadamer).',
      hint: 'Doğa bilimleri açıklar, insan bilimleri anlar.',
      tags: ['hermeneutik', '20-yuzyil'],
    },
    {
      id: 'fel11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'felsefe',
      unitId: 'fel11-u5',
      topicId: 'fel11-u5-t1',
      front: 'Karl Popperın bir önermenin bilimsel olup olmadığını ayırt etmek için koyduğu ölçüt nedir?',
      back: 'Yanlışlanabilirlik ilkesi (örneğin "Bütün kuğular beyazdır" tek bir siyah kuğuyla yanlışlanabildiği için bilimseldir).',
      hint: 'Doğrulamanın tersi bir eleme testi.',
      tags: ['bilim-felsefesi', 'popper'],
    },
  ],
};
