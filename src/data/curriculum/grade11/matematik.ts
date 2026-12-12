import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Matematik: SubjectCurriculum = {
  id: 'matematik',
  name: 'Matematik',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'sayisal',
  description:
    '11. sınıf Anadolu ve Fen Lisesi ileri düzey matematik müfredatı: trigonometri, analitik geometri, fonksiyonlarda uygulamalar, denklem ve eşitsizlik sistemleri, çember ve daire, uzay geometri ve olasılık.',
  units: [
    {
      id: 'mat11-u1',
      title: 'Trigonometri',
      order: 1,
      topics: [
        {
          id: 'mat11-u1-t1',
          unitId: 'mat11-u1',
          title: 'Yönlü Açılar, Birim Çember ve Trigonometrik Fonksiyonlar',
          kazanimlar: [
            '11.1.1.1. Yönlü açıyı açıklar ve derece ile radyan birimlerini birbirine dönüştürür.',
            '11.1.1.2. Bir açının esas ölçüsünü bulur.',
            '11.1.2.1. Trigonometrik fonksiyonları birim çember yardımıyla açıklar.',
            '11.1.2.2. Kosinüs ve sinüs teoremleriyle ilgili problemler çözer.',
          ],
          ozet:
            'Saat yönünün tersine dönen açılar pozitif, saat yönünde dönenler negatif kabul edilir. Birim çember üzerindeki her noktanın apsisi cos(a), ordinatı sin(a) değerini verir.',
          konuAnlatimi:
            'Trigonometride bir ışının başlangıç konumundan bitim konumuna dönüşü açıyı oluşturur. Dönüş saat yönünün tersiyse açı pozitif, saat yönündeyse negatif işaret alır. Bir tam dönüş 360 derece veya 2*pi radyandır. Derece (D) ile radyan (R) arasındaki geçiş D / 180 = R / pi orantısıyla yapılır. Bir açı 360 dereceden büyük veya negatifse, açıya 360 derecenin (ya da 2*pi radyanın) tam katları eklenip çıkarılarak [0, 360) aralığındaki esas ölçüsü bulunur.\n\nMerkezi orijinde ve yarıçapı 1 birim olan çembere birim çember denir (x^2 + y^2 = 1). Pozitif yönlü a açısının bitim kenarının birim çemberi kestiği P(x, y) noktasında x = cos(a) ve y = sin(a) olur. Bu nedenle her gerçek sayı için -1 <= sin(a) <= 1, -1 <= cos(a) <= 1 ve sin^2(a) + cos^2(a) = 1 özdeşliği geçerlidir. x = 1 doğrusu tanjant ekseni, y = 1 doğrusu kotanjant eksenidir; tan(a) = sin(a)/cos(a) ve cot(a) = cos(a)/sin(a) olarak tanımlanır. sec(a) = 1/cos(a) ve csc(a) = 1/sin(a) ifadeleri de sıkça kullanılır.\n\nBölge işaretlerini ezberlemek yerine eksenlere bakmak yeterlidir: I. bölgede tüm fonksiyonlar pozitif, II. bölgede yalnızca sin ve csc pozitif, III. bölgede tan ve cot pozitif, IV. bölgede cos ve sec pozitiftir. İndirgeme yaparken 180 veya 360 kullanılırsa fonksiyon adı değişmez, 90 veya 270 kullanılırsa sin <-> cos ve tan <-> cot dönüşümü yapılır; işaret her zaman başlangıç açısının bulunduğu bölgeye göre belirlenir.',
          anahtarKavramlar: [
            {
              term: 'Esas Ölçü',
              definition:
                'Bir yönlü açının [0 derece, 360 derece) veya [0, 2*pi) aralığındaki denk ölçüsüdür.',
            },
            {
              term: 'Birim Çember',
              definition:
                'Analitik düzlemde merkezi (0, 0) noktasında ve yarıçapı 1 birim olan x^2 + y^2 = 1 çemberidir.',
            },
            {
              term: 'Kosinüs Teoremi',
              definition:
                'Kenarları a, b, c olan bir üçgende a^2 = b^2 + c^2 - 2*b*c*cos(A) bağıntısıdır.',
            },
            {
              term: 'Sinüs Teoremi',
              definition:
                'Bir üçgende a/sin(A) = b/sin(B) = c/sin(C) = 2R (R çevrel çember yarıçapı) eşitliğidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Ölçüsü -1000 derece olan açının esas ölçüsü kaç derecedir?',
              cozum:
                '-1000 derecenin üstüne 360 derecenin en küçük pozitif katını ekleyerek [0, 360) aralığına taşırız. 3 * 360 = 1080 olduğundan -1000 + 1080 = 80 derece bulunur.',
            },
            {
              soru: 'Bir ABC üçgeninde b = 5 cm, c = 8 cm ve m(A) = 60 derece ise a kenarı kaç cm olur?',
              cozum:
                'Kosinüs teoreminden a^2 = 5^2 + 8^2 - 2*5*8*cos(60) = 25 + 64 - 80*(1/2) = 89 - 40 = 49 elde edilir. Buradan a = 7 cm bulunur.',
            },
          ],
        },
        {
          id: 'mat11-u1-t2',
          unitId: 'mat11-u1',
          title: 'Trigonometrik Fonksiyonların Grafikleri ve Ters Trigonometrik Fonksiyonlar',
          kazanimlar: [
            '11.1.2.3. Trigonometrik fonksiyonların periyotlarını bulur ve grafiklerini çizer.',
            '11.1.2.4. Sinüs, kosinüs ve tanjant fonksiyonlarının ters fonksiyonlarını açıklar.',
          ],
          ozet:
            'Periyodik olan trigonometrik fonksiyonların bire bir ve örten olduğu sınırlı aralıkları seçilerek arcsin, arccos ve arctan fonksiyonları tanımlanır.',
          konuAnlatimi:
            'f(x) = a + b * sin^n(c*x + d) veya cos^n(c*x + d) biçimindeki fonksiyonlarda n tek ise esas periyot T = 2*pi / |c|, n çift ise T = pi / |c| olur. Tanjant ve kotanjant fonksiyonlarında kuvvetin tek ya da çift olmasına bakılmaksızın esas periyot T = pi / |c| şeklindedir.\n\nTrigonometrik fonksiyonlar tüm gerçek sayılarda periyodik olduğu için bire bir değildir. Ters fonksiyon tanımlayabilmek için tanım kümeleri daraltılır:\n- arcsin: [-1, 1] -> [-pi/2, pi/2] aralığında tanımlıdır.\n- arccos: [-1, 1] -> [0, pi] aralığında tanımlıdır.\n- arctan: R -> (-pi/2, pi/2) aralığında tanımlıdır.\n\nTers trigonometrik ifadelerde, içerideki ifade bir açıya eşitlenip (örneğin arcsin(3/5) = a -> sin(a) = 3/5) dik üçgen çizilerek istenen diğer trigonometrik değer kolayca hesaplanır. Negatif değerlerde arcsin(-x) = -arcsin(x) ve arctan(-x) = -arctan(x) iken, arccos(-x) = pi - arccos(x) kuralı unutulmamalıdır.',
          anahtarKavramlar: [
            {
              term: 'Esas Periyot',
              definition:
                'Bir fonksiyonun görüntülerini tekrar ettiği en küçük pozitif T gerçek sayısıdır.',
            },
            {
              term: 'arcsin(x)',
              definition:
                'Sinüsü x olan ve [-pi/2, pi/2] aralığında bulunan tek açıyı veren ters fonksiyondur.',
            },
            {
              term: 'arccos(x)',
              definition:
                'Kosinüsü x olan ve [0, pi] aralığında bulunan tek açıyı veren ters fonksiyondur.',
            },
          ],
          ornekler: [
            {
              soru: 'tan(arccos(5/13)) ifadesinin değeri kaçtır?',
              cozum:
                'arccos(5/13) = a diyelim. Buradan cos(a) = 5/13 ve a dar açı (I. bölge) olur. 5-12-13 dik üçgeninde karşı dik kenar 12, komşu dik kenar 5 olduğundan tan(a) = 12/5 bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u2',
      title: 'Analitik Geometri',
      order: 2,
      topics: [
        {
          id: 'mat11-u2-t1',
          unitId: 'mat11-u2',
          title: 'Noktanın ve Doğrunun Analitik İncelenmesi',
          kazanimlar: [
            '11.2.1.1. Analitik düzlemde iki nokta arasındaki uzaklığı ve bir doğru parçasını belli oranda bölen noktayı bulur.',
            '11.2.1.2. Doğrunun eğimini ve doğru denklemini oluşturur.',
            '11.2.1.3. İki doğrunun birbirine göre durumlarını ve bir noktanın bir doğruya uzaklığını hesaplar.',
          ],
          ozet:
            'Analitik düzlemde uzunluk Pisagor teoremiyle, eğim ise dikey değişimin yatay değişime oranıyla hesaplanır. Paralel doğruların eğimleri eşit, dik doğruların eğimleri çarpımı -1 olur.',
          konuAnlatimi:
            'A(x1, y1) ve B(x2, y2) noktaları arasındaki uzaklık |AB| = kök((x2 - x1)^2 + (y2 - y1)^2) formülüyle hesaplanır. Orta nokta koordinatları aritmetik ortalamadır: M((x1 + x2)/2, (y1 + y2)/2). Bir ABC üçgeninin ağırlık merkezi G((x1 + x2 + x3)/3, (y1 + y2 + y3)/3) noktasıdır.\n\nBir doğrunun x ekseniyle pozitif yönde yaptığı açıya eğim açısı (a), bu açının tanjantına ise eğim (m = tan(a)) denir. A(x1, y1) ve B(x2, y2) noktalarından geçen doğrunun eğimi m = (y2 - y1)/(x2 - x1) olur. Eğimi m olan ve A(x1, y1) noktasından geçen doğrunun denklemi y - y1 = m(x - x1) biçiminde yazılır. Kapalı denklem ax + by + c = 0 şeklinde verilmişse eğim m = -a/b olur.\n\nİki doğru paralelse m1 = m2, birbirine dikse m1 * m2 = -1 eşitliği sağlanır. P(x0, y0) noktasının ax + by + c = 0 doğrusuna en kısa (dik) uzaklığı d = |a*x0 + b*y0 + c| / kök(a^2 + b^2) formülüyle bulunur. Paralel iki doğru ax + by + c1 = 0 ve ax + by + c2 = 0 arasındaki uzaklık ise d = |c1 - c2| / kök(a^2 + b^2) şeklindedir (katsayılar a ve b eşitlenmeden formül uygulanmaz).',
          anahtarKavramlar: [
            {
              term: 'Eğim',
              definition:
                'Bir doğrunun x ekseniyle pozitif yönde yaptığı açının tanjantıdır (m = tan(a)).',
            },
            {
              term: 'Dik Doğrular',
              definition:
                'Eksenlere paralel olmayan iki doğrunun dik kesişmesi için eğimleri çarpımının -1 olmasıdır.',
            },
            {
              term: 'Noktanın Doğruya Uzaklığı',
              definition:
                'P(x0, y0) noktasının ax + by + c = 0 doğrusuna dik mesafesi: |ax0 + by0 + c| / kök(a^2 + b^2).',
            },
          ],
          ornekler: [
            {
              soru: 'A(2, -1) noktasından geçen ve 2x - y + 5 = 0 doğrusuna dik olan doğrunun denklemini bulunuz.',
              cozum:
                'Verilen doğrunun eğimi m1 = 2 olur. Dik doğrunun eğimi m1 * m2 = -1 koşulundan m2 = -1/2 bulunur. Denklem: y - (-1) = (-1/2)(x - 2) => 2y + 2 = -x + 2 => x + 2y = 0.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u3',
      title: 'Fonksiyonlarda Uygulamalar',
      order: 3,
      topics: [
        {
          id: 'mat11-u3-t1',
          unitId: 'mat11-u3',
          title: 'Artanlık-Azalanlık, Parabol ve Fonksiyon Dönüşümleri',
          kazanimlar: [
            '11.3.1.1. Fonksiyon grafiklerini yorumlayarak pozitif-negatif, artan-azalan aralıkları ve ortalama değişim hızını bulur.',
            '11.3.2.1. İkinci dereceden bir bilinmeyenli fonksiyonların (parabol) grafiğini çizer ve tepe noktasını yorumlar.',
            '11.3.3.1. Fonksiyon grafiklerinde öteleme, simetri ve ölçekleme dönüşümlerini uygular.',
          ],
          ozet:
            'Parabolün tepe noktası T(r, k) simetri eksenini ve en büyük/en küçük değeri belirler. f(x - a) grafiği a birim sağa, f(x) + b ise b birim yukarı öteler.',
          konuAnlatimi:
            'Bir f fonksiyonunun [a, b] aralığındaki ortalama değişim hızı (f(b) - f(a)) / (b - a) oranıdır; bu değer grafikteki (a, f(a)) ve (b, f(b)) noktalarından geçen kesen doğrunun eğimine eşittir.\n\nf(x) = ax^2 + bx + c (a != 0) fonksiyonunun grafiğine parabol denir. a > 0 ise kollar yukarı (en küçük değer tepe noktasında), a < 0 ise kollar aşağı (en büyük değer tepe noktasında) bakar. Tepe noktası T(r, k) için r = -b / (2a) ve k = f(r) olur. x = r doğrusu parabolün simetri eksenidir. Diskriminant delta = b^2 - 4ac değeri parabolün x ekseniyle ilişkisini gösterir: delta > 0 ise iki noktada keser, delta = 0 ise x eksenine teğettir, delta < 0 ise x eksenini kesmez.\n\nFonksiyon dönüşümlerinde y = f(x) grafiği temel alınır:\n- y = f(x) + k grafiği k > 0 ise yukarı, k < 0 ise aşağı öteler.\n- y = f(x - h) grafiği h > 0 ise sağa, h < 0 ise sola öteler.\n- y = -f(x) x eksenine göre simetri, y = f(-x) y eksenine göre simetri alır.\n- Çift fonksiyonlarda f(-x) = f(x) (y eksenine simetrik), tek fonksiyonlarda f(-x) = -f(x) (orijine simetrik) koşulu sağlanır.',
          anahtarKavramlar: [
            {
              term: 'Ortalama Değişim Hızı',
              definition:
                '[a, b] aralığında (f(b) - f(a)) / (b - a) değeridir.',
            },
            {
              term: 'Parabol Tepe Noktası',
              definition:
                'r = -b / (2a) ve k = f(r) koordinatlarına sahip, simetri ekseninin üzerindeki ekstremum noktasıdır.',
            },
            {
              term: 'Simetri Ekseni',
              definition:
                'Parabolü iki eş parçaya bölen x = r dikey doğrusudur.',
            },
          ],
          ornekler: [
            {
              soru: 'f(x) = -x^2 + 6x - 5 fonksiyonunun alabileceği en büyük değer kaçtır?',
              cozum:
                'Başkatsayı a = -1 < 0 olduğundan kollar aşağıdır ve en büyük değer tepe noktasının ordinatıdır. r = -6 / (2*(-1)) = 3 bulunur. k = f(3) = -9 + 18 - 5 = 4 olur.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u4',
      title: 'Denklem ve Eşitsizlik Sistemleri',
      order: 4,
      topics: [
        {
          id: 'mat11-u4-t1',
          unitId: 'mat11-u4',
          title: 'İkinci Dereceden Denklem ve Eşitsizlik Sistemleri',
          kazanimlar: [
            '11.4.1.1. İkinci dereceden iki bilinmeyenli denklem sistemlerinin çözüm kümesini bulur.',
            '11.4.2.1. İkinci dereceden bir bilinmeyenli eşitsizliklerin ve eşitsizlik sistemlerinin çözüm kümesini işaret tablosuyla bulur.',
          ],
          ozet:
            'Eşitsizliklerde tüm çarpanların kökleri küçükten büyüğe işaret tablosuna dizilir; tek katlı kökte işaret değişir, çift katlı kökte işaret değişmez ve paydayı sıfır yapan kök çözüm kümesine alınmaz.',
          konuAnlatimi:
            'İkinci dereceden iki bilinmeyenli denklem sistemlerinde genellikle birinci dereceden denklemden bir değişken çekilip diğerinde yerine yazılır (yerine koyma yöntemi) ya da iki denklem taraf tarafa toplanarak kareli terimlerden biri yok edilir (yok etme yöntemi). Geometrik olarak bu çözümler, bir doğru ile bir parabolün veya iki eğrinin kesişim noktalarını verir.\n\nEşitsizlik çözümünde ilk kural sağ tarafı sıfır yapmaktır; içler-dışlar çarpımı yapılmaz çünkü bilinmeyenin işareti belli değildir. Pay ve payda çarpanlarına ayrılır, tüm kökler bulunur. Tek sayıda tekrar eden kökler tek katlı, çift sayıda tekrar eden kökler (örneğin (x - 3)^2 çarpanından gelen x = 3) çift katlı köktür. İşaret tablosunda en sağ aralığa pay ve paydanın başkatsayılarının bölümünün işareti yazılır. Sola doğru giderken tek katlı kökte işaret değişir, çift katlı kökte aynı kalır. Paydayı sıfır yapan değerler eşitlik olsa bile asla çözüm kümesine dahil edilmez.\n\nEşitsizlik sistemlerinde her eşitsizliğin kendi satırı oluşturulur ve her iki eşitsizliği aynı anda sağlayan aralıkların kesişimi alınır.',
          anahtarKavramlar: [
            {
              term: 'Çift Katlı Kök',
              definition:
                'Bir eşitsizlikte çift kuvvetli çarpandan gelen ve işaret tablosunda işaret değiştirmeyen köktür.',
            },
            {
              term: 'İşaret Tablosu',
              definition:
                'Kökler arasındaki aralıklarda ifadenin pozitif veya negatif olduğunu gösteren sistematik tablodur.',
            },
          ],
          ornekler: [
            {
              soru: 'x^2 - 5x + 6 < 0 eşitsizliğini sağlayan gerçek sayılar hangi aralıkta bulunur?',
              cozum:
                'Çarpanlara ayırırsak (x - 2)(x - 3) < 0 olur. Kökler 2 ve 3 tek katlıdır. Başkatsayı pozitif olduğundan 3ten büyükte (+), (2, 3) aralığında (-), 2den küçükte (+) işaretini alır. Çözüm kümesi (2, 3) açık aralığıdır.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u5',
      title: 'Çember ve Daire',
      order: 5,
      topics: [
        {
          id: 'mat11-u5-t1',
          unitId: 'mat11-u5',
          title: 'Çemberin Temel Elemanları, Açılar, Teğet ve Daire Alanı',
          kazanimlar: [
            '11.5.1.1. Çemberde teğet, kiriş, çap, yay ve kesen kavramlarını ve kiriş özelliklerini kullanır.',
            '11.5.2.1. Merkez açı, çevre açı, teğet-kiriş açı, iç ve dış açı özelliklerini uygular.',
            '11.5.3.1. Çemberin çevresini, yay uzunluğunu, dairenin ve daire diliminin alanını hesaplar.',
          ],
          ozet:
            'Merkezden kirişe inilen dikme kirişi iki eş parçaya böler; merkezden teğet değme noktasına çizilen yarıçap teğete diktir. Çevre açı gördüğü yayın yarısına eşittir.',
          konuAnlatimi:
            'Bir çemberde merkezden herhangi bir kirişe indirilen dikme hem kirişi hem de kirişin ayırdığı yayı iki eş parçaya böler. Eşit uzunluktaki kirişlerin merkeze olan uzaklıkları eşittir; merkeze yaklaştıkça kiriş uzar, en uzun kiriş çaptır.\n\nÇemberde açılar gördükleri yaylarla ilişkilendirilir:\n- Merkez açının ölçüsü gördüğü yayın ölçüsüne eşittir.\n- Çevre açı ve teğet-kiriş açı gördükleri yayın yarısına eşittir. Çapı gören çevre açı 90 derecedir.\n- İç açı gördüğü iki yayın toplamının yarısı, dış açı ise gördüğü iki yayın farkının yarısıdır.\n- Kirişler dörtgeninde karşılıklı açıların toplamı 180 derecedir.\n- Dışarıdaki bir noktadan çembere çizilen iki teğet parçasının uzunlukları eşittir.\n\nYarıçapı r olan çemberin çevresi 2*pi*r, dairenin alanı pi*r^2 formülüyle bulunur. Merkez açısı a derece olan yayın uzunluğu 2*pi*r*(a/360), daire diliminin alanı ise pi*r^2*(a/360) olur. Daire kesmesinin (kiriş ile yay arasındaki bölge) alanı, daire diliminin alanından merkezdeki üçgenin alanı çıkarılarak hesaplanır.',
          anahtarKavramlar: [
            {
              term: 'Çevre Açı',
              definition:
                'Köşesi çember üzerinde, kenarları çemberin kirişleri olan ve gördüğü yayın yarısına eşit olan açıdır.',
            },
            {
              term: 'Kirişler Dörtgeni',
              definition:
                'Dört köşesi de aynı çember üzerinde bulunan ve karşılıklı açıları toplamı 180 derece olan dörtgendir.',
            },
            {
              term: 'Daire Dilimi',
              definition:
                'İki yarıçap ile bu yarıçapların ayırdığı yay arasında kalan bölgedir.',
            },
          ],
          ornekler: [
            {
              soru: 'Yarıçapı 10 cm olan bir çemberde merkeze uzaklığı 6 cm olan kirişin uzunluğu kaç cm olur?',
              cozum:
                'Merkezden kirişe inilen 6 cm uzunluğundaki dikme kirişi iki eş parçaya (x ve x) böler. Yarıçap hipotenüs olduğundan 6^2 + x^2 = 10^2 => x = 8 cm bulunur. Kirişin tamamı 2*8 = 16 cm olur.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u6',
      title: 'Uzay Geometri',
      order: 6,
      topics: [
        {
          id: 'mat11-u6-t1',
          unitId: 'mat11-u6',
          title: 'Dik Dairesel Silindir, Dik Dairesel Koni ve Küre',
          kazanimlar: [
            '11.6.1.1. Küre, dik dairesel silindir ve dik dairesel koninin yüzey alanı ve hacim bağıntılarını oluşturur ve problemler çözer.',
          ],
          ozet:
            'Silindirin hacmi pi*r^2*h, koninin hacmi (1/3)*pi*r^2*h ve kürenin hacmi (4/3)*pi*r^3 formülleriyle hesaplanır. Koninin yanal açınımında merkez açı alpha = (r/l)*360 derecedir.',
          konuAnlatimi:
            'Taban yarıçapı r ve yüksekliği h olan dik dairesel silindirin yanal yüzeyi açıldığında kenarları 2*pi*r ve h olan bir dikdörtgen oluşur. Yanal alan 2*pi*r*h, tüm yüzey alanı 2*pi*r^2 + 2*pi*r*h, hacmi ise V = pi*r^2*h olur.\n\nTaban yarıçapı r, yüksekliği h ve ana doğrusu l olan dik dairesel konide Pisagor bağıntısı l^2 = r^2 + h^2 geçerlidir. Yanal yüzey açıldığında yarıçapı l ve yay uzunluğu 2*pi*r olan bir daire dilimi ortaya çıkar. Bu dilimin merkez açısı r/l = alpha/360 orantısıyla bulunur. Koninin yanal alanı pi*r*l, tüm yüzey alanı pi*r^2 + pi*r*l, hacmi ise aynı tabanlı ve yükseklikli silindirin üçte biridir: V = (1/3)*pi*r^2*h.\n\nYarıçapı r olan bir kürenin yüzey alanı A = 4*pi*r^2, hacmi ise V = (4/3)*pi*r^3 olarak hesaplanır. Küre bir düzlemle kesildiğinde oluşan ara kesit her zaman bir dairedir.',
          anahtarKavramlar: [
            {
              term: 'Ana Doğru (l)',
              definition:
                'Koninin tepe noktasını taban çemberi üzerindeki bir noktaya birleştiren doğru parçasıdır.',
            },
            {
              term: 'Koni Açınımı Orantısı',
              definition:
                'Koninin yanal yüzey açınımındaki merkez açı için r / l = alpha / 360 eşitliğidir.',
            },
          ],
          ornekler: [
            {
              soru: 'Taban yarıçapı 3 cm ve yüksekliği 4 cm olan dik dairesel koninin tüm yüzey alanı kaç pi cm^2 olur?',
              cozum:
                'Ana doğru l = kök(3^2 + 4^2) = 5 cm olur. Taban alanı pi*3^2 = 9*pi, yanal alan pi*3*5 = 15*pi olduğundan tüm yüzey alanı 24*pi cm^2 bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u7',
      title: 'Olasılık',
      order: 7,
      topics: [
        {
          id: 'mat11-u7-t1',
          unitId: 'mat11-u7',
          title: 'Koşullu Olasılık, Bağımlı-Bağımsız Olaylar ve Deneysel Olasılık',
          kazanimlar: [
            '11.7.1.1. Koşullu olasılığı açıklar ve ilgili problemleri çözer.',
            '11.7.1.2. Bağımlı ve bağımsız olayları ayırt ederek olasılıklarını hesaplar.',
            '11.7.2.1. Deneysel olasılık ile teorik olasılığı ilişkilendirir.',
          ],
          ozet:
            'B olayının gerçekleştiği bilindiğinde A olayının gerçekleşme olasılığı P(A|B) = P(A kesişim B) / P(B) olarak hesaplanır; koşul örnek uzayı daraltır.',
          konuAnlatimi:
            'Koşullu olasılıkta bir B olayının gerçekleştiği kesin olarak bilinir; dolayısıyla yeni örnek uzayımız artık B kümesidir. Bu durumda A olayının gerçekleşme olasılığı P(A|B) = s(A kesişim B) / s(B) = P(A kesişim B) / P(B) şeklinde hesaplanır.\n\nİki olaydan birinin gerçekleşmesi diğerinin olasılığını değiştirmiyorsa bu olaylara bağımsız olaylar denir ve P(A kesişim B) = P(A) * P(B) eşitliği sağlanır. Örneğin torbadan çekilen top geri atılıyorsa ikinci çekiliş ilk çekilişten bağımsızdır. Top geri atılmıyorsa ikinci çekilişin olasılığı değişir ve olaylar bağımlı olur.\n\nTeorik olasılık, tüm çıktıların eşit şanslı olduğu varsayımıyla matematiksel olarak hesaplanır (bir zarın 6 gelme olasılığı 1/6). Deneysel olasılık ise bir deneyin gerçekte n kez tekrarlanması sonucu istenen olayın k kez gözlenmesiyle elde edilen k/n oranıdır. Deney sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır.',
          anahtarKavramlar: [
            {
              term: 'Koşullu Olasılık',
              definition:
                'B olayının gerçekleştiği bilindiğinde A olayının olasılığıdır: P(A|B) = P(A kesişim B) / P(B).',
            },
            {
              term: 'Bağımsız Olaylar',
              definition:
                'Birinin gerçekleşmesi diğerinin olasılığını etkilemeyen ve P(A kesişim B) = P(A)*P(B) koşulunu sağlayan olaylardır.',
            },
            {
              term: 'Deneysel Olasılık',
              definition:
                'Yapılan deneylerde bir olayın gerçekleşme sayısının toplam deney sayısına oranıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Bir madeni para ve bir zar aynı anda atılıyor. Paranın yazı ve zarın asal sayı gelme olasılığı kaçtır?',
              cozum:
                'Olaylar bağımsızdır. Paranın yazı gelme olasılığı 1/2, zarın asal sayı (2, 3, 5) gelme olasılığı 3/6 = 1/2 olur. Birlikte gerçekleşme olasılığı (1/2) * (1/2) = 1/4 bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u8',
      title: 'Üstel ve Logaritmik Fonksiyonlar (2026 Maarif)',
      order: 8,
      topics: [
        {
          id: 'mat11-u8-t1',
          unitId: 'mat11-u8',
          title: 'Üstel Fonksiyon, Logaritma Özellikleri ve Gerçek Hayat Modelleme',
          kazanimlar: [
            'MAT.11.3.2. Üstel ve logaritmik fonksiyonların ters ilişkisini kullanarak denklem ve modelleme problemlerini çözebilme',
          ],
          ozet:
            'a > 0 ve a != 1 olmak üzere f(x) = a^x üstel fonksiyonunun tersi log_a(x) logaritma fonksiyonudur. pH, deprem şiddeti (Richter) ve bileşik büyüme logaritma ile modellenir.',
          konuAnlatimi:
            '2026-2027 Türkiye Yüzyılı Maarif Modeli 11. sınıf Matematik programıyla birlikte üstel ve logaritmik fonksiyonlar 11. sınıf kapsamına alınmıştır. a > 0, a != 1 olmak üzere f: R -> R+, f(x) = a^x fonksiyonu bire bir ve örtendir; bu nedenle ters fonksiyonu y = log_a(x) (x > 0) olarak tanımlanır.\n\nTemel logaritma kuralları:\n- a^y = x <=> y = log_a(x)\n- log_a(x * y) = log_a(x) + log_a(y) ve log_a(x / y) = log_a(x) - log_a(y)\n- log_a(x^n) = n * log_a(x) ve taban değiştirme: log_a(b) = log_c(b) / log_c(a)\n- Taban 10 olduğunda bayağı logaritma (log x), taban Euler sayısı e ≈ 2,718 olduğunda doğal logaritma (ln x) yazılır.\n\nLogaritmik denklemlerde bulunan kökler mutlaka tanım kümesine (taban > 0, taban != 1, iç ifade > 0) göre kontrol edilmelidir.',
          anahtarKavramlar: [
            { term: 'Üstel Fonksiyon', definition: 'a > 0, a != 1 için değişkenin üste bulunduğu f(x) = a^x fonksiyonu.' },
            { term: 'Doğal Logaritma (ln)', definition: 'Tabanı Euler sayısı e olan log_e(x) fonksiyonu.' },
          ],
          ornekler: [
            {
              soru: 'log_2(x - 1) + log_2(3) = log_2(15) denklemini sağlayan x değeri kaçtır?',
              cozum: 'Toplam çarpıma dönüşür: log_2(3*(x - 1)) = log_2(15) => 3x - 3 = 15 => x = 6. Tanım kümesi x - 1 = 5 > 0 sağlandığı için çözüm x = 6 olur.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u9',
      title: 'Çokgenler ve Özel Dörtgenler (2026 Maarif)',
      order: 9,
      topics: [
        {
          id: 'mat11-u9-t1',
          unitId: 'mat11-u9',
          title: 'Dışbükey Çokgenler, Paralelkenar, Eşkenar Dörtgen, Yamuk ve Deltoid',
          kazanimlar: [
            'MAT.11.2.1. Dışbükey çokgenlerin ve özel dörtgenlerin kenar, açı, köşegen ve alan özelliklerini problem çözmede kullanabilme',
          ],
          ozet:
            'n kenarlı dışbükey bir çokgenin iç açıları toplamı (n - 2)*180, dış açıları toplamı daima 360 derecedir. Özel dörtgenlerde köşegenlerin dik kesişme ve ortalanma özellikleri alan hesabını hızlandırır.',
          konuAnlatimi:
            '2026-2027 Maarif Modeli 11. sınıf Geometrik Şekiller teması kapsamında çokgenler ve özel dörtgenler derinlemesine incelenir. n kenarlı bir düzgün çokgende bir dış açı 360/n, bir iç açı 180 - (360/n) derecedir.\n\nÖzel dörtgenlerin temel farkları:\n- Yamuk: En az bir çift karşılıklı kenarı paraleldir; alanı ((a + c) / 2) * h formülüyle bulunur.\n- Paralelkenar: Karşılıklı kenarları paralel ve eşittir; köşegenler birbirini ortalar.\n- Eşkenar dörtgen ve Deltoid: Köşegenler dik kesişir; alanları (e * f) / 2 formülüyle hesaplanır.\n- Dikdörtgen ve Kare: Tüm iç açıları 90 derecedir ve köşegen uzunlukları birbirine eşittir.',
          anahtarKavramlar: [
            { term: 'Düzgün Çokgen', definition: 'Tüm kenar uzunlukları ve tüm iç açıları birbirine eşit olan dışbükey çokgen.' },
            { term: 'Orta Taban (Yamuk)', definition: 'Yamuğun paralel olmayan kenarlarının orta noktalarını birleştiren, uzunluğu (a + c) / 2 olan doğru parçası.' },
          ],
          ornekler: [
            {
              soru: 'Bir dış açısı 45 derece olan düzgün çokgenin kenar sayısı ve iç açıları toplamı kaçtır?',
              cozum: '360 / n = 45 => n = 8 (düzgün sekizgen). İç açıları toplamı (8 - 2) * 180 = 1080 derecedir.',
            },
          ],
        },
      ],
    },
    {
      id: 'mat11-u10',
      title: 'İki Nicel Değişkenli İstatistiksel Araştırma (2026 Maarif)',
      order: 10,
      topics: [
        {
          id: 'mat11-u10-t1',
          unitId: 'mat11-u10',
          title: 'Serpilme Diyagramı, Korelasyon ve Doğrusal İlişki Tahmini',
          kazanimlar: [
            'MAT.11.1.1. İki nicel değişken arasındaki ilişkiyi serpilme diyagramı ile analiz ederek pozitif, negatif veya doğrusal olmayan eğilimleri yorumlayabilme',
          ],
          ozet:
            'İki nicel değişken arasındaki yön ve güç serpilme diyagramıyla incelenir; güçlü korelasyon tek başına neden-sonuç (nedensellik) ilişkisi kanıtlamaz.',
          konuAnlatimi:
            'İki nicel değişkenin (örneğin günlük çalışma süresi ile deneme neti) birlikte nasıl değiştiğini görmek için her gözlem (x, y) noktası olarak koordinat düzlemine işaretlenir; elde edilen grafiğe serpilme diyagramı (saçılım grafiği) denir.\n\nx artarken y de artış eğilimindeyse pozitif yönlü ilişki, x artarken y azalıyorsa negatif yönlü ilişki vardır. Noktalar bir doğru etrafında sıkı biçimde toplanıyorsa doğrusal ilişki güçlüdür ve en iyi uyum doğrusu (regresyon eğilimi) ile veri aralığı içinde tahmin (enterpolasyon) yapılabilir. Ancak iki değişkenin birlikte artması mutlaka birinin diğerine sebep olduğu anlamına gelmez.',
          anahtarKavramlar: [
            { term: 'Serpilme Diyagramı', definition: 'İki nicel değişkene ait sıralı ikililerin düzlemde noktalarla gösterildiği grafik.' },
            { term: 'Korelasyon vs Nedensellik', definition: 'İki değişkenin birlikte değişmesi korelasyondur; nedensellik için kontrollü kanıt gerekir.' },
          ],
          ornekler: [
            {
              soru: 'Bir şehrin aylık ortalama sıcaklığı arttıkça doğalgaz tüketiminin azaldığı serpilme diyagramında ilişki hangi yönlüdür?',
              cozum: 'Sıcaklık artarken tüketim azaldığı için iki değişken arasında negatif yönlü doğrusal ilişki vardır.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'mat11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u1',
      topicId: 'mat11-u1-t1',
      kazanimCode: '11.1.1.2',
      difficulty: 'kazanim',
      stem: 'Ölçüsü -1130 derece olan yönlü açının esas ölçüsü kaç derecedir?',
      options: [
        { key: 'A', text: '50' },
        { key: 'B', text: '130' },
        { key: 'C', text: '230' },
        { key: 'D', text: '310' },
        { key: 'E', text: '330' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Negatif açıyı [0, 360) aralığına taşımak için 360 derecenin en küçük pozitif tam katını ekleriz.',
        '3 * 360 = 1080 yetmez (-1130 + 1080 = -50).',
        '4 * 360 = 1440 eklersek -1130 + 1440 = 310 derece bulunur.',
      ],
      hint: '-1130 sayısını pozitif yapan en küçük 360 katını ekle.',
      tags: ['trigonometri', 'esas-olcu'],
      source: 'core',
    },
    {
      id: 'mat11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u1',
      topicId: 'mat11-u1-t1',
      kazanimCode: '11.1.2.1',
      difficulty: 'standart',
      stem: 'pi/2 < x < pi olmak üzere sin(x) = 5/13 veriliyor. Buna göre sec(x) - tan(x) ifadesinin değeri kaçtır?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200"><line x1="20" y1="100" x2="220" y2="100" stroke="#334155" stroke-width="1.5"/><line x1="120" y1="15" x2="120" y2="185" stroke="#334155" stroke-width="1.5"/><circle cx="120" cy="100" r="65" fill="none" stroke="#0f172a" stroke-width="1.5"/><line x1="120" y1="100" x2="60" y2="75" stroke="#dc2626" stroke-width="2"/><line x1="60" y1="75" x2="60" y2="100" stroke="#2563eb" stroke-dasharray="4 2" stroke-width="1.5"/><circle cx="60" cy="75" r="3.5" fill="#dc2626"/><text x="36" y="70" font-size="11" fill="#0f172a">P(cos x, sin x)</text><text x="128" y="25" font-size="11" fill="#334155">y</text><text x="210" y="94" font-size="11" fill="#334155">x</text><text x="86" y="88" font-size="11" fill="#dc2626">r=1</text></svg>',
      options: [
        { key: 'A', text: '-3/2' },
        { key: 'B', text: '-2/3' },
        { key: 'C', text: '-1/3' },
        { key: 'D', text: '2/3' },
        { key: 'E', text: '3/2' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'x açısı II. bölgededir (pi/2 < x < pi). Bu bölgede sin(x) > 0, cos(x) < 0 ve tan(x) < 0 olur.',
        '5-12-13 dik üçgeninden cos(x) = -12/13 ve tan(x) = -5/12 bulunur.',
        'sec(x) = 1/cos(x) = -13/12 olur.',
        'sec(x) - tan(x) = -13/12 - (-5/12) = -8/12 = -2/3 elde edilir.',
      ],
      hint: 'II. bölgede kosinüs ve tanjantın negatif işaret aldığını unutma.',
      tags: ['trigonometri', 'birim-cember', 'ozdeslik'],
      source: 'core',
    },
    {
      id: 'mat11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u2',
      topicId: 'mat11-u2-t1',
      kazanimCode: '11.2.1.3',
      difficulty: 'standart',
      stem: 'Analitik düzlemde P(1, -2) noktasının 3x - 4y + 4 = 0 doğrusuna en kısa uzaklığı kaç birimdir?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160"><line x1="20" y1="130" x2="220" y2="30" stroke="#0f172a" stroke-width="2"/><circle cx="150" cy="115" r="4" fill="#dc2626"/><line x1="150" y1="115" x2="128" y2="76" stroke="#2563eb" stroke-dasharray="4 3" stroke-width="1.8"/><text x="158" y="122" font-size="12" fill="#dc2626">P(1, -2)</text><text x="142" y="95" font-size="11" fill="#2563eb">d</text><text x="26" y="114" font-size="11" fill="#0f172a">3x - 4y + 4 = 0</text></svg>',
      options: [
        { key: 'A', text: '2' },
        { key: 'B', text: '5/2' },
        { key: 'C', text: '3' },
        { key: 'D', text: '4' },
        { key: 'E', text: '5' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Noktanın doğruya uzaklık formülü d = |a*x0 + b*y0 + c| / kök(a^2 + b^2) şeklindedir.',
        'Koordinatları yerine yazarsak pay = |3(1) - 4(-2) + 4| = |3 + 8 + 4| = 15 olur.',
        'Payda = kök(3^2 + (-4)^2) = kök(25) = 5 bulunur.',
        'd = 15 / 5 = 3 birim elde edilir.',
      ],
      hint: 'Doğru denkleminde x yerine 1, y yerine -2 yazıp katsayıların kareleri toplamının kareköküne böl.',
      tags: ['analitik-geometri', 'uzaklik'],
      source: 'core',
    },
    {
      id: 'mat11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u3',
      topicId: 'mat11-u3-t1',
      kazanimCode: '11.3.2.1',
      difficulty: 'yeni_nesil',
      stem: 'Bir çiftçi, bir kenarı düz bir taş duvar olan dikdörtgen şeklindeki bahçenin açıkta kalan üç kenarını toplam 40 metre uzunluğunda tel örgü ile çevirmek istiyor. Bahçenin alanı en fazla kaç metrekare olabilir?',
      options: [
        { key: 'A', text: '100' },
        { key: 'B', text: '150' },
        { key: 'C', text: '180' },
        { key: 'D', text: '200' },
        { key: 'E', text: '240' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Duvara dik iki kısa kenara x metre dersek duvara paralel uzun kenar (40 - 2x) metre olur.',
        'Bahçenin alanı A(x) = x(40 - 2x) = -2x^2 + 40x şeklinde bir parabol belirtir.',
        'Kolları aşağı olan bu parabol en büyük değerini r = -b/(2a) = -40 / (2*(-2)) = 10 noktasında alır.',
        'Maksimum alan A(10) = 10 * (40 - 20) = 200 m^2 bulunur.',
      ],
      hint: 'Alanı tek değişkenli ikinci dereceden fonksiyon olarak yazıp tepe noktasını bul.',
      tags: ['parabol', 'maksimum-minimum', 'yeni-nesil'],
      source: 'core',
    },
    {
      id: 'mat11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u4',
      topicId: 'mat11-u4-t1',
      kazanimCode: '11.4.2.1',
      difficulty: 'standart',
      stem: '((x - 2)(x + 3)) / (x - 5) <= 0 eşitsizliğini sağlayan pozitif tam sayıların toplamı kaçtır?',
      options: [
        { key: 'A', text: '5' },
        { key: 'B', text: '7' },
        { key: 'C', text: '9' },
        { key: 'D', text: '12' },
        { key: 'E', text: '14' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Payın kökleri x = -3 ve x = 2 (eşitsizlikte <= olduğundan çözüm kümesine dahil), paydanın kökü x = 5 (tanımsızlık yaptığından hariç) olur.',
        'Tüm kökler tek katlıdır. En sağ aralık (5, +sonsuz) başkatsayılar pozitif olduğu için (+) işaretini alır.',
        'Tablo soldan sağa: (-sonsuz, -3] (-), (-3, 2) (+), [2, 5) (-), (5, +sonsuz) (+).',
        'Negatif veya sıfır olan aralıklar (-sonsuz, -3] birleşim [2, 5) olur. Buradaki pozitif tam sayılar 2, 3 ve 4 olduğundan toplam 2 + 3 + 4 = 9 bulunur.',
      ],
      hint: 'Paydayı sıfır yapan 5 değerini çözüm kümesine almamaya dikkat et.',
      tags: ['esitsizlik', 'isaret-tablosu'],
      source: 'core',
    },
    {
      id: 'mat11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u5',
      topicId: 'mat11-u5-t1',
      kazanimCode: '11.5.3.1',
      difficulty: 'yeni_nesil',
      stem: 'Merkezi O ve yarıçapı 6 cm olan bir dairede AOB merkez açısının ölçüsü 120 derecedir. AB kirişi ile AB küçük yayı arasında kalan taralı daire kesmesinin alanı kaç cm^2 olur?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 190"><circle cx="110" cy="95" r="70" fill="none" stroke="#0f172a" stroke-width="1.8"/><path d="M 49.4 60 A 70 70 0 0 1 170.6 60 Z" fill="#93c5fd" opacity="0.65"/><line x1="110" y1="95" x2="49.4" y2="60" stroke="#0f172a" stroke-width="1.5"/><line x1="110" y1="95" x2="170.6" y2="60" stroke="#0f172a" stroke-width="1.5"/><line x1="49.4" y1="60" x2="170.6" y2="60" stroke="#1d4ed8" stroke-width="1.8"/><circle cx="110" cy="95" r="3" fill="#0f172a"/><text x="104" y="112" font-size="11" fill="#0f172a">O</text><text x="96" y="84" font-size="11" fill="#0f172a">120°</text><text x="34" y="58" font-size="11" fill="#0f172a">A</text><text x="176" y="58" font-size="11" fill="#0f172a">B</text><text x="68" y="90" font-size="11" fill="#334155">6 cm</text></svg>',
      options: [
        { key: 'A', text: '12*pi - 9*kök(3)' },
        { key: 'B', text: '12*pi - 18*kök(3)' },
        { key: 'C', text: '6*pi - 9*kök(3)' },
        { key: 'D', text: '12*pi - 9' },
        { key: 'E', text: '24*pi - 9*kök(3)' },
      ],
      correctKey: 'A',
      solutionSteps: [
        '120 derecelik daire diliminin alanı pi * r^2 * (120/360) = pi * 36 * (1/3) = 12*pi cm^2 olur.',
        'AOB üçgeninin alanı (1/2) * 6 * 6 * sin(120) = 18 * (kök(3)/2) = 9*kök(3) cm^2 bulunur.',
        'Daire kesmesinin alanı = Dilim alanı - Üçgen alanı = 12*pi - 9*kök(3) cm^2 elde edilir.',
      ],
      hint: 'Daire diliminin alanından AOB üçgeninin alanını çıkar.',
      tags: ['cember', 'daire-alani'],
      source: 'core',
    },
    {
      id: 'mat11-q7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u6',
      topicId: 'mat11-u6-t1',
      kazanimCode: '11.6.1.1',
      difficulty: 'derece',
      stem: 'Taban yarıçapı 3 cm ve ana doğrusu 12 cm olan bir dik dairesel koninin taban çemberi üzerindeki A noktasında bulunan bir karınca, koninin yanal yüzeyi üzerinden bir tam tur dönerek tekrar A noktasına ulaşmaktadır. Karıncanın alacağı en kısa yol kaç cm olur?',
      options: [
        { key: 'A', text: '12' },
        { key: 'B', text: '6*kök(3)' },
        { key: 'C', text: '12*kök(2)' },
        { key: 'D', text: '12*kök(3)' },
        { key: 'E', text: '18' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Koninin yanal yüzeyi açıldığında yarıçapı l = 12 cm olan bir daire dilimi oluşur.',
        'Dilimin merkez açısı r/l = alpha/360 orantısından 3/12 = alpha/360 => alpha = 90 derece bulunur.',
        'Açınımda A noktası iki uca (A ve A_üssü) ayrılır; |TA| = |TA_üssü| = 12 cm ve aradaki açı 90 derecedir.',
        'En kısa yol düz doğru parçası |AA_üssü| = kök(12^2 + 12^2) = 12*kök(2) cm olur.',
      ],
      hint: 'Koniyi açarak oluşan daire diliminin merkez açısını bul ve iki uç arasındaki doğru parçasını hesapla.',
      tags: ['uzay-geometri', 'koni', 'en-kisa-yol'],
      source: 'core',
    },
    {
      id: 'mat11-q8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u7',
      topicId: 'mat11-u7-t1',
      kazanimCode: '11.7.1.1',
      difficulty: 'derece',
      stem: 'Hilesiz iki zar aynı anda atılıyor. Üst yüze gelen sayıların toplamının en az 9 olduğu bilindiğine göre, zarlardan en az birinin 6 gelmiş olma olasılığı kaçtır?',
      options: [
        { key: 'A', text: '1/2' },
        { key: 'B', text: '3/5' },
        { key: 'C', text: '2/3' },
        { key: 'D', text: '7/10' },
        { key: 'E', text: '4/5' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Toplamı en az 9 olan sıralı ikililer (yeni örnek uzay B): (3,6), (4,5), (5,4), (6,3), (4,6), (5,5), (6,4), (5,6), (6,5), (6,6). Toplam 10 durum vardır.',
        'Bu 10 durum içinde en az bir 6 içerenler: (3,6), (6,3), (4,6), (6,4), (5,6), (6,5), (6,6) olmak üzere 7 durumdur.',
        'Koşullu olasılık P(A|B) = 7/10 bulunur.',
      ],
      hint: 'Önce toplamı 9, 10, 11 veya 12 olan tüm sıralı ikilileri listele, sonra içinde 6 geçenleri say.',
      tags: ['olasilik', 'kosullu-olasilik'],
      source: 'core',
    },
    {
      id: 'mat11-q9',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u8',
      topicId: 'mat11-u8-t1',
      kazanimCode: 'MAT.11.3.2',
      difficulty: 'standart',
      stem: 'log_3(x + 2) + log_3(2) = log_3(18) denklemini sağlayan x gerçek sayısı kaçtır?',
      options: [
        { key: 'A', text: '5' },
        { key: 'B', text: '6' },
        { key: 'C', text: '7' },
        { key: 'D', text: '8' },
        { key: 'E', text: '9' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Aynı tabandaki logaritmaların toplamı çarpım olarak yazılır: log_3(2*(x + 2)) = log_3(18).',
        'Tabanlar eşit olduğundan iç ifadeler eşitlenir: 2x + 4 = 18 => 2x = 14 => x = 7.',
        'Tanım kümesi kontrolü: x + 2 = 9 > 0 sağlandığı için çözüm x = 7 olur.',
      ],
      hint: 'log_a(m) + log_a(n) = log_a(m * n) kuralını uygula.',
      tags: ['logaritma', 'maarif-2026'],
      source: 'core',
    },
    {
      id: 'mat11-q10',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u9',
      topicId: 'mat11-u9-t1',
      kazanimCode: 'MAT.11.2.1',
      difficulty: 'kazanim',
      stem: 'Köşegen uzunlukları 12 cm ve 16 cm olan bir eşkenar dörtgenin alanı kaç cm^2 olur?',
      options: [
        { key: 'A', text: '48' },
        { key: 'B', text: '64' },
        { key: 'C', text: '84' },
        { key: 'D', text: '96' },
        { key: 'E', text: '192' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Eşkenar dörtgende köşegenler dik kesiştiği için Alan = (e * f) / 2 formülü kullanılır.',
        'Alan = (12 * 16) / 2 = 96 cm^2 bulunur.',
      ],
      hint: 'Köşegenleri dik kesişen dörtgenlerde alan = (e * f) / 2.',
      tags: ['cokgenler', 'dortgenler', 'maarif-2026'],
      source: 'core',
    },
    {
      id: 'mat11-q11',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u10',
      topicId: 'mat11-u10-t1',
      kazanimCode: 'MAT.11.1.1',
      difficulty: 'yeni_nesil',
      stem: 'Bir araştırmada yaz aylarında dondurma satışları ile yüzme havuzu ziyaretçi sayıları arasında güçlü pozitif korelasyon gözlenmiştir. Bu veriye dayanarak aşağıdakilerden hangisi bilimsel olarak en doğru yorumdur?',
      options: [
        { key: 'A', text: 'Dondurma yemek insanların yüzme becerisini doğrudan artırır.' },
        { key: 'B', text: 'İki değişken birlikte artmaktadır; ancak hava sıcaklığı gibi üçüncü bir etken her ikisini de etkiliyor olabilir.' },
        { key: 'C', text: 'Dondurma satışları yasaklanırsa havuz ziyaretleri sıfıra iner.' },
        { key: 'D', text: 'İki değişken arasında negatif yönlü doğrusal ilişki vardır.' },
        { key: 'E', text: 'Serpilme diyagramı yalnızca kategorik veriler için çizilir.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Pozitif korelasyon iki nicel değişkenin birlikte arttığını gösterir; ancak tek başına neden-sonuç (nedensellik) kanıtı değildir.',
        'Sıcaklık artışı (karıştırıcı değişken) hem dondurma tüketimini hem havuz ziyaretini aynı anda artırır.',
      ],
      hint: 'Korelasyon her zaman nedensellik anlamına gelmez; ortak gizli etkeni düşün.',
      tags: ['istatistik', 'korelasyon', 'maarif-2026'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'mat11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u1',
      topicId: 'mat11-u1-t1',
      kazanimCode: '11.1.2.2',
      prompt:
        'Bir ABC üçgeninde |AB| = 6 cm, |AC| = 10 cm ve m(BAC) = 120 derece olarak veriliyor. Kosinüs teoremini kullanarak |BC| kenarının uzunluğunu ve üçgenin alanını adım adım hesaplayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Kosinüs teoremi bağıntısını doğru yazma ve cos(120) = -1/2 değerini kullanma', points: 4 },
        { step: '|BC| = 14 cm sonucuna doğru ulaşma', points: 3 },
        { step: 'Sinüs alan formülüyle Alan(ABC) = 15*kök(3) cm^2 bulma', points: 3 },
      ],
      modelAnswer:
        'Kosinüs teoreminden |BC|^2 = 6^2 + 10^2 - 2*6*10*cos(120) olur. cos(120) = -1/2 olduğundan |BC|^2 = 36 + 100 - 120*(-1/2) = 136 + 60 = 196 bulunur. Buradan |BC| = 14 cm elde edilir. Üçgenin alanı için A = (1/2)*6*10*sin(120) = 30*(kök(3)/2) = 15*kök(3) cm^2 hesaplanır.',
    },
    {
      id: 'mat11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u3',
      topicId: 'mat11-u3-t1',
      kazanimCode: '11.3.2.1',
      prompt:
        'f(x) = x^2 - 4x - 5 fonksiyonunun eksenleri kestiği noktaları, tepe noktasının koordinatlarını ve simetri ekseni denklemini adım adım bulunuz.',
      maxPoints: 10,
      rubric: [
        { step: 'y eksenini kestiği noktayı (0, -5) olarak belirleme', points: 2 },
        { step: 'x^2 - 4x - 5 = 0 denklemini çözüp (-1, 0) ve (5, 0) noktalarını bulma', points: 4 },
        { step: 'Tepe noktasını T(2, -9) ve simetri eksenini x = 2 olarak yazma', points: 4 },
      ],
      modelAnswer:
        'x = 0 için f(0) = -5 olduğundan parabol y eksenini (0, -5) noktasında keser. y = 0 için (x - 5)(x + 1) = 0 çözülerek x eksenini kestiği noktalar (-1, 0) ve (5, 0) bulunur. Tepe noktasının apsisi r = -(-4)/(2*1) = 2 ve ordinatı k = f(2) = 4 - 8 - 5 = -9 olduğundan tepe noktası T(2, -9), simetri ekseni ise x = 2 doğrusudur.',
    },
    {
      id: 'mat11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u4',
      topicId: 'mat11-u4-t1',
      kazanimCode: '11.4.2.1',
      prompt:
        '(x^2 - 9) / (x^2 - 2x - 8) >= 0 eşitsizliğinin çözüm kümesini işaret tablosu çizerek gösteriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'Payın köklerini (-3, 3) ve paydanın köklerini (-2, 4) doğru bulma', points: 4 },
        { step: 'Payda köklerinin hariç, pay köklerinin dahil olduğunu belirterek işaret tablosunu kurma', points: 3 },
        { step: 'Çözüm kümesini (-sonsuz, -3] U (-2, 3] U (4, +sonsuz) şeklinde doğru yazma', points: 3 },
      ],
      modelAnswer:
        'İfade ((x - 3)(x + 3)) / ((x - 4)(x + 2)) >= 0 şeklinde çarpanlara ayrılır. Pay kökleri x = -3 ve x = 3 dahil, payda kökleri x = -2 ve x = 4 tanımsızlık nedeniyle hariçtir. Tüm kökler tek katlı ve başkatsayılar pozitif olduğundan işaretler sağdan sola +, -, +, -, + dizilir. Çözüm kümesi (-sonsuz, -3] birleşim (-2, 3] birleşim (4, +sonsuz) olur.',
    },
  ],
  flashcards: [
    {
      id: 'mat11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u1',
      topicId: 'mat11-u1-t1',
      front: 'Derece ve radyan arasındaki dönüşüm bağıntısı nedir?',
      back: 'D / 180 = R / pi (1 tam dönüş = 360 derece = 2*pi radyan).',
      hint: '180 derece kaç radyana karşılık gelir?',
      tags: ['trigonometri'],
    },
    {
      id: 'mat11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u1',
      topicId: 'mat11-u1-t1',
      front: 'Kosinüs teoremi formülü nedir?',
      back: 'a^2 = b^2 + c^2 - 2*b*c*cos(A).',
      hint: 'Pisagor teoreminin genel üçgenlere uyarlanmış hâlidir.',
      tags: ['trigonometri', 'ucgen'],
    },
    {
      id: 'mat11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u1',
      topicId: 'mat11-u1-t2',
      front: 'arcsin(x) ve arccos(x) fonksiyonlarının görüntü kümeleri nelerdir?',
      back: 'arcsin(x) -> [-pi/2, pi/2]; arccos(x) -> [0, pi].',
      hint: 'Biri I ve IV. bölgeyi, diğeri I ve II. bölgeyi kapsar.',
      tags: ['trigonometri', 'ters-fonksiyon'],
    },
    {
      id: 'mat11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u2',
      topicId: 'mat11-u2-t1',
      front: 'P(x0, y0) noktasının ax + by + c = 0 doğrusuna uzaklık formülü nedir?',
      back: 'd = |a*x0 + b*y0 + c| / kök(a^2 + b^2).',
      hint: 'Payda mutlak değer, paydada katsayıların Pisagoru vardır.',
      tags: ['analitik-geometri'],
    },
    {
      id: 'mat11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u3',
      topicId: 'mat11-u3-t1',
      front: 'f(x) = ax^2 + bx + c parabolünün tepe noktası T(r, k) nasıl bulunur?',
      back: 'r = -b / (2a) ve k = f(r) (veya k = (4ac - b^2) / 4a).',
      hint: 'Kökler toplamının yarısı r değerini verir.',
      tags: ['parabol'],
    },
    {
      id: 'mat11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u5',
      topicId: 'mat11-u5-t1',
      front: 'Çapı gören çevre açının ölçüsü kaç derecedir?',
      back: '90 derecedir, çünkü çap 180 derecelik yay ayırır ve çevre açı bu yayın yarısıdır.',
      hint: 'Yarım çember yayı 180 derecedir.',
      tags: ['cember'],
    },
    {
      id: 'mat11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u6',
      topicId: 'mat11-u6-t1',
      front: 'Dik dairesel koninin yanal yüzey açınımındaki merkez açı orantısı nedir?',
      back: 'r / l = alpha / 360 (r: taban yarıçapı, l: ana doğru).',
      hint: 'Taban çevresi açınım yayının uzunluğuna eşittir.',
      tags: ['uzay-geometri', 'koni'],
    },
    {
      id: 'mat11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u7',
      topicId: 'mat11-u7-t1',
      front: 'Koşullu olasılık formülü P(A|B) nasıl yazılır?',
      back: 'P(A|B) = P(A kesişim B) / P(B), P(B) > 0 olmak üzere.',
      hint: 'Payda her zaman gerçekleştiği bilinen koşul olayıdır.',
      tags: ['olasilik'],
    },
    {
      id: 'mat11-fc9',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u8',
      topicId: 'mat11-u8-t1',
      front: 'Logaritma fonksiyonu y = log_a(x) hangi koşullarda tanımlıdır?',
      back: 'Taban a > 0 ve a != 1 olmalı; iç ifade x > 0 olmalıdır.',
      hint: 'Üstel fonksiyonun görüntü kümesi pozitif gerçek sayılardır.',
      tags: ['logaritma', 'maarif-2026'],
    },
    {
      id: 'mat11-fc10',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'matematik',
      unitId: 'mat11-u9',
      topicId: 'mat11-u9-t1',
      front: 'n kenarlı dışbükey bir çokgenin iç açıları ve dış açıları toplamı nedir?',
      back: 'İç açılar toplamı (n - 2) * 180 derece, dış açılar toplamı kenar sayısından bağımsız olarak 360 derecedir.',
      hint: 'Her dışbükey çokgende dış açılar toplamı sabittir.',
      tags: ['cokgenler', 'maarif-2026'],
    },
  ],
};
