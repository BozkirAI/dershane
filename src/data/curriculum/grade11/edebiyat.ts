import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Edebiyat: SubjectCurriculum = {
  id: 'edebiyat',
  name: 'Türk Dili ve Edebiyatı',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'ortak',
  description:
    '11. sınıf Türk Dili ve Edebiyatı müfredatı: edebiyat-toplum ilişkisi ve edebî akımlar, hikâye, Tanzimat-Millî Edebiyat şiiri, makale, sohbet-fıkra, roman, tiyatro, eleştiri, mülakat-röportaj ve dil bilgisi.',
  units: [
    {
      id: 'edeb11-u1',
      title: 'Giriş: Edebiyat-Toplum İlişkisi ve Edebî Akımlar',
      order: 1,
      topics: [
        {
          id: 'edeb11-u1-t1',
          unitId: 'edeb11-u1',
          title: 'Edebiyatın Toplumla ve Sanat Akımlarıyla İlişkisi',
          kazanimlar: [
            '11.1.1. Edebiyat ile toplum arasındaki karşılıklı etkileşimi açıklar.',
            '11.1.2. Klasisizm, romantizm, realizm, natüralizm, parnasizm, sembolizm ve sürrealizm akımlarının temel özelliklerini ayırt eder.',
          ],
          ozet:
            'Edebî eserler içinde doğdukları toplumun dilinden, tarihî kırılmalarından ve zihniyetinden beslenir; her edebî akım kendinden önceki sanat anlayışına tepki olarak ortaya çıkar.',
          konuAnlatimi:
            'Edebiyat ile toplum arasında çift yönlü bir ilişki vardır. Yazar, yaşadığı dönemin savaşlarını, ekonomik dönüşümlerini ve günlük yaşamını metne taşır; güçlü edebî eserler de okuyucunun bakış açısını ve toplumsal duyarlılığını şekillendirir. Türk edebiyatında Tanzimat Fermanı sonrası Batı kaynaklı türlerin ve hak, adalet, hürriyet kavramlarının edebiyata girmesi bu etkileşimin açık bir örneğidir.\n\nBatı edebiyatında doğup Türk edebiyatını etkileyen başlıca akımlar şunlardır:\n- Klasisizm: Akıl ve sağduyuyu merkeze alır; soylu kişiler, seçkin dil ve tiyatroda üç birlik kuralı (yer, zaman, olay birliği) esastır. (Moliere, Racine, Şinasi)\n- Romantizm: Klasisizme tepki olarak duygu, hayal ve doğayı öne çıkarır; iyi-kötü karşıtlığı belirgindir, yazar metinde kişiliğini gizlemez. (Victor Hugo, Namık Kemal, Ahmet Mithat)\n- Realizm: Gözlem ve gerçeğe bağlılık esastır; yazar nesnel davranır, kişiliğini gizler. (Balzac, Flaubert, Halit Ziya Uşaklıgil, Yakup Kadri)\n- Natüralizm: Realizmin deneysel bilim ve soyaçekimle birleşmiş hâlidir; insan davranışı kalıtım ve çevreyle açıklanır. (Emile Zola, Nabizade Nazım, Hüseyin Rahmi Gürpınar)\n- Parnasizm: Şiirde realizmdir; biçim kusursuzluğu ve dış dünyanın nesnel tasviri önemlidir. (Tevfik Fikret, Yahya Kemal)\n- Sembolizm: Anlam açıklığı yerine musiki, sezgi ve simgeyi savunur; şiir anlaşılmak için değil hissedilmek içindir. (Baudelaire, Ahmet Haşim, Cahit Sıtkı Tarancı)',
          anahtarKavramlar: [
            {
              term: 'Üç Birlik Kuralı',
              definition:
                'Klasik tiyatroda tek bir olayın tek bir mekânda ve 24 saatlik zaman diliminde geçmesi kuralıdır.',
            },
            {
              term: 'Realizm',
              definition:
                'Romantizmin aşırı duygusallığına tepki olarak yaşamı tarafsız gözlemle yansıtan edebî akımdır.',
            },
            {
              term: 'Sembolizm',
              definition:
                'Dış dünyayı imgeler ve ahenkle sezdirmeyi amaçlayan, yoruma açık şiir akımıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Yazarın eserinde kendi kişiliğini gizlemeden okuyucuya öğüt vermesi ve karakterleri tek yönlü (tam iyi veya tam kötü) çizmesi hangi edebî akımın özelliğidir?',
              cozum:
                'Bu tutum romantizm akımının belirgin özelliğidir. Realizmde yazar nesnel kalır ve kişiliğini gizler.',
            },
          ],
        },
      ],
    },
    {
      id: 'edeb11-u2',
      title: 'Hikâye',
      order: 2,
      topics: [
        {
          id: 'edeb11-u2-t1',
          unitId: 'edeb11-u2',
          title: 'Cumhuriyet Dönemi (1923-1960) Hikâyesi',
          kazanimlar: [
            '11.2.1. 1923-1940 ve 1940-1960 dönemlerindeki hikâye eğilimlerini (olay ve durum hikâyesi) karşılaştırır.',
            '11.2.2. Dönemin temsilcilerini ve eserlerini tanır.',
          ],
          ozet:
            'Cumhuriyet döneminde Maupassant tarzı olay hikâyesinin yanında Memduh Şevket Esendal ve Sait Faik Abasıyanık öncülüğünde Çehov tarzı durum (kesit) hikâyesi yaygınlaşmıştır.',
          konuAnlatimi:
            '1923-1940 yılları arasında Cumhuriyetin ilk hikâyecileri Anadolu insanını, toplumsal dönüşümleri ve günlük yaşamı yalın bir Türkçeyle işledi. Bu dönemde Reşat Nuri Güntekin, Refik Halit Karay, Yakup Kadri Karaosmanoğlu ve Sabahattin Ali öne çıktı. Memduh Şevket Esendal, serim-düğüm-çözüm zincirine yaslanan olay hikâyesi yerine sıradan insanların hayatından bir anı anlatan durum hikâyesinin ilk güçlü örneklerini verdi.\n\n1940-1960 döneminde Türk hikâyeciliği dört ana eğilimde çeşitlendi:\n- Bireyin iç dünyasını esas alanlar: Peyami Safa, Tarık Buğra, Ahmet Hamdi Tanpınar, Halikarnas Balıkçısı.\n- Toplumcu gerçekçiler: Sabahattin Ali, Orhan Kemal, Kemal Tahir, Yaşar Kemal, Sadri Ertem, Samim Kocagöz (köy-kent çelişkisi, emek ve toprak sorunları).\n- Millî ve dinî duyarlılıkları yansıtanlar: Mustafa Necati Sepetçioğlu, Hüseyin Nihal Atsız, Sevinç Çokum.\n- Modernist hikâyeciler: Sait Faik Abasıyanık, Haldun Taner, Yusuf Atılgan, Nezihe Meriç (bireyin yalnızlığı, yabancılaşma, bilinç akışı).',
          anahtarKavramlar: [
            {
              term: 'Durum (Kesit) Hikâyesi',
              definition:
                'Merak uyandıran olay örgüsü yerine günlük yaşamdan küçük bir anı ve ruh hâlini merkeze alan Çehov tarzı hikâyedir.',
            },
            {
              term: 'Toplumcu Gerçekçilik',
              definition:
                'Köylü, işçi ve dar gelirli kesimlerin ekonomik ve sosyal sorunlarını tezli bir bakışla işleyen eğilimdir.',
            },
          ],
          ornekler: [
            {
              soru: 'Türk edebiyatında durum (Çehov tarzı) hikâyesinin en önemli iki temsilcisi kimdir?',
              cozum:
                'Memduh Şevket Esendal ve Sait Faik Abasıyanık durum hikâyesinin öncü isimleridir.',
            },
          ],
        },
      ],
    },
    {
      id: 'edeb11-u3',
      title: 'Şiir',
      order: 3,
      topics: [
        {
          id: 'edeb11-u3-t1',
          unitId: 'edeb11-u3',
          title: 'Tanzimat, Servetifünun, Fecriati ve Millî Edebiyat Şiiri',
          kazanimlar: [
            '11.3.1. Tanzimat I. ve II. dönem şiirlerinin konu, dil ve biçim özelliklerini karşılaştırır.',
            '11.3.2. Servetifünun, Fecriati, Saf Şiir ve Millî Edebiyat şiir anlayışlarını ayırt eder.',
          ],
          ozet:
            'Tanzimat I. dönemde toplumcu içerik eski nazım biçimleriyle yazılırken, Servetifünunda sone ve serbest müstezat gibi yeni biçimler öne çıkmış, Millî Edebiyatta ise hece ölçüsü ve sade Türkçe benimsenmiştir.',
          konuAnlatimi:
            'Tanzimat I. dönem şairleri (Şinasi, Namık Kemal, Ziya Paşa) vatan, hak, hukuk ve hürriyet gibi yeni konuları çoğunlukla gazel ve kaside gibi divan nazım biçimleriyle ve aruz ölçüsüyle işlediler ("Sanat toplum içindir"). Tanzimat II. dönemde (Recaizade Mahmut Ekrem, Abdülhak Hamit Tarhan) "Sanat sanat içindir" anlayışına geçildi; ölüm, doğa ve metafizik temalar ağırlık kazandı, "kulak için kafiye" savunuldu.\n\nServetifünun (Tevfik Fikret, Cenap Şahabettin) ağır ve sanatlı bir dille bireysel temaları işledi; Batıdan sone ve terzarima alındı, anjambman (anlamın dizeden dizeye taşması) kullanılarak nazım nesre yaklaştırıldı. Fecriati şairleri ("Sanat şahsi ve muhteremdir") arasında Ahmet Haşim, sembolizmden etkilenen saf şiir anlayışıyla öne çıktı.\n\n1911 yılında Genç Kalemler dergisinde yayımlanan Yeni Lisan makalesiyle başlayan Millî Edebiyat döneminde Mehmet Emin Yurdakul, Ziya Gökalp ve Beş Hececiler (Faruk Nafiz Çamlıbel, Orhan Seyfi Orhon, Yusuf Ziya Ortaç, Halit Fahri Ozansoy, Enis Behiç Koryürek) sade İstanbul Türkçesiyle ve hece ölçüsüyle Anadolu insanını anlattılar. Aynı dönemde Mehmet Akif Ersoy (toplumcu manzum hikâyeler, aruz) ve Yahya Kemal Beyatlı (neoklasik saf şiir, aruz ve tek heceli şiiri Ok) bağımsız çizgide kaldılar.',
          anahtarKavramlar: [
            {
              term: 'Anjambman',
              definition:
                'Şiirde cümlenin tek dizede bitmeyip sonraki dizelere taşmasıyla nazmın nesre yaklaştırılmasıdır.',
            },
            {
              term: 'Yeni Lisan Hareketi',
              definition:
                '1911 yılında Selanikte Genç Kalemler dergisinde Ömer Seyfettin, Ali Canip Yöntem ve Ziya Gökalp öncülüğünde başlatılan dilde sadeleşme hareketidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Şiirde "göz için kafiye" yerine "kulak için kafiye" ilkesini savunarak Servetifünun kuşağına öncülük eden Tanzimat II. dönem sanatçısı kimdir?',
              cozum:
                'Recaizade Mahmut Ekrem, Muallim Naci ile girdiği kafiye tartışmasında kulak için kafiye anlayışını savunmuştur.',
            },
          ],
        },
      ],
    },
    {
      id: 'edeb11-u4',
      title: 'Makale, Sohbet ve Fıkra',
      order: 4,
      topics: [
        {
          id: 'edeb11-u4-t1',
          unitId: 'edeb11-u4',
          title: 'Makale, Sohbet (Söyleşi), Fıkra ve Cümlenin Ögeleri',
          kazanimlar: [
            '11.4.1. Bilimsel ve edebî makalenin kanıtlama temelli yapısını inceler.',
            '11.5.1. Sohbet ve fıkra (köşe yazısı) türlerini anlatım tutumu açısından karşılaştırır.',
            '11.4.2. Cümlenin temel ve yardımcı ögelerini doğru ayırır.',
          ],
          ozet:
            'Makale öne sürdüğü tezi bilimsel verilerle kanıtlama zorunluluğu taşırken, sohbet ve fıkra öznel görüşleri kanıtlama amacı gütmeden samimi bir dille aktarır.',
          konuAnlatimi:
            'Makale, herhangi bir konuda bilgi vermek veya bir tezi savunmak amacıyla yazılan, nesnel verilere ve kanıtlamaya dayalı öğretici metindir. Türk edebiyatında ilk makale Şinasinin 1860 yılında Tercüman-ı Ahval gazetesinde yayımladığı "Tercüman-ı Ahval Mukaddimesi" kabul edilir.\n\nSohbet (söyleşi), yazarın karşısında biri varmış gibi soru-cevaplı ve içten bir üslupla yazdığı öznel düşünce yazısıdır (Ahmet Rasim, Nurullah Ataç, Şevket Rado). Fıkra (köşe yazısı) ise güncel siyasi, ekonomik veya toplumsal olayları gazete köşesinde kısa ve çarpıcı biçimde yorumlar (Ahmet Rasim, Falih Rıfkı Atay, Peyami Safa). Her iki türde de makaledeki gibi ispatlama kaygısı yoktur.\n\nCümlenin ögelerini bulurken ilk adım yüklemi, ikinci adım özneyi bulmaktır (sıra: YÖN - Yüklem, Özne, Nesne, Tümleçler). Tamlamalar, deyimler ve birleşik fiiller ögelere ayrılırken asla bölünmez. Yükleme sorulan "Ne?/Kim?" sorusu önce özneyi, ikinci kez sorulduğunda belirtisiz nesneyi; "Neyi?/Kimi?" belirtili nesneyi; "-e, -de, -den" ekli yer soruları dolaylı tümleci (yer tamlayıcısını); "Nasıl?, Ne zaman?, Ne kadar?, Niçin?" soruları ise zarf tümlecini verir.',
          anahtarKavramlar: [
            {
              term: 'Makale',
              definition:
                'Bir düşünceyi kanıtlamak ve bilgi vermek amacıyla açık, nesnel bir dille yazılan düşünce yazısıdır.',
            },
            {
              term: 'Fıkra (Köşe Yazısı)',
              definition:
                'Güncel olayları yazarın kendi bakış açısından kısa ve öznel biçimde değerlendiren gazete yazısıdır.',
            },
          ],
          ornekler: [
            {
              soru: '"Sabah erkenden kalkan öğrenciler bahçedeki çınar ağacının altında toplandı." cümlesinin öge dizilişi nedir?',
              cozum:
                'Yüklem: toplandı. Kim toplandı? Sabah erkenden kalkan öğrenciler (Özne). Nerede toplandı? bahçedeki çınar ağacının altında (Dolaylı Tümleç). Diziliş: Özne - Dolaylı Tümleç - Yüklem.',
            },
          ],
        },
      ],
    },
    {
      id: 'edeb11-u5',
      title: 'Roman, Tiyatro, Eleştiri ve Mülakat',
      order: 5,
      topics: [
        {
          id: 'edeb11-u5-t1',
          unitId: 'edeb11-u5',
          title: 'Cumhuriyet Romanı, Modern Tiyatro, Eleştiri, Mülakat ve Anlatım Bozuklukları',
          kazanimlar: [
            '11.6.1. 1923-1980 Cumhuriyet dönemi roman ve tiyatro eğilimlerini eser-yazar ilişkisiyle inceler.',
            '11.8.1. Eleştiri (tenkit), mülakat ve röportaj türlerinin özelliklerini ayırt eder.',
            '11.8.2. Anlama ve dil bilgisine dayalı anlatım bozukluklarını tespit eder.',
          ],
          ozet:
            'Eleştiri bir eserin olumlu ve olumsuz yönlerini ölçütlere dayanarak değerlendirir; mülakat soru-cevaba bağlı kalırken röportaj yazarın gözlem ve araştırmasını da içerir.',
          konuAnlatimi:
            '1923-1950 dönemi romanında Yakup Kadri (Yaban, Kiralık Konak), Halide Edib (Sinekli Bakkal), Reşat Nuri (Çalıkuşu), Peyami Safa (Dokuzuncu Hariciye Koğuşu) ve Sabahattin Ali (Kuyucaklı Yusuf) öne çıkar. 1950-1980 arasında ise Yaşar Kemal (İnce Memed), Orhan Kemal (Bereketli Topraklar Üzerinde), Kemal Tahir (Devlet Ana), Ahmet Hamdi Tanpınar (Huzur, Saatleri Ayarlama Enstitüsü), Yusuf Atılgan (Aylak Adam) ve Oğuz Atay (Tutunamayanlar) farklı roman çizgilerini temsil eder. Tiyatroda Muhsin Ertuğrul modern sahnelemeyi kurumsallaştırırken Haldun Taner (Keşanlı Ali Destanı ile ilk epik tiyatro), Turgut Özakman, Orhan Asena ve Güngör Dilmen önemli eserler verdi.\n\nEleştiri (tenkit) türünde Batılı anlamda ilk örnek Namık Kemalin Ziya Paşanın Harabat antolojisine karşı yazdığı "Tahrib-i Harabat" eseridir. Eleştiri esere, yazara, okura ve topluma dönük olabilir. Mülakatta görüşülen kişinin sözleri değiştirilmeden soru-cevap düzeninde aktarılır; röportajda ise yazar konuyu derinlemesine araştırır, gezi ve fotoğraf öğeleriyle kendi yorumunu katar (Yaşar Kemal bu türün ustalarındandır).\n\nAnlatım bozuklukları iki grupta incelenir: anlama dayalı bozukluklar (gereksiz sözcük kullanımı, sözcüğün yanlış anlamda veya yanlış yerde kullanılması, anlamca çelişen sözlerin bir arada kullanımı, mantık hatası) ve dil bilgisine dayalı bozukluklar (özne-yüklem uyumsuzluğu, öge eksikliği, tamlama ve ek yanlışları, çatı uyumsuzluğu).',
          anahtarKavramlar: [
            {
              term: 'Epik Tiyatro',
              definition:
                'İzleyiciyi oyunun büyüsüne kaptırmak yerine olaylara eleştirel gözle bakmasını sağlayan tiyatro anlayışıdır (Türk edebiyatında ilk örnek: Keşanlı Ali Destanı).',
            },
            {
              term: 'Tahrib-i Harabat',
              definition:
                'Namık Kemal tarafından Ziya Paşanın Harabat adlı antolojisini eleştirmek için yazılan ilk modern eleştiri eseridir.',
            },
          ],
          ornekler: [
            {
              soru: '"Bu mahallede aşağı yukarı tam kırk yıl yaşadık." cümlesindeki anlatım bozukluğunun nedeni nedir?',
              cozum:
                'Yaklaşık anlam veren "aşağı yukarı" sözü ile kesinlik bildiren "tam" sözcüğü anlamca çelişmektedir.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'edeb11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u1',
      topicId: 'edeb11-u1-t1',
      kazanimCode: '11.1.2',
      difficulty: 'kazanim',
      stem: 'Gözlemin yanına deneysel bilim anlayışını ve soyaçekim (kalıtım) ilkesini ekleyerek insan davranışlarını kalıtım ve çevre koşullarıyla açıklayan edebî akım aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Klasisizm' },
        { key: 'B', text: 'Romantizm' },
        { key: 'C', text: 'Natüralizm' },
        { key: 'D', text: 'Sembolizm' },
        { key: 'E', text: 'Parnasizm' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Natüralizm, Emile Zola öncülüğünde realizmin determinizm ve soyaçekim kavramlarıyla ileri taşınmış biçimidir.',
        'Romancıyı bir bilim insanı, romanı ise deney alanı olarak görür.',
      ],
      hint: 'Emile Zola ve deneysel roman kavramını hatırla.',
      tags: ['edebi-akimlar', 'naturalizm'],
      source: 'core',
    },
    {
      id: 'edeb11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u3',
      topicId: 'edeb11-u3-t1',
      kazanimCode: '11.3.1',
      difficulty: 'standart',
      stem: 'Tanzimat I. dönem şiiri ile Tanzimat II. dönem şiiri karşılaştırıldığında aşağıdaki yargılardan hangisi doğrudur?',
      options: [
        { key: 'A', text: 'I. dönemde bireysel temalar, II. dönemde vatan ve hürriyet gibi toplumsal temalar ağır basar.' },
        { key: 'B', text: 'I. dönemde "sanat toplum içindir" anlayışı, II. dönemde "sanat sanat içindir" anlayışı benimsenmiştir.' },
        { key: 'C', text: 'Her iki dönemde de divan şiiri nazım biçimleri tamamen terk edilip yalnızca hece ölçüsü kullanılmıştır.' },
        { key: 'D', text: 'II. dönemde dil I. döneme göre çok daha sadeleşmiş ve halk konuşma diline inmiştir.' },
        { key: 'E', text: 'I. dönemde kulak için kafiye, II. dönemde göz için kafiye savunulmuştur.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Tanzimat I. dönemde (Şinasi, Namık Kemal) toplum için sanat benimsenmiş; hak, adalet, vatan gibi konular işlenmiştir.',
        'II. dönemde (Recaizade Mahmut Ekrem, Abdülhak Hamit) siyasi baskıların da etkisiyle bireysel konulara ve sanat için sanat anlayışına yönelinmiştir.',
      ],
      hint: 'Namık Kemal ile Recaizade Mahmut Ekrem arasındaki sanat anlayışı farkını düşün.',
      tags: ['tanzimat', 'siir'],
      source: 'core',
    },
    {
      id: 'edeb11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u4',
      topicId: 'edeb11-u4-t1',
      kazanimCode: '11.4.2',
      difficulty: 'standart',
      stem: '"Genç şair, ilk kitabındaki şiirleri yıllar süren titiz bir çalışmanın ardından okuyucuyla buluşturdu." cümlesinin öge dizilişi aşağıdakilerin hangisinde doğru verilmiştir?',
      options: [
        { key: 'A', text: 'Özne - Belirtisiz Nesne - Zarf Tümleci - Yüklem' },
        { key: 'B', text: 'Özne - Belirtili Nesne - Zarf Tümleci - Edat Tümleci - Yüklem' },
        { key: 'C', text: 'Özne - Dolaylı Tümleç - Belirtili Nesne - Zarf Tümleci - Yüklem' },
        { key: 'D', text: 'Belirtili Nesne - Özne - Zarf Tümleci - Yüklem' },
        { key: 'E', text: 'Özne - Belirtili Nesne - Dolaylı Tümleç - Yüklem' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Yüklem: buluşturdu.',
        'Kim buluşturdu? Genç şair (Özne).',
        'Neyi buluşturdu? ilk kitabındaki şiirleri (Belirtili Nesne).',
        'Ne zaman buluşturdu? yıllar süren titiz bir çalışmanın ardından (Zarf Tümleci).',
        'Kiminle buluşturdu? okuyucuyla (Edat Tümleci / zarf tümleci içinde edat öbeği). Doğru diziliş B seçeneğindedir.',
      ],
      hint: 'Sıfat tamlamalarını bölmeden yükleme "kim, neyi, ne zaman, kiminle" sorularını sor.',
      tags: ['cumlenin-ogeleri', 'dil-bilgisi'],
      source: 'core',
    },
    {
      id: 'edeb11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u4',
      topicId: 'edeb11-u4-t1',
      kazanimCode: '11.5.1',
      difficulty: 'yeni_nesil',
      stem: 'Bir dergide yayımlanan yazısında yazar, güncel bir şehir içi ulaşım tartışmasını ele almış; bilimsel istatistiklere girmeden kısa, çarpıcı ve öznel bir üslupla kendi görüşünü dile getirip yazıyı bitirmiştir. Bu metnin türü aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Bilimsel makale' },
        { key: 'B', text: 'Fıkra (köşe yazısı)' },
        { key: 'C', text: 'Mülakat' },
        { key: 'D', text: 'Biyografi' },
        { key: 'E', text: 'Eleştiri' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Güncel bir olayın gazete veya dergi köşesinde kanıtlama zorunluluğu olmadan, kısa ve öznel bir dille yorumlanması fıkra (köşe yazısı) türünün tanımıdır.',
      ],
      hint: 'Güncel gündemi kanıtlamadan yorumlayan kısa gazete yazısı hangi türdür?',
      tags: ['ogretici-metinler', 'fikra'],
      source: 'core',
    },
    {
      id: 'edeb11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u5',
      topicId: 'edeb11-u5-t1',
      kazanimCode: '11.8.2',
      difficulty: 'yeni_nesil',
      stem: 'Aşağıdaki cümlelerin hangisinde öge eksikliğinden kaynaklanan bir anlatım bozukluğu vardır?',
      options: [
        { key: 'A', text: 'Sınav sonuçları henüz açıklanmadığı için öğrenciler bahçede bekliyor.' },
        { key: 'B', text: 'Öğretmenimiz öğrencilerine çok değer verir, her zaman yakından ilgilenirdi.' },
        { key: 'C', text: 'Dün akşamki toplantıda alınan kararlar tüm üyelere e-posta ile bildirildi.' },
        { key: 'D', text: 'Kütüphanedeki eski dergiler yenilenerek okurların hizmetine sunuldu.' },
        { key: 'E', text: 'Hava sıcaklığı hafta sonu boyunca mevsim normallerinin üzerinde seyredecek.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'B seçeneğinde ilk cümlenin dolaylı tümleci "öğrencilerine" sözcüğüdür ("öğrencilerine değer verir").',
        'İkinci yüklem olan "ilgilenirdi" fiili "öğrencilerine" ile uyumlu değildir; "onlarla / öğrencileriyle yakından ilgilenirdi" şeklinde edat tümleci eklenmelidir.',
      ],
      hint: 'Sıralı veya bağlı cümlelerde ortak kullanılan ögenin ikinci yüklemle uyumlu olup olmadığını kontrol et.',
      tags: ['anlatim-bozuklugu', 'dil-bilgisi'],
      source: 'core',
    },
    {
      id: 'edeb11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u5',
      topicId: 'edeb11-u5-t1',
      kazanimCode: '11.6.1',
      difficulty: 'derece',
      stem: 'Aşağıdaki yazar - eser - eğilim eşleştirmelerinden hangisi yanlıştır?',
      options: [
        { key: 'A', text: 'Ahmet Hamdi Tanpınar - Huzur - Bireyin iç dünyasını esas alan roman' },
        { key: 'B', text: 'Yaşar Kemal - İnce Memed - Toplumcu gerçekçi roman' },
        { key: 'C', text: 'Oğuz Atay - Tutunamayanlar - Modernist / postmodernist roman' },
        { key: 'D', text: 'Haldun Taner - Keşanlı Ali Destanı - Epik tiyatro' },
        { key: 'E', text: 'Kemal Tahir - Dokuzuncu Hariciye Koğuşu - Toplumcu gerçekçi roman' },
      ],
      correctKey: 'E',
      solutionSteps: [
        'Dokuzuncu Hariciye Koğuşu, Kemal Tahire değil Peyami Safaya aittir ve bireyin iç dünyasını (psikolojik tahlili) esas alan otobiyografik özellikli bir romandır.',
        'Diğer dört eşleştirmenin tamamı doğrudur.',
      ],
      hint: 'Dokuzuncu Hariciye Koğuşu adlı psikolojik romanın yazarını hatırla.',
      tags: ['cumhuriyet-romani', 'eser-yazar'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'edeb11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u2',
      topicId: 'edeb11-u2-t1',
      kazanimCode: '11.2.1',
      prompt:
        'Olay (Maupassant tarzı) hikâyesi ile durum (Çehov tarzı) hikâyesi arasındaki üç temel farkı yazarak her birine Türk edebiyatından birer temsilci örneği veriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'Olay örgüsü ve serim-düğüm-çözüm planı farkını açıklama', points: 3 },
        { step: 'Merak unsuru ile günlük an/ruh hâli odağı farkını açıklama', points: 3 },
        { step: 'Sonuç/bitiriş farkı ve doğru temsilciler (Ömer Seyfettin vb. ile Sait Faik / Memduh Şevket Esendal) verme', points: 4 },
      ],
      modelAnswer:
        '1) Olay hikâyesi serim, düğüm ve çözüm bölümlerine sıkıca bağlıdır; durum hikâyesinde bu klasik plan gözetilmez. 2) Olay hikâyesinde okuyucuda merak uyandıran çarpıcı bir olay ön plandadır; durum hikâyesinde sıradan yaşamdan bir kesit ve kişilerin ruh hâlleri işlenir. 3) Olay hikâyesi genellikle kesin ve şaşırtıcı bir sonla biterken durum hikâyesi ucu açık bırakılır. Olay hikâyesinin öncüsü Ömer Seyfettin, durum hikâyesinin öncüleri ise Memduh Şevket Esendal ve Sait Faik Abasıyanıktır.',
    },
    {
      id: 'edeb11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u3',
      topicId: 'edeb11-u3-t1',
      kazanimCode: '11.3.2',
      prompt:
        'Servetifünun şiiri ile Millî Edebiyat şiirini dil, ölçü ve konu bakımından karşılaştırınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Dil farkı: Servetifünunda ağır ve Arapça-Farsça tamlamalı dil; Millî Edebiyatta sade İstanbul Türkçesi', points: 4 },
        { step: 'Ölçü farkı: Servetifünunda aruz ölçüsü; Millî Edebiyatta hece ölçüsü', points: 3 },
        { step: 'Konu farkı: Servetifünunda bireysel melankoli/doğa; Millî Edebiyatta Anadolu, tarih ve toplumsal değerler', points: 3 },
      ],
      modelAnswer:
        'Servetifünun şiirinde Arapça ve Farsça tamlamalarla yüklü ağır, sanatlı bir dil kullanılırken Millî Edebiyat şiirinde Yeni Lisan ilkeleri doğrultusunda sade konuşma Türkçesi benimsenmiştir. Servetifünun şairleri aruz ölçüsünü ve Batı kaynaklı sone, serbest müstezat biçimlerini kullanmış; Millî Edebiyat şairleri ise hece ölçüsüne ve halk şiiri geleneğine yönelmiştir. Konu olarak Servetifünun bireysel karamsarlık, aşk ve hayal-hakikat çatışmasını; Millî Edebiyat ise Anadolu insanını, vatan sevgisini ve millî kültürü işlemiştir.',
    },
    {
      id: 'edeb11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u5',
      topicId: 'edeb11-u5-t1',
      kazanimCode: '11.8.1',
      prompt:
        'Mülakat ile röportaj türleri arasındaki temel farkları açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Mülakatın yalnızca soru-cevap biçiminde ve görüşülen kişinin sözlerine bağlı kalarak yazıldığını belirtme', points: 5 },
        { step: 'Röportajın araştırma, gezi, gözlem, fotoğraf ve yazarın kişisel değerlendirmelerini de içerdiğini açıklama', points: 5 },
      ],
      modelAnswer:
        'Mülakat, alanında tanınmış bir kişiyle önceden hazırlanan sorular çerçevesinde yapılan ve görüşülen kişinin sözlerinin yorum katılmadan aktarıldığı metin türüdür. Röportaj ise tek bir kişiyle sınırlı kalmaz; bir yeri, kurumu veya toplumsal olayı birden fazla kaynak, fotoğraf, gezi izlenimi ve yazarın kendi yorumlarıyla birlikte derinlemesine inceler.',
    },
  ],
  flashcards: [
    {
      id: 'edeb11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u1',
      topicId: 'edeb11-u1-t1',
      front: 'Şiirde realizm olarak tanımlanan ve biçim kusursuzluğunu öne çıkaran akım hangisidir?',
      back: 'Parnasizm (Türk edebiyatında Tevfik Fikret ve Yahya Kemal bu akımdan etkilenmiştir).',
      hint: 'Dış dünyayı resim gibi nesnel betimleyen şiir akımı.',
      tags: ['edebi-akimlar'],
    },
    {
      id: 'edeb11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u2',
      topicId: 'edeb11-u2-t1',
      front: 'Sait Faik Abasıyanık hangi hikâye türünün Türk edebiyatındaki en bilinen ustasıdır?',
      back: 'Durum (kesit / Çehov tarzı) hikâyesi; İstanbul, adalar ve sıradan insanları işlemiştir.',
      hint: 'Semaver, Sarnıç ve Alemdağda Var Bir Yılan eserlerinin yazarı.',
      tags: ['hikaye'],
    },
    {
      id: 'edeb11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u3',
      topicId: 'edeb11-u3-t1',
      front: '"Sanat şahsi ve muhteremdir" ilkesini bildiriyle açıklayan edebî topluluk hangisidir?',
      back: 'Fecriati topluluğu (1909). En güçlü şairi Ahmet Haşimdir.',
      hint: 'Türk edebiyatında bildiri yayımlayan ilk topluluk.',
      tags: ['fecriati', 'siir'],
    },
    {
      id: 'edeb11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u3',
      topicId: 'edeb11-u3-t1',
      front: 'Beş Hececiler kimlerdir?',
      back: 'Faruk Nafiz Çamlıbel, Orhan Seyfi Orhon, Yusuf Ziya Ortaç, Halit Fahri Ozansoy ve Enis Behiç Koryürek.',
      hint: 'FOYHE kısaltmasıyla hatırlanabilir.',
      tags: ['milli-edebiyat', 'siir'],
    },
    {
      id: 'edeb11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u4',
      topicId: 'edeb11-u4-t1',
      front: 'Türk edebiyatında ilk makale hangisidir ve kim tarafından yazılmıştır?',
      back: 'Şinasi tarafından 1860 yılında yazılan "Tercüman-ı Ahval Mukaddimesi".',
      hint: 'İlk özel Türk gazetesinin önsözüdür.',
      tags: ['makale'],
    },
    {
      id: 'edeb11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u4',
      topicId: 'edeb11-u4-t1',
      front: 'Sohbet ile makale arasındaki en belirgin fark nedir?',
      back: 'Makalede düşünceler bilimsel ve nesnel kanıtlarla ispatlanır; sohbette kanıtlama amacı yoktur ve samimi, konuşma havasında bir dil kullanılır.',
      hint: 'İspat zorunluluğu hangi türdedir?',
      tags: ['sohbet', 'makale'],
    },
    {
      id: 'edeb11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u5',
      topicId: 'edeb11-u5-t1',
      front: 'Türk edebiyatında Batılı anlamda ilk eleştiri eseri hangisidir?',
      back: 'Namık Kemalin Ziya Paşaya karşı yazdığı "Tahrib-i Harabat" (ardından "Takip").',
      hint: 'Harabat adlı antolojiye yazılmıştır.',
      tags: ['elestiri'],
    },
    {
      id: 'edeb11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'edebiyat',
      unitId: 'edeb11-u5',
      topicId: 'edeb11-u5-t1',
      front: 'Türk tiyatrosunda ilk epik tiyatro eseri hangisidir ve yazarı kimdir?',
      back: 'Haldun Tanerin yazdığı "Keşanlı Ali Destanı".',
      hint: '1964 yılında sahnelenen müzikli taşlama oyunu.',
      tags: ['tiyatro'],
    },
  ],
};
