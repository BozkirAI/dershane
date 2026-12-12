import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade10Matematik: SubjectCurriculum = {
  id: 'matematik',
  name: 'Matematik',
  grade: 10,
  curriculumVersion: 'maarif_2024',
  track: 'ortak',
  description:
    '10. sınıf Türkiye Yüzyılı Maarif Modeli Matematik dersi; dik üçgende trigonometri, iki değişkenli istatistik, sayılar, fonksiyonların tersleri, sayma ve algoritma, analitik geometri ile koşullu olasılık konularını kapsar.',
  units: [
    {
      id: 'g10-mat-u1',
      title: 'Geometrik Şekiller',
      order: 1,
      topics: [
        {
          id: 'g10-mat-u1-t1',
          unitId: 'g10-mat-u1',
          title: 'Dik Üçgende Trigonometrik Oranlar ve Özdeşlikler',
          kazanimlar: [
            'MAT.10.1.1: Dik üçgende dar açıların trigonometrik oranlarını belirler ve aralarındaki özdeşlikleri çıkarır.',
            'MAT.10.1.2: 30, 45 ve 60 derecelik açıların trigonometrik değerlerini geometrik çizimlerle hesaplar.',
          ],
          ozet:
            'Dik üçgende dar açıların sinüs, kosinüs, tanjant ve kotanjant değerleri kenar oranlarıyla tanımlanır. Pisagor bağıntısı sin^2(x) + cos^2(x) = 1 temel özdeşliğini verir.',
          konuAnlatimi:
            'Bir dik üçgende hipotenüs, dik açının karşısındaki en uzun kenardır. Dar bir A açısı için sin(A) karşı dik kenarın hipotenüse oranıdır; cos(A) komşu dik kenarın hipotenüse oranıdır. tan(A) karşı dik kenarın komşu dik kenara, cot(A) ise komşu dik kenarın karşı dik kenara oranıdır.\n\nAynı dik üçgendeki iki dar açının toplamı 90 derecedir. Bu yüzden bir açının sinüsü diğerinin kosinüsüne, tanjantı da diğerinin kotanjantına eşit olur. Pisagor teoremindeki a^2 + b^2 = c^2 eşitliğinin her iki yanı c^2 ile bölündüğünde sin^2(x) + cos^2(x) = 1 özdeşliği elde edilir. Benzer biçimde tan(x) = sin(x) / cos(x) ve tan(x) * cot(x) = 1 bağıntıları dar açılı hesaplamaları kısaltır.\n\nÖzel üçgenlerden ikizkenar dik üçgen 45 derecenin, eşkenar üçgenin yüksekliğiyle oluşan 30-60-90 üçgeni ise 30 ve 60 derecenin trigonometrik oranlarını ezber gerektirmeden bulmayı sağlar.',
          anahtarKavramlar: [
            { term: 'Sinüs (sin)', definition: 'Dik üçgende dar açının karşısındaki dik kenar uzunluğunun hipotenüs uzunluğuna oranı.' },
            { term: 'Kosinüs (cos)', definition: 'Dik üçgende dar açıya komşu dik kenar uzunluğunun hipotenüs uzunluğuna oranı.' },
            { term: 'Tanjant (tan)', definition: 'Karşı dik kenarın komşu dik kenara oranı; sin(x) / cos(x) şeklinde de yazılır.' },
            { term: 'Tümler Açı Özdeşliği', definition: 'x + y = 90 derece olduğunda sin(x) = cos(y) ve tan(x) = cot(y) eşitliklerinin sağlanması.' },
          ],
          ornekler: [
            {
              soru: 'x dar açı ve sin(x) = 5/13 olduğuna göre cos(x) + tan(x) toplamını bulunuz.',
              cozum: '5-12-13 özel dik üçgeninde karşı dik kenar 5, hipotenüs 13 ise komşu dik kenar 12 olur. Buradan cos(x) = 12/13 ve tan(x) = 5/12 bulunur. Toplam: 12/13 + 5/12 = (144 + 65) / 156 = 209/156.',
            },
          ],
          svgDiagramId: 'g10-trig-right-triangle',
        },
        {
          id: 'g10-mat-u1-t2',
          unitId: 'g10-mat-u1',
          title: 'Üçgende Alan, Sinüs ve Kosinüs Bağıntıları',
          kazanimlar: [
            'MAT.10.1.3: İki kenarı ve aradaki açısı bilinen üçgenin alanını sinüs bağıntısı ile hesaplar.',
            'MAT.10.1.4: Üçgenlerde bilinmeyen kenar ve açıları sinüs ve kosinüs teoremleriyle çözer.',
          ],
          ozet:
            'Dik olmayan üçgenlerde alan (1/2)*b*c*sin(A) ile hesaplanır. Kosinüs teoremi Pisagor teoreminin genel halidir; sinüs teoremi kenarları karşı açılarının sinüsleriyle ilişkilendirir.',
          konuAnlatimi:
            'Bir ABC üçgeninde A köşesinden indirilen yükseklik h = b*sin(C) olduğundan üçgenin alanı A(ABC) = (1/2)*a*b*sin(C) formülüyle bulunur. Bu formül özellikle açıortay ve kenarortay içeren alan bölüşümü sorularında hızlı sonuç verir.\n\nKosinüs teoremi a^2 = b^2 + c^2 - 2*b*c*cos(A) biçimindedir. A = 90 derece alındığında cos(90) = 0 olduğundan eşitlik Pisagor teoremine dönüşür. İki kenar ve aradaki açı bilindiğinde üçüncü kenarı, üç kenar bilindiğinde ise istenen açının kosinüsünü bulmak için kullanılır.\n\nSinüs teoremi a / sin(A) = b / sin(B) = c / sin(C) = 2R eşitliğini verir; burada R çevrel çemberin yarıçapıdır.',
          anahtarKavramlar: [
            { term: 'Sinüs Alan Bağıntısı', definition: 'A(ABC) = (1/2) * b * c * sin(A) eşitliği.' },
            { term: 'Kosinüs Teoremi', definition: 'a^2 = b^2 + c^2 - 2*b*c*cos(A) bağıntısı.' },
            { term: 'Sinüs Teoremi', definition: 'Üçgenin kenarlarının karşı açılarının sinüslerine oranının 2R çevrel çember çapına eşit olması.' },
          ],
          ornekler: [
            {
              soru: 'ABC üçgeninde AB = 4 cm, AC = 7 cm ve m(A) = 60 derece ise BC kenarının uzunluğunu bulunuz.',
              cozum: 'Kosinüs teoreminden a^2 = 4^2 + 7^2 - 2*4*7*cos(60) = 16 + 49 - 56*(1/2) = 65 - 28 = 37 bulunur. Buradan BC = sqrt(37) cm olur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-mat-u2',
      title: 'İstatistiksel Araştırma Süreci',
      order: 2,
      topics: [
        {
          id: 'g10-mat-u2-t1',
          unitId: 'g10-mat-u2',
          title: 'İki Kategorik Değişkenli Dağılımlar ve Yorumlama',
          kazanimlar: [
            'MAT.10.2.1: İki kategorik değişkene ait verileri iki yönlü sıklık tablosu ile düzenler.',
            'MAT.10.2.2: Marjinal ve koşullu göreli sıklıkları hesaplayarak değişkenler arasındaki ilişkiyi yorumlar.',
          ],
          ozet:
            'İki kategorik değişken arasındaki ilişkiyi incelemek için iki yönlü tablolar kurulur. Koşullu göreli sıklıklar, bir kategorinin diğerine göre değişip değişmediğini gösterir.',
          konuAnlatimi:
            'Bir araştırma sorusu cinsiyet ile kulüp tercihi ya da sınıf düzeyi ile ulaşım aracı gibi iki kategorik özellik içerdiğinde veriler iki yönlü (çapraz) sıklık tablosunda toplanır. Tablonun satır ve sütun toplamları marjinal sıklıkları verir.\n\nHer hücrenin genel toplama bölünmesi birleşik göreli sıklığı, kendi satır ya da sütun toplamına bölünmesi ise koşullu göreli sıklığı üretir. İki değişken arasında ilişki olup olmadığını görmek için farklı grupların koşullu göreli sıklıkları karşılaştırılır. Gruplar arası oranlar belirgin biçimde ayrışıyorsa iki değişken ilişkili kabul edilir; oranlar birbirine çok yakınsa ilişki zayıf ya da yoktur.',
          anahtarKavramlar: [
            { term: 'İki Yönlü Tablo', definition: 'İki kategorik değişkenin kesişen frekanslarını satır ve sütunlarda gösteren tablo.' },
            { term: 'Marjinal Sıklık', definition: 'İki yönlü tablonun satır veya sütun kenarlarındaki toplam değerler.' },
            { term: 'Koşullu Göreli Sıklık', definition: 'Bir alt grup içindeki belirli bir kategorinin o alt grubun toplamına oranı.' },
          ],
          ornekler: [
            {
              soru: '80 öğrencinin 50 tanesi servisle, 30 tanesi yürüyerek okula gelmektedir. Servis kullananların 20 tanesi 10. sınıftır. Servis kullananlar içinde 10. sınıfların koşullu göreli sıklığı kaçtır?',
              cozum: 'Koşul servis kullanmak olduğundan payda 50 alınır. Koşullu göreli sıklık = 20 / 50 = 0,40 (%40) olur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-mat-u3',
      title: 'Sayılar',
      order: 3,
      topics: [
        {
          id: 'g10-mat-u3-t1',
          unitId: 'g10-mat-u3',
          title: 'Asal Çarpanlar, Bölenler ve Bölünebilme Kuralları',
          kazanimlar: [
            'MAT.10.3.1: Bir doğal sayıyı asal çarpanlarının çarpımı biçiminde yazar ve bölen sayısını belirler.',
            'MAT.10.3.2: Bölünebilme kurallarını kullanarak basamak ve kalan problemlerini çözer.',
          ],
          ozet:
            '1 den büyük her doğal sayı asal çarpanlarının çarpımı olarak tek türlü yazılır. Asal üslerin birer fazlasının çarpımı pozitif tam bölen sayısını verir.',
          konuAnlatimi:
            'Aritmetiğin temel teoremine göre n = p1^a1 * p2^a2 * ... * pk^ak şeklinde asal çarpanlarına ayrılan bir pozitif tam sayının pozitif tam bölen sayısı (a1 + 1)(a2 + 1)...(ak + 1) formülüyle bulunur. Negatif bölenler de eklendiğinde toplam tam bölen sayısı bu değerin iki katı olur.\n\nBölünebilme kuralları büyük sayıları bölmeden kalan bulmayı sağlar: 3 ve 9 ile bölünebilmede rakamlar toplamına, 4 ile bölünebilmede son iki basamağa, 8 ile bölünebilmede son üç basamağa, 11 ile bölünebilmede ise sağdan sola +, - işaretleriyle oluşturulan toplamın 11 ile bölümünden kalana bakılır. Aralarında asal a ve b sayılarının ikisine birden bölünebilen her sayı a*b çarpımına da tam bölünür.',
          anahtarKavramlar: [
            { term: 'Asal Çarpanlara Ayırma', definition: 'Bir doğal sayıyı tabanları farklı asal sayılar olan üslü ifadelerin çarpımı biçiminde yazma.' },
            { term: 'Aralarında Asal Sayılar', definition: '1 dışında ortak pozitif tam böleni olmayan iki veya daha fazla tam sayı.' },
          ],
          ornekler: [
            {
              soru: '4a2b dört basamaklı sayısı 36 ile tam bölündüğüne göre a + b toplamının alabileceği en büyük değer kaçtır?',
              cozum: '36 = 4 * 9 ve 4 ile 9 aralarında asaldır. 4 ile bölünmesi için 2b sayısı 20, 24 veya 28 olmalıdır. En büyük toplam için b = 8 seçilirse rakamlar toplamı 4 + a + 2 + 8 = 14 + a olur. 9 un katı olması için a = 4 seçilir. En büyük a + b = 4 + 8 = 12 bulunur.',
            },
          ],
        },
        {
          id: 'g10-mat-u3-t2',
          unitId: 'g10-mat-u3',
          title: 'EBOB, EKOK ve Bölme Kalan İlişkileri',
          kazanimlar: [
            'MAT.10.3.3: İki doğal sayının EBOB ve EKOK değerlerini asal çarpanlar üzerinden ilişkilendirir.',
            'MAT.10.3.4: Bölme algoritması ve ortak kat/bölen yaklaşımlarıyla periyodik ve paylaşım problemleri çözer.',
          ],
          ozet:
            'İki pozitif tam sayının çarpımı EBOB ve EKOK değerlerinin çarpımına eşittir. Bölme işleminde kalan her zaman bölenden küçük ve sıfırdan büyük veya eşittir.',
          konuAnlatimi:
            'İki pozitif tam sayı asal çarpanlarına ayrıldığında ortak asal çarpanların en küçük üslüleri çarpılarak EBOB, tüm asal çarpanların en büyük üslüleri çarpılarak EKOK elde edilir. Her a ve b pozitif tam sayısı için EBOB(a, b) * EKOK(a, b) = a * b eşitliği geçerlidir.\n\nParçalama, eşit aralıklı dikim veya büyük kapları küçük kaplara bölüştürme sorularında EBOB; eş zamanlı nöbet, zillerin birlikte çalması ve küçük parçalardan büyük şekil kurma sorularında EKOK kullanılır. Öklid bölme algoritmasında A = B * Q + K ve 0 <= K < B eşitsizliği her zaman sağlanır.',
          anahtarKavramlar: [
            { term: 'EBOB', definition: 'İki veya daha fazla pozitif tam sayıyı ortak bölen en büyük pozitif tam sayı.' },
            { term: 'EKOK', definition: 'İki veya daha fazla pozitif tam sayının ortak katı olan en küçük pozitif tam sayı.' },
          ],
          ornekler: [
            {
              soru: 'Aralarında asal iki pozitif tam sayının EKOK değeri 84, sayılardan biri 12 ise diğer sayı kaçtır?',
              cozum: 'Aralarında asal sayıların EBOB değeri 1 dir. 1 * 84 = 12 * b olduğundan b = 7 bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-mat-u4',
      title: 'Nicelikler ve Değişimler',
      order: 4,
      topics: [
        {
          id: 'g10-mat-u4-t1',
          unitId: 'g10-mat-u4',
          title: 'Fonksiyonların Nitel Özellikleri ve Ters Fonksiyonlar',
          kazanimlar: [
            'MAT.10.4.1: Gerçek sayılarda tanımlı fonksiyonların tanım kümesi, görüntü kümesi, artan-azalan aralıkları ve sıfırlarını belirler.',
            'MAT.10.4.2: Doğrusal, karesel, karekök ve rasyonel fonksiyonların bire bir ve örten oldukları aralıklarda ters fonksiyonlarını bulur.',
          ],
          ozet:
            'Bir fonksiyonun tersinin yine bir fonksiyon olması için bire bir ve örten olması gerekir. Bir fonksiyon ile tersinin grafikleri y = x doğrusuna göre simetriktir.',
          konuAnlatimi:
            'f: A -> B fonksiyonu A kümesindeki her elemanı B kümesinde tam olarak bir elemana eşler. Tanım kümesindeki farklı elemanlar farklı görüntülere gidiyorsa fonksiyon bire birdir; değer kümesinde açıkta eleman kalmıyorsa örtendir. Yalnızca bire bir ve örten fonksiyonların tersi vardır.\n\nTers fonksiyonu cebirsel olarak bulmak için y = f(x) eşitliğinde x yalnız bırakılır, ardından x ile y yer değiştirir. Örneğin f(x) = (ax + b) / (cx + d) rasyonel fonksiyonunun tersi f^(-1)(x) = (-dx + b) / (cx - a) biçimindedir. f(x) = x^2 karesel fonksiyonu tüm gerçek sayılarda bire bir değildir; ancak tanım kümesi [0, sonsuz) aralığına kısıtlandığında tersi f^(-1)(x) = sqrt(x) olur.',
          anahtarKavramlar: [
            { term: 'Bire Bir Fonksiyon', definition: 'f(x1) = f(x2) iken x1 = x2 koşulunu sağlayan fonksiyon.' },
            { term: 'Ters Fonksiyon', definition: 'f(a) = b iken f^(-1)(b) = a eşitliğini sağlayan fonksiyon.' },
            { term: 'Fonksiyonun Sıfırı', definition: 'f(x) = 0 denklemini sağlayan ve grafiğin x eksenini kestiği apsis değeri.' },
          ],
          ornekler: [
            {
              soru: 'f: [2, sonsuz) -> [0, sonsuz), f(x) = sqrt(x - 2) fonksiyonunun ters fonksiyonunu bulunuz.',
              cozum: 'y = sqrt(x - 2) eşitliğinde her iki yanın karesi alınırsa y^2 = x - 2 ve x = y^2 + 2 elde edilir. Dolayısıyla f^(-1)(x) = x^2 + 2 (x >= 0) olur.',
            },
          ],
        },
        {
          id: 'g10-mat-u4-t2',
          unitId: 'g10-mat-u4',
          title: 'Karesel, Karekök ve Rasyonel Denklem ve Eşitsizlikler',
          kazanimlar: [
            'MAT.10.4.3: İkinci dereceden bir bilinmeyenli denklemleri çarpanlara ayırma ve diskriminant yöntemiyle çözer.',
            'MAT.10.4.4: Rasyonel ve karesel eşitsizliklerin çözüm kümesini işaret tablosu ile belirler.',
          ],
          ozet:
            'ax^2 + bx + c = 0 denkleminin gerçek kök sayısı diskriminant D = b^2 - 4ac işaretine bağlıdır. Rasyonel eşitsizliklerde paydayı sıfır yapan değerler çözüm kümesine alınmaz.',
          konuAnlatimi:
            'İkinci dereceden ax^2 + bx + c = 0 (a != 0) denkleminde D = b^2 - 4ac > 0 ise iki farklı gerçek kök, D = 0 ise çakışık tek gerçek kök vardır; D < 0 ise gerçek kök yoktur. Kökler toplamı x1 + x2 = -b/a, kökler çarpımı x1 * x2 = c/a olur.\n\nKarekök içeren denklemlerde her iki yanın karesini aldıktan sonra bulunan kökler mutlaka başlangıç denkleminde kontrol edilmelidir; kare alma işlemi yalancı kök üretebilir. Rasyonel eşitsizliklerde içler dışlar çarpımı yapılmaz; tüm terimler bir tarafa toplanıp ortak paydada yazılır ve pay ile paydanın kökleri işaret tablosuna yerleştirilir.',
          anahtarKavramlar: [
            { term: 'Diskriminant (Delta)', definition: 'ax^2 + bx + c = 0 denkleminde köklerin varlığını belirleyen b^2 - 4ac ifadesi.' },
            { term: 'İşaret Tablosu', definition: 'Çarpanların köklerine göre ifadenin pozitif ve negatif olduğu aralıkları gösteren tablo.' },
          ],
          ornekler: [
            {
              soru: '(x - 3) / (x + 2) <= 0 eşitsizliğinin çözüm kümesini bulunuz.',
              cozum: 'Payın kökü x = 3, paydanın kökü x = -2 dir. Baş katsayıların oranı pozitif olduğundan x > 3 için (+), -2 < x < 3 için (-), x < -2 için (+) olur. Payda sıfır olamayacağından çözüm kümesi (-2, 3] aralığıdır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-mat-u5',
      title: 'Sayma, Algoritma ve Bilişim',
      order: 5,
      topics: [
        {
          id: 'g10-mat-u5-t1',
          unitId: 'g10-mat-u5',
          title: 'Sayma Stratejileri, Permütasyon ve Kombinasyon',
          kazanimlar: [
            'MAT.10.5.1: Toplama ve çarpma yoluyla sayma ilkelerini kullanarak sonlu durumları sayar.',
            'MAT.10.5.2: Sıralama (permütasyon) ile seçme (kombinasyon) arasındaki farkı ayırt ederek problem çözer.',
          ],
          ozet:
            'Ayrık seçimlerde sayılar toplanır, ardışık aşamalı seçimlerde çarpılır. Sıralama önemliyse permütasyon P(n, r), yalnızca grup seçiliyorsa kombinasyon C(n, r) kullanılır.',
          konuAnlatimi:
            'Bir iş m farklı yoldan, bundan bağımsız başka bir iş n farklı yoldan yapılabiliyorsa iki iş birlikte m * n farklı biçimde yapılır. İki işlem aynı anda gerçekleşmeyen alternatiflerse toplam m + n seçenek oluşur.\n\nn farklı elemandan r tanesinin sıralı dizilişi P(n, r) = n! / (n - r)! formülüyle hesaplanır. Sıralamanın önemsiz olduğu r elemanlı alt küme sayısı ise kombinasyondur ve C(n, r) = n! / (r! * (n - r)!) ile bulunur. Tekrarlı permütasyonda özdeş nesnelerin kendi aralarındaki yer değişimleri bölünerek çıkarılır.',
          anahtarKavramlar: [
            { term: 'Permütasyon', definition: 'Elemanların belirli bir sıra gözetilerek dizilmesi.' },
            { term: 'Kombinasyon', definition: 'Sıra gözetmeden bir kümeden alt grup seçilmesi.' },
            { term: 'Faktöriyel (n!)', definition: '1 den n ye kadar olan pozitif tam sayıların çarpımı; 0! = 1 kabul edilir.' },
          ],
          ornekler: [
            {
              soru: '5 kız ve 4 erkek öğrenci arasından 2 kız ve 1 erkekten oluşan kaç farklı ekip seçilebilir?',
              cozum: 'Kız seçimi C(5, 2) = 10, erkek seçimi C(4, 1) = 4 türlüdür. Çarpma kuralıyla 10 * 4 = 40 farklı ekip oluşturulur.',
            },
          ],
        },
        {
          id: 'g10-mat-u5-t2',
          unitId: 'g10-mat-u5',
          title: 'Algoritmik Dil, Akış Şemaları ve Sözde Kod',
          kazanimlar: [
            'MAT.10.5.3: Matematiksel bir problemin çözüm adımlarını akış şeması ve sözde kod ile ifade eder.',
          ],
          ozet:
            'Algoritma bir problemin sonlu, açık ve sıralı çözüm adımlarıdır. Koşul dallanmaları ve döngüler tekrarlı hesaplamaları otomatikleştirir.',
          konuAnlatimi:
            'Bir algoritmanın girdi, işlem adımları, sonlanma koşulu ve çıktı bileşenleri açık olmalıdır. Akış şemalarında başlangıç ve bitiş elips, girdi ve çıktı paralelkenar, işlem dikdörtgen, karar (koşul) ise eşkenar dörtgen ile gösterilir.\n\nÖrneğin iki sayının EBOB değerini bulan Öklid algoritması, b sıfır olmadığı sürece (a, b) ikilisini (b, a mod b) ile günceller ve b = 0 olduğunda a değerini çıktı olarak verir. Döngü değişkeninin her adımda sonlanma koşuluna yaklaşması sonsuz döngüyü önler.',
          anahtarKavramlar: [
            { term: 'Algoritma', definition: 'Belirli bir problemi çözmek için sonlu adımda tamamlanan açık yönergeler dizisi.' },
            { term: 'Sözde Kod (Pseudocode)', definition: 'Programlama diline bağlı kalmadan algoritma mantığını düz dille yazma biçimi.' },
          ],
          ornekler: [
            {
              soru: 'S = 0, i = 1 başlangıç değerleriyle "i <= 5 olduğu sürece S = S + 2*i ve i = i + 1" döngüsünün çıktısı S kaçtır?',
              cozum: 'i = 1, 2, 3, 4, 5 değerleri için 2*i terimleri 2 + 4 + 6 + 8 + 10 = 30 olur. Döngü i = 6 olunca biter ve S = 30 verir.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-mat-u6',
      title: 'Analitik İnceleme',
      order: 6,
      topics: [
        {
          id: 'g10-mat-u6-t1',
          unitId: 'g10-mat-u6',
          title: 'Noktanın ve Doğrunun Analitik İncelenmesi',
          kazanimlar: [
            'MAT.10.6.1: İki nokta arasındaki uzaklığı ve bir doğru parçasını belli oranda bölen noktanın koordinatlarını hesaplar.',
            'MAT.10.6.2: Doğrunun eğimini, denklemini ve iki doğrunun birbirine göre durumunu analiz eder.',
          ],
          ozet:
            'Koordinat düzleminde iki nokta arası uzaklık Pisagor teoreminden türetilir. Paralel doğruların eğimleri eşit, dik doğruların eğimleri çarpımı -1 dir.',
          konuAnlatimi:
            'A(x1, y1) ve B(x2, y2) noktaları arasındaki uzaklık |AB| = sqrt((x2 - x1)^2 + (y2 - y1)^2) formülüyle hesaplanır. AB doğru parçasının orta noktası M((x1 + x2)/2, (y1 + y2)/2) olur.\n\nBir doğrunun x ekseniyle pozitif yönde yaptığı açının tanjantı eğimi (m) verir. İki noktadan geçen doğrunun eğimi m = (y2 - y1) / (x2 - x1) dir. Eğimi m olan ve A(x1, y1) noktasından geçen doğrunun denklemi y - y1 = m(x - x1) biçiminde yazılır.\n\nİki doğru birbirine paralelse m1 = m2, birbirine dikse (eksenlere paralel olmamak koşuluyla) m1 * m2 = -1 eşitliği sağlanır. Bir P(x0, y0) noktasının ax + by + c = 0 doğrusuna uzaklığı |a*x0 + b*y0 + c| / sqrt(a^2 + b^2) formülüyle bulunur.',
          anahtarKavramlar: [
            { term: 'Eğim (m)', definition: 'Doğrunun x ekseni ile pozitif yönde yaptığı eğim açısının tanjantı.' },
            { term: 'Dik Doğrular', definition: 'Eğimleri çarpımı -1 olan veya biri yatay diğeri dikey konumlanan doğrular.' },
          ],
          ornekler: [
            {
              soru: 'A(1, -2) ve B(4, 4) noktalarından geçen doğrunun denklemini yazınız.',
              cozum: 'Eğim m = (4 - (-2)) / (4 - 1) = 6 / 3 = 2 dir. A(1, -2) kullanılarak y - (-2) = 2(x - 1) -> y = 2x - 4 elde edilir.',
            },
          ],
          svgDiagramId: 'g10-analytic-line',
        },
      ],
    },
    {
      id: 'g10-mat-u7',
      title: 'Veriden Olasılığa',
      order: 7,
      topics: [
        {
          id: 'g10-mat-u7-t1',
          unitId: 'g10-mat-u7',
          title: 'Koşullu Olasılık ve Bağımsız Olaylar',
          kazanimlar: [
            'MAT.10.7.1: Koşullu olasılık kavramını açıklar ve P(A | B) = P(A kesisim B) / P(B) bağıntısıyla hesaplar.',
            'MAT.10.7.2: Bağımsız ve bağımlı olayları ayırt ederek bileşik olasılık problemlerini çözer.',
          ],
          ozet:
            'B olayının gerçekleştiği bilindiğinde örnek uzay B kümesine daralır. İki olay bağımsızsa birinin gerçekleşmesi diğerinin olasılığını değiştirmez.',
          konuAnlatimi:
            'P(B) > 0 olmak üzere B olayının gerçekleştiği bilindiğinde A olayının gerçekleşme olasılığı P(A | B) = P(A ∩ B) / P(B) formülüyle hesaplanır. Bu işlem, toplam örnek uzay yerine yalnızca B olayına ait çıktıları yeni örnek uzay kabul etmek demektir.\n\nİki olayın bağımsız olması P(A ∩ B) = P(A) * P(B) eşitliğinin sağlanmasıyla anlaşılır. Bir torbadan çekilen top geri konuluyorsa çekilişler bağımsızdır; geri konulmuyorsa ikinci çekiliş ilkine bağlı olur. Ağaç diyagramı çizmek çok aşamalı koşullu olasılık sorularında hata payını düşürür.',
          anahtarKavramlar: [
            { term: 'Koşullu Olasılık', definition: 'Bir olayın gerçekleştiği bilgisinin verilmesi altında başka bir olayın gerçekleşme olasılığı.' },
            { term: 'Bağımsız Olaylar', definition: 'P(A ∩ B) = P(A) * P(B) eşitliğini sağlayan, birbirinin olasılığını etkilemeyen olaylar.' },
          ],
          ornekler: [
            {
              soru: 'Bir zar atıldığında üst yüze gelen sayının çift olduğu biliniyor. Bu sayının 4 ten büyük olma olasılığı kaçtır?',
              cozum: 'Koşul uzayı B = {2, 4, 6} olup 3 elemanlıdır. Bu kümede 4 ten büyük tek eleman 6 dır. Olasılık 1/3 olur.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'g10-mat-q1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u1',
      topicId: 'g10-mat-u1-t1',
      kazanimCode: 'MAT.10.1.1',
      difficulty: 'kazanim',
      stem: 'Şekildeki ABC dik üçgeninde m(B) = 90 derece, |AB| = 8 cm ve |BC| = 15 cm dir. Buna göre sin(A) + cos(A) toplamı kaçtır?',
      svgDiagram: `<svg viewBox="0 0 260 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ABC dik üçgeni"><polygon points="40,140 210,140 210,30" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="196,140 196,126 210,126" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="26" y="146" font-size="14" fill="currentColor">A</text><text x="216" y="146" font-size="14" fill="currentColor">B</text><text x="214" y="24" font-size="14" fill="currentColor">C</text><text x="115" y="158" font-size="13" fill="currentColor">8 cm</text><text x="218" y="90" font-size="13" fill="currentColor">15 cm</text></svg>`,
      options: [
        { key: 'A', text: '17/23' },
        { key: 'B', text: '23/17' },
        { key: 'C', text: '23/15' },
        { key: 'D', text: '15/8' },
        { key: 'E', text: '7/17' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Pisagor teoreminden |AC|^2 = 8^2 + 15^2 = 64 + 225 = 289, buradan |AC| = 17 cm bulunur.',
        'A açısının karşısındaki dik kenar |BC| = 15 cm olduğundan sin(A) = 15/17 dir.',
        'A açısına komşu dik kenar |AB| = 8 cm olduğundan cos(A) = 8/17 dir.',
        'sin(A) + cos(A) = 15/17 + 8/17 = 23/17 elde edilir.',
      ],
      hint: '8-15-17 özel dik üçgenini kullanarak hipotenüsü belirleyin.',
      tags: ['trigonometri', 'dik-ucgen'],
      source: 'core',
    },
    {
      id: 'g10-mat-q2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u3',
      topicId: 'g10-mat-u3-t1',
      kazanimCode: 'MAT.10.3.1',
      difficulty: 'kazanim',
      stem: '360 doğal sayısının pozitif tam sayı bölenlerinin sayısı kaçtır?',
      options: [
        { key: 'A', text: '18' },
        { key: 'B', text: '20' },
        { key: 'C', text: '24' },
        { key: 'D', text: '28' },
        { key: 'E', text: '32' },
      ],
      correctKey: 'C',
      solutionSteps: [
        '360 sayısı asal çarpanlarına 360 = 2^3 * 3^2 * 5^1 biçiminde ayrılır.',
        'Pozitif tam bölen sayısı asal üslerin birer fazlasının çarpımıdır.',
        '(3 + 1) * (2 + 1) * (1 + 1) = 4 * 3 * 2 = 24 bulunur.',
      ],
      hint: 'Sayıyı 2, 3 ve 5 tabanındaki üslü ifadelerin çarpımı şeklinde yazın.',
      tags: ['sayilar', 'asal-carpanlar'],
      source: 'core',
    },
    {
      id: 'g10-mat-q3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u4',
      topicId: 'g10-mat-u4-t1',
      kazanimCode: 'MAT.10.4.2',
      difficulty: 'standart',
      stem: 'f: R - {1} -> R - {3} biçiminde tanımlı f(x) = (3x - 2) / (x - 1) fonksiyonu için f^(-1)(4) değeri kaçtır?',
      options: [
        { key: 'A', text: '1/2' },
        { key: 'B', text: '2' },
        { key: 'C', text: '3' },
        { key: 'D', text: '4' },
        { key: 'E', text: '10/3' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'f^(-1)(4) = k olması f(k) = 4 anlamına gelir.',
        '(3k - 2) / (k - 1) = 4 denkleminden 3k - 2 = 4k - 4 bulunur.',
        'Buradan k = 2 elde edilir.',
      ],
      hint: 'Ters fonksiyonu ayrıca yazmak yerine f(k) = 4 denklemini çözebilirsiniz.',
      tags: ['fonksiyonlar', 'ters-fonksiyon'],
      source: 'core',
    },
    {
      id: 'g10-mat-q4',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u6',
      topicId: 'g10-mat-u6-t1',
      kazanimCode: 'MAT.10.6.2',
      difficulty: 'standart',
      stem: 'Analitik düzlemde A(-2, 1) ve B(4, 5) noktalarını birleştiren AB doğru parçasının orta dikme doğrusunun denklemi aşağıdakilerden hangisidir?',
      svgDiagram: `<svg viewBox="0 0 260 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Koordinat düzleminde A ve B noktaları"><line x1="20" y1="140" x2="240" y2="140" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="15" x2="100" y2="165" stroke="currentColor" stroke-width="1.2"/><line x1="60" y1="120" x2="180" y2="40" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="120" r="3.5" fill="currentColor"/><circle cx="180" cy="40" r="3.5" fill="currentColor"/><circle cx="120" cy="80" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><text x="30" y="114" font-size="12" fill="currentColor">A(-2,1)</text><text x="184" y="38" font-size="12" fill="currentColor">B(4,5)</text><text x="128" y="88" font-size="12" fill="currentColor">M</text></svg>`,
      options: [
        { key: 'A', text: '2x - 3y + 7 = 0' },
        { key: 'B', text: '3x + 2y - 9 = 0' },
        { key: 'C', text: '3x - 2y + 3 = 0' },
        { key: 'D', text: '2x + 3y - 11 = 0' },
        { key: 'E', text: '3x + 2y + 9 = 0' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'AB doğru parçasının orta noktası M((-2 + 4)/2, (1 + 5)/2) = M(1, 3) bulunur.',
        'AB doğrusunun eğimi m_AB = (5 - 1) / (4 - (-2)) = 4/6 = 2/3 tür.',
        'Orta dikme doğrusu AB ye dik olduğundan eğimi m = -3/2 olur.',
        'M(1, 3) noktasından geçen doğru denklemi y - 3 = (-3/2)(x - 1) -> 2y - 6 = -3x + 3 -> 3x + 2y - 9 = 0 bulunur.',
      ],
      hint: 'Önce orta nokta M yi, sonra AB nin eğimine dik olan eğimi bulun.',
      tags: ['analitik-geometri', 'dogru-denklemi'],
      source: 'core',
    },
    {
      id: 'g10-mat-q5',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u2',
      topicId: 'g10-mat-u2-t1',
      kazanimCode: 'MAT.10.2.2',
      difficulty: 'yeni_nesil',
      stem: 'Bir Anadolu lisesinde 9. ve 10. sınıflardan 100 er öğrenciye Robotik veya Tiyatro kulübü tercihi sorulmuştur. 9. sınıflardan 48 öğrenci Robotik, 52 öğrenci Tiyatro; 10. sınıflardan 72 öğrenci Robotik, 28 öğrenci Tiyatro seçmiştir. Robotik kulübünü seçen öğrenciler arasında 10. sınıf öğrencilerinin koşullu göreli sıklığı yüzde kaçtır?',
      options: [
        { key: 'A', text: '%36' },
        { key: 'B', text: '%40' },
        { key: 'C', text: '%52' },
        { key: 'D', text: '%60' },
        { key: 'E', text: '%72' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Robotik kulübünü seçen toplam öğrenci sayısı 48 + 72 = 120 dir.',
        'Bu gruptaki 10. sınıf öğrenci sayısı 72 dir.',
        'Koşullu göreli sıklık 72 / 120 = 3/5 = 0,60 yani %60 olarak hesaplanır.',
      ],
      hint: 'Paydaya tüm 200 öğrenciyi değil, yalnızca Robotik seçenlerin toplamını yazın.',
      tags: ['istatistik', 'iki-yonlu-tablo'],
      source: 'core',
    },
    {
      id: 'g10-mat-q6',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u5',
      topicId: 'g10-mat-u5-t1',
      kazanimCode: 'MAT.10.5.1',
      difficulty: 'yeni_nesil',
      stem: 'Bir okul kütüphanesi kitap takip etiketlerini 5 karakterli oluşturmaktadır. İlk iki karakter {A, B, C, D} kümesinden birbirinden farklı iki harf, son üç karakter ise {1, 2, 3, 4, 5} kümesinden birbirinden farklı üç rakamdır. Bu kurala uygun kaç farklı etiket üretilebilir?',
      options: [
        { key: 'A', text: '360' },
        { key: 'B', text: '480' },
        { key: 'C', text: '720' },
        { key: 'D', text: '960' },
        { key: 'E', text: '1200' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'İlk iki harf birbirinden farklı seçileceğinden P(4, 2) = 4 * 3 = 12 seçenek vardır.',
        'Son üç rakam birbirinden farklı seçileceğinden P(5, 3) = 5 * 4 * 3 = 60 seçenek vardır.',
        'Çarpma yoluyla sayma kuralından 12 * 60 = 720 farklı etiket üretilir.',
      ],
      hint: 'Harf diziliş sayısı ile rakam diziliş sayısını çarpın.',
      tags: ['sayma', 'permutasyon'],
      source: 'core',
    },
    {
      id: 'g10-mat-q7',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u1',
      topicId: 'g10-mat-u1-t2',
      kazanimCode: 'MAT.10.1.3',
      difficulty: 'derece',
      stem: 'Şekildeki ABC üçgeninde |AB| = 6 cm, |AC| = 10 cm, m(BAC) = 60 derece ve [AD] iç açıortaydır. Buna göre |AD| uzunluğu kaç cm dir?',
      svgDiagram: `<svg viewBox="0 0 260 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="İç açıortaylı ABC üçgeni"><polygon points="110,25 35,145 225,145" fill="none" stroke="currentColor" stroke-width="2"/><line x1="110" y1="25" x2="102" y2="145" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/><text x="106" y="18" font-size="14" fill="currentColor">A</text><text x="20" y="152" font-size="14" fill="currentColor">B</text><text x="230" y="152" font-size="14" fill="currentColor">C</text><text x="98" y="162" font-size="14" fill="currentColor">D</text><text x="52" y="84" font-size="12" fill="currentColor">6</text><text x="176" y="84" font-size="12" fill="currentColor">10</text><text x="86" y="56" font-size="11" fill="currentColor">30°</text><text x="115" y="56" font-size="11" fill="currentColor">30°</text></svg>`,
      options: [
        { key: 'A', text: '15*sqrt(3) / 8' },
        { key: 'B', text: '15*sqrt(3) / 4' },
        { key: 'C', text: '15 / 4' },
        { key: 'D', text: '5*sqrt(3) / 2' },
        { key: 'E', text: '4*sqrt(3)' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '[AD] açıortayı A açısını 30 ar derecelik iki açıya ayırır.',
        'A(ABC) = A(ABD) + A(ACD) eşitliğini sinüs alan formülüyle yazalım.',
        '(1/2)*6*10*sin(60) = (1/2)*6*|AD|*sin(30) + (1/2)*10*|AD|*sin(30).',
        '30*(sqrt(3)/2) = (3 + 5)*|AD|*(1/2) -> 15*sqrt(3) = 4*|AD| -> |AD| = 15*sqrt(3) / 4 bulunur.',
      ],
      hint: 'ABC üçgeninin alanını ABD ve ACD üçgenlerinin alanları toplamına eşitleyin.',
      tags: ['sinus-alan', 'aciortay', 'derece'],
      source: 'core',
    },
    {
      id: 'g10-mat-q8',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u7',
      topicId: 'g10-mat-u7-t1',
      kazanimCode: 'MAT.10.7.1',
      difficulty: 'derece',
      stem: 'Bir elektronik atölyesinde üretilen kartların %60 ı A makinesinde, %40 ı B makinesinde üretilmektedir. A makinesinin hatalı üretim oranı %2, B makinesinin hatalı üretim oranı %5 tir. Rastgele seçilen bir kartın hatalı olduğu bilindiğine göre bu kartın B makinesinde üretilmiş olma olasılığı kaçtır?',
      options: [
        { key: 'A', text: '3/8' },
        { key: 'B', text: '1/2' },
        { key: 'C', text: '5/8' },
        { key: 'D', text: '5/7' },
        { key: 'E', text: '2/5' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Hatalı kart seçilme olasılığı P(H) = 0,60 * 0,02 + 0,40 * 0,05 = 0,012 + 0,020 = 0,032 dir.',
        'Kartın hem B makinesinden hem de hatalı olma olasılığı P(B ∩ H) = 0,40 * 0,05 = 0,020 dir.',
        'Koşullu olasılık P(B | H) = P(B ∩ H) / P(H) = 0,020 / 0,032 = 20 / 32 = 5/8 bulunur.',
      ],
      hint: 'Önce toplam hatalı üretim olasılığını, sonra B den gelen hatalı payını hesaplayın.',
      tags: ['kosullu-olasilik', 'bayes', 'derece'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'g10-mat-oe1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u4',
      topicId: 'g10-mat-u4-t2',
      kazanimCode: 'MAT.10.4.4',
      prompt: '(x^2 - 4x - 5) / (x - 2) >= 0 eşitsizliğinin gerçek sayılardaki çözüm kümesini işaret tablosu oluşturarak adım adım bulunuz.',
      maxPoints: 15,
      rubric: [
        { step: 'Payın çarpanlara ayrılıp köklerinin x = -1 ve x = 5 olarak bulunması', points: 4 },
        { step: 'Paydanın kökü x = 2 nin belirlenmesi ve çözüm kümesine dahil edilmeyeceğinin belirtilmesi', points: 3 },
        { step: 'Doğru işaret tablosunun çizilmesi (-, +, -, + sıralaması)', points: 5 },
        { step: 'Çözüm kümesinin [-1, 2) U [5, sonsuz) şeklinde yazılması', points: 3 },
      ],
      modelAnswer:
        'Pay çarpanlarına ayrıldığında (x - 5)(x + 1) = 0 denkleminden kökler x = -1 ve x = 5 bulunur. Paydanın kökü x = 2 dir ve ifadeyi tanımsız yaptığı için çözüm kümesine alınmaz. Kökler küçükten büyüğe -1, 2, 5 şeklinde sıralanır. Baş katsayılar pozitif olduğundan en sağ aralıkta (+) ile başlanır: (-sonsuz, -1) için (-), (-1, 2) için (+), (2, 5) için (-), (5, +sonsuz) için (+) olur. İfadenin sıfır veya pozitif olduğu aralık [-1, 2) U [5, +sonsuz) kümesidir.',
    },
    {
      id: 'g10-mat-oe2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u6',
      topicId: 'g10-mat-u6-t1',
      kazanimCode: 'MAT.10.6.1',
      prompt: 'Köşeleri A(1, 2), B(5, 4) ve C(3, 8) olan ABC üçgeninin BC kenarına ait kenarortay uzunluğunu ve G ağırlık merkezinin koordinatlarını hesaplayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'BC kenarının orta noktası D(4, 6) koordinatlarının bulunması', points: 3 },
        { step: 'İki nokta arası uzaklık formülü ile |AD| = 5 birim hesaplanması', points: 4 },
        { step: 'Ağırlık merkezi G((1+5+3)/3, (2+4+8)/3) = G(3, 14/3) koordinatlarının bulunması', points: 3 },
      ],
      modelAnswer:
        'BC kenarının orta noktası D((5 + 3)/2, (4 + 8)/2) = D(4, 6) olur. Kenarortay uzunluğu |AD| = sqrt((4 - 1)^2 + (6 - 2)^2) = sqrt(9 + 16) = 5 birimdir. Üçgenin ağırlık merkezi köşe koordinatlarının aritmetik ortalaması olduğundan G((1 + 5 + 3)/3, (2 + 4 + 8)/3) = G(3, 14/3) bulunur.',
    },
    {
      id: 'g10-mat-oe3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u3',
      topicId: 'g10-mat-u3-t2',
      kazanimCode: 'MAT.10.3.4',
      prompt: 'Boyutları 42 m ve 56 m olan dikdörtgen biçimindeki bir okul bahçesinin çevresine, köşelere de gelmek koşuluyla eşit ve en büyük aralıklarla aydınlatma direği dikilecektir. İki direk arası mesafeyi ve toplam direk sayısını bulunuz.',
      maxPoints: 10,
      rubric: [
        { step: 'En büyük eşit aralığın EBOB(42, 56) olarak modellenmesi', points: 3 },
        { step: 'EBOB(42, 56) = 14 m değerinin doğru hesaplanması', points: 3 },
        { step: 'Çevre / 14 = 196 / 14 = 14 direk sonucunun bulunması', points: 4 },
      ],
      modelAnswer:
        'Direkler eşit ve en büyük aralıkla dikileceğinden aralık mesafesi 42 ile 56 nın en büyük ortak bölenidir. 42 = 2 * 3 * 7 ve 56 = 2^3 * 7 olduğundan EBOB(42, 56) = 2 * 7 = 14 m olur. Bahçenin çevresi 2*(42 + 56) = 196 m dir. Kapalı çokgende direk sayısı çevre uzunluğunun aralığa bölümüne eşit olduğundan 196 / 14 = 14 direk gerekir.',
    },
  ],
  flashcards: [
    {
      id: 'g10-mat-fc1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u1',
      topicId: 'g10-mat-u1-t1',
      front: 'sin^2(x) + cos^2(x) toplamı hangi değere eşittir?',
      back: '1 (Pisagor teoreminin hipotenüs karesine bölünmesinden elde edilir).',
      hint: 'a^2 + b^2 = c^2 eşitliğini c^2 ye böl.',
      tags: ['trigonometri', 'ozdeslik'],
    },
    {
      id: 'g10-mat-fc2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u1',
      topicId: 'g10-mat-u1-t2',
      front: 'Kosinüs teoremi bir ABC üçgeninde a kenarı için nasıl yazılır?',
      back: 'a^2 = b^2 + c^2 - 2*b*c*cos(A)',
      hint: 'A = 90 derece olduğunda Pisagor bağıntısına indirgenir.',
      tags: ['trigonometri', 'kosinus-teoremi'],
    },
    {
      id: 'g10-mat-fc3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u3',
      topicId: 'g10-mat-u3-t1',
      front: 'n = p^a * q^b * r^c asal çarpan ayrımında pozitif bölen sayısı nasıl bulunur?',
      back: '(a + 1) * (b + 1) * (c + 1)',
      hint: 'Her asal çarpanın üssünü 1 artırıp çarp.',
      tags: ['sayilar', 'bolen-sayisi'],
    },
    {
      id: 'g10-mat-fc4',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u3',
      topicId: 'g10-mat-u3-t2',
      front: 'İki pozitif tam sayı a ve b için EBOB(a, b) * EKOK(a, b) çarpımı neye eşittir?',
      back: 'a * b (iki sayının kendi çarpımına eşittir).',
      hint: 'Aralarında asal sayılarda EBOB = 1, EKOK = a * b olur.',
      tags: ['ebob-ekok'],
    },
    {
      id: 'g10-mat-fc5',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u4',
      topicId: 'g10-mat-u4-t1',
      front: 'f(x) = (ax + b) / (cx + d) rasyonel fonksiyonunun tersi pratik olarak nasıl yazılır?',
      back: 'f^(-1)(x) = (-dx + b) / (cx - a) (a ile d hem yer hem işaret değiştirir).',
      hint: 'Paydaki x katsayısı ile paydadaki sabit terime bak.',
      tags: ['fonksiyonlar', 'ters-fonksiyon'],
    },
    {
      id: 'g10-mat-fc6',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u5',
      topicId: 'g10-mat-u5-t1',
      front: 'Permütasyon P(n, r) ile kombinasyon C(n, r) arasındaki fark nedir?',
      back: 'Permütasyonda diziliş sırası önemlidir; kombinasyonda yalnızca seçim yapılır, sıra önemsizdir. P(n, r) = r! * C(n, r).',
      hint: 'Ekip seçmek kombinasyon, koltuklara oturtmak permütasyondur.',
      tags: ['sayma', 'permutasyon', 'kombinasyon'],
    },
    {
      id: 'g10-mat-fc7',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u6',
      topicId: 'g10-mat-u6-t1',
      front: 'Eksenlere paralel olmayan iki doğrunun birbirine dik olma koşulu nedir?',
      back: 'Eğimlerinin çarpımı -1 olmalıdır: m1 * m2 = -1.',
      hint: 'Paralel doğrularda eğimler eşittir; dik doğrularda ters işaretli çarpmaya göre tersi alınır.',
      tags: ['analitik-geometri', 'egim'],
    },
    {
      id: 'g10-mat-fc8',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g10-mat-u7',
      topicId: 'g10-mat-u7-t1',
      front: 'Koşullu olasılık P(A | B) formülü nedir?',
      back: 'P(A | B) = P(A ∩ B) / P(B), burada P(B) > 0 olmalıdır.',
      hint: 'Bilinen olay B yeni örnek uzay olur ve paydaya yazılır.',
      tags: ['olasilik', 'kosullu-olasilik'],
    },
  ],
};
