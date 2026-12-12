import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Ingilizce: SubjectCurriculum = {
  id: 'ingilizce',
  name: 'İngilizce',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'ortak',
  description:
    '11. sınıf İngilizce müfredatı (MEB 10 Tema): Future Jobs, Hobbies and Skills, Hard Times, What a Life, Back to the Past, Open Your Heart, Facts about Türkiye, Sports, My Friends ve Values and Norms.',
  units: [
    {
      id: 'ing11-u1',
      title: 'Theme 1 & 2: Future Jobs, Hobbies and Skills',
      order: 1,
      topics: [
        {
          id: 'ing11-u1-t1',
          unitId: 'ing11-u1',
          title: 'Future Tenses (will / be going to) ve Gerunds & Infinitives',
          kazanimlar: [
            'E11.1. Gelecek planlarını, kariyer hedeflerini ve tahminleri will, be going to ve Present Continuous ile ifade eder.',
            'E11.2. Hobileri, tercihleri ve yetenekleri gerund (-ing), infinitive (to + V1) ve can/be able to yapılarıyla anlatır.',
          ],
          ozet:
            'Anlık karar ve kanıtsız tahminlerde "will", önceden planlanmış niyetlerde "be going to" kullanılır. enjoy/avoid/mind gibi fiillerden sonra V-ing, decide/want/plan gibi fiillerden sonra to + V1 gelir.',
          konuAnlatimi:
            'Gelecek zaman ifadelerinde kullanım farkı niyet ve kanıta göre belirlenir: Konuşma anında verilen kararlar, sözler ve kişisel tahminler için "will" ("I think AI engineers will be in high demand"); önceden yapılmış planlar ve somut kanıta dayalı tahminler için "be going to" ("Look at those dark clouds, it is going to rain"); randevu ve kesinleşmiş takvim düzenlemeleri için Present Continuous ("I am meeting the HR manager at 3 p.m.") kullanılır.\n\nHobiler ve beceriler anlatılırken "enjoy, love, hate, prefer, mind, suggest, avoid, be good at, be interested in, look forward to" yapılarının ardından fiil -ing (gerund) alır. "want, decide, plan, hope, promise, refuse, manage, would like" fiillerinin ardından ise "to + V1" (infinitive) gelir. Tercih belirtirken "prefer + V-ing + to + V-ing" ile "would rather + V1 + than + V1" kalıpları arasındaki yapı farkına dikkat edilir.',
          anahtarKavramlar: [
            {
              term: 'be going to vs will',
              definition:
                'Önceden kararlaştırılmış planlar için "be going to", konuşma anında alınan kararlar ve tahminler için "will" kullanılır.',
            },
            {
              term: 'Gerund (V-ing) / Infinitive (to + V1)',
              definition:
                'Fiillerin isimleşmiş biçimleridir; kendisinden önce gelen ana fiile veya edata göre seçilir.',
            },
          ],
          ornekler: [
            {
              soru: '"She is really good at ___ (solve) logic puzzles, so she wants ___ (become) a software developer." boşluklarını doldurunuz.',
              cozum:
                'Edat (at) sonrasında gerund gelir: solving. "want" fiilinden sonra infinitive gelir: to become.',
            },
          ],
        },
      ],
    },
    {
      id: 'ing11-u2',
      title: 'Theme 3 & 4: Hard Times & What a Life',
      order: 2,
      topics: [
        {
          id: 'ing11-u2-t1',
          unitId: 'ing11-u2',
          title: 'Past Simple, Past Continuous, Used to ve Past Perfect',
          kazanimlar: [
            'E11.3. Geçmişte devam eden eylemler ile kesen olayları when/while bağlaçlarıyla ve geçmiş alışkanlıkları used to ile anlatır.',
            'E11.4. Geçmişte başka bir olaydan daha önce gerçekleşen eylemleri Past Perfect (had + V3) ile sıralar.',
          ],
          ozet:
            'While genellikle süren eylemi (Past Continuous), when ise ani kesen eylemi (Simple Past) bağlar. Geçmişin geçmişi için Past Perfect (had + V3) kullanılır.',
          konuAnlatimi:
            'Geçmişte belli bir anda devam etmekte olan eylem Past Continuous (was/were + V-ing), onu kesen kısa eylem ise Simple Past (V2) ile ifade edilir: "While we were studying in the library, the lights went out." Geçmişte düzenli yapılan ancak artık yapılmayan alışkanlıklar ve durumlar için "used to + V1" kullanılır ("My grandfather used to live in a small village").\n\nGeçmişteki iki olaydan kronolojik olarak daha önce gerçekleşmiş olanı göstermek için Past Perfect (had + V3) kullanılır: "By the time the ambulance arrived, the volunteers had already helped the injured hiker." Biyografilerde ve yaşam öykülerinde "before, after, by the time, until, as soon as" zaman bağlaçlarıyla olay sırası netleştirilir.',
          anahtarKavramlar: [
            {
              term: 'Past Perfect (had + V3)',
              definition:
                'Geçmişte yaşanmış bir başka olaydan daha önce tamamlanmış eylemi bildiren zamandır.',
            },
            {
              term: 'used to + V1',
              definition:
                'Geçmişte var olan ancak günümüzde artık sürmeyen alışkanlık veya durumları ifade eder.',
            },
          ],
          ornekler: [
            {
              soru: '"When I arrived at the station, the train ___ (already / leave)." cümlesini tamamlayınız.',
              cozum:
                'Trenin ayrılması istasyona varmadan önce gerçekleştiği için Past Perfect kullanılır: had already left.',
            },
          ],
        },
      ],
    },
    {
      id: 'ing11-u3',
      title: 'Theme 5 & 6: Back to the Past & Open Your Heart',
      order: 3,
      topics: [
        {
          id: 'ing11-u3-t1',
          unitId: 'ing11-u3',
          title: 'Wishes/Regrets, Third Conditional ve Past Modals of Deduction',
          kazanimlar: [
            'E11.5. Geçmişe yönelik pişmanlıkları I wish / If only + Past Perfect ve If Clause Type 3 ile ifade eder.',
            'E11.6. Geçmiş olaylar hakkında çıkarım ve eleştiri yapmak için must have, can not have, might have ve should have + V3 yapılarını kullanır.',
          ],
          ozet:
            'Geçmişteki gerçek dışı koşullar Type 3 (If + had V3, would have V3) ile kurulur. Geçmiş eleştirilerinde "should have V3" (yapmalıydın) yapısı kullanılır.',
          konuAnlatimi:
            'Geçmişte yapılmış veya yapılmamış bir eylemden duyulan pişmanlığı anlatırken "I wish / If only + had (not) + V3" kalıbı kullanılır: "I wish I had studied harder for the physics quiz." Aynı şekilde geçmişteki hayali koşulları ve sonuçlarını göstermek için Third Conditional (Type 3) kullanılır: "If we had left ten minutes earlier, we would not have missed the ferry."\n\nGeçmişteki bir olay hakkında eldeki ipuçlarına dayanarak çıkarım yaparken Perfect Modals (modal + have + V3) devreye girer:\n- must have + V3: Güçlü olumlu çıkarım ("The streets are soaked; it must have rained heavily last night.")\n- can not / couldn\'t have + V3: Güçlü olumsuz çıkarım ("She can not have forgotten your birthday; she bought your gift last week.")\n- might / may / could have + V3: Olasılık ("He might have left his keys at home.")\n- should (not) have + V3: Geçmişe yönelik eleştiri ve pişmanlık ("You should have backed up your files before formatting.")',
          anahtarKavramlar: [
            {
              term: 'Third Conditional (Type 3)',
              definition:
                'Geçmişte gerçekleşmemiş hayali bir koşulu ve sonucunu anlatan "If + had V3, would/could/might + have + V3" yapısıdır.',
            },
            {
              term: 'should have + V3',
              definition:
                'Geçmişte yapılması gereken ama yapılmayan bir davranış için eleştiri veya pişmanlık bildirir.',
            },
          ],
          ornekler: [
            {
              soru: '"You ___ (tell) me about the schedule change yesterday; I waited at the gate for an hour." boşluğa en uygun past modal hangisidir?',
              cozum:
                'Geçmişte yapılmayan bir davranış eleştirildiği için "should have told" kullanılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'ing11-u4',
      title: 'Theme 7 & 8: Facts about Türkiye & Sports',
      order: 4,
      topics: [
        {
          id: 'ing11-u4-t1',
          unitId: 'ing11-u4',
          title: 'Passive Voice (Edilgen Çatı) ve Reported Speech (Dolaylı Anlatım)',
          kazanimlar: [
            'E11.7. Tarihî mekânları ve kültürel mirasları Passive Voice (be + V3) yapısıyla tanıtır.',
            'E11.8. Spor haberlerini ve demeçleri Reported Speech kurallarına uygun olarak aktarır.',
          ],
          ozet:
            'Edilgen çatıda eylemi yapan değil eylemden etkilenen öne çıkar (be + V3). Dolaylı anlatımda ana fiil geçmiş zamansa aktarılan cümlenin zamanı bir derece geçmişe kaydırılır.',
          konuAnlatimi:
            'Passive Voice yapısında nesne özne konumuna geçer ve fiil "be + V3" biçimini alır: Simple Present (is/are + V3), Simple Past (was/were + V3), Present Perfect (has/have been + V3), Modal Passive (can/must/will be + V3). Örnek: "Göbeklitepe was discovered in Şanlıurfa and is visited by thousands of researchers every year." Eylemi yapan kişi belirtilmek istenirse cümlenin sonuna "by + agent" eklenir.\n\nReported Speech (dolaylı anlatım) bir kişinin sözünü tırnak işareti olmadan aktarmaktır. Aktarma fiili geçmiş zamandaysa (said, told, explained) zaman uyumu (backshift) uygulanır: Present Simple -> Past Simple, Present Continuous -> Past Continuous, Simple Past / Present Perfect -> Past Perfect, will -> would, can -> could. Zamir ve zaman zarfları da bağlama göre uyarlanır (today -> that day, yesterday -> the day before, tomorrow -> the next day).',
          anahtarKavramlar: [
            {
              term: 'Passive Voice (be + V3)',
              definition:
                'Eylemi gerçekleştiren kişiden çok yapılan işin ve nesnenin önemli olduğu edilgen cümle yapısıdır.',
            },
            {
              term: 'Backshift (Zaman Kaydırma)',
              definition:
                'Dolaylı anlatımda aktarma fiili geçmiş zamandayken cümlenin zamanının bir derece geçmişe alınmasıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Direct: The coach said, "We will train twice a day next week." cümlesini Reported Speech hâline çeviriniz.',
              cozum:
                'The coach said (that) they would train twice a day the following week.',
            },
          ],
        },
      ],
    },
    {
      id: 'ing11-u5',
      title: 'Theme 9 & 10: My Friends & Values and Norms',
      order: 5,
      topics: [
        {
          id: 'ing11-u5-t1',
          unitId: 'ing11-u5',
          title: 'Relative Clauses ve Correlative Conjunctions',
          kazanimlar: [
            'E11.9. Kişileri, nesneleri ve yerleri defining ve non-defining Relative Clauses (who, which, that, whose, where) ile tanımlar.',
            'E11.10. Değerler ve toplumsal normlar hakkında fikir belirtirken both...and, either...or ve neither...nor bağlaçlarını kullanır.',
          ],
          ozet:
            'Non-defining (virgüllü) sıfat cümleciklerinde "that" kullanılmaz. "Neither...nor" zaten olumsuz anlam taşıdığı için cümlenin yüklemi olumlu kurulur.',
          konuAnlatimi:
            'Relative Clauses bir ismi niteleyen sıfat cümlecikleridir: insanlar için "who / that", nesne ve hayvanlar için "which / that", sahiplik için "whose", yerler için "where", zamanlar için "when" kullanılır. Defining Relative Clause cümlenin anlamı için zorunludur ve virgül konmaz ("A reliable friend is someone who keeps your secrets"). Non-defining Relative Clause ise zaten bilinen bir özel isim hakkında ek bilgi verir, iki virgül arasına alınır ve bu yapıda "that" asla kullanılmaz ("Cappadocia, which is famous for its fairy chimneys, attracts global visitors").\n\nEşli bağlaçlarda: "both A and B" (hem A hem B, daima çoğul fiil alır), "either A or B" (ya A ya B), "neither A nor B" (ne A ne B, fiil olumlu çekimlenir; özne-yüklem uyumunda ikinci özneye bakılır).',
          anahtarKavramlar: [
            {
              term: 'Non-defining Relative Clause',
              definition:
                'Özel bir ismi veya bilinen bir varlığı virgüller arasında ek bilgi vererek niteleyen ve "that" almayan sıfat cümleciğidir.',
            },
            {
              term: 'neither...nor',
              definition:
                'İki seçeneğin de geçerli olmadığını bildiren ve olumlu fiille kullanılan eşli bağlaçtır.',
            },
          ],
          ornekler: [
            {
              soru: '"Neither the students nor the teacher ___ (be) aware of the surprise fire drill." boşluğu hangi fiille tamamlanır?',
              cozum:
                'neither...nor yapısında fiil en yakın özneye (the teacher - tekil) uyar ve olumlu çekimlenir: was (veya is).',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'ing11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u1',
      topicId: 'ing11-u1-t1',
      kazanimCode: 'E11.2',
      difficulty: 'kazanim',
      stem: 'Choose the correct option to complete the sentence:\n"Deniz really enjoys ___ robotics projects in her free time, and she hopes ___ engineering at university."',
      options: [
        { key: 'A', text: 'to build / studying' },
        { key: 'B', text: 'building / to study' },
        { key: 'C', text: 'build / study' },
        { key: 'D', text: 'building / studying' },
        { key: 'E', text: 'to build / to study' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '"enjoy" fiili kendisinden sonra gerund (V-ing) alır: building.',
        '"hope" fiili kendisinden sonra infinitive (to + V1) alır: to study.',
      ],
      hint: 'enjoy + V-ing, hope + to V1 kuralını uygula.',
      tags: ['gerunds-infinitives', 'theme-2'],
      source: 'core',
    },
    {
      id: 'ing11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u2',
      topicId: 'ing11-u2-t1',
      kazanimCode: 'E11.4',
      difficulty: 'standart',
      stem: 'Choose the correct option:\n"By the time the rescue team reached the mountain cabin, the climbers ___ a fire to stay warm."',
      options: [
        { key: 'A', text: 'have already made' },
        { key: 'B', text: 'had already made' },
        { key: 'C', text: 'will already make' },
        { key: 'D', text: 'are already making' },
        { key: 'E', text: 'already make' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '"By the time + Simple Past (reached)" kalıbı, diğer eylemin daha önceki bir geçmişte tamamlandığını gösterir.',
        'Bu nedenle ana cümlede Past Perfect (had already made) kullanılır.',
      ],
      hint: 'Kurtarma ekibi ulaşmadan önce ateş zaten yakılmıştı.',
      tags: ['past-perfect', 'theme-4'],
      source: 'core',
    },
    {
      id: 'ing11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u3',
      topicId: 'ing11-u3-t1',
      kazanimCode: 'E11.5',
      difficulty: 'standart',
      stem: 'Choose the correct option:\n"If the goalkeeper ___ that penalty kick in the final minute, our school team ___ the regional trophy."',
      options: [
        { key: 'A', text: 'saved / will win' },
        { key: 'B', text: 'had saved / would have won' },
        { key: 'C', text: 'saves / would win' },
        { key: 'D', text: 'would save / had won' },
        { key: 'E', text: 'has saved / won' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Geçmişte yaşanıp bitmiş bir maçtaki gerçek dışı koşul Third Conditional (Type 3) ile kurulur.',
        'Yapı: If + had V3 (had saved), would have + V3 (would have won).',
      ],
      hint: 'Type 3 kalıbını hatırla: If + Past Perfect, would have V3.',
      tags: ['third-conditional', 'theme-5'],
      source: 'core',
    },
    {
      id: 'ing11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u3',
      topicId: 'ing11-u3-t1',
      kazanimCode: 'E11.6',
      difficulty: 'yeni_nesil',
      stem: 'Read the situation and choose the best deduction:\n"Kerem was with me in Ankara all day yesterday, so there is no way you saw him in İzmir yesterday afternoon."',
      options: [
        { key: 'A', text: 'You must have seen Kerem in İzmir yesterday.' },
        { key: 'B', text: 'You should have seen Kerem in İzmir yesterday.' },
        { key: 'C', text: 'You cannot have seen Kerem in İzmir yesterday.' },
        { key: 'D', text: 'Kerem might have been in İzmir yesterday.' },
        { key: 'E', text: 'Kerem had to go to İzmir yesterday.' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Kerem tüm gün Ankarada olduğu için İzmirde görülmüş olması imkânsızdır.',
        'Geçmişe yönelik kesin olumsuz çıkarım "cannot have + V3" (cannot have seen) ile ifade edilir.',
      ],
      hint: 'Geçmişte gerçekleşmiş olması imkânsız durumlarda hangi past modal kullanılır?',
      tags: ['past-modals', 'theme-6'],
      source: 'core',
    },
    {
      id: 'ing11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u4',
      topicId: 'ing11-u4-t1',
      kazanimCode: 'E11.7',
      difficulty: 'yeni_nesil',
      stem: 'Choose the correct Passive Voice sentence for the active statement:\n"UNESCO added the ancient city of Ephesus to the World Heritage List in 2015."',
      options: [
        { key: 'A', text: 'The ancient city of Ephesus is added to the World Heritage List in 2015.' },
        { key: 'B', text: 'The ancient city of Ephesus was added to the World Heritage List by UNESCO in 2015.' },
        { key: 'C', text: 'The ancient city of Ephesus has been added to the World Heritage List in 2015.' },
        { key: 'D', text: 'UNESCO was added to the ancient city of Ephesus in 2015.' },
        { key: 'E', text: 'The ancient city of Ephesus was adding to the World Heritage List in 2015.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Cümle geçmiş zamanda (added, in 2015) olduğundan Simple Past Passive (was/were + V3) kullanılmalıdır.',
        'Özne tekil olduğu için "was added" doğru çekimdir.',
      ],
      hint: 'in 2015 geçmiş zaman belirtir; Simple Past edilgen yapısı was/were + V3 olur.',
      tags: ['passive-voice', 'theme-7'],
      source: 'core',
    },
    {
      id: 'ing11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u5',
      topicId: 'ing11-u5-t1',
      kazanimCode: 'E11.9',
      difficulty: 'derece',
      stem: 'Choose the grammatically correct sentence with a Non-defining Relative Clause:',
      options: [
        { key: 'A', text: 'Mount Nemrut, that is located in Adıyaman, is famous for its giant stone statues.' },
        { key: 'B', text: 'Mount Nemrut, which is located in Adıyaman, is famous for its giant stone statues.' },
        { key: 'C', text: 'Mount Nemrut, who is located in Adıyaman, is famous for its giant stone statues.' },
        { key: 'D', text: 'Mount Nemrut, where is located in Adıyaman, is famous for its giant stone statues.' },
        { key: 'E', text: 'Mount Nemrut, whose is located in Adıyaman, is famous for its giant stone statues.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'İki virgül arasındaki Non-defining Relative Clause yapısında "that" kullanılmaz (A elenir).',
        'Boşluktan sonra doğrudan fiil ("is located") geldiği ve özne yer/nesne (Mount Nemrut) olduğu için "where" yerine "which" kullanılır.',
      ],
      hint: 'Virgül sonrası "that" kullanılmaz; ardından fiil geliyorsa "where" yerine "which" seçilir.',
      tags: ['relative-clauses', 'theme-9'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'ing11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u3',
      topicId: 'ing11-u3-t1',
      kazanimCode: 'E11.5',
      prompt:
        'Rewrite the following past regret using both (a) "I wish / If only" and (b) a Third Conditional ("If ...") sentence:\n"I did not bring my umbrella yesterday, so I got completely wet."',
      maxPoints: 10,
      rubric: [
        { step: 'Doğru "I wish / If only I had brought my umbrella yesterday." cümlesini kurma', points: 5 },
        { step: 'Doğru Third Conditional "If I had brought my umbrella yesterday, I would not have gotten wet." cümlesini kurma', points: 5 },
      ],
      modelAnswer:
        '(a) I wish / If only I had brought my umbrella yesterday.\n(b) If I had brought my umbrella yesterday, I would not have gotten completely wet.',
    },
    {
      id: 'ing11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u4',
      topicId: 'ing11-u4-t1',
      kazanimCode: 'E11.8',
      prompt:
        'Convert the following two direct sentences into Reported Speech:\n1) Selin said, "I am preparing a presentation about Turkish cuisine today."\n2) The referee told the captain, "You have broken the rule."',
      maxPoints: 10,
      rubric: [
        { step: '1. cümlede zamir (she), zaman (was preparing) ve zaman zarfı (that day) dönüşümlerini doğru yapma', points: 5 },
        { step: '2. cümlede zamir (he/she) ve Present Perfect -> Past Perfect (had broken) dönüşümünü doğru yapma', points: 5 },
      ],
      modelAnswer:
        '1) Selin said (that) she was preparing a presentation about Turkish cuisine that day.\n2) The referee told the captain (that) he/she had broken the rule.',
    },
    {
      id: 'ing11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u5',
      topicId: 'ing11-u5-t1',
      kazanimCode: 'E11.9',
      prompt:
        'Combine each pair of sentences using an appropriate Relative Pronoun (who, which, whose, where):\n1) That is the museum. We saw Hittite artifacts there.\n2) I have a classmate. Her sister plays on the national volleyball team.',
      maxPoints: 10,
      rubric: [
        { step: '1. cümleyi "where" ile doğru birleştirme ve "there" zarfını düşürme', points: 5 },
        { step: '2. cümleyi "whose" ile doğru birleştirme ve "her" iyelik sıfatını düşürme', points: 5 },
      ],
      modelAnswer:
        '1) That is the museum where we saw Hittite artifacts.\n2) I have a classmate whose sister plays on the national volleyball team.',
    },
  ],
  flashcards: [
    {
      id: 'ing11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u1',
      topicId: 'ing11-u1-t1',
      front: 'Konuşma anında verilen kararlar için "will" mi yoksa "be going to" mu kullanılır?',
      back: '"will" kullanılır (Örn: "The phone is ringing. I will answer it."). Önceden yapılan planlar için "be going to" kullanılır.',
      hint: 'Spontaneous decision = will.',
      tags: ['future-tenses'],
    },
    {
      id: 'ing11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u1',
      topicId: 'ing11-u1-t1',
      front: '"prefer" ile "would rather" yapılarından sonra fiil nasıl çekimlenir?',
      back: 'prefer + V-ing + to + V-ing (ya da prefer to V1); would rather + V1 (yalın fiil) + than + V1.',
      hint: 'would rather asla "to" almaz.',
      tags: ['preferences'],
    },
    {
      id: 'ing11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u2',
      topicId: 'ing11-u2-t1',
      front: 'Past Perfect Tense (had + V3) ne zaman kullanılır?',
      back: 'Geçmişteki iki olaydan kronolojik olarak daha önce gerçekleşmiş olanı belirtmek için (geçmişin geçmişi).',
      hint: 'before / after / by the time ile sık kullanılır.',
      tags: ['past-perfect'],
    },
    {
      id: 'ing11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u3',
      topicId: 'ing11-u3-t1',
      front: 'Geçmişe dair pişmanlık bildiren "I wish" cümlesinde hangi zaman kullanılır?',
      back: 'Past Perfect (had + V3). Örn: "I wish I had not missed the deadline."',
      hint: 'Şimdiki zaman dileği Past Simple, geçmiş pişmanlık Past Perfect alır.',
      tags: ['wish-clauses'],
    },
    {
      id: 'ing11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u3',
      topicId: 'ing11-u3-t1',
      front: '"must have + V3" ile "should have + V3" arasındaki anlam farkı nedir?',
      back: '"must have V3" geçmiş hakkında güçlü çıkarım ("kesin öyle olmuştur"), "should have V3" ise geçmişe dair eleştiri/pişmanlık ("keşke yapsaydın / yapmalıydın") bildirir.',
      hint: 'Biri mantıksal tahmin, diğeri eleştiridir.',
      tags: ['past-modals'],
    },
    {
      id: 'ing11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u4',
      topicId: 'ing11-u4-t1',
      front: 'Present Perfect Passive formülü nedir?',
      back: 'has / have + been + V3 (Örn: "The historic bridge has been restored.").',
      hint: 'have/has ile V3 arasına "been" girer.',
      tags: ['passive-voice'],
    },
    {
      id: 'ing11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u4',
      topicId: 'ing11-u4-t1',
      front: 'Reported Speech içinde "yesterday" ve "tomorrow" nasıl dönüşür?',
      back: 'yesterday -> the day before (the previous day); tomorrow -> the next day (the following day).',
      hint: 'Zaman zarfları konuşma anından uzaklaştırılır.',
      tags: ['reported-speech'],
    },
    {
      id: 'ing11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'ingilizce',
      unitId: 'ing11-u5',
      topicId: 'ing11-u5-t1',
      front: 'Relative Clause içinde "where" yerine ne zaman "which" kullanılır?',
      back: 'Yer isminden sonra doğrudan fiil geliyorsa ("Istanbul, which connects two continents...") veya edat kullanılmışsa ("the city which I live in") "which" kullanılır; tam cümle ve "orada" anlamı varsa "where" gelir.',
      hint: 'where = in/at/on which.',
      tags: ['relative-clauses'],
    },
  ],
};
