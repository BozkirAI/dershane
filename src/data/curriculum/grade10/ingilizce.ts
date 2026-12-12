import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade10Ingilizce: SubjectCurriculum = {
  id: 'ingilizce',
  name: 'İngilizce',
  grade: 10,
  curriculumVersion: 'maarif_2024',
  track: 'ortak',
  description:
    '10. sınıf Türkiye Yüzyılı Maarif Modeli İngilizce dersi (B1.2 / B2.1); okul yaşamı, öğrenme stratejileri, kişisel iyi oluş, aile, kent yaşamı, dünya kültürleri, küresel çevre sorunları ve gelecek temalarını işler.',
  units: [
    {
      id: 'g10-ing-u1',
      title: 'Theme 1: School Life & Education',
      order: 1,
      topics: [
        {
          id: 'g10-ing-u1-t1',
          unitId: 'g10-ing-u1',
          title: 'School Routines, Clubs and Future Study Plans',
          kazanimlar: [
            'İNG.10.1.1: Okul yaşamı, ders programları ve kulüp etkinlikleri hakkında Present Simple ve Present Continuous zamanlarını doğru kullanır.',
            'İNG.10.1.2: Akademik plan ve niyetleri "be going to" ve "will" yapılarıyla ifade eder.',
          ],
          ozet:
            'Alışkanlıklar ve sabit ders programları için Present Simple, konuşma anındaki veya geçici süreçler için Present Continuous kullanılır. Önceden karar verilmiş planlar "be going to", anlık kararlar "will" ile kurulur.',
          konuAnlatimi:
            'Okul rutinlerinden söz ederken Present Simple ("Our physics lab starts at 9:00 every Tuesday") ve sıklık zarfları (usually, rarely, twice a week) kullanılır. Geçici bir proje veya bu dönem yapılan etkinlikler için Present Continuous ("We are preparing a robotics demo this month") tercih edilir.\n\nGeleceğe yönelik önceden planlanmış eğitim hedefleri için "be going to" ("I am going to join the debate club next term"), konuşma sırasında verilen kararlar ve öngörüler için "will" ("I will send you the notes right now") kullanılır. Durum fiilleri (know, believe, belong, prefer) sürekli zamanla (-ing) çekimlenmez.',
          anahtarKavramlar: [
            { term: 'Present Simple vs Continuous', definition: 'Kalıcı rutinler ve zaman çizelgeleri için Simple, geçici ve sürmekte olan eylemler için Continuous.' },
            { term: 'be going to vs will', definition: 'Önceden tasarlanmış planlarda "be going to", anlık karar ve söz vermede "will".' },
          ],
          ornekler: [
            {
              soru: 'Fill in the blanks: "Look at the timetable. The bus ____ (leave) at 7:45, so I ____ (pack) my bag right now."',
              cozum: 'Sabit tarife için Present Simple "leaves", konuşma anındaki eylem için Present Continuous "am packing" kullanılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u2',
      title: 'Theme 2: Classroom Life & Learning',
      order: 2,
      topics: [
        {
          id: 'g10-ing-u2-t1',
          unitId: 'g10-ing-u2',
          title: 'Learning Styles, Classroom Collaboration and EdTech',
          kazanimlar: [
            'İNG.10.2.1: Kişisel öğrenme stillerini ve sınıf içi teknoloji kullanımını gerund/infinitive ve modals yapılarıyla açıklar.',
          ],
          ozet:
            'Öğrenme tercihleri ifade edilirken "prefer ... to ...", "enjoy + V-ing" ve "decide + to V1" kalıpları kullanılır. Tavsiye ve zorunluluklar should, ought to, must ve have to ile verilir.',
          konuAnlatimi:
            'Sınıf içi öğrenme stratejilerini anlatırken bazı fiiller ardından gerund (V-ing), bazıları ise to-infinitive (to + V1) alır. "enjoy, avoid, suggest, keep, practice" fiillerinden sonra V-ing ("She enjoys reviewing flashcards"); "plan, decide, hope, manage, promise" fiillerinden sonra to + V1 ("We decided to record a short podcast") gelir.\n\nÖneri sunarken "should / ought to" ("You should summarize each unit in your own words"), dış kaynaklı kural veya zorunluluklarda "have to", güçlü kişisel gereklilikte "must", yasaklamada ise "mustn\'t" kullanılır.',
          anahtarKavramlar: [
            { term: 'Gerund (V-ing)', definition: 'Fiile -ing eklenerek isim görevinde kullanılması (enjoy reading, avoid procrastinating).' },
            { term: 'Infinitive (to + V1)', definition: 'Amaç veya belirli fiillerden sonra kullanılan mastar yapı (decide to study, hope to pass).' },
          ],
          ornekler: [
            {
              soru: 'Choose the correct form: "Our teacher suggested ____ (use) mind maps before the exam."',
              cozum: '"suggest" fiili gerund (V-ing) aldığı için doğru cevap "using" olur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u3',
      title: 'Theme 3: Personal Life & Well-Being',
      order: 3,
      topics: [
        {
          id: 'g10-ing-u3-t1',
          unitId: 'g10-ing-u3',
          title: 'Healthy Habits, Experiences and Present Perfect',
          kazanimlar: [
            'İNG.10.3.1: Yaşam alışkanlıklarını ve bugüne uzanan deneyimleri Present Perfect ve Past Simple ayrımıyla anlatır.',
          ],
          ozet:
            'Geçmişte kesin bir zamanda bitmiş olaylar Past Simple ile, zamanı belirtilmeyen yaşam deneyimleri ve geçmişte başlayıp bugün süren alışkanlıklar Present Perfect (have/has + V3) ile kurulur.',
          konuAnlatimi:
            'Sağlık, uyku düzeni ve spor alışkanlıklarından söz ederken "for" (süre uzunluğu: for three months) ve "since" (başlangıç noktası: since September) ile Present Perfect kullanılır: "I have walked to school since October." Buna karşılık "yesterday, last week, in 2023, two days ago" gibi kesin geçmiş zaman zarflarıyla yalnızca Past Simple kullanılır.\n\n"Already" (çoktan), "just" (az önce) olumlu cümlelerde; "yet" (henüz) soru ve olumsuz cümlelerin sonunda yer alır. "Ever" deneyim sorarken, "never" olumsuz anlamı olumlu fiil yapısıyla verir.',
          anahtarKavramlar: [
            { term: 'for vs since', definition: '"for" toplam süreyi (for two years), "since" başlangıç anını (since 2024) bildirir.' },
            { term: 'Present Perfect', definition: 'have/has + V3 yapısıyla geçmiş ile şimdi arasında bağ kuran zaman.' },
          ],
          ornekler: [
            {
              soru: 'Complete: "Deniz ____ (not drink) soda ____ last summer."',
              cozum: 'Başlangıç noktası "last summer" olduğundan "since" ve Present Perfect kullanılır: "has not drunk ... since".',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u4',
      title: 'Theme 4: Family Life & Home',
      order: 4,
      topics: [
        {
          id: 'g10-ing-u4-t1',
          unitId: 'g10-ing-u4',
          title: 'Past Habits, Family Memories and Narrative Tenses',
          kazanimlar: [
            'İNG.10.4.1: Geçmişteki aile alışkanlıklarını "used to" ile, geçmiş olayların akışını Past Simple ve Past Continuous ile anlatır.',
          ],
          ozet:
            'Geçmişte düzenli yapılıp bugün bırakılmış alışkanlıklar "used to + V1" ile anlatılır. Geçmişte devam eden bir eylemi başka bir olay böldüğünde "while + Past Continuous" ve "when + Past Simple" kullanılır.',
          konuAnlatimi:
            'Aile anılarını ve eski ev yaşamını aktarırken "used to + V1" geçmişteki tekrarlı eylemleri ve durumları ifade eder ("My grandparents used to live in a stone house"). Olumsuz ve soru biçiminde "did" yardımcı fiili geldiği için "-d" düşer: "Did you use to play chess with your uncle?"\n\nÖykülemede arka planda süren eylem Past Continuous ("While my dad was cooking dinner"), o sırada araya giren kısa eylem Past Simple ("the lights suddenly went out") ile verilir.',
          anahtarKavramlar: [
            { term: 'used to + V1', definition: 'Geçmişte var olup artık devam etmeyen alışkanlık veya durum yapısı.' },
            { term: 'when / while', definition: 'While çoğunlukla sürmekte olan (Past Continuous), when ise ani kesen (Past Simple) eylemi bağlar.' },
          ],
          ornekler: [
            {
              soru: 'Combine: "We were setting the table. The doorbell rang."',
              cozum: '"While we were setting the table, the doorbell rang." veya "We were setting the table when the doorbell rang."',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u5',
      title: 'Theme 5: Life in the Neighbourhood, City & Social Life',
      order: 5,
      topics: [
        {
          id: 'g10-ing-u5-t1',
          unitId: 'g10-ing-u5',
          title: 'Comparing Urban Transport, Local Services and Relative Clauses',
          kazanimlar: [
            'İNG.10.5.1: Şehir içi ulaşım ve yerel hizmetleri karşılaştırma yapıları (comparatives/superlatives) ve ilgi cümlecikleri (who, which, where, whose) ile tanımlar.',
          ],
          ozet:
            'İlgi cümlecikleri (Relative Clauses) bir kişiyi (who), nesneyi (which), yeri (where) veya sahipliği (whose) tek cümlede tanımlayarak anlatımı akıcı hale getirir.',
          konuAnlatimi:
            'Kent yaşamında ulaşım seçeneklerini kıyaslarken kısa sıfatlara -er/-est ("faster, the fastest"), uzun sıfatların başına more/the most ("more convenient, the most reliable") getirilir. Eşitlik karşılaştırması "as + adjective + as" ile kurulur ("Cycling is as quick as taking the bus during rush hour").\n\nTanımlayıcı ilgi cümleciklerinde (Defining Relative Clauses) kişi için "who/that", cansız varlık veya hayvan için "which/that", yer için "where" ("The pharmacy where we bought the thermometer is open 24 hours"), sahiplik için "whose" ("The neighbor whose bike was repaired thanked us") kullanılır.',
          anahtarKavramlar: [
            { term: 'Relative Pronouns', definition: 'who (kişi), which (nesne), where (yer), whose (sahiplik) bağlaçları.' },
            { term: 'as ... as', definition: 'İki varlığın bir nitelik bakımından eşitliğini gösteren karşılaştırma yapısı.' },
          ],
          ornekler: [
            {
              soru: 'Fill in: "This is the community center ____ local students attend coding workshops."',
              cozum: 'Mekân içinde gerçekleşen bir eylem tanımlandığı için "where" kullanılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u6',
      title: 'Theme 6: Life in the World & Culture',
      order: 6,
      topics: [
        {
          id: 'g10-ing-u6-t1',
          unitId: 'g10-ing-u6',
          title: 'Cultural Celebrations, Sports Heritage and Passive Voice',
          kazanimlar: [
            'İNG.10.6.1: Dünya festivallerini, sanatsal etkinlikleri ve spor kültürlerini edilgen çatı (Passive Voice) kullanarak anlatır.',
          ],
          ozet:
            'Eylemi kimin yaptığından çok eylemin kendisi ve etkilenen nesne önemliyse Passive Voice (be + V3) kullanılır.',
          konuAnlatimi:
            'Festivalleri, geleneksel yemekleri ve uluslararası spor organizasyonlarını tanıtırken edilgen çatı sık kullanılır. Present Simple Passive: am/is/are + V3 ("Kırkpınar oil wrestling is held in Edirne every summer"). Past Simple Passive: was/were + V3 ("The first modern Olympic Games were organized in 1896").\n\nEylemi yapan kişi veya kurum özellikle belirtilmek istenirse cümlenin sonuna "by + agent" eklenir ("The symphony was composed by Mozart").',
          anahtarKavramlar: [
            { term: 'Passive Voice', definition: 'be (zamana göre çekimli) + V3 (Past Participle) ile kurulan edilgen yapı.' },
            { term: 'by + agent', definition: 'Edilgen cümlede eylemi gerçekleştiren özneyi belirtmek için kullanılan yapı.' },
          ],
          ornekler: [
            {
              soru: 'Rewrite in Passive Voice: "People celebrate Nevruz across Central Asia and Anatolia."',
              cozum: '"Nevruz is celebrated across Central Asia and Anatolia."',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u7',
      title: 'Theme 7: Life in Nature & Global Problems',
      order: 7,
      topics: [
        {
          id: 'g10-ing-u7-t1',
          unitId: 'g10-ing-u7',
          title: 'Environmental Challenges and Conditionals (Type 0, 1, 2)',
          kazanimlar: [
            'İNG.10.7.1: Çevre sorunlarının neden-sonuç ilişkilerini ve çözüm önerilerini If Clauses (Type 0, Type 1, Type 2) ile ifade eder.',
          ],
          ozet:
            'Bilimsel gerçekler için Type 0, olası gelecek durumları için Type 1, şimdiki zamanda hayali veya düşük olasılıklı varsayımlar için Type 2 koşul cümleleri kurulur.',
          konuAnlatimi:
            'Type 0 (Genel gerçekler): If + Present Simple, Present Simple ("If ice melts, sea levels rise"). Type 1 (Gerçekçi gelecek olasılığı): If + Present Simple, will/can/should + V1 ("If cities expand solar grids, carbon emissions will drop"). Type 2 (Şu anki gerçek dışı/varsayımsal durum): If + Past Simple, would/could + V1 ("If everyone recycled e-waste, we would save rare metals").\n\n"Unless" bağlacı "if ... not" anlamına gelir ve olumlu fiille kullanılır: "Unless we protect wetlands, migratory birds will lose their habitats."',
          anahtarKavramlar: [
            { term: 'Conditional Type 2', definition: 'If + Past Simple, would + V1; şimdiki zamandaki varsayımsal durumları ifade eder.' },
            { term: 'Unless', definition: '"-medikçe / eğer ... olmazsa" anlamında olumsuz koşul bağlacı (if ... not).' },
          ],
          ornekler: [
            {
              soru: 'Complete (Type 2): "If I ____ (be) the mayor, I ____ (build) more bike lanes."',
              cozum: 'Type 2 koşul cümlesinde resmi kullanımda "were" ve ana cümlede "would build" kullanılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-ing-u8',
      title: 'Theme 8: Life in the Universe & The Future',
      order: 8,
      topics: [
        {
          id: 'g10-ing-u8-t1',
          unitId: 'g10-ing-u8',
          title: 'Space Exploration, Future Predictions and Reported Speech',
          kazanimlar: [
            'İNG.10.8.1: Uzay araştırmaları ve gelecek öngörülerini Future Continuous, Future modals (might, may, will probably) ve dolaylı anlatımla (Reported Speech) aktarır.',
          ],
          ozet:
            'Gelecekte belirli bir anda sürmekte olacak olaylar Future Continuous (will be + V-ing) ile, başkasının sözünü aktarma ise Reported Speech ile zaman kaydırılarak kurulur.',
          konuAnlatimi:
            'Gelecek öngörülerinde kesinlik derecesi modal fiillerle ayarlanır: "will definitely" (kesin), "will probably" (muhtemelen), "may / might / could" (olasılık). Gelecekte belirli bir anda devam ediyor olacak eylemler için "will be + V-ing" kullanılır ("By 2040, engineers will be testing lunar habitats").\n\nDolaylı anlatımda (Reported Speech) aktaran fiil geçmiş zamandaysa (said, told) aktarılan cümlede zaman bir derece geriye kayar: Present Simple -> Past Simple, will -> would, can -> could. Örneğin: The astronomer said, "We can observe exoplanets clearly." -> The astronomer said (that) they could observe exoplanets clearly.',
          anahtarKavramlar: [
            { term: 'Future Continuous', definition: 'will be + V-ing; gelecekte belirli bir zamanda sürmekte olacak eylemi bildirir.' },
            { term: 'Reported Speech', definition: 'Bir kişinin sözünü tırnak kullanmadan, zamir ve zaman uyumu yaparak aktarma.' },
          ],
          ornekler: [
            {
              soru: 'Report the sentence: Dr. Kaya said, "The satellite will send new data tomorrow."',
              cozum: 'Dr. Kaya said that the satellite would send new data the next day.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'g10-ing-q1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u3',
      topicId: 'g10-ing-u3-t1',
      kazanimCode: 'İNG.10.3.1',
      difficulty: 'kazanim',
      stem: 'Choose the best option to complete the sentence: "Kerem ____ regular swimming sessions ____ he joined the school sports club last October."',
      options: [
        { key: 'A', text: 'has attended / since' },
        { key: 'B', text: 'attended / since' },
        { key: 'C', text: 'has attended / for' },
        { key: 'D', text: 'is attending / ago' },
        { key: 'E', text: 'attends / yet' },
      ],
      correctKey: 'A',
      solutionSteps: [
        '"he joined the school sports club last October" geçmişte belirli bir başlangıç noktasını gösterir; bu yüzden "since" kullanılır.',
        'Başlangıçtan bugüne süren eylem için ana cümlede Present Perfect ("has attended") gerekir.',
      ],
      hint: 'Belirli bir başlangıç noktası verildiğinde "since + Past Simple" ile Present Perfect birlikte kullanılır.',
      tags: ['present-perfect', 'since-for'],
      source: 'core',
    },
    {
      id: 'g10-ing-q2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u5',
      topicId: 'g10-ing-u5-t1',
      kazanimCode: 'İNG.10.5.1',
      difficulty: 'kazanim',
      stem: 'Choose the correct relative pronoun: "The neighborhood library ____ I borrow science magazines has recently opened a quiet study terrace."',
      options: [
        { key: 'A', text: 'who' },
        { key: 'B', text: 'whose' },
        { key: 'C', text: 'where' },
        { key: 'D', text: 'whom' },
        { key: 'E', text: 'when' },
      ],
      correctKey: 'C',
      solutionSteps: [
        '"The neighborhood library" bir mekândır ve devamında o mekânın içinde gerçekleşen bir eylem ("I borrow science magazines") verilmiştir.',
        'Yer zarfı göreviyle "in which" yerine "where" kullanılır.',
      ],
      hint: 'Mekân içinde yapılan bir eylemi bağlayan ilgi zarfını seçin.',
      tags: ['relative-clauses', 'city-life'],
      source: 'core',
    },
    {
      id: 'g10-ing-q3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u6',
      topicId: 'g10-ing-u6-t1',
      kazanimCode: 'İNG.10.6.1',
      difficulty: 'standart',
      stem: 'Which sentence is the correct Passive Voice form of: "Local artisans weave traditional carpets in this Anatolian town"?',
      options: [
        { key: 'A', text: 'Traditional carpets were woven by local artisans in this Anatolian town.' },
        { key: 'B', text: 'Traditional carpets are weaving by local artisans in this Anatolian town.' },
        { key: 'C', text: 'Traditional carpets are woven by local artisans in this Anatolian town.' },
        { key: 'D', text: 'Traditional carpets have woven by local artisans in this Anatolian town.' },
        { key: 'E', text: 'Local artisans are woven traditional carpets in this Anatolian town.' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Etken cümle Present Simple ("weave") zamanındadır ve nesnesi çoğul "Traditional carpets" dir.',
        'Present Simple Passive yapısı "are + V3" (weave - wove - woven) olduğundan C seçeneği doğrudur.',
      ],
      hint: 'Present Simple etken cümle edilgene çevrilirken "am/is/are + V3" kullanılır.',
      tags: ['passive-voice', 'culture'],
      source: 'core',
    },
    {
      id: 'g10-ing-q4',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u4',
      topicId: 'g10-ing-u4-t1',
      kazanimCode: 'İNG.10.4.1',
      difficulty: 'standart',
      stem: 'Complete the dialogue: "A: Did your family ____ spend summer holidays in the village? B: Yes, we did, and while we ____ figs in the orchard, my grandmother would tell us folk tales."',
      options: [
        { key: 'A', text: 'used to / picked' },
        { key: 'B', text: 'use to / were picking' },
        { key: 'C', text: 'use to / are picking' },
        { key: 'D', text: 'using to / picked' },
        { key: 'E', text: 'used to / were picking' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '"Did" ile kurulan soruda fiil yalın döner: "Did ... use to" ("used to" yazılmaz).',
        'Geçmişte arka planda sürmekte olan eylem "while + Past Continuous" ("were picking") ile kurulur.',
      ],
      hint: 'Did varsa used to yerine use to yazılır; while ise geçmişte süren eylemi alır.',
      tags: ['used-to', 'past-continuous'],
      source: 'core',
    },
    {
      id: 'g10-ing-q5',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u7',
      topicId: 'g10-ing-u7-t1',
      kazanimCode: 'İNG.10.7.1',
      difficulty: 'yeni_nesil',
      stem: 'Read the notice: "Factories must filter their wastewater. Otherwise, river ecosystems will collapse within a decade." Which sentence has the closest meaning to this notice?',
      options: [
        { key: 'A', text: 'If factories filtered their wastewater, river ecosystems would have collapsed.' },
        { key: 'B', text: 'Unless factories filter their wastewater, river ecosystems will collapse within a decade.' },
        { key: 'C', text: 'Unless factories do not filter their wastewater, river ecosystems will recover.' },
        { key: 'D', text: 'If factories filter their wastewater, river ecosystems will collapse.' },
        { key: 'E', text: 'River ecosystems collapsed because factories filtered their wastewater.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '"Unless" = "If ... not" anlamındadır ve olumlu fiille kullanılır.',
        '"Unless factories filter their wastewater" = "If factories do not filter their wastewater" anlamına gelir ve orijinal uyarıyla birebir örtüşür.',
      ],
      hint: '"Unless" zaten olumsuz anlam taşıdığı için yanına tekrar "do not" getirilmez.',
      tags: ['conditionals', 'unless', 'environment'],
      source: 'core',
    },
    {
      id: 'g10-ing-q6',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u2',
      topicId: 'g10-ing-u2-t1',
      kazanimCode: 'İNG.10.2.1',
      difficulty: 'yeni_nesil',
      stem: 'A student writes in her learning journal: "I used to avoid ____ aloud in English class, but my teacher encouraged me ____ a short summary every Friday." Which pair correctly completes the journal entry?',
      options: [
        { key: 'A', text: 'to speak / giving' },
        { key: 'B', text: 'speaking / to give' },
        { key: 'C', text: 'speak / give' },
        { key: 'D', text: 'speaking / giving' },
        { key: 'E', text: 'to speak / to give' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '"avoid" fiili her zaman gerund (V-ing) alır -> "avoid speaking".',
        '"encourage + object + to V1" yapısını alır -> "encouraged me to give".',
      ],
      hint: 'avoid + V-ing, encourage + somebody + to V1 kalıplarını kontrol edin.',
      tags: ['gerund-infinitive', 'learning'],
      source: 'core',
    },
    {
      id: 'g10-ing-q7',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u8',
      topicId: 'g10-ing-u8-t1',
      kazanimCode: 'İNG.10.8.1',
      difficulty: 'derece',
      stem: 'Choose the accurate Reported Speech transformation for: The mission director told the press, "Our team has already tested the solar panels and we will launch the rover next month."',
      options: [
        { key: 'A', text: 'The mission director told the press that their team has already tested the solar panels and they will launch the rover next month.' },
        { key: 'B', text: 'The mission director told the press that their team had already tested the solar panels and they would launch the rover the following month.' },
        { key: 'C', text: 'The mission director told the press that our team had already tested the solar panels and we would launch the rover last month.' },
        { key: 'D', text: 'The mission director said the press that their team tested the solar panels and they would launch the rover next month.' },
        { key: 'E', text: 'The mission director told to the press that their team had tested the solar panels and they will launch the rover.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Aktaran fiil "told" geçmiş zamanda olduğundan Present Perfect ("has tested") -> Past Perfect ("had tested"), "will" -> "would" biçimine kayar.',
        'Zamirler "our / we" -> "their / they", zaman ifadesi "next month" -> "the following month" olarak güncellenir.',
      ],
      hint: 'Hem zamir değişimini (our -> their) hem zaman kaymasını (has -> had, will -> would) hem de zaman zarfını kontrol edin.',
      tags: ['reported-speech', 'future', 'derece'],
      source: 'core',
    },
    {
      id: 'g10-ing-q8',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u7',
      topicId: 'g10-ing-u7-t1',
      kazanimCode: 'İNG.10.7.1',
      difficulty: 'derece',
      stem: 'Read the short passage: "Urban heat islands occur because dark asphalt absorbs sunlight and concrete blocks natural airflow. Planting street trees and painting roofs white can lower afternoon temperatures by up to 3 °C." According to the passage, which statement is TRUE?',
      options: [
        { key: 'A', text: 'Dark asphalt reflects most sunlight back into the atmosphere.' },
        { key: 'B', text: 'Concrete structures increase wind speed across city avenues.' },
        { key: 'C', text: 'Combining vegetation with reflective roof surfaces can meaningfully reduce peak city heat.' },
        { key: 'D', text: 'Urban heat islands only affect coastal towns during winter.' },
        { key: 'E', text: 'Painting roofs white raises afternoon temperatures by 3 °C.' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Metinde ağaç dikmenin (vegetation) ve çatıları beyaza boyamanın (reflective roof surfaces) öğleden sonra sıcaklığını 3 °C ye kadar düşürebileceği açıkça belirtilmiştir.',
        'A, B ve E metindeki bilgiyle doğrudan çelişir; D metinde hiç geçmemektedir.',
      ],
      hint: 'Metindeki "Planting street trees and painting roofs white" ifadesinin eş anlamlı karşılığını bulun.',
      tags: ['reading-comprehension', 'global-problems', 'derece'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'g10-ing-oe1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u2',
      topicId: 'g10-ing-u2-t1',
      kazanimCode: 'İNG.10.2.1',
      prompt: 'Write a short paragraph (5-6 sentences) in English explaining how you use digital tools to study for exams. Include at least one gerund (V-ing), one to-infinitive, and one modal verb of advice (should / ought to).',
      maxPoints: 15,
      rubric: [
        { step: 'Konuya uygun, akıcı ve dilbilgisi açısından doğru 5-6 İngilizce cümle yazılması', points: 6 },
        { step: 'En az bir gerund (örneğin enjoy using / avoid checking) yapısının doğru kullanımı', points: 3 },
        { step: 'En az bir to-infinitive (örneğin plan to review / decide to practice) yapısının doğru kullanımı', points: 3 },
        { step: 'En az bir tavsiye modal fiilinin (should / ought to) bağlama uygun kullanımı', points: 3 },
      ],
      modelAnswer:
        'Digital tools help me organize my study schedule before high school exams. I enjoy using spaced-repetition flashcards on my computer because they remind me of difficult formulas. Every Sunday evening, I plan to review my weakest topics and solve timed quizzes. I also avoid checking social media notifications while I am studying. In my opinion, students should combine digital notes with handwritten practice problems to remember details longer.',
    },
    {
      id: 'g10-ing-oe2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u7',
      topicId: 'g10-ing-u7-t1',
      kazanimCode: 'İNG.10.7.1',
      prompt: 'Write 3 conditional sentences in English about protecting nature: one Type 0 (general fact), one Type 1 (realistic future result), and one Type 2 (hypothetical situation).',
      maxPoints: 10,
      rubric: [
        { step: 'Type 0 cümlesinin (If + Present Simple, Present Simple) doğru kurulması', points: 3 },
        { step: 'Type 1 cümlesinin (If + Present Simple, will/can + V1) doğru kurulması', points: 3 },
        { step: 'Type 2 cümlesinin (If + Past Simple, would/could + V1) doğru kurulması', points: 4 },
      ],
      modelAnswer:
        'Type 0: If plastic waste enters the ocean, it harms marine life. Type 1: If our school installs recycling bins in every hallway, we will reduce paper waste this term. Type 2: If every household used solar energy, cities would have much cleaner air.',
    },
    {
      id: 'g10-ing-oe3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u5',
      topicId: 'g10-ing-u5-t1',
      kazanimCode: 'İNG.10.5.1',
      prompt: 'Compare two types of public transport in your city (for example bus and metro/tram) in 4-5 English sentences using at least two comparative structures and one relative clause (which / where).',
      maxPoints: 10,
      rubric: [
        { step: 'İki ulaşım türünün anlamlı biçimde karşılaştırılması (4-5 cümle)', points: 4 },
        { step: 'En az iki comparative yapısının (faster than, more reliable than, as crowded as vb.) doğru kullanımı', points: 3 },
        { step: 'En az bir relative clause (which / where) yapısının doğru kullanımı', points: 3 },
      ],
      modelAnswer:
        'In my city, the tram is faster than the bus during morning rush hour because it runs on its own track. Although buses reach more neighborhoods, the tram is more punctual and comfortable for long rides. I usually take the tram station where several lines meet near the city square. Public transport, which reduces daily traffic noise, is also much cheaper than driving a private car.',
    },
  ],
  flashcards: [
    {
      id: 'g10-ing-fc1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u1',
      topicId: 'g10-ing-u1-t1',
      front: 'İngilizcede sabit ders ve ulaşım saatleri hangi zamanla ifade edilir?',
      back: 'Present Simple Tense (örneğin "The chemistry exam starts at 10:15 tomorrow").',
      hint: 'Gelecekte olsa bile resmi çizelgeler geniş zamanla söylenir.',
      tags: ['tenses', 'school-life'],
    },
    {
      id: 'g10-ing-fc2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u2',
      topicId: 'g10-ing-u2-t1',
      front: '"avoid, suggest, enjoy, mind, keep" fiillerinden sonra gelen ikinci fiil nasıl yazılır?',
      back: 'Gerund (V-ing) biçiminde yazılır (avoid procrastinating, suggest reviewing).',
      hint: 'Bu fiiller to-infinitive değil, -ing alır.',
      tags: ['gerund'],
    },
    {
      id: 'g10-ing-fc3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u3',
      topicId: 'g10-ing-u3-t1',
      front: 'Present Perfect yapısında "for" ile "since" arasındaki kullanım farkı nedir?',
      back: '"for" toplam süre uzunluğuyla (for 5 years, for two weeks), "since" başlangıç noktasıyla (since 2022, since Monday) kullanılır.',
      hint: 'Süre miktarı = for, başlangıç anı = since.',
      tags: ['present-perfect'],
    },
    {
      id: 'g10-ing-fc4',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u4',
      topicId: 'g10-ing-u4-t1',
      front: '"used to + V1" yapısının olumsuz ve soru hali nasıl kurulur?',
      back: 'didn\'t use to + V1 ve Did + subject + use to + V1? ("did" geldiği için -d düşer).',
      hint: 'Did you use to play...?',
      tags: ['used-to'],
    },
    {
      id: 'g10-ing-fc5',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u5',
      topicId: 'g10-ing-u5-t1',
      front: 'Relative Clauses içinde "whose" ne zaman kullanılır?',
      back: 'Sahiplik bildirirken ve hemen ardından mutlaka bir isim geldiğinde kullanılır ("the student whose project won").',
      hint: 'Türkçedeki "-in / -ın ...-i" sahiplik ilgisini kurar.',
      tags: ['relative-clauses'],
    },
    {
      id: 'g10-ing-fc6',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u6',
      topicId: 'g10-ing-u6-t1',
      front: 'Present Simple ve Past Simple Passive formülleri nelerdir?',
      back: 'Present Simple Passive: am/is/are + V3; Past Simple Passive: was/were + V3.',
      hint: 'Her edilgen yapıda mutlaka "be + V3" bulunur.',
      tags: ['passive-voice'],
    },
    {
      id: 'g10-ing-fc7',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u7',
      topicId: 'g10-ing-u7-t1',
      front: 'Conditional Type 1 ile Type 2 arasındaki anlam farkı nedir?',
      back: 'Type 1 (If + Present, will + V1) gerçekleşmesi olası durumları; Type 2 (If + Past, would + V1) şimdiki zamanda gerçek dışı veya hayali durumları anlatır.',
      hint: 'If I study -> will pass (olası); If I had wings -> would fly (hayali).',
      tags: ['conditionals'],
    },
    {
      id: 'g10-ing-fc8',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g10-ing-u8',
      topicId: 'g10-ing-u8-t1',
      front: 'Reported Speech (dolaylı anlatım) yaparken "will, can, today, tomorrow" ifadeleri nasıl değişir?',
      back: 'will -> would, can -> could, today -> that day, tomorrow -> the next/following day.',
      hint: 'Aktaran fiil geçmiş zamandaysa zaman ve zaman zarfı bir adım geriye kayar.',
      tags: ['reported-speech'],
    },
  ],
};
