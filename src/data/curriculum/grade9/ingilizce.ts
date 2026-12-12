import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade9Ingilizce: SubjectCurriculum = {
  id: 'ingilizce',
  name: 'İngilizce',
  grade: 9,
  curriculumVersion: 'maarif_2024',
  track: 'ortak',
  description:
    '9. sınıf Türkiye Yüzyılı Maarif Modeli İngilizce programı; 8 güncel tema (School Life, Classroom Life, Personal Life, Family Life, House and Neighbourhood, City and Country, World and Nature, Universe and Future) üzerinden iletişim ve dil becerilerini kapsar.',
  units: [
    {
      id: 'g9-ing-u1',
      title: 'Theme 1: School Life',
      order: 1,
      topics: [
        {
          id: 'g9-ing-u1-t1',
          unitId: 'g9-ing-u1',
          title: 'Countries, Nationalities, Capitals and School Introductions',
          kazanimlar: [
            'ENG.9.1.1. Farklı ülkelerden, milliyetlerden ve dillerden kişileri tanıtma, selamlaşma ve başkentler hakkında bilgi verme',
          ],
          ozet:
            'Tanışma ve ülke-milliyet tanıtımında "to be" (am/is/are) ve iyelik sıfatları (my, your, his, her, our, their) kullanılır. Başkentler, konuşulan diller ve milli günler hakkında kısa tanıtım cümleleri kurulur.',
          konuAnlatimi:
            'İlk tema okul ortamında yeni arkadaşlarla tanışmaya ve farklı kültürleri tanımaya odaklanır. Kendimizi veya bir başkasını tanıtırken "to be" fiilini kullanırız: "I am from Türkiye. My hometown is Eskişehir." Ülke ve milliyet çiftlerini doğru ayırmak gerekir: Japan / Japanese, Spain / Spanish, Egypt / Egyptian, Türkiye / Turkish.\n\nSoru sorarken "Where are you from?", "What nationality is she?", "What is the capital city of Italy?" ve "What languages do you speak?" kalıpları öne çıkar. Milli bayramlar ve okul etkinlikleri anlatılırken "on 29th October" (belirli tarihler için "on") ve "in April" (aylar için "in") edatları kullanılır.',
          anahtarKavramlar: [
            { term: 'Verb "to be"', definition: 'Özneyle uyumlu durum fiili: I am, You/We/They are, He/She/It is.' },
            { term: 'Possessive Adjectives', definition: 'İsimlerin önüne gelerek sahiplik bildiren my, your, his, her, its, our, their sözcükleri.' },
          ],
          ornekler: [
            {
              soru: 'A: Where ___ your exchange partner from? B: He ___ from Poland, so he is Polish.',
              cozum: 'Özne tekil olduğu için her iki boşluğa "is" gelir: "Where is your exchange partner from? He is from Poland."',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u2',
      title: 'Theme 2: Classroom Life',
      order: 2,
      topics: [
        {
          id: 'g9-ing-u2-t1',
          unitId: 'g9-ing-u2',
          title: 'Daily Study Routines, Habits and Frequency Adverbs',
          kazanimlar: [
            'ENG.9.2.1. Sınıf içi kurallar, ders çalışma alışkanlıkları ve günlük rutinleri Simple Present Tense ile ifade edebilme',
          ],
          ozet:
            'Düzenli yapılan alışkanlıklar ve okul programı için Simple Present Tense kullanılır. He/She/It öznelerinde olumlu cümlede fiil -s/-es/-ies eki alır; sıklık zarfları (always, usually, often, sometimes, never) fiilden önce gelir.',
          konuAnlatimi:
            'Günlük ders programını, kütüphane rutinlerini ve çalışma alışkanlıklarını anlatırken Simple Present Tense kullanırız. I/You/We/They öznelerinde fiil yalın kalır ("We review our notes every evening"), He/She/It öznelerinde ise fiil -s takısı alır ("She studies physics after school"). Olumsuz ve soru cümlelerinde do/does yardımcı fiili geldiğinde ana fiil yalın hale döner ("Does he attend the robotics club?").\n\nSıklık zarfları (always, usually, often, sometimes, rarely, never) ana fiilden önce, "to be" fiilinden sonra yer alır: "I usually revise vocabulary before quizzes." / "She is never late for class."',
          anahtarKavramlar: [
            { term: 'Simple Present Tense', definition: 'Alışkanlıklar, günlük rutinler ve genel doğruları anlatan geniş zaman yapısı.' },
            { term: 'Adverbs of Frequency', definition: 'Eylemin ne sıklıkla yapıldığını gösteren always, usually, often, sometimes, rarely, never zarfları.' },
          ],
          ornekler: [
            {
              soru: 'Doğru sıralamayı yazınız: (late / is / for / Selin / never / English class).',
              cozum: 'Sıklık zarfı "to be" fiilinden sonra gelir: "Selin is never late for English class."',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u3',
      title: 'Theme 3: Personal Life: Physical Appearance and Personality',
      order: 3,
      topics: [
        {
          id: 'g9-ing-u3-t1',
          unitId: 'g9-ing-u3',
          title: 'Describing Appearance, Personality and Comparisons',
          kazanimlar: [
            'ENG.9.3.1. Kişilerin dış görünüşünü ve karakter özelliklerini uygun sıfatlar ve karşılaştırma yapılarıyla betimleyebilme',
          ],
          ozet:
            '"What does she look like?" dış görünüşü, "What is she like?" ise kişilik özelliklerini sorar. İki kişiyi karşılaştırırken kısa sıfatlara -er, uzun sıfatların önüne "more" getirilir.',
          konuAnlatimi:
            'İngilizcede görünüş ve karakter sorularını karıştırmamak gerekir. "What does Kerem look like?" sorusuna boy, saç ve göz rengi gibi fiziksel özelliklerle cevap verilir: "He is tall and has short dark hair." "What is Kerem like?" sorusu ise karakteri sorar: "He is reliable, patient and generous."\n\nİki kişi veya nesneyi kıyaslarken comparative yapı kullanılır: kısa sıfatlarda "taller than, funnier than", iki veya daha fazla heceli uzun sıfatlarda "more outgoing than, more responsible than" yazılır. Düzensiz sıfatlar unutulmamalıdır: good -> better, bad -> worse, far -> farther/further.',
          anahtarKavramlar: [
            { term: 'What ... look like?', definition: 'Bir kişinin fiziksel dış görünüşünü sormak için kullanılan soru kalıbı.' },
            { term: 'What ... like?', definition: 'Bir kişinin karakter ve kişilik özelliklerini sormak için kullanılan soru kalıbı.' },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u4',
      title: 'Theme 4: Family Life',
      order: 4,
      topics: [
        {
          id: 'g9-ing-u4-t1',
          unitId: 'g9-ing-u4',
          title: 'Jobs, Work Routines and Actions Happening Now',
          kazanimlar: [
            'ENG.9.4.1. Aile bireylerinin mesleklerini, çalışma ortamlarını ve anlık eylemlerini Simple Present ve Present Continuous ayrımıyla anlatabilme',
          ],
          ozet:
            'Meslekler ve düzenli iş rutinleri için Simple Present, konuşma anında süren eylemler için Present Continuous (am/is/are + V-ing) kullanılır.',
          konuAnlatimi:
            'Aile bireylerinin mesleklerini anlatırken meslek adının önüne a/an getirilir: "My mother is an architect. She designs eco-friendly buildings." Konuşma anında ya da bu günlerde geçici olarak süren işleri belirtirken Present Continuous Tense kullanılır: "Right now, she is presenting a new project at the office."\n\nZaman ifadeleri iki zamanı ayırmada net ipucu verir. "Every day, on weekdays, usually" Simple Present; "now, right now, at the moment, today, currently" ise Present Continuous işaretidir.',
          anahtarKavramlar: [
            { term: 'Present Continuous Tense', definition: 'Konuşma anında devam eden veya geçici eylemleri anlatan am/is/are + fiil-ing yapısı.' },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u5',
      title: 'Theme 5: Life in the House and Neighbourhood',
      order: 5,
      topics: [
        {
          id: 'g9-ing-u5-t1',
          unitId: 'g9-ing-u5',
          title: 'Types of Houses, Rooms, Furniture and Prepositions of Place',
          kazanimlar: [
            'ENG.9.5.1. Ev tiplerini, odaları, eşyaları ve mahalledeki yerleri there is/there are ve yer edatlarıyla tarif edebilme',
          ],
          ozet:
            'Varlık bildirmek için tekil ve sayılamayanlarda "there is", çoğullarda "there are" kullanılır. Konum tarifinde in, on, under, next to, between, opposite ve behind edatları yer alır.',
          konuAnlatimi:
            'Evimizi ve mahallemizi tanıtırken "There is a quiet park opposite our apartment" ve "There are two bookshelves next to my desk" gibi yapılar kurarız. Olumsuz ve soru cümlelerinde genellikle "any", olumlu cümlelerde "some" kullanılır. Adres veya yön tarifinde "Go straight ahead, turn left at the library, it is between the bakery and the pharmacy" gibi emir kipleri kullanılır.',
          anahtarKavramlar: [
            { term: 'Prepositions of Place', definition: 'Nesnelerin veya mekanların birbirine göre konumunu bildiren in, on, between, opposite, next to gibi edatlar.' },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u6',
      title: 'Theme 6: Life in the City and Country',
      order: 6,
      topics: [
        {
          id: 'g9-ing-u6-t1',
          unitId: 'g9-ing-u6',
          title: 'Local and International Food Cultures, Quantifiers and Ordering',
          kazanimlar: [
            'ENG.9.6.1. Yerel ve uluslararası mutfak kültürlerini, yemek tariflerini ve miktar belirleyicileri (a few, a little, much, many, a lot of) doğru kullanabilme',
          ],
          ozet:
            'Sayılabilen çoğul isimlerle "many / a few", sayılamayanlarla "much / a little" kullanılır. "A lot of" ve "some" her iki grupta da olumlu cümlelerde kullanılabilir.',
          konuAnlatimi:
            'Geleneksel yemek kültürlerini ve şehirdeki yemek festivallerini anlatırken sayılabilen (apples, olives, peppers) ve sayılamayan (flour, olive oil, sugar, spice) yiyecekleri ayırt etmek gerekir. "How many tomatoes do we need?" sayılabilenler için, "How much olive oil is in the bowl?" sayılamayanlar için sorulur. Restoranda kibar sipariş verirken "I would like to order lentil soup, please" kalıbı kullanılır.',
          anahtarKavramlar: [
            { term: 'Quantifiers', definition: 'Miktar bildiren some, any, much, many, a few, a little ve a lot of belirleyicileri.' },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u7',
      title: 'Theme 7: Life in the World and Nature',
      order: 7,
      topics: [
        {
          id: 'g9-ing-u7-t1',
          unitId: 'g9-ing-u7',
          title: 'Endangered Animals, Habitats and Environmental Protection',
          kazanimlar: [
            'ENG.9.7.1. Nesli tükenmekte olan hayvanlar, doğal yaşam alanları ve doğayı koruma konusunda tavsiye ve zorunluluk (should, must, have to) cümleleri kurabilme',
          ],
          ozet:
            'Çevre korumada öneri vermek için "should / shouldn\'t", güçlü zorunluluk ve yasak bildirmek için "must / mustn\'t" kullanılır. Geçmiş çevre olaylarını anlatırken Simple Past Tense devreye girer.',
          konuAnlatimi:
            'Caretta caretta deniz kaplumbağaları, Anadolu parsı veya kutup ayıları gibi nesli tehlikedeki türlerin yaşam alanlarını (habitats) konuşurken neden-sonuç bağlaçları (because, so) ve kipler (modals) kullanılır: "We should protect wetlands because many migratory birds nest there." / "People mustn\'t pollute rivers." Doğal yaşamla ilgili geçmişte yaşanan değişimler için Simple Past Tense (V2 / did) kullanılır.',
          anahtarKavramlar: [
            { term: 'Endangered Species', definition: 'Yaşam alanı kaybı veya iklim değişikliği yüzünden yok olma tehlikesi altındaki canlı türleri.' },
            { term: 'Modal Verbs (should/must)', definition: 'Öneri (should) veya zorunluluk/yasak (must/mustn\'t) bildiren yardımcı kipler.' },
          ],
        },
      ],
    },
    {
      id: 'g9-ing-u8',
      title: 'Theme 8: Life in the Universe and Future',
      order: 8,
      topics: [
        {
          id: 'g9-ing-u8-t1',
          unitId: 'g9-ing-u8',
          title: 'Movies, Sci-Fi Genres, Space and Future Predictions',
          kazanimlar: [
            'ENG.9.8.1. Film türlerini değerlendirebilme ve gelecek tahminleri ile planlarını (will / be going to) ayırt edebilme',
          ],
          ozet:
            'Kanıtsız gelecek tahminleri ve anlık kararlar için "will", önceden yapılmış planlar ve somut kanıta dayalı öngörüler için "be going to" kullanılır.',
          konuAnlatimi:
            'Bilim kurgu (sci-fi), belgesel (documentary), animasyon ve macera filmlerinden söz ederken film hakkında görüş bildirmek için -ing (filmin özelliği: "exciting, fascinating") ve -ed (izleyicinin duygusu: "excited, amazed") sıfatlarını ayırt ederiz. Geleceğe dair tahminlerde ("I think humans will build a research base on Mars in 2050") "will", önceden bilet alınan veya planlanan eylemlerde ("We are going to watch a sci-fi movie tonight") ise "be going to" tercih edilir.',
          anahtarKavramlar: [
            { term: 'Future "will" vs "be going to"', definition: 'Tahmin ve anlık kararlar için will, önceden planlanmış eylemler için be going to yapısı.' },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'g9-ing-q1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u2',
      topicId: 'g9-ing-u2-t1',
      kazanimCode: 'ENG.9.2.1',
      difficulty: 'kazanim',
      stem: 'Choose the correct option to complete the sentence:\n"Mert ___ to the school library every afternoon, but he ___ his homework at home on Sundays."',
      options: [
        { key: 'A', text: 'go / do' },
        { key: 'B', text: 'goes / does' },
        { key: 'C', text: 'going / doing' },
        { key: 'D', text: 'goes / do' },
        { key: 'E', text: 'is go / does' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '"every afternoon" ve "on Sundays" düzenli rutin bildirdiği için Simple Present Tense gerekir.',
        'Özne 3. tekil şahıs ("Mert / he") olduğundan "go -> goes" ve "do -> does" olarak çekimlenir.',
      ],
      hint: 'Üçüncü tekil şahısta (-o ile biten fiillerde) -es takısı geldiğini unutmayın.',
      tags: ['simple present', 'daily routines'],
      source: 'core',
    },
    {
      id: 'g9-ing-q2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u3',
      topicId: 'g9-ing-u3-t1',
      kazanimCode: 'ENG.9.3.1',
      difficulty: 'standart',
      stem: 'Read the dialogue and choose the best question to complete it:\nElif: "___"\nCan: "She is very helpful, calm and honest. Everybody in our class trusts her."',
      options: [
        { key: 'A', text: 'What does your new classmate look like?' },
        { key: 'B', text: 'What does your new classmate like doing?' },
        { key: 'C', text: 'What is your new classmate like?' },
        { key: 'D', text: 'Where is your new classmate from?' },
        { key: 'E', text: 'How tall is your new classmate?' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Can cevabında dış görünüşten ya da hobilerden değil, "helpful, calm, honest" gibi kişilik özelliklerinden söz ediyor.',
        'Kişilik sormak için kullanılan doğru kalıp "What is ... like?" sorusudur.',
      ],
      hint: '"look like" dış görünüş, "be like" karakter sorar.',
      tags: ['personality', 'question forms'],
      source: 'core',
    },
    {
      id: 'g9-ing-q3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u6',
      topicId: 'g9-ing-u6-t1',
      kazanimCode: 'ENG.9.6.1',
      difficulty: 'standart',
      stem: 'Choose the correct quantifiers:\n"We only have ___ flour left in the jar, and there are ___ eggs in the fridge, so we should go to the market before baking the cake."',
      options: [
        { key: 'A', text: 'a few / a little' },
        { key: 'B', text: 'many / much' },
        { key: 'C', text: 'a little / a few' },
        { key: 'D', text: 'much / a little' },
        { key: 'E', text: 'a few / much' },
      ],
      correctKey: 'C',
      solutionSteps: [
        '"flour" (un) sayılamayan bir isimdir; az miktar belirtmek için "a little" kullanılır.',
        '"eggs" (yumurtalar) sayılabilen çoğul bir isimdir; az miktar için "a few" kullanılır.',
      ],
      hint: 'Sayılamayan isimlerde a little, sayılabilen çoğullarda a few seçilir.',
      tags: ['quantifiers', 'food culture'],
      source: 'core',
    },
    {
      id: 'g9-ing-q4',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u4',
      topicId: 'g9-ing-u4-t1',
      kazanimCode: 'ENG.9.4.1',
      difficulty: 'yeni_nesil',
      stem: 'Read the short note and choose the correct sentence:\n"My uncle normally repairs hospital equipment in Ankara, but this week he is attending a biomedical engineering seminar in Munich." Which statement is TRUE according to the note?',
      options: [
        { key: 'A', text: 'His uncle moved to Munich permanently.' },
        { key: 'B', text: 'His uncle is repairing hospital equipment in Ankara right now.' },
        { key: 'C', text: 'Attending the seminar in Munich is a temporary activity for this week.' },
        { key: 'D', text: 'His uncle never works in Ankara.' },
        { key: 'E', text: 'His uncle works as a doctor in Munich.' },
      ],
      correctKey: 'C',
      solutionSteps: [
        '"normally repairs" düzenli işi (Ankara\'daki rutinini), "this week he is attending" ise yalnızca bu haftalık geçici eylemi gösterir.',
        'Bu nedenle seminere katılmak geçici bir aktivitedir; doğru cevap C şıkkıdır.',
      ],
      hint: '"this week + is attending" yapısının kalıcı mı geçici mi olduğunu kontrol edin.',
      tags: ['present continuous', 'reading comprehension'],
      source: 'core',
    },
    {
      id: 'g9-ing-q5',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u7',
      topicId: 'g9-ing-u7-t1',
      kazanimCode: 'ENG.9.7.1',
      difficulty: 'yeni_nesil',
      stem: 'A nature conservation poster says: "Sea turtles lay their eggs on sandy beaches at night. Bright coastal lights confuse baby turtles and stop them from reaching the sea." Which advice directly matches this warning?',
      options: [
        { key: 'A', text: 'Tourists should turn off bright lights near nesting beaches at night.' },
        { key: 'B', text: 'People must feed sea turtles with plastic waste.' },
        { key: 'C', text: 'Hotels should build brighter lamps on the sand.' },
        { key: 'D', text: 'Visitors must drive cars across nesting beaches.' },
        { key: 'E', text: 'Turtles shouldn\'t swim in the Mediterranean Sea.' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Metin parlak kıyı ışıklarının yavru kaplumbağaların yönünü şaşırttığını söylüyor.',
        'Buna doğrudan karşılık gelen doğru çevre tavsiyesi A seçeneğinde verilmiştir.',
      ],
      hint: 'Parlak kıyı ışıklarının yarattığı sorunu doğrudan çözen öneriyi bulun.',
      tags: ['endangered animals', 'modals'],
      source: 'core',
    },
    {
      id: 'g9-ing-q6',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u8',
      topicId: 'g9-ing-u8-t1',
      kazanimCode: 'ENG.9.8.1',
      difficulty: 'derece',
      stem: 'Complete the dialogue with the most accurate grammatical forms:\nA: "Look at the tickets in my hand! My sister and I ___ the new space documentary at 7 p.m."\nB: "That sounds ___! I think I ___ join you if there is one more seat."',
      options: [
        { key: 'A', text: 'will watch / amazed / am going to' },
        { key: 'B', text: 'are going to watch / amazing / will' },
        { key: 'C', text: 'watch / amazing / am going to' },
        { key: 'D', text: 'are going to watch / amazed / will' },
        { key: 'E', text: 'will watch / amazing / will' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Biletler elinde olduğu için önceden kesinleştirilmiş bir plan vardır -> "are going to watch".',
        'Belgeselin/fikrin kendisini niteleyen sıfat -ing alır -> "amazing".',
        'B kişisi o anda anlık karar verip katılmayı düşündüğü için -> "will".',
      ],
      hint: 'Önceden alınmış bilet = be going to; konuşma anında verilen karar = will; olayın özelliği = -ing sıfatı.',
      tags: ['future forms', 'ed-ing adjectives', 'derece'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'g9-ing-oe1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u3',
      topicId: 'g9-ing-u3-t1',
      kazanimCode: 'ENG.9.3.1',
      prompt:
        'Write a short paragraph (5-6 sentences) in English describing your best friend or a family member. Include their physical appearance, at least two personality traits, and one daily routine they usually do.',
      maxPoints: 10,
      rubric: [
        { step: 'Includes accurate physical appearance description (e.g., height, hair, eyes).', points: 3 },
        { step: 'Includes at least two appropriate personality adjectives.', points: 3 },
        { step: 'Uses Simple Present Tense and a frequency adverb correctly for a daily routine with clear grammar.', points: 4 },
      ],
      modelAnswer:
        'My best friend is Deniz, and we go to the same high school. He is of medium height with short brown hair and hazel eyes. He is very patient and reliable, so I always ask for his advice before exams. He is also cheerful and makes everyone laugh during breaks. On weekdays, he usually studies for two hours in the evening and reads a science book before going to sleep.',
    },
    {
      id: 'g9-ing-oe2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u7',
      topicId: 'g9-ing-u7-t1',
      kazanimCode: 'ENG.9.7.1',
      prompt:
        'Write 4 English sentences about protecting endangered animals and nature using "should", "shouldn\'t", "must", and "mustn\'t" (one sentence for each modal).',
      maxPoints: 10,
      rubric: [
        { step: 'Uses "should" and "shouldn\'t" grammatically correctly with base verbs for environmental advice.', points: 5 },
        { step: 'Uses "must" and "mustn\'t" grammatically correctly with base verbs for obligation/prohibition.', points: 5 },
      ],
      modelAnswer:
        '1. We should plant more native trees to restore wildlife habitats. 2. People shouldn\'t waste water or electricity at home. 3. Governments must protect endangered species with strict laws. 4. Visitors mustn\'t leave plastic litter in national parks or on beaches.',
    },
    {
      id: 'g9-ing-oe3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u8',
      topicId: 'g9-ing-u8-t1',
      kazanimCode: 'ENG.9.8.1',
      prompt:
        'Write 2 sentences about your definite plans for this weekend using "be going to" and 2 sentences about your predictions for technology in 2050 using "will".',
      maxPoints: 10,
      rubric: [
        { step: 'Two grammatically correct "be going to" sentences expressing planned weekend activities.', points: 5 },
        { step: 'Two grammatically correct "will" sentences expressing future predictions for 2050.', points: 5 },
      ],
      modelAnswer:
        'This Saturday, I am going to visit the science museum with my cousins. On Sunday afternoon, we are going to revise our math notes together at the library. In 2050, I think solar-powered trains will connect almost every major city. Also, students will use interactive holographic labs during physics lessons.',
    },
  ],
  flashcards: [
    {
      id: 'g9-ing-fc1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u2',
      topicId: 'g9-ing-u2-t1',
      front: 'Where do adverbs of frequency (always, never, usually) go in a sentence?',
      back: 'Before the main verb ("I usually study"), but AFTER the verb "to be" ("She is always punctual").',
      hint: 'Main verb: adverb first. Verb "to be": be first.',
      tags: ['grammar', 'frequency adverbs'],
    },
    {
      id: 'g9-ing-fc2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u3',
      topicId: 'g9-ing-u3-t1',
      front: 'Difference between "What does he look like?" and "What is he like?"',
      back: '"look like" asks about physical appearance; "be like" asks about personality/character.',
      hint: 'Look = eyes see it (appearance).',
      tags: ['speaking', 'questions'],
    },
    {
      id: 'g9-ing-fc3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u3',
      topicId: 'g9-ing-u3-t1',
      front: 'What are the comparative forms of good, bad, and far?',
      back: 'good -> better, bad -> worse, far -> farther / further.',
      hint: 'Irregular adjectives do not take -er.',
      tags: ['comparatives'],
    },
    {
      id: 'g9-ing-fc4',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u4',
      topicId: 'g9-ing-u4-t1',
      front: 'When do we choose Present Continuous instead of Simple Present?',
      back: 'For actions happening right now or temporary situations around the present (now, at the moment, this week).',
      hint: 'Simple Present = habits; Present Continuous = right now / temporary.',
      tags: ['tenses'],
    },
    {
      id: 'g9-ing-fc5',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u5',
      topicId: 'g9-ing-u5-t1',
      front: 'Meaning of "opposite" vs "next to" in giving directions?',
      back: '"opposite" = across the street facing it; "next to" = right beside it on the same side.',
      hint: 'Think of two buildings facing each other across a road.',
      tags: ['prepositions'],
    },
    {
      id: 'g9-ing-fc6',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u6',
      topicId: 'g9-ing-u6-t1',
      front: 'When do we use "How much" vs "How many"?',
      back: '"How much" with uncountable nouns (sugar, water, money); "How many" with plural countable nouns (apples, books).',
      hint: 'Can you put a number directly before the noun? If yes, use How many.',
      tags: ['quantifiers'],
    },
    {
      id: 'g9-ing-fc7',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u7',
      topicId: 'g9-ing-u7-t1',
      front: 'What does "mustn\'t" mean vs "don\'t have to"?',
      back: '"mustn\'t" means prohibition (yasak); "don\'t have to" means no obligation (gerek yok, isteğe bağlı).',
      hint: 'Very common exam distinction.',
      tags: ['modals'],
    },
    {
      id: 'g9-ing-fc8',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'ingilizce',
      unitId: 'g9-ing-u8',
      topicId: 'g9-ing-u8-t1',
      front: 'Difference between "-ing" adjectives (boring, exciting) and "-ed" adjectives (bored, excited)?',
      back: '"-ing" describes the cause/thing ("The movie was exciting"); "-ed" describes how a person feels ("I felt excited").',
      hint: 'Movies cannot feel bored; people feel bored.',
      tags: ['adjectives'],
    },
  ],
};
