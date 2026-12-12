import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Tarih: SubjectCurriculum = {
  id: 'tarih',
  name: 'Tarih',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'ortak',
  description:
    '11. sınıf Tarih müfredatı: Değişen Dünya Dengeleri Karşısında Osmanlı Siyaseti (1595-1774), Değişim Çağında Avrupa ve Osmanlı, Uluslararası İlişkilerde Denge Stratejisi (1774-1914), Devrimler Çağı, Sermaye ve Emek ile Değişen Gündelik Hayat.',
  units: [
    {
      id: 'tar11-u1',
      title: 'Değişen Dünya Dengeleri Karşısında Osmanlı Siyaseti (1595-1774)',
      order: 1,
      topics: [
        {
          id: 'tar11-u1-t1',
          unitId: 'tar11-u1',
          title: 'Uzun Savaşlar, Diplomasiye Geçiş ve Büyük Toprak Kayıpları',
          kazanimlar: [
            '11.1.1. 1595-1700 yılları arasındaki siyasi gelişmeleri harita üzerinde açıklar.',
            '11.1.2. Zitvatorok, Kasr-ı Şirin, Karlofça, Pasarofça ve Küçük Kaynarca antlaşmalarının sonuçlarını değerlendirir.',
            '11.1.3. XVII. ve XVIII. yüzyıllarda denizlerdeki güç değişimini ve kalyonculuğa geçişi açıklar.',
          ],
          ozet:
            '1606 Zitvatorok Antlaşması ile Avusturya karşısında diplomatik üstünlük sona erdi; 1699 Karlofça Antlaşması ile ilk büyük toprak kaybı yaşandı ve savunma dönemine geçildi.',
          konuAnlatimi:
            '1595 sonrasında Osmanlı Devleti batıda Avusturya (Habsburglar), Lehistan, Venedik, doğuda Safeviler ve kuzeyde güçlenen Rusya ile uzun süreli savaşlara girdi. 1593-1606 Osmanlı-Avusturya savaşlarını bitiren 1606 Zitvatorok Antlaşması ile Avusturya arşidükü protokolde Osmanlı padişahına denk sayıldı; böylece 1533 İstanbul Antlaşmasıyla kazanılan siyasi üstünlük sona erdi. Doğuda 1590 Ferhat Paşa Antlaşmasıyla en geniş sınırlara ulaşılsa da kalıcı barış IV. Murad döneminde 1639 Kasr-ı Şirin Antlaşmasıyla sağlandı ve bugünkü Türkiye-İran sınırı büyük ölçüde çizildi.\n\n1683 II. Viyana Kuşatmasının başarısızlığı üzerine Papanın öncülüğünde Avusturya, Lehistan, Venedik, Rusya ve Maltanın katıldığı Kutsal İttifak kuruldu. 16 yıl süren savaşların sonunda imzalanan 1699 Karlofça Antlaşması, Osmanlının batıda büyük ölçekte toprak kaybettiği ilk antlaşma oldu; ardından 1700 İstanbul Antlaşmasıyla Azak Kalesi Rusyaya bırakıldı. Bu süreçten sonra Osmanlı Devleti fetih yerine mevcut toprakları koruma ve diplomasiye ağırlık verme politikasına yöneldi; reisülküttablık makamı dışişlerinin merkezi hâline geldi.\n\n1718 Pasarofça Antlaşmasıyla batının askerî üstünlüğü kabul edildi ve Lale Devri başladı. 1768-1774 Osmanlı-Rus Savaşının ardından imzalanan 1774 Küçük Kaynarca Antlaşmasıyla halkı Müslüman olan Kırım bağımsız oldu (halifeye dinî yönden bağlı kalarak), Karadeniz Türk gölü olma özelliğini kaybetti, Rusyaya kapitülasyon ve Ortodoksları himaye iddiasına zemin hazırlayan haklar tanındı.',
          anahtarKavramlar: [
            {
              term: 'Zitvatorok Antlaşması (1606)',
              definition:
                'Avusturya arşidükünün Osmanlı padişahına protokolde eşit sayıldığı ve mütekabiliyet esasına geçilen antlaşmadır.',
            },
            {
              term: 'Karlofça Antlaşması (1699)',
              definition:
                'Kutsal İttifak savaşları sonunda Osmanlının batıda ilk kez geniş çaplı toprak kaybettiği antlaşmadır.',
            },
            {
              term: 'Küçük Kaynarca Antlaşması (1774)',
              definition:
                'Kırımın Osmanlıdan ayrıldığı ve Rusyanın Karadenizde donanma bulundurma hakkı kazandığı ağır şartlı antlaşmadır.',
            },
          ],
          ornekler: [
            {
              soru: 'Osmanlı tarihinde halifelik makamı ilk kez hangi antlaşmada siyasi bir bağ unsuru olarak kullanılmıştır?',
              cozum:
                '1774 Küçük Kaynarca Antlaşmasında Kırım siyasi olarak bağımsız bırakılmış ancak dinî açıdan Osmanlı halifesine bağlı kalması kararlaştırılmıştır.',
            },
          ],
        },
      ],
    },
    {
      id: 'tar11-u2',
      title: 'Değişim Çağında Avrupa ve Osmanlı',
      order: 2,
      topics: [
        {
          id: 'tar11-u2-t1',
          unitId: 'tar11-u2',
          title: 'Avrupada Modernleşme ve Osmanlıda Islahat Arayışları',
          kazanimlar: [
            '11.2.1. Rönesans, Reform, Bilim Devrimi, Aydınlanma ve Vestfalya Barışının Avrupaya etkilerini açıklar.',
            '11.2.2. Tımar sisteminin bozulması, iltizam-malikâne uygulaması ve Celali isyanlarını değerlendirir.',
            '11.2.3. Lale Devri ve XVII-XVIII. yüzyıl Osmanlı ıslahatlarını karşılaştırır.',
          ],
          ozet:
            'Avrupa 1648 Vestfalya Barışı ile modern ulusal devletler sistemine ve merkantilist ekonomiye geçerken, Osmanlı Devleti tımar sisteminin bozulmasıyla iltizam ve malikâne sistemlerine yöneldi.',
          konuAnlatimi:
            'Avrupada Coğrafi Keşifler sonrası değerli madenlerin kıtaya akması merkantilizm (zenginliğin ölçüsünü altın ve gümüş stoku sayan ekonomi anlayışı) politikasını doğurdu. 1618-1648 Otuz Yıl Savaşlarını bitiren Vestfalya Barışı ile kilisenin siyaset üzerindeki üstünlüğü kırıldı, devletlerin egemenliği ve modern diplomasi ilkesi yerleşti. Kopernik, Galileo ve Newton ile gelişen Bilim Devrimi akılcı Aydınlanma düşüncesini besledi.\n\nAynı dönemde Osmanlı ekonomisi Akdeniz ticaretinin zayıflaması, enflasyon ve uzun savaş giderleriyle sarsıldı. Tımar sisteminin işlevini yitirmesiyle vergi toplama işi açık artırmayla mültezimlere devredildi (iltizam sistemi); 1695 sonrası ise mukataaların ömür boyu kiralandığı malikâne sistemine geçildi. Bu süreç yerel güç odakları olan âyanların yükselmesine yol açtı. Köylünün toprağı terk etmesi (Büyük Kaçgun) ve Celali isyanları taşrada güvenliği bozdu.\n\nXVII. yüzyıl ıslahatları (II. Osman, IV. Murad, Tarhuncu Ahmet Paşa, Köprülüler) Batıyı örnek almadan devletin klasik düzenini canlandırmayı hedefledi. XVIII. yüzyılda Lale Devri (1718-1730) ile ilk kez Avrupa örnek alındı: İbrahim Müteferrika ilk özel Türk matbaasını kurdu, Avrupa başkentlerine geçici elçilikler gönderildi, çiçek aşısı ve tulumbacılar ocağı yaygınlaştı. Ardından I. Mahmud, III. Mustafa, I. Abdülhamid ve III. Selim (Nizam-ı Cedid) dönemlerinde Batı tarzı askerî okullar (Hendesehane, Mühendishane) açıldı.',
          anahtarKavramlar: [
            {
              term: 'Vestfalya Barışı (1648)',
              definition:
                'Otuz Yıl Savaşlarını bitiren ve devletlerin birbirinin iç işlerine karışmaması ilkesiyle modern uluslararası hukukun temelini atan antlaşmadır.',
            },
            {
              term: 'Merkantilizm',
              definition:
                'Bir ülkenin gücünü sahip olduğu altın ve gümüş miktarıyla ölçen, ihracatı artırıp ithalatı kısıtlayan ekonomi politikasıdır.',
            },
            {
              term: 'İltizam Sistemi',
              definition:
                'Devlete ait vergi gelirlerinin açık artırma yoluyla peşin bedel karşılığında mültezimlere kiralanmasıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'XVII. yüzyıl Osmanlı ıslahatları ile XVIII. yüzyıl ıslahatları arasındaki temel fark nedir?',
              cozum:
                'XVII. yüzyıl ıslahatlarında Batı örnek alınmamış, Kanuni döneminin klasik kurumlarına dönülmek istenmiştir. XVIII. yüzyılda ise Lale Devriyle birlikte Batının teknik ve askerî üstünlüğü kabul edilip Avrupa örnek alınmıştır.',
            },
          ],
        },
      ],
    },
    {
      id: 'tar11-u3',
      title: 'Uluslararası İlişkilerde Denge Stratejisi (1774-1914)',
      order: 3,
      topics: [
        {
          id: 'tar11-u3-t1',
          unitId: 'tar11-u3',
          title: 'Şark Meselesi, Denge Politikası ve XIX. Yüzyıl Siyasi Olayları',
          kazanimlar: [
            '11.3.1. Osmanlı Devletinin büyük devletlerin çıkar çatışmalarından yararlanarak izlediği denge siyasetini açıklar.',
            '11.3.2. Mısır Meselesi, Boğazlar Sorunu, Kırım Savaşı ve 1878 Berlin Antlaşmasının sonuçlarını değerlendirir.',
          ],
          ozet:
            'Kendi askerî gücüyle sınırlarını tek başına koruyamayan Osmanlı Devleti, 1798 Mısır işgalinden itibaren İngiltere, Fransa, Rusya ve Almanya arasındaki rekabeti kullanarak varlığını sürdürmeye çalıştı.',
          konuAnlatimi:
            '1815 Viyana Kongresinde Rus Çarı I. Aleksandr tarafından dile getirilen Şark Meselesi, Avrupalı büyük devletlerin Osmanlı topraklarını kendi çıkarlarına göre paylaşma siyasetini ifade eder. Osmanlı Devleti ilk kez 1798 yılında Napolyonun Mısırı işgali sırasında İngiltere ve Rusyanın desteğini alarak denge politikasını uyguladı.\n\n1829 Edirne Antlaşmasıyla Yunanistan bağımsızlığını kazandı (Osmanlıdan ayrılan ilk azınlık). Mısır Valisi Kavalalı Mehmet Ali Paşanın isyanı üzerine II. Mahmud Rusyadan yardım isteyip 1833 Hünkâr İskelesi Antlaşmasını imzaladı; bu durum Boğazlar Sorununu uluslararası hâle getirdi ve 1841 Londra Boğazlar Sözleşmesiyle Boğazlar uluslararası statüye bağlandı. 1853-1856 Kırım Savaşında İngiltere ve Fransa Osmanlının yanında yer aldı; savaş sonunda imzalanan 1856 Paris Antlaşmasıyla Osmanlı bir Avrupa devleti sayıldı ancak Karadenizin tarafsızlığı maddesiyle galip devlet olmasına rağmen yenik devlet muamelesi gördü.\n\n1877-1878 Osmanlı-Rus Savaşının (93 Harbi) ardından imzalanan 1878 Berlin Antlaşmasıyla Sırbistan, Karadağ ve Romanya bağımsız oldu; Kars, Ardahan ve Batum Rusyaya bırakıldı; İngiltere Kıbrısın yönetimini geçici olarak devraldı. İngilterenin Osmanlının toprak bütünlüğünü koruma politikasından vazgeçmesi üzerine II. Abdülhamid Almanya ile yakınlaşma siyaseti izledi.',
          anahtarKavramlar: [
            {
              term: 'Denge Politikası',
              definition:
                'Osmanlı Devletinin büyük devletler arasındaki çıkar çatışmalarından yararlanarak bir tehdide karşı diğer gücün desteğini alma stratejisidir.',
            },
            {
              term: 'Şark Meselesi',
              definition:
                'XIX. yüzyılda Avrupalı devletlerin Osmanlı Devletini paylaşma ve Balkanlarda nüfuz kurma politikasına verdikleri addır.',
            },
          ],
          ornekler: [
            {
              soru: 'Osmanlı Devletinin Boğazlar üzerindeki egemenlik hakkını tek başına kullandığı son antlaşma hangisidir?',
              cozum:
                '1833 Hünkâr İskelesi Antlaşmasıdır. 1841 Londra Boğazlar Sözleşmesiyle Boğazların statüsü uluslararası anlaşmaya bağlanmıştır.',
            },
          ],
        },
      ],
    },
    {
      id: 'tar11-u4',
      title: 'Devrimler Çağında Değişen Devlet-Toplum İlişkileri',
      order: 4,
      topics: [
        {
          id: 'tar11-u4-t1',
          unitId: 'tar11-u4',
          title: 'Fransız İhtilali, Osmanlıda Demokratikleşme ve Fikir Akımları',
          kazanimlar: [
            '11.4.1. Fransız İhtilalinin milliyetçilik, eşitlik ve anayasacılık etkilerini analiz eder.',
            '11.4.2. Sened-i İttifak, Tanzimat Fermanı, Islahat Fermanı ile I. ve II. Meşrutiyeti karşılaştırır.',
            '11.4.3. Osmanlıcılık, İslamcılık, Türkçülük ve Batıcılık fikir akımlarını açıklar.',
          ],
          ozet:
            'Fransız İhtilalinin yaydığı milliyetçilik çok uluslu imparatorlukları sarstı; Osmanlı Devleti dağılmayı önlemek için Tanzimat, Islahat ve Kanun-i Esasi ile anayasal düzene geçti.',
          konuAnlatimi:
            '1789 Fransız İhtilali mutlak monarşilere karşı halk egemenliği, insan hakları ve milliyetçilik fikirlerini tüm Avrupaya yaydı. Çok uluslu yapıya sahip Osmanlı Devleti, azınlık isyanlarını önlemek ve Avrupalı devletlerin iç işlerine karışmasını engellemek amacıyla önemli hukuki adımlar attı:\n- 1808 Sened-i İttifak: II. Mahmud ile âyanlar arasında imzalandı; padişahın yetkisi ilk kez bir belgeyle sınırlandı.\n- 1839 Tanzimat Fermanı (Gülhane Hatt-ı Hümayunu): Din ayrımı gözetmeksizin tüm tebaanın can, mal ve namus güvenliği ile kanun üstünlüğü güvence altına alındı.\n- 1856 Islahat Fermanı: Gayrimüslimlere memuriyet, okul ve meclis hakları genişletildi; cizye kaldırıldı.\n- 1876 I. Meşrutiyet ve Kanun-i Esasi: Türk tarihinin ilk anayasası yürürlüğe girdi, Mebusan ve Ayan meclisleriyle halk ilk kez yönetime katıldı. 1908 yılında II. Meşrutiyet ilan edildi ve 1909 anayasa değişiklikleriyle padişahın meclisi feshetme yetkisi kısıtlandı.\n\nDevleti kurtarmak için dört fikir akımı savunuldu: Osmanlıcılık (tüm tebaayı eşit Osmanlı vatandaşı sayma), İslamcılık (Müslümanları halife etrafında birleştirme), Batıcılık (Avrupanın bilim ve kurumlarını alma) ve Türkçülük (millî bilinç ve dil birliği etrafında kenetlenme).',
          anahtarKavramlar: [
            {
              term: 'Tanzimat Fermanı (1839)',
              definition:
                'Osmanlıda kanun üstünlüğünü ilan eden ve tüm vatandaşların temel haklarını güvenceye alan hukuki düzenlemedir.',
            },
            {
              term: 'Kanun-i Esasi (1876)',
              definition:
                'Osmanlı Devletinin ve Türk tarihinin ilk yazılı anayasasıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Osmanlı Devletinde padişahın yanında halkın seçtiği bir meclisin ilk kez yönetime katılması hangi gelişmeyle gerçekleşmiştir?',
              cozum:
                '1876 yılında Kanun-i Esasinin ilanı ve I. Meşrutiyete geçilmesiyle Meclis-i Mebusan açılmıştır.',
            },
          ],
        },
      ],
    },
    {
      id: 'tar11-u5',
      title: 'Sermaye, Emek ve XIX-XX. Yüzyılda Değişen Gündelik Hayat',
      order: 5,
      topics: [
        {
          id: 'tar11-u5-t1',
          unitId: 'tar11-u5',
          title: 'Sanayi İnkılabı, Osmanlı Ekonomisi, Göçler ve Modern Kent Hayatı',
          kazanimlar: [
            '11.5.1. Sanayi İnkılabının üretim biçimine, sömürgeciliğe ve Osmanlı ekonomisine (Balta Limanı, Düyun-ı Umumiye) etkilerini değerlendirir.',
            '11.6.1. Balkan ve Kafkas göçlerinin Anadolunun demografik yapısına etkilerini ile basın, ulaşım ve kentleşmeyi açıklar.',
          ],
          ozet:
            '1838 Balta Limanı Ticaret Antlaşması Osmanlıyı Avrupanın açık pazarına dönüştürdü; 1881 Düyun-ı Umumiye İdaresiyle mali bağımsızlık ağır darbe aldı.',
          konuAnlatimi:
            '18. yüzyıl ortalarında İngilterede buhar makinesinin dokuma sanayisinde kullanılmasıyla başlayan Sanayi İnkılabı, el tezgâhlarının yerini fabrikalara bıraktı. Seri üretim ham madde ve pazar rekabetini (sömürgeciliği) hızlandırdı; kentlerde ücretli işçi sınıfı (proletarya) doğdu.\n\nOsmanlı Devleti 1838 yılında İngiltere ile imzaladığı Balta Limanı Ticaret Antlaşmasıyla gümrük vergilerini yabancı tüccar lehine düşürdü ve tekel (yed-i vahid) sistemini kaldırdı; yerli loncalar ucuz Avrupa mallarıyla rekabet edemeyerek çöktü. İlk dış borç 1854 Kırım Savaşı sırasında İngiltereden alındı. Borçların ödenememesi üzerine 1881 Muharrem Kararnamesiyle alacaklı devletlerin yönettiği Düyun-ı Umumiye İdaresi kuruldu ve Osmanlı gelir kaynaklarının önemli bir bölümü denetim altına alındı.\n\nXIX. yüzyıl sonlarında Balkanlar ve Kafkasyadan Anadoluya yaşanan yoğun göçler Anadoludaki Müslüman Türk nüfus oranını artırdı. Aynı dönemde demiryolları, telgraf hatları, Takvim-i Vekayi ile başlayan basın hayatı ve modern belediyecilik gündelik yaşamı hızla dönüştürdü.',
          anahtarKavramlar: [
            {
              term: 'Balta Limanı Antlaşması (1838)',
              definition:
                'Osmanlı ile İngiltere arasında imzalanan ve gümrük indirimleriyle Osmanlıyı Avrupa mallarının açık pazarı hâline getiren ticaret antlaşmasıdır.',
            },
            {
              term: 'Düyun-ı Umumiye (1881)',
              definition:
                'Osmanlı Devletinin dış borçlarını tahsil etmek amacıyla alacaklı Avrupa devletlerinin kurduğu genel borçlar idaresidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Osmanlı Devleti ilk dış borcunu hangi savaş sırasında ve hangi devletten almıştır?',
              cozum:
                '1853-1856 Kırım Savaşı sırasında (1854 yılında) İngiltereden ilk dış borç alınmıştır.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'tar11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u1',
      topicId: 'tar11-u1-t1',
      kazanimCode: '11.1.2',
      difficulty: 'kazanim',
      stem: 'Osmanlı Devleti ile Avusturya arasında 1606 yılında imzalanan Zitvatorok Antlaşmasının en önemli diplomatik sonucu aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Osmanlı Devleti batıda ilk kez büyük çapta toprak kaybetmiştir.' },
        { key: 'B', text: 'Avusturya arşidükü protokolde Osmanlı padişahına denk sayılarak Osmanlının siyasi üstünlüğü sona ermiştir.' },
        { key: 'C', text: 'Karadeniz Türk gölü olma özelliğini kaybetmiştir.' },
        { key: 'D', text: 'Günümüz Türkiye-İran sınırı büyük ölçüde çizilmiştir.' },
        { key: 'E', text: 'Osmanlı Devleti Avrupa hukukundan yararlanan bir Avrupa devleti sayılmıştır.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '1533 İstanbul Antlaşmasıyla Avusturya arşidükü Osmanlı sadrazamına denk sayılmıştı.',
        '1606 Zitvatorok Antlaşmasıyla arşidük padişaha eşit kabul edildi ve bu üstünlük sona erdi.',
      ],
      hint: '1533 İstanbul Antlaşmasındaki protokol üstünlüğünü bitiren antlaşmayı düşün.',
      tags: ['zitvatorok', 'diplomasi'],
      source: 'core',
    },
    {
      id: 'tar11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u2',
      topicId: 'tar11-u2-t1',
      kazanimCode: '11.2.1',
      difficulty: 'standart',
      stem: '1648 yılında Otuz Yıl Savaşlarını sonlandıran Vestfalya Barışının Avrupa siyasi tarihindeki temel etkisi nedir?',
      options: [
        { key: 'A', text: 'Katolik Kilisesinin tüm Avrupa kralları üzerindeki mutlak otoritesi güçlenmiştir.' },
        { key: 'B', text: 'Devletlerin egemen eşitliği ve iç işlerine karışmama ilkesiyle modern uluslararası hukukun temelleri atılmıştır.' },
        { key: 'C', text: 'Feodal derebeylik düzeni yeniden Avrupa geneline yayılmıştır.' },
        { key: 'D', text: 'Sanayi İnkılabı bu antlaşma sonucunda İngilterede başlamıştır.' },
        { key: 'E', text: 'Avrupada çok uluslu imparatorlukların tamamı bu barışla dağılmıştır.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Vestfalya Barışı, din savaşlarını bitirip seküler ve egemen devletler arası diplomasi sistemini başlattı.',
        'Papanın uluslararası siyaset üzerindeki bağlayıcı gücü sona erdi.',
      ],
      hint: 'Modern ulus-devlet egemenliği ve dinin siyasetten ayrılması fikrini hatırla.',
      tags: ['vestfalya', 'avrupa-tarihi'],
      source: 'core',
    },
    {
      id: 'tar11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u3',
      topicId: 'tar11-u3-t1',
      kazanimCode: '11.3.1',
      difficulty: 'standart',
      stem: 'Osmanlı Devleti XIX. yüzyılda toprak bütünlüğünü korumak amacıyla büyük devletler arasındaki çıkar çatışmalarından yararlanarak denge politikası izlemiştir. Osmanlı bu politikayı ilk kez hangi olay sırasında uygulamıştır?',
      options: [
        { key: 'A', text: '1683 II. Viyana Kuşatması' },
        { key: 'B', text: '1798 Fransanın Mısırı işgali' },
        { key: 'C', text: '1853 Kırım Savaşı' },
        { key: 'D', text: '1877 Osmanlı-Rus Savaşı (93 Harbi)' },
        { key: 'E', text: '1911 Trablusgarp Savaşı' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '1798 yılında Napolyon Bonapartın Mısırı işgal etmesi üzerine Osmanlı Devleti, Fransaya karşı İngiltere ve Rusyanın desteğini alarak ilk kez denge siyasetini uygulamıştır.',
      ],
      hint: '1798 yılında Napolyona karşı kurulan geçici ittifakı hatırla.',
      tags: ['denge-politikasi', 'misir'],
      source: 'core',
    },
    {
      id: 'tar11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u4',
      topicId: 'tar11-u4-t1',
      kazanimCode: '11.4.2',
      difficulty: 'yeni_nesil',
      stem: '1839 Tanzimat Fermanında padişahın da ferman hükümlerine uyacağına yemin etmesi ve tüm tebaanın can, mal, namus güvenliğinin yasalarla güvenceye alınması aşağıdakilerden hangisinin doğrudan göstergesidir?',
      options: [
        { key: 'A', text: 'Halkın seçtiği parlamentonun yasama yetkisini devraldığının' },
        { key: 'B', text: 'Osmanlı Devletinde kanun üstünlüğü ilkesinin ilk kez resmen kabul edildiğinin' },
        { key: 'C', text: 'Saltanat makamının kaldırılarak cumhuriyete geçildiğinin' },
        { key: 'D', text: 'Kapitülasyonların tek taraflı olarak iptal edildiğinin' },
        { key: 'E', text: 'Âyanların vergi toplama yetkisinin anayasal güvenceye alındığının' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Tanzimat Fermanında meclis açılmamıştır (meclis 1876 I. Meşrutiyet ile açılır).',
        'Padişahın kendi iradesiyle yasalara uyacağını ilan etmesi, Osmanlıda hukuk devleti ve kanun üstünlüğü yolundaki ilk büyük adımdır.',
      ],
      hint: 'Tanzimat Fermanı meclis açmaz; padişahın üstünde kanun gücünü tanır.',
      tags: ['tanzimat', 'hukuk-devleti'],
      source: 'core',
    },
    {
      id: 'tar11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u5',
      topicId: 'tar11-u5-t1',
      kazanimCode: '11.5.1',
      difficulty: 'yeni_nesil',
      stem: '1838 yılında Osmanlı Devleti ile İngiltere arasında imzalanan Balta Limanı Ticaret Antlaşması ile yerli tüccarların iç gümrük vergisi ödemeye devam etmesine karşılık İngiliz tüccarlara iç gümrük muafiyeti ve düşük dış gümrük oranları tanınmıştır. Bu durumun Osmanlı ekonomisindeki en belirgin sonucu aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Osmanlı yerli zanaat ve lonca teşkilatı Avrupa malları karşısında rekabet gücünü yitirmiştir.' },
        { key: 'B', text: 'Osmanlı Devleti merkantilist ekonomi politikasına geçerek ihracat fazlası vermiştir.' },
        { key: 'C', text: 'Tımar sistemi yeniden güçlenerek tarımsal üretim iki katına çıkmıştır.' },
        { key: 'D', text: 'Yabancı sermayenin Osmanlı topraklarına girişi tamamen durdurulmuştur.' },
        { key: 'E', text: 'Düyun-ı Umumiye İdaresi bu antlaşmayla kapatılmıştır.' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Balta Limanı Antlaşması yabancı tüccarı yerli tüccardan daha avantajlı konuma getirdi.',
        'Ucuz sanayi ürünleri Osmanlı pazarını doldurdu ve geleneksel lonca üretimi çöktü.',
      ],
      hint: 'Yerli üretici ile sanayileşmiş İngiltere arasındaki rekabet eşitsizliğini değerlendir.',
      tags: ['balta-limani', 'ekonomi'],
      source: 'core',
    },
    {
      id: 'tar11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u4',
      topicId: 'tar11-u4-t1',
      kazanimCode: '11.4.2',
      difficulty: 'derece',
      stem: '1876 Kanun-i Esasisinde "Meclisi açma ve kapama yetkisi padişaha aittir, hükümet padişaha karşı sorumludur" hükümleri yer alırken, 1909 yılında yapılan anayasa değişiklikleriyle hükümetin Meclis-i Mebusana karşı sorumlu olması ve padişahın meclisi fesih yetkisinin zorlaştırılması aşağıdakilerden hangisini ortaya koymaktadır?',
      options: [
        { key: 'A', text: '1909 değişiklikleriyle mutlak monarşiye geri dönüldüğünü' },
        { key: 'B', text: '1909 değişiklikleriyle yasama organının güçlendiğini ve parlamenter demokrasiye yaklaşıldığını' },
        { key: 'C', text: '1876 anayasasında padişahın yürütme yetkisinin tamamen kaldırıldığını' },
        { key: 'D', text: '1909 sonrasında çok partili hayata geçişin yasaklandığını' },
        { key: 'E', text: 'Ayan Meclisinin halk oyuyla seçilmeye başlandığını' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '1876 metninde son söz padişahtaydı; hükümet padişaha karşı sorumluydu.',
        '1909 değişiklikleri (31 Mart Olayı sonrası) hükümeti seçilmiş Mebusan Meclisine karşı sorumlu kılarak meclisin ve anayasal rejimin gücünü belirgin biçimde artırdı.',
      ],
      hint: 'Hükümetin kime karşı sorumlu olduğu, güç dengesinin kimde olduğunu gösterir.',
      tags: ['mesrutiyet', 'kanun-i-esasi'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'tar11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u1',
      topicId: 'tar11-u1-t1',
      kazanimCode: '11.1.2',
      prompt:
        '1774 Küçük Kaynarca Antlaşmasının Osmanlı Devleti açısından doğurduğu üç temel siyasi veya ekonomik sonucu yazınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Kırımın bağımsız olmasıyla ilk kez halkı Müslüman bir toprağın kaybedilmesi', points: 4 },
        { step: 'Karadenizin Türk gölü olma özelliğini yitirmesi ve Rusyanın donanma-ticaret hakkı kazanması', points: 3 },
        { step: 'Rusyaya kapitülasyon verilmesi, savaş tazminatı ödenmesi veya Ortodoksları himaye iddiası', points: 3 },
      ],
      modelAnswer:
        '1) Kırım bağımsız olmuş, böylece Osmanlı tarihinde ilk kez halkı Müslüman olan bir toprak parçası elden çıkmıştır. 2) Rusya Karadenizde donanma ve ticaret gemisi bulundurma hakkı kazanmış, Karadeniz Türk gölü olmaktan çıkmıştır. 3) Osmanlı ilk kez savaş tazminatı ödemiş, Rusyaya kapitülasyon tanımış ve Rusyanın Osmanlı Ortodokslarını himaye iddiasıyla iç işlere karışmasına zemin açılmıştır.',
    },
    {
      id: 'tar11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u2',
      topicId: 'tar11-u2-t1',
      kazanimCode: '11.2.2',
      prompt:
        'Osmanlı Devletinde tımar sisteminin bozulmasının ardından yaygınlaşan iltizam ve malikâne sistemlerinin taşra yönetimine ve ekonomiye etkilerini açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Devletin nakit ihtiyacını karşılamak için vergi gelirlerini peşin bedelle mültezimlere kiraladığını belirtme', points: 3 },
        { step: 'Mültezimlerin köylüden ağır vergiler almasıyla üretimin düşmesi ve göç/isyanların artmasını açıklama', points: 4 },
        { step: 'Malikâne sistemiyle taşrada merkezi otoriteye rakip âyan sınıfının güçlenmesini belirtme', points: 3 },
      ],
      modelAnswer:
        'Uzun savaşların doğurduğu nakit açığını kapatmak için devlet, tımar topraklarını iltizama vererek vergi toplama hakkını peşin para karşılığı mültezimlere devretti. Mültezimlerin kısa sürede yüksek kâr elde etmek için köylüye ağır yük bindirmesi üretimi düşürdü ve köyden kente göç ile Celali isyanlarını artırdı. 1695 sonrası mukataaların ömür boyu kiralandığı malikâne sistemiyle taşrada zenginleşen âyanlar ortaya çıktı ve merkezî otorite zayıfladı.',
    },
    {
      id: 'tar11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u4',
      topicId: 'tar11-u4-t1',
      kazanimCode: '11.4.3',
      prompt:
        'XIX. yüzyıl sonu ve XX. yüzyıl başında Osmanlı Devletini dağılmaktan kurtarmak için ortaya atılan Osmanlıcılık ve Türkçülük fikir akımlarının temel amaçlarını karşılaştırınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Osmanlıcılığın din ve millet ayrımı olmadan tüm tebaayı eşit vatandaşlık çatısında tutmayı hedeflediğini açıklama', points: 5 },
        { step: 'Balkan Savaşlarıyla Osmanlıcılığın zayıflaması sonrası Türkçülüğün dil ve kültür birliği temelinde millî bilinç oluşturmayı hedeflediğini açıklama', points: 5 },
      ],
      modelAnswer:
        'Osmanlıcılık, imparatorluk içindeki Müslüman ve gayrimüslim tüm topluluklara eşit haklar vererek "Osmanlı milleti" bilinci oluşturmayı ve azınlık ayrılıklarını durdurmayı hedefledi. Balkan Savaşlarında gayrimüslim tebaanın ayrılmasıyla bu akım etkisini yitirdi. Türkçülük ise Ziya Gökalp ve Yusuf Akçura gibi düşünürlerin öncülüğünde ortak dil, tarih ve kültür bilinciyle Türk topluluklarını güçlendirmeyi amaçladı; Millî Mücadele ve Türkiye Cumhuriyetinin fikrî zeminini hazırladı.',
    },
  ],
  flashcards: [
    {
      id: 'tar11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u1',
      topicId: 'tar11-u1-t1',
      front: 'Günümüz Türkiye-İran sınırını büyük ölçüde belirleyen 1639 tarihli antlaşma hangisidir?',
      back: 'IV. Murad döneminde Safevilerle imzalanan Kasr-ı Şirin Antlaşması.',
      hint: 'Bağdat Seferi sonrasında imzalandı.',
      tags: ['osmanli-iran'],
    },
    {
      id: 'tar11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u1',
      topicId: 'tar11-u1-t1',
      front: 'Osmanlı Devleti batıda ilk kez büyük çapta toprak kaybını hangi antlaşmayla yaşadı?',
      back: '1699 Karlofça Antlaşması (Kutsal İttifak savaşları sonunda).',
      hint: '1683 II. Viyana bozgununun 16 yıl sonrası.',
      tags: ['karlofca'],
    },
    {
      id: 'tar11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u2',
      topicId: 'tar11-u2-t1',
      front: 'Lale Devri hangi antlaşma ile başlayıp hangi isyan ile sona ermiştir?',
      back: '1718 Pasarofça Antlaşması ile başlayıp 1730 Patrona Halil İsyanı ile sona ermiştir.',
      hint: 'Padişah III. Ahmed ve Sadrazam Nevşehirli Damat İbrahim Paşa dönemi.',
      tags: ['lale-devri'],
    },
    {
      id: 'tar11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u3',
      topicId: 'tar11-u3-t1',
      front: 'Osmanlı Devletinden milliyetçilik akımının etkisiyle bağımsızlığını kazanan ilk azınlık hangisidir?',
      back: 'Yunanlılar (1829 Edirne Antlaşması ile). İlk isyan edenler Sırplar, ilk bağımsız olanlar Yunanlılardır.',
      hint: 'İlk isyan edenle ilk bağımsız olanı karıştırma.',
      tags: ['milliyetcilik', 'balkanlar'],
    },
    {
      id: 'tar11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u3',
      topicId: 'tar11-u3-t1',
      front: 'Boğazlar hangi sözleşmeyle ilk kez uluslararası statü kazandı?',
      back: '1841 Londra Boğazlar Sözleşmesi.',
      hint: '1833 Hünkâr İskelesi Antlaşmasının süresi dolunca imzalandı.',
      tags: ['bogazlar'],
    },
    {
      id: 'tar11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u4',
      topicId: 'tar11-u4-t1',
      front: 'Osmanlıda padişahın yetkilerini ilk kez sınırlayan 1808 tarihli belge hangisidir?',
      back: 'Sened-i İttifak (II. Mahmud ile âyanlar arasında imzalandı).',
      hint: 'Sadrazam Alemdar Mustafa Paşanın girişimiyle hazırlandı.',
      tags: ['demokratiklesme'],
    },
    {
      id: 'tar11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u5',
      topicId: 'tar11-u5-t1',
      front: 'Osmanlı maliyesinin dış denetime girmesine yol açan 1881 tarihli kurum nedir?',
      back: 'Düyun-ı Umumiye İdaresi (Muharrem Kararnamesi ile kuruldu).',
      hint: 'Genel Borçlar İdaresi anlamına gelir.',
      tags: ['ekonomi', 'duyun-i-umumiye'],
    },
    {
      id: 'tar11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'tarih',
      unitId: 'tar11-u5',
      topicId: 'tar11-u5-t1',
      front: 'Osmanlı Devletinde yayımlanan ilk resmî gazete hangisidir?',
      back: 'Takvim-i Vekayi (1831, II. Mahmud dönemi).',
      hint: 'Resmî ilan ve devlet haberlerini duyurmak için çıkarıldı.',
      tags: ['gundelik-hayat', 'basin'],
    },
  ],
};
