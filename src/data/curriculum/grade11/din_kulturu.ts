import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11DinKulturu: SubjectCurriculum = {
  id: 'din_kulturu',
  name: 'Din Kültürü ve Ahlak Bilgisi',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'ortak',
  description:
    '11. sınıf Din Kültürü ve Ahlak Bilgisi müfredatı: Dünya ve Ahiret, Kurana Göre Hz. Muhammed, Kuranda Bazı Kavramlar, İnançla İlgili Meseleler ile Yahudilik ve Hristiyanlık.',
  units: [
    {
      id: 'din11-u1',
      title: 'Dünya ve Ahiret',
      order: 1,
      topics: [
        {
          id: 'din11-u1-t1',
          unitId: 'din11-u1',
          title: 'Varoluşun Anlamı, Ahiret Aşamaları ve Ahirete Uğurlama',
          kazanimlar: [
            '11.1.1. Hayatın anlamlandırılmasında ahiret inancının yerini ve dünya-ahiret dengesini açıklar.',
            '11.1.2. Berzah, kıyamet, bas, haşir, mahşer, hesap ve mizan kavramlarını sıralar.',
            '11.1.3. Cenaze işlemleri (teçhiz, tekfin, cenaze namazı, taziye) ile Bakara suresi 153-157. ayetlerin mesajlarını açıklar.',
          ],
          ozet:
            'Ahiret inancı insana sorumluluk bilinci ve umut verir. Ölüm sonrası aşamalar sırasıyla berzah, kıyamet, bas (diriliş), haşir-mahşer, hesap-mizan ile cennet veya cehennemdir.',
          konuAnlatimi:
            'İslam inancına göre dünya hayatı sonsuz ahiret hayatı için bir imtihan ve hazırlık alanıdır ("Dünya ahiretin tarlasıdır"). Ahirete iman, insanı dünyadan el etek çekmeye değil, hem bu dünyada adaletli ve üretken yaşamaya hem de davranışlarının sorumluluğunu üstlenmeye yöneltir.\n\nÖlümle başlayan ahiret hayatının temel aşamaları şunlardır:\n- Berzah (Kabir Hayatı): Ölüm ile kıyamet arasında geçen bekleme dönemidir.\n- Kıyamet: İsrafil meleğinin Sura ilk kez üflemesiyle evrendeki mevcut düzenin sona ermesidir.\n- Bas: Sura ikinci kez üflenmesiyle tüm insanların yeniden diriltilmesidir.\n- Haşir ve Mahşer: Dirilen insanların hesap vermek üzere toplanmasına haşir, toplanılan alana mahşer denir.\n- Hesap ve Mizan: Amel defterlerinin verilip iyilik ve kötülüklerin ilahi adalet terazisinde (mizan) tartılmasıdır.\n\nVefat eden Müslümana karşı görevler (farz-ı kifaye) teçhiz (cenazenin yıkanıp hazırlanması), tekfin (kefenlenmesi), cenaze namazının kılınması (rükû ve secdesi yoktur, dört tekbirle ayakta kılınır), defin ve yakınlarına taziyedir. Bakara suresi 153-157. ayetler ise müminlere zorluklar karşısında sabır ve namazla yardım istemeyi ve "İnna lillah ve inna ileyhi raciun" (Şüphesiz biz Allahtan geldik ve Ona döneceğiz) bilincini öğretir.',
          anahtarKavramlar: [
            {
              term: 'Berzah',
              definition:
                'Ölüm anından yeniden dirilişe (kıyamete) kadar süren kabir âlemidir.',
            },
            {
              term: 'Bas ve Haşir',
              definition:
                'Bas insanların kıyametten sonra yeniden diriltilmesi, haşir ise hesap için mahşer meydanında toplanmasıdır.',
            },
            {
              term: 'Farz-ı Kifaye',
              definition:
                'Toplumdaki bazı Müslümanların yerine getirmesiyle diğerlerinden sorumluluğun düştüğü görevdir (cenaze namazı gibi).',
            },
          ],
          ornekler: [
            {
              soru: 'Cenaze namazının diğer vakit namazlarından biçim olarak en belirgin farkı nedir?',
              cozum:
                'Cenaze namazında rükû ve secde bulunmaz; ayakta kıyam hâlinde dört tekbir ve dualarla kılınır.',
            },
          ],
        },
      ],
    },
    {
      id: 'din11-u2',
      title: 'Kurana Göre Hz. Muhammed',
      order: 2,
      topics: [
        {
          id: 'din11-u2-t1',
          unitId: 'din11-u2',
          title: 'Hz. Muhammedin İnsani ve Peygamberlik Yönü',
          kazanimlar: [
            '11.2.1. Hz. Muhammedin beşerî yönünü ve örnek ahlakını (üsve-i hasene) açıklar.',
            '11.2.2. Peygamberlik görevlerini (tebliğ, tebyin, teşri, temsil) ayırt eder.',
            '11.2.3. Ahzâb suresi 45-46. ayetlerdeki peygamberlik niteliklerini yorumlar.',
          ],
          ozet:
            'Hz. Muhammed insani özellikleriyle bir beşerdir; onu diğer insanlardan ayıran temel fark Allah tarafından vahiy alması ve risalet görevini taşımasıdır.',
          konuAnlatimi:
            'Kuran-ı Kerim, Hz. Muhammedin yiyen, içen, çarşıda dolaşan, sevinen ve üzülen bir insan olduğunu açıkça vurgular (Kehf suresi, 110). Onun insan olması, müminler için yaşanabilir ve ulaşılabilir en güzel örnek (üsve-i hasene) olmasını sağlar. Peygamberliğinden önce de güvenilirliğiyle "Muhammedül-Emin" unvanını almıştır.\n\nHz. Muhammedin peygamberlik (risalet) görevleri dört başlıkta toplanır:\n- Tebliğ: Vahiy yoluyla gelen ilahi mesajları hiçbir eksiltme ve ekleme yapmadan insanlara ulaştırmak.\n- Tebyin: Kuranda özet hâlde bildirilen ibadet ve hükümleri (namazın kılınışı, zekâtın oranı gibi) söz ve uygulamalarıyla açıklamak.\n- Teşri: Kuranın genel ilkeleri doğrultusunda dinî hükümler koymak ve helal-haram sınırlarını belirlemek.\n- Temsil: İslamın inanç, ibadet ve ahlak ilkelerini kendi hayatında bizzat yaşayarak örnek olmak.\n\nAhzâb suresi 45-46. ayetlerde Hz. Muhammed şahit, müjdeleyici (mübeşşir), uyarıcı (nezir), Allahın izniyle Ona çağırıcı (dai) ve etrafını aydınlatan bir kandil (siracen münira) olarak nitelendirilir.',
          anahtarKavramlar: [
            {
              term: 'Tebyin',
              definition:
                'Hz. Peygamberin Kurandaki ayetleri ve ibadetlerin uygulama biçimlerini insanlara açıklamasıdır.',
            },
            {
              term: 'Üsve-i Hasene',
              definition:
                'Ahzâb suresi 21. ayette Hz. Muhammed için kullanılan "en güzel örnek" kavramıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Kuranda namazın kılınması emredilmiş ancak rekat sayıları ve kılınış şekli Hz. Muhammedin uygulamasıyla öğretilmiştir. Bu durum peygamberlik görevlerinden hangisine örnektir?',
              cozum:
                'Kurandaki kapalı veya özet hükümleri açıklama görevi olan "tebyin" görevine örnektir.',
            },
          ],
        },
      ],
    },
    {
      id: 'din11-u3',
      title: 'Kuranda Bazı Kavramlar',
      order: 3,
      topics: [
        {
          id: 'din11-u3-t1',
          unitId: 'din11-u3',
          title: 'Hidayet, İhsan, İhlas, Takva, Sırat-ı Müstakim, Cihat ve Salih Amel',
          kazanimlar: [
            '11.3.1. Kuranda geçen temel ahlak ve kulluk kavramlarını doğru tanımlayarak günlük yaşamla ilişkilendirir.',
            '11.3.2. Kehf suresi 107-110. ayetlerin mesajlarını değerlendirir.',
          ],
          ozet:
            'İhlas ibadet ve iyilikleri yalnızca Allah rızası için yapma samimiyeti, ihsan ise Allahı görüyormuşçasına bilinçli ve özenli yaşama halidir.',
          konuAnlatimi:
            'Kuranda müminin dünya görüşünü ve ahlakını şekillendiren temel kavramlar birbirini tamamlar:\n- Hidayet: Doğru yolu bulmak ve İslamın rehberliğinde yürümektir; zıddı dalalettir (sapma).\n- İhsan: Bir işi en güzel biçimde yapmak ve Cibril hadisinde açıklandığı üzere "Allahı görüyormuşçasına ibadet etmek, sen Onu görmesen de Onun seni gördüğünü bilmektir."\n- İhlas: Riyadan (gösterişten) uzak durup tüm söz ve davranışlarda samimi olmak, yalnız Allahın rızasını gözetmektir.\n- Takva: Allahın emir ve yasaklarına karşı duyarlı davranarak günahlardan ve zararlı işlerden sakınmaktır.\n- Sırat-ı Müstakim: İfrat ve tefritten (aşırılık ve ihmalden) uzak, dengeli ve dosdoğru yoldur.\n- Cihat: Sözlükte çaba ve gayret göstermek demektir; kişinin nefsini eğitmesi, ilim öğrenmesi, iyiliği yayması ve gerektiğinde vatanını savunması gibi geniş bir anlam taşır.\n- Salih Amel: İmanla birleşen, insanlara ve doğaya faydalı her türlü iyi, doğru ve güzel davranıştır.',
          anahtarKavramlar: [
            {
              term: 'İhlas',
              definition:
                'Gösteriş ve çıkar beklentisi olmadan ibadet ve iyilikleri yalnızca Allah rızası için yapma samimiyetidir.',
            },
            {
              term: 'İhsan',
              definition:
                'Allahın her an gördüğü bilinciyle ibadeti ve tüm işleri en güzel şekilde yerine getirmektir.',
            },
            {
              term: 'Takva',
              definition:
                'Allah bilinciyle hareket ederek haram ve kötülüklerden titizlikle sakınmaktır.',
            },
          ],
          ornekler: [
            {
              soru: 'Bir kişinin yaptığı yardımı başkaları görsün diye değil yalnızca Allah rızası için gizlice yapması hangi kavramla ifade edilir?',
              cozum:
                'Samimiyet ve gösterişten uzaklık anlamındaki "ihlas" kavramıyla ifade edilir.',
            },
          ],
        },
      ],
    },
    {
      id: 'din11-u4',
      title: 'İnançla İlgili Meseleler',
      order: 4,
      topics: [
        {
          id: 'din11-u4-t1',
          unitId: 'din11-u4',
          title: 'Felsefi Yaklaşımlar ve Yeni Dinî Hareketler',
          kazanimlar: [
            '11.4.1. Teizm, deizm, materyalizm, pozitivizm, sekülerizm, agnostisizm, ateizm ve nihilizm kavramlarını ayırt eder.',
            '11.4.2. Kötülük problemi, din istismarı ve yeni dinî hareketleri eleştirel biçimde değerlendirir.',
          ],
          ozet:
            'Teizm evreni yaratan ve yöneten Tanrı inancını, deizm vahiy ve peygamberliği reddedip yalnızca yaratıcı bir ilk nedeni, agnostisizm ise Tanrının varlığının bilinemeyeceğini savunur.',
          konuAnlatimi:
            'Modern dönemde inançla ilgili öne çıkan felsefi yaklaşımlar şunlardır:\n- Teizm: Evreni yaratan, koruyan ve vahiy yoluyla insanla iletişim kuran aşkın bir Tanrıya inanır.\n- Deizm: Evreni yaratan bir Tanrının varlığını akılla kabul eder ancak yarattıktan sonra evrene müdahale etmediğini öne sürerek vahyi, peygamberliği ve mucizeyi reddeder.\n- Materyalizm (Maddecilik): Var olan tek gerçekliğin madde olduğunu savunur, ruhsal ve metafizik varlıkları reddeder.\n- Pozitivizm (Olguculuk): Yalnızca deney ve gözlemle ölçülebilen olguları gerçek bilgi sayar.\n- Sekülerizm (Dünyevileşme): Dinî değerlerin toplumsal ve kamusal alandaki etkisini azaltıp yalnızca dünya hayatına odaklanmayı savunur.\n- Agnostisizm (Bilinemezcilik): Tanrının varlığının veya yokluğunun insan aklıyla kesin olarak bilinemeyeceğini ileri sürer.\n- Ateizm (Tanrıtanımazlık): Tanrının ve ilahi dinlerin varlığını tamamen reddeder.\n- Nihilizm (Hiççilik): Her türlü değer, anlam ve hakikat ölçütünü reddeder.\n\nAyrıca Enâm suresi 59. ayet Allahın ilminin sınırsızlığını, Lokmân suresi 27. ayet ise Allahın kelimelerinin (ilminin ve yaratmasının) tükenmeyeceğini bildirir.',
          anahtarKavramlar: [
            {
              term: 'Deizm',
              definition:
                'Yaratıcı bir Tanrının varlığını kabul edip vahiy, peygamberlik ve dinî kurumları reddeden yaklaşımdır.',
            },
            {
              term: 'Agnostisizm',
              definition:
                'Tanrının var olup olmadığının insan bilgisiyle kanıtlanamayacağını savunan bilinemezcilik görüşüdür.',
            },
          ],
          ornekler: [
            {
              soru: 'Evrenin bir yaratıcısı olduğunu kabul etmekle birlikte peygamberliği ve kutsal kitapları reddeden yaklaşım hangisidir?',
              cozum:
                'Deizmdir.',
            },
          ],
        },
      ],
    },
    {
      id: 'din11-u5',
      title: 'Yahudilik ve Hristiyanlık',
      order: 5,
      topics: [
        {
          id: 'din11-u5-t1',
          unitId: 'din11-u5',
          title: 'Yahudilik ve Hristiyanlığın Tarihçesi, Kutsal Metinleri ve İnanç Esasları',
          kazanimlar: [
            '11.5.1. Yahudiliğin kutsal metinlerini (Tanak, Tevrat, Talmud), ibadetlerini (Şabat, Sinagog) ve mezheplerini tanır.',
            '11.5.2. Hristiyanlığın kutsal kitabını (Eski ve Yeni Ahit), teslis inancını, sakramentlerini ve Katolik-Ortodoks-Protestan mezheplerini karşılaştırır.',
          ],
          ozet:
            'Yahudilikte yazılı kutsal metin Tanak (ilk bölümü Tevrat/Tora), sözlü gelenek Talmud ve ibadet yeri sinagogdur. Hristiyanlıkta kutsal kitap Kitab-ı Mukaddes (Eski ve Yeni Ahit) olup Katolik, Ortodoks ve Protestan ana mezhepleri bulunur.',
          konuAnlatimi:
            'Yahudilik, tek tanrılı (Yahve) millî karakterli bir dindir; Hz. Musa ve Sina Dağında verilen On Emir tarihî merkezini oluşturur. Yazılı kutsal metinleri Tanak (Tora/Tevrat, Neviim, Ketuvim) ve sözlü hukuk derlemesi Talmud (Mişna + Gemara) şeklinde ikiye ayrılır. İbadet mekânlarına sinagog (havra), din adamlarına haham denir. Cumartesi günü kutsal dinlenme günü (Şabat) kabul edilir; Yom Kippur (Kefaret Günü) ve Pesah (Fısıh) başlıca bayramlardır. Ortodoks, Muhafazakâr ve Reformist Yahudilik günümüzdeki ana akımlardır.\n\nHristiyanlık, MS 1. yüzyılda Hz. İsanın tebliğiyle başlamış; sonraki konsillerde (özellikle 325 İznik Konsili) Baba, Oğul ve Kutsal Ruhtan oluşan Teslis (Üçleme) inancı temel akide hâline gelmiştir. Kutsal kitapları Kitab-ı Mukaddes, Eski Ahit (Yahudi kutsal metinleri) ve Yeni Ahit (Matta, Markos, Luka, Yuhanna İncilleri ile mektuplar) bölümlerinden oluşur. Vaftiz ve Evharistiya (Ekmek-Şarap ayini) tüm mezheplerde ortak temel sakramentlerdir. 1054 yılında Katolik (Papalık merkezli, Roma) ve Ortodoks (Fener Patrikhanesi ve özerk kiliseler) ayrımı gerçekleşmiş; 16. yüzyılda Martin Luther öncülüğündeki Reform hareketiyle yalnız Kutsal Kitabı esas alan Protestanlık doğmuştur.',
          anahtarKavramlar: [
            {
              term: 'Tanak ve Talmud',
              definition:
                'Yahudiliğin yazılı kutsal kitap koleksiyonu Tanak (Tevrat ilk bölümüdür), sözlü yorum ve hukuk külliyatı ise Talmudtur.',
            },
            {
              term: 'Sakrament',
              definition:
                'Hristiyanlıkta ilahi lütfa ulaşmak için uygulanan vaftiz ve evharistiya gibi kutsal ayinlerdir.',
            },
          ],
          ornekler: [
            {
              soru: '16. yüzyılda Martin Lutherin Katolik Kilisesinin endüljans uygulamasına itirazıyla doğan Hristiyan mezhebi hangisidir?',
              cozum:
                'Protestanlık mezhebidir; papalık otoritesini ve günah çıkarma gibi bazı sakramentleri reddeder.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'din11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u1',
      topicId: 'din11-u1-t1',
      kazanimCode: '11.1.2',
      difficulty: 'kazanim',
      stem: 'İslam inancında ölüm anı ile kıyamet günündeki yeniden diriliş arasında geçen kabir hayatı dönemi aşağıdaki kavramlardan hangisiyle adlandırılır?',
      options: [
        { key: 'A', text: 'Mahşer' },
        { key: 'B', text: 'Mizan' },
        { key: 'C', text: 'Berzah' },
        { key: 'D', text: 'Bas' },
        { key: 'E', text: 'Haşir' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Berzah sözlükte iki şey arasındaki engel veya geçit demektir; dinî terminolojide ölüm ile kıyamet arasındaki kabir dönemini ifade eder.',
      ],
      hint: 'Dünya ile ahiret arasındaki ara bekleme âlemi.',
      tags: ['ahiret', 'berzah'],
      source: 'core',
    },
    {
      id: 'din11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u2',
      topicId: 'din11-u2-t1',
      kazanimCode: '11.2.2',
      difficulty: 'standart',
      stem: 'Hz. Muhammedin Kuranda özet olarak bildirilen namaz, oruç ve hac gibi ibadetlerin nasıl yerine getirileceğini sözleri ve uygulamalarıyla Müslümanlara açıklaması hangi peygamberlik görevi kapsamındadır?',
      options: [
        { key: 'A', text: 'Tebyin' },
        { key: 'B', text: 'Tekfin' },
        { key: 'C', text: 'Tevekkül' },
        { key: 'D', text: 'Taziye' },
        { key: 'E', text: 'Tevazu' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Tebyin, beyan etmek yani açıklamak anlamına gelir; Hz. Peygamberin Kuran ayetlerini açıklayıp somutlaştırmasıdır.',
      ],
      hint: 'Beyan kökünden gelen açıklama görevini seç.',
      tags: ['hz-muhammed', 'tebyin'],
      source: 'core',
    },
    {
      id: 'din11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u3',
      topicId: 'din11-u3-t1',
      kazanimCode: '11.3.1',
      difficulty: 'standart',
      stem: 'Cibril hadisinde "Allahı görüyormuşçasına ibadet etmen, sen Onu görmesen de Onun seni gördüğünü bilmendir" şeklinde tanımlanan Kuran kavramı aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Hidayet' },
        { key: 'B', text: 'İhsan' },
        { key: 'C', text: 'Cihat' },
        { key: 'D', text: 'Sırat-ı müstakim' },
        { key: 'E', text: 'İsraf' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Cibril hadisinde iman ve İslamın ardından sorulan "İhsan nedir?" sorusuna Hz. Peygamber bu tarifi vermiştir.',
      ],
      hint: 'Bir işi en güzel şekilde ve ilahi gözetim bilinciyle yapmak.',
      tags: ['kuran-kavramlari', 'ihsan'],
      source: 'core',
    },
    {
      id: 'din11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u4',
      topicId: 'din11-u4-t1',
      kazanimCode: '11.4.1',
      difficulty: 'yeni_nesil',
      stem: 'Bir tartışmada konuşmacı, "Evrenin düzenli işleyişi akıl yoluyla bir yaratıcının varlığını gösterir; ancak bu yaratıcı evreni kurduktan sonra peygamber göndermemiş ve insan hayatına müdahale etmemiştir" görüşünü savunmaktadır. Konuşmacının dile getirdiği yaklaşım aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Teizm' },
        { key: 'B', text: 'Ateizm' },
        { key: 'C', text: 'Deizm' },
        { key: 'D', text: 'Agnostisizm' },
        { key: 'E', text: 'Nihilizm' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Yaratıcı bir ilk nedeni akılla kabul edip vahyi, peygamberliği ve Tanrının evrene müdahalesini reddeden görüş deizmdir.',
      ],
      hint: 'Yaratıcıyı kabul edip vahyi reddeden yaklaşım.',
      tags: ['inanc-meseleleri', 'deizm'],
      source: 'core',
    },
    {
      id: 'din11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u5',
      topicId: 'din11-u5-t1',
      kazanimCode: '11.5.1',
      difficulty: 'yeni_nesil',
      stem: 'Yahudilikte cumartesi günü hiçbir ticari veya dünyevi iş yapılmadan ibadet ve dinlenmeye ayrılan kutsal güne ne ad verilir?',
      options: [
        { key: 'A', text: 'Şabat' },
        { key: 'B', text: 'Vaftiz' },
        { key: 'C', text: 'Evharistiya' },
        { key: 'D', text: 'Sinagog' },
        { key: 'E', text: 'Talmud' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Yahudilikte cuma gün batımından cumartesi gün batımına kadar süren haftalık kutsal dinlenme ve ibadet gününe Şabat (Sebt) denir.',
      ],
      hint: 'On Emirde hatırlanıp kutsal tutulması emredilen yedinci gün.',
      tags: ['yahudilik', 'sabat'],
      source: 'core',
    },
    {
      id: 'din11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u5',
      topicId: 'din11-u5-t1',
      kazanimCode: '11.5.2',
      difficulty: 'derece',
      stem: 'Hristiyanlığın üç büyük mezhebi olan Katoliklik, Ortodoksluk ve Protestanlık karşılaştırıldığında aşağıdakilerden hangisi yalnızca Protestanlığa özgü bir özelliktir?',
      options: [
        { key: 'A', text: 'Vaftiz ve Evharistiya sakramentlerini kabul etmesi' },
        { key: 'B', text: 'Kutsal Kitabı (İncil) tek otorite sayıp Papalık makamını ve günah çıkarma sakramentini reddetmesi' },
        { key: 'C', text: 'Ruhani lider olarak Roma Papasını yanılmaz kabul etmesi' },
        { key: 'D', text: 'Kilise süslemelerinde ikonalara özel saygı göstermesi' },
        { key: 'E', text: 'Yedi sakramentin tamamını eksiksiz uygulaması' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Katolikler Papayı yanılmaz kabul eder ve 7 sakramenti uygular; Ortodokslar da 7 sakrament ile ikonalara büyük önem verir.',
        'Martin Luther öncülüğünde doğan Protestanlık ise yalnızca Kutsal Kitabı (Sola Scriptura) esas alır, Papalığı ve günah çıkarma dâhil 5 sakramenti reddeder.',
      ],
      hint: 'Reform hareketinin Katolikliğe karşı çıktığı iki temel unsuru düşün.',
      tags: ['hristiyanlik', 'mezhepler'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'din11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u1',
      topicId: 'din11-u1-t1',
      kazanimCode: '11.1.2',
      prompt:
        'Ahiret hayatının aşamalarından berzah, kıyamet, bas, haşir ve mizan kavramlarını kronolojik sırayla kısaca açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Berzah (kabir bekleme dönemi) ve kıyameti (evrenin sonu) doğru açıklama', points: 4 },
        { step: 'Bas (yeniden diriliş) ve haşir (mahşerde toplanma) kavramlarını doğru açıklama', points: 3 },
        { step: 'Mizanı (amellerin tartıldığı ilahi adalet ölçüsü) doğru açıklama', points: 3 },
      ],
      modelAnswer:
        '1) Berzah: Ölüm ile kıyamet arasında geçen kabir hayatıdır. 2) Kıyamet: Sura ilk üflenişle dünya düzeninin sona ermesidir. 3) Bas: Sura ikinci üflenişle insanların yeniden diriltilmesidir. 4) Haşir: Dirilen tüm insanların hesap vermek üzere mahşerde toplanmasıdır. 5) Mizan: İnsanın dünyada yaptığı iyilik ve kötülüklerin adaletle tartıldığı ilahi terazidir.',
    },
    {
      id: 'din11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u3',
      topicId: 'din11-u3-t1',
      kazanimCode: '11.3.1',
      prompt:
        'Kuranda geçen ihlas, takva ve salih amel kavramlarını tanımlayarak günlük hayattan birer davranış örneği veriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'İhlası gösterişsiz samimiyet olarak tanımlayıp uygun örnek verme', points: 3 },
        { step: 'Takvayı Allah bilinciyle kötülüklerden sakınma olarak tanımlayıp örnek verme', points: 3 },
        { step: 'Salih ameli faydalı ve doğru davranışlar olarak tanımlayıp örnek verme', points: 4 },
      ],
      modelAnswer:
        'İhlas, ibadet ve iyilikleri başkalarının övgüsü için değil yalnızca Allah rızası için yapmaktır (örneğin bir ihtiyaç sahibine kimseye duyurmadan yardım etmek). Takva, Allahın sınırlarına duyarlı davranıp haram ve haksızlıktan sakınmaktır (örneğin kimsenin görmediği yerde bile kul hakkına girmemek). Salih amel ise imanla bütünleşen faydalı ve güzel işlerdir (örneğin fidan dikmek, anne babaya iyilik etmek veya dürüst ticaret yapmak).',
    },
    {
      id: 'din11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u4',
      topicId: 'din11-u4-t1',
      kazanimCode: '11.4.1',
      prompt:
        'Ateizm, agnostisizm ve deizm yaklaşımlarının Tanrı inancı bakımından birbirinden nasıl ayrıldığını kısaca karşılaştırınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Ateizmin Tanrının varlığını kesin biçimde reddettiğini yazma', points: 3 },
        { step: 'Agnostisizmin Tanrının varlığı ya da yokluğunun bilinemeyeceğini savunduğunu yazma', points: 3 },
        { step: 'Deizmin yaratıcı Tanrıyı kabul edip vahiy ve peygamberliği reddettiğini yazma', points: 4 },
      ],
      modelAnswer:
        'Ateizm, herhangi bir yaratıcının veya ilahi varlığın bulunduğunu kesin olarak reddeder. Agnostisizm ise ne kesin bir kabul ne kesin bir inkâr ortaya koyar; insan aklının Tanrının varlığını ya da yokluğunu kanıtlayamayacağını savunur. Deizm ise evreni yaratan bir Tanrının varlığını akıl yoluyla kabul eder fakat vahyi, peygamberliği ve dinî kuralları reddeder.',
    },
  ],
  flashcards: [
    {
      id: 'din11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u1',
      topicId: 'din11-u1-t1',
      front: 'Cenaze işlemlerinde "teçhiz" ve "tekfin" ne anlama gelir?',
      back: 'Teçhiz cenazenin yıkanıp defne hazır hâle getirilmesi, tekfin ise kefenlenmesidir.',
      hint: 'İkisi de Müslüman toplum için farz-ı kifayedir.',
      tags: ['ahiret', 'cenaze'],
    },
    {
      id: 'din11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u2',
      topicId: 'din11-u2-t1',
      front: 'Hz. Muhammedin dört temel peygamberlik görevi nedir?',
      back: 'Tebliğ (ulaştırma), Tebyin (açıklama), Teşri (hüküm koyma) ve Temsil (yaşayarak örnek olma).',
      hint: 'Dördü de "T" harfiyle başlar.',
      tags: ['hz-muhammed'],
    },
    {
      id: 'din11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u2',
      topicId: 'din11-u2-t1',
      front: 'Ahzâb suresi 45-46. ayetlerde geçen "siracen münira" ifadesi ne anlama gelir?',
      back: 'Etrafını aydınlatan kandil / ışık kaynağı (Hz. Muhammedin insanlığa rehberliğini simgeler).',
      hint: 'Şahit, müjdeleyici, uyarıcı, çağırıcı ve aydınlatıcı kandil.',
      tags: ['ahzab', 'hz-muhammed'],
    },
    {
      id: 'din11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u3',
      topicId: 'din11-u3-t1',
      front: 'Hidayetin zıt anlamlısı olan ve doğru yoldan sapma anlamına gelen kavram nedir?',
      back: 'Dalalet.',
      hint: 'Fatiha suresinde de geçer.',
      tags: ['kuran-kavramlari'],
    },
    {
      id: 'din11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u3',
      topicId: 'din11-u3-t1',
      front: 'İhlas kavramının zıddı olan ve ibadeti insanlara gösteriş için yapma anlamına gelen kavram nedir?',
      back: 'Riya (gösterişçilik).',
      hint: 'Samimiyetin tam tersi.',
      tags: ['ihlas'],
    },
    {
      id: 'din11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u4',
      topicId: 'din11-u4-t1',
      front: 'Dinî değerlerin toplumsal hayattaki belirleyiciliğini azaltıp yalnızca dünya yaşamını esas alan yaklaşım nedir?',
      back: 'Sekülerizm (dünyevileşme).',
      hint: 'Latince çağ/dünya anlamındaki saeculum kökünden gelir.',
      tags: ['inanc-meseleleri'],
    },
    {
      id: 'din11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u5',
      topicId: 'din11-u5-t1',
      front: 'Yahudilikte yazılı kutsal metinler ve sözlü hukuk geleneği hangi iki adla anılır?',
      back: 'Yazılı kutsal metinler: Tanak (ilk bölümü Tevrat/Tora); sözlü gelenek ve yorumlar: Talmud.',
      hint: 'Tanak üç bölümden (Tora, Neviim, Ketuvim) oluşur.',
      tags: ['yahudilik'],
    },
    {
      id: 'din11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'din_kulturu',
      unitId: 'din11-u5',
      topicId: 'din11-u5-t1',
      front: 'Hristiyanlıkta tüm ana mezheplerin ortak kabul ettiği iki temel sakrament hangisidir?',
      back: 'Vaftiz (Hristiyanlığa giriş ayini) ve Evharistiya (Ekmek-Şarap / Komünyon ayini).',
      hint: 'Protestanlar yedi sakramentten yalnızca bu ikisini kabul eder.',
      tags: ['hristiyanlik'],
    },
  ],
};
