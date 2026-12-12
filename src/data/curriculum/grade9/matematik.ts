import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade9Matematik: SubjectCurriculum = {
  id: 'matematik',
  name: 'Matematik',
  grade: 9,
  curriculumVersion: 'maarif_2024',
  track: 'ortak',
  description:
    '9. sınıf Türkiye Yüzyılı Maarif Modeli Matematik programı; gerçek sayılar, doğrusal fonksiyonlar, algoritma, üçgen geometrisi, dönüşümler, istatistik ve olasılık konularını kapsar.',
  units: [
    {
      id: 'g9-mat-u1',
      title: '1. Tema: Sayılar',
      order: 1,
      topics: [
        {
          id: 'g9-mat-u1-t1',
          unitId: 'g9-mat-u1',
          title: 'Gerçek Sayıların Üslü ve Köklü Gösterimleri',
          kazanimlar: [
            'MAT.9.1.1. Gerçek sayıların üslü ve köklü gösterimleri ile yapılan işlemlere dair muhakeme yapabilme',
          ],
          ozet:
            'Pozitif bir gerçek sayının rasyonel üssü köklü ifadeye karşılık gelir. Üslü ve köklü işlemlerde tabanları eşitlemek, kökten dışarı çıkarılabilir çarpanları ayırmak ve paydada kök bırakmamak işlemi hızlandırır.',
          konuAnlatimi:
            'Gerçek sayılar kümesi, rasyonel sayılar ile irrasyonel sayıların birleşiminden oluşur. Tam sayı olmayan bir kuvvetle karşılaştığımızda ifadeyi kök biçimine çevirebiliriz: a > 0 ve n >= 2 tam sayı olmak üzere a^(m/n) = n. dereceden kök(a^m) eşitliği geçerlidir. Çift dereceli köklerde kök içi negatif olamaz ve kök dışına çıkan ifade mutlak değerle yazılır; yani karekök(x^2) = |x| olur. Tek dereceli köklerde ise işaret korunur.\n\nÜslü ifadelerde çarpma yaparken tabanlar aynıysa üsler toplanır, üsler aynıysa tabanlar çarpılır. Köklü ifadelerde toplama veya çıkarma yapabilmek için hem kök derecesi hem de kök içi aynı olmalıdır. Örneğin kök(12) + kök(27) ifadesini doğrudan toplayamayız; ancak 2kök(3) + 3kök(3) biçiminde yazdığımızda sonuç 5kök(3) olarak bulunur. Paydada köklü ifade kaldığında eşlenik ile genişletme yapılır. İki terimli paydalarda a - kök(b) ifadesinin eşleniği a + kök(b) olur ve iki kare farkı kullanılarak payda rasyonel hale getirilir.',
          anahtarKavramlar: [
            { term: 'Gerçek Sayı', definition: 'Rasyonel ve irrasyonel sayıların birleşim kümesinin her bir elemanı.' },
            { term: 'Rasyonel Üs', definition: 'Pozitif tabanlı üslü bir ifadede üssün m/n biçiminde yazılmasıyla elde edilen köklü gösterim.' },
            { term: 'Eşlenik', definition: 'Köklü bir ifadeyi çarptığında kökten kurtaran ve rasyonel sonuç veren ifade.' },
          ],
          ornekler: [
            {
              soru: 'kök(50) - kök(18) + kök(8) işleminin sonucu kaçtır?',
              cozum: 'Her kökü tam kare çarpanlarına ayıralım: kök(50) = 5kök(2), kök(18) = 3kök(2), kök(8) = 2kök(2). Katsayıları işleme alırsak (5 - 3 + 2)kök(2) = 4kök(2) bulunur.',
            },
            {
              soru: 'x < 0 olmak üzere kök(x^2) + küpkök(x^3) ifadesini sadeleştiriniz.',
              cozum: 'Çift dereceli kökten |x|, tek dereceli kökten x çıkar. x negatif olduğundan |x| = -x olur. Toplam: -x + x = 0.',
            },
          ],
        },
        {
          id: 'g9-mat-u1-t2',
          unitId: 'g9-mat-u1',
          title: 'Gerçek Sayı Aralıkları, Küme İşlemleri ve Özdeşlikler',
          kazanimlar: [
            'MAT.9.1.2. Gerçek sayı aralıklarının gösteriminde ve aralıklarla ilgili işlemlerde küme sembol ve işlemlerinden yararlanabilme',
            'MAT.9.1.3. Farklı sayı kümelerinin özellikleriyle gerçek sayıların işlem özellikleri arasındaki ilişkileri belirleyebilme',
            'MAT.9.1.4. Gerçek sayıların işlem özelliklerini kullanarak iki kare farkı ve tam kare özdeşliklerini oluşturabilme',
          ],
          ozet:
            'Sayı doğrusu üzerindeki kesintisiz parçalar açık, kapalı veya yarı açık aralık olarak gösterilir. İki kare farkı (a^2 - b^2) ve tam kare (a +- b)^2 özdeşlikleri cebirsel sadeleştirmelerde sık kullanılır.',
          konuAnlatimi:
            'Sayı doğrusunda a < b olmak üzere uç noktalar dahilse [a, b] kapalı aralığı, dahil değilse (a, b) açık aralığı yazılır. Aralıkların kesişimi ortak bölgeyi, birleşimi ise iki aralığın kapsadığı tüm noktaları verir. Örneğin [-2, 5) ile (1, 8] aralıklarının kesişimi (1, 5), birleşimi ise [-2, 8] olur.\n\nGerçek sayılarda toplama ve çarpmanın değişme, birleşme ve dağılma özellikleri özdeşliklerin temelini oluşturur. Dağılma özelliğini kullanarak (a + b)^2 = a^2 + 2ab + b^2, (a - b)^2 = a^2 - 2ab + b^2 ve a^2 - b^2 = (a - b)(a + b) eşitliklerini elde ederiz. Bu özdeşlikler hem büyük sayılarla hızlı zihinsel hesaplama yaparken hem de rasyonel cebirsel kesirleri sadeleştirirken işimizi kolaylaştırır.',
          anahtarKavramlar: [
            { term: 'Kapalı Aralık', definition: 'Uç noktaların da kümeye dahil olduğu [a, b] biçimindeki gerçek sayı kümesi.' },
            { term: 'İki Kare Farkı', definition: 'a^2 - b^2 = (a - b)(a + b) cebirsel özdeşliği.' },
            { term: 'Tam Kare Özdeşliği', definition: '(a + b)^2 = a^2 + 2ab + b^2 veya (a - b)^2 = a^2 - 2ab + b^2 açılımı.' },
          ],
          ornekler: [
            {
              soru: 'A = [-3, 4) ve B = [0, 7] kümeleri için A kesişim B ve A fark B aralıklarını yazınız.',
              cozum: 'Ortak noktalar 0 dahil, 4 hariç olduğundan A kesişim B = [0, 4) olur. A kümesinde olup B kümesinde olmayan noktalar [-3, 0) aralığını verir.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-mat-u2',
      title: '2. Tema: Nicelikler ve Değişimler',
      order: 2,
      topics: [
        {
          id: 'g9-mat-u2-t1',
          unitId: 'g9-mat-u2',
          title: 'Doğrusal Fonksiyonlar ve Nitel Özellikleri',
          kazanimlar: [
            'MAT.9.2.1. Gerçek sayılarda tanımlı f(x) = x doğrusal referans fonksiyonunun nitel özelliklerini belirleyebilme',
            'MAT.9.2.2. Gerçek sayılarda tanımlı doğrusal fonksiyonlar ve mutlak değer fonksiyonlarının grafiklerini ve nitel özelliklerini yorumlayabilme',
          ],
          ozet:
            'f(x) = ax + b (a != 0) biçimindeki doğrusal fonksiyonun grafiği bir doğrudur. a değeri doğrunun eğimini ve artan ya da azalan oluşunu belirler; b değeri y eksenini kestiği noktayı verir.',
          konuAnlatimi:
            'Bir niceliğin başka bir niceliğe bağlı olarak sabit hızla değiştiği her durumda doğrusal fonksiyon ortaya çıkar. En basit doğrusal fonksiyon f(x) = x birim fonksiyonudur. Bu referans fonksiyonun grafiğini dikey eksende b birim öteleyip dikey eksende a katsayısıyla ölçeklediğimizde g(x) = ax + b fonksiyonunu elde ederiz.\n\nDoğrusal fonksiyonda a > 0 ise fonksiyon tüm gerçek sayılarda artandır, a < 0 ise azalandır. Fonksiyonun sıfırı, grafiğin x eksenini kestiği x = -b/a noktasıdır. f(x) = |x| mutlak değer fonksiyonu ise x >= 0 için y = x, x < 0 için y = -x doğrularının birleşiminden oluşan V biçimli bir grafiktir. En küçük değerini x = 0 noktasında alır ve y eksenine göre simetriktir.',
          anahtarKavramlar: [
            { term: 'Doğrusal Fonksiyon', definition: 'f(x) = ax + b (a != 0) kuralıyla verilen ve sabit değişim oranına sahip fonksiyon.' },
            { term: 'Fonksiyonun Sıfırı', definition: 'f(x) = 0 eşitliğini sağlayan x değeri; grafiğin x eksenini kestiği apsis.' },
            { term: 'Mutlak Değer Fonksiyonu', definition: 'Her gerçek sayıyı sıfıra olan uzaklığına eşleyen f(x) = |x| fonksiyonu.' },
          ],
          ornekler: [
            {
              soru: 'f(x) = -2x + 6 doğrusal fonksiyonunun eksenleri kestiği noktaları ve artanlık/azalanlık durumunu bulunuz.',
              cozum: 'x = 0 için f(0) = 6 olduğundan y eksenini (0, 6) noktasında keser. -2x + 6 = 0 denklemi x = 3 verir; x eksenini (3, 0) noktasında keser. Eğim -2 < 0 olduğundan fonksiyon azalandır.',
            },
          ],
        },
        {
          id: 'g9-mat-u2-t2',
          unitId: 'g9-mat-u2',
          title: 'Doğrusal Denklem ve Eşitsizlikler',
          kazanimlar: [
            'MAT.9.2.3. Doğrusal fonksiyonlarla ifade edilen denklem ve eşitsizlikleri içeren problemleri çözebilme',
          ],
          ozet:
            'Doğrusal denklemler iki doğrusal ifadenin eşitlendiği noktayı, eşitsizlikler ise bir doğrunun diğerinin üstünde veya altında kaldığı aralığı verir. Eşitsizlik negatif bir sayıyla çarpıldığında yön değiştirir.',
          konuAnlatimi:
            'ax + b = c biçimindeki denklemler tek bilinmeyenli doğrusal denklemlerdir ve çözüm kümesi x = (c - b)/a olur. İki farklı tarife, sabit ücret ile birim fiyat karşılaştırması veya hareket problemleri doğrusal denklem ve eşitsizliklerle kolayca modellenir.\n\nMutlak değerli denklemlerde |ax + b| = c (c >= 0) eşitliği ax + b = c veya ax + b = -c olarak iki ayrı duruma ayrılır. |ax + b| <= c eşitsizliği ise -c <= ax + b <= c çift eşitsizliğine dönüşür. |ax + b| >= c olduğunda ax + b >= c veya ax + b <= -c bölgeleri alınır.',
          anahtarKavramlar: [
            { term: 'Eşitsizlik Yönü', definition: 'İki tarafın negatif bir gerçek sayıyla çarpılması veya bölünmesi durumunda eşitsizlik işaretinin ters çevrilmesi kuralı.' },
            { term: 'Çözüm Kümesi', definition: 'Denklemi veya eşitsizliği doğru kılan tüm gerçek sayıların kümesi.' },
          ],
          ornekler: [
            {
              soru: '|2x - 4| <= 6 eşitsizliğinin çözüm kümesini bulunuz.',
              cozum: '-6 <= 2x - 4 <= 6 yazılır. Her tarafa 4 eklenirse -2 <= 2x <= 10 olur. Her taraf 2 ile bölünürse -1 <= x <= 5, yani [-1, 5] kapalı aralığı bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-mat-u3',
      title: '3. Tema: Algoritma ve Bilişim',
      order: 3,
      topics: [
        {
          id: 'g9-mat-u3-t1',
          unitId: 'g9-mat-u3',
          title: 'Algoritma Temelli Problemler, Mantık Bağlaçları ve Niceleyiciler',
          kazanimlar: [
            'MAT.9.3.1. Algoritma temelli problemlerin çözümünde akış şemalarını ve sözde kodu kullanabilme',
            'MAT.9.3.2. Mantık bağlaçları ve niceleyicilerin kullanıldığı önermelerin doğruluk değerlerini belirleyebilme',
          ],
          ozet:
            'Algoritma bir problemin sonlu, açık ve sıralı çözüm adımlarıdır. Mantık bağlaçları (ve, veya, ise, ancak ve ancak) karar yapılarında koşulların doğruluğunu belirler.',
          konuAnlatimi:
            'Bir problemi bilgisayara ya da bir başkasına hatasız yaptırmak için adımları belirsizlik bırakmadan sıralamak gerekir. Bu sıralı adımlar dizisine algoritma denir. Algoritmalar doğal dil, sözde kod (pseudocode) veya akış şeması ile gösterilebilir. Akış şemasında elips başla/bitir adımlarını, paralelkenar girdi/çıktıyı, dikdörtgen işlemi, eşkenar dörtgen ise karar (koşul) yapısını belirtir.\n\nKarar yapılarının temelinde önermeler mantığı bulunur. Doğru (1) ya da yanlış (0) kesin hüküm bildiren ifadelere önerme denir. "ve" (^ ) bağlacında sonuç yalnızca her iki önerme de 1 iken 1 olur. "veya" (v) bağlacında yalnızca ikisi de 0 iken 0 olur. "ise" (=>) koşullu önermesinde sadece 1 => 0 durumu yanlıştır, diğer tüm durumlar doğrudur. Her (ters A) niceleyicisi kümedeki tüm elemanları, bazı (ters E) niceleyicisi en az bir elemanı ifade eder.',
          anahtarKavramlar: [
            { term: 'Algoritma', definition: 'Belirli bir başlangıcı ve sonu olan, açık ve sıralı işlem basamakları dizisi.' },
            { term: 'Akış Şeması', definition: 'Bir algoritmanın işlem, karar ve döngü adımlarını standart geometrik şekillerle gösteren diyagram.' },
            { term: 'Önerme', definition: 'Doğru veya yanlış kesin bir yargı bildiren ifade.' },
          ],
          ornekler: [
            {
              soru: 'p = 1 ve q = 0 iken (p => q) v (q\' ^ p) bileşik önermesinin doğruluk değeri kaçtır?',
              cozum: 'p => q = (1 => 0) = 0 olur. q\' = 1 olduğundan q\' ^ p = (1 ^ 1) = 1 olur. Sonuç: 0 v 1 = 1.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-mat-u4',
      title: '4. Tema: Geometrik Şekiller',
      order: 4,
      topics: [
        {
          id: 'g9-mat-u4-t1',
          unitId: 'g9-mat-u4',
          title: 'Üçgende Açı ve Kenar Özellikleri',
          kazanimlar: [
            'MAT.9.4.1. Üçgende açı özellikleri ile ilgili muhakeme yapabilme',
            'MAT.9.4.2. Üçgende kenar uzunlukları ve açılar arasındaki ilişkileri kullanabilme',
          ],
          ozet:
            'Üçgende iç açılar toplamı 180 derece, dış açılar toplamı 360 derecedir. Bir kenarın uzunluğu diğer iki kenarın farkının mutlak değerinden büyük, toplamından küçüktür.',
          konuAnlatimi:
            'Bir üçgende herhangi bir dış açının ölçüsü, kendisine komşu olmayan iki iç açının ölçüleri toplamına eşittir. İkizkenar üçgende eşit kenarların karşısındaki taban açıları eşittir; tepe açısından indirilen yükseklik aynı zamanda açıortay ve kenarortaydır. Eşkenar üçgende tüm kenarlar eşit ve her iç açı 60 derecedir.\n\nÜçgen eşitsizliği bir üçgenin çizilebilme şartını belirler: a, b, c kenar uzunlukları için |b - c| < a < b + c eşitsizliği sağlanmalıdır. Ayrıca aynı üçgende büyük açının karşısında uzun kenar, küçük açının karşısında kısa kenar yer alır. Bir üçgende açı 90 derece ise Pisagor bağıntısı (a^2 = b^2 + c^2), açı 90 dereceden büyükse a^2 > b^2 + c^2, 90 dereceden küçükse a^2 < b^2 + c^2 bağıntısı kullanılır.',
          anahtarKavramlar: [
            { term: 'Üçgen Eşitsizliği', definition: 'Üçgende bir kenar uzunluğunun diğer iki kenarın farkından büyük, toplamından küçük olması şartı.' },
            { term: 'Dış Açı Özelliği', definition: 'Bir dış açının komşu olmayan iki iç açının toplamına eşit olması kuralı.' },
          ],
          ornekler: [
            {
              soru: 'Kenar uzunlukları 5 cm, 9 cm ve x cm olan bir çeşitkenar üçgende x hangi tam sayı değerlerini alabilir?',
              cozum: 'Üçgen eşitsizliğinden |9 - 5| < x < 9 + 5, yani 4 < x < 14 olur. Tam sayılar 5, 6, 7, 8, 9, 10, 11, 12, 13\'tür. Çeşitkenar olduğu için 5 ve 9 çıkarılır; x için 7 farklı tam sayı değeri kalır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-mat-u5',
      title: '5. Tema: Eşlik ve Benzerlik',
      order: 5,
      topics: [
        {
          id: 'g9-mat-u5-t1',
          unitId: 'g9-mat-u5',
          title: 'Geometrik Dönüşümler, Üçgenlerde Eşlik ve Benzerlik',
          kazanimlar: [
            'MAT.9.5.1. Geometrik şekillerin yansıma, öteleme ve dönme dönüşümleri sonrasındaki görüntülerini belirleyebilme',
            'MAT.9.5.2. Üçgenlerde eşlik ve benzerlik koşullarını (KKK, KAK, AA) kullanarak problem çözebilme',
          ],
          ozet:
            'Öteleme, yansıma ve dönme şeklin boyutunu değiştirmez; elde edilen görüntü ilk şekille eştir. İki üçgenin karşılıklı açıları eşit ve kenarları orantılıysa üçgenler benzerdir.',
          konuAnlatimi:
            'Koordinat düzleminde bir şekli belirli bir doğrultuda kaydırmaya öteleme, bir doğruya göre aynalamaya yansıma, bir merkez etrafında belirli açıyla çevirmeye dönme denir. Bu üç dönüşüm de uzunluk ve açı ölçüsünü koruduğu için izometri (eşlik dönüşümü) olarak adlandırılır.\n\nİki üçgende karşılıklı kenar uzunlukları ve açılar bire bir eşitse bu üçgenler eştir (KAK, AKA, KKK eşlik teoremleri). Karşılıklı açıları eşit fakat kenar uzunlukları sabit bir k oranına sahip üçgenler ise benzerdir (AA, KAK, KKK benzerlik teoremleri). Benzerlik oranı k olan iki üçgenin çevrelerinin oranı da k, alanlarının oranı ise k^2 olur. Bir üçgende bir kenara paralel çizilen doğru, diğer iki kenarı orantılı böler ve küçük üçgen büyük üçgene benzer olur (Thales benzerliği).',
          anahtarKavramlar: [
            { term: 'Benzerlik Oranı (k)', definition: 'Benzer iki üçgende eş açıların karşısındaki kenar uzunluklarının sabit oranı.' },
            { term: 'İzometri', definition: 'Öteleme, yansıma ve dönme gibi şeklin boyutlarını ve açılarını koruyan dönüşümler.' },
          ],
          ornekler: [
            {
              soru: 'Benzer iki üçgenin benzerlik oranı 2/5 ve küçük üçgenin alanı 16 cm^2 ise büyük üçgenin alanı kaç cm^2 olur?',
              cozum: 'Alanlar oranı benzerlik oranının karesidir: (2/5)^2 = 4/25. 16 / A = 4 / 25 denkleminden A = 100 cm^2 bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-mat-u6',
      title: '6. Tema: İstatistiksel Araştırma Süreci',
      order: 6,
      topics: [
        {
          id: 'g9-mat-u6-t1',
          unitId: 'g9-mat-u6',
          title: 'Tek Nicel Değişkenli İstatistiksel Araştırma ve Veri Analizi',
          kazanimlar: [
            'MAT.9.6.1. Tek nicel değişken içeren istatistiksel problemleri oluşturabilme ve veri toplama planı yapabilme',
            'MAT.9.6.2. Verileri uygun grafiklerle özetleyerek merkezi eğilim ve yayılım ölçülerini yorumlayabilme',
          ],
          ozet:
            'İstatistiksel araştırma sorusu değişkenlik içermelidir. Veriler histogram, nokta grafiği veya kutu grafiği ile özetlenir; aritmetik ortalama, ortanca (medyan), tepe değer (mod) ve açıklık ile dağılım yorumlanır.',
          konuAnlatimi:
            'Bir araştırma sorusunun istatistiksel sayılabilmesi için tek bir kesin cevabı olmamalı, farklı birey veya ölçümlerden değişken veriler toplamayı gerektirmelidir. Örneğin "9-A sınıfındaki öğrencilerin günlük ekran süreleri nasıl dağılmaktadır?" sorusu istatistiksel bir sorudur.\n\nToplanan nicel veriler küçükten büyüğe sıralandığında ortadaki değer medyan (ortanca), en çok tekrar eden değer mod (tepe değer), tüm verilerin toplamının veri sayısına bölümü ise aritmetik ortalamadır. Veri grubunda aşırı uç (aykırı) değer varsa aritmetik ortalama bu uç değerden çabuk etkilenir; bu durumda dağılımın merkezini medyan daha sağlıklı temsil eder. Açıklık (en büyük değer eksi en küçük değer) ve standart sapma verilerin merkeze ne kadar yakın veya dağınık olduğunu gösterir.',
          anahtarKavramlar: [
            { term: 'Aykırı Değer', definition: 'Veri grubundaki diğer gözlemlerden belirgin biçimde çok büyük veya çok küçük olan değer.' },
            { term: 'Ortanca (Medyan)', definition: 'Sıralı bir veri dizisini tam ortadan ikiye bölen değer.' },
            { term: 'Standart Sapma', definition: 'Verilerin aritmetik ortalamadan ortalama ne kadar saptığını gösteren yayılım ölçüsü.' },
          ],
          ornekler: [
            {
              soru: '4, 6, 6, 8, 26 veri grubunun aritmetik ortalamasını ve medyanını karşılaştırınız.',
              cozum: 'Aritmetik ortalama = (4 + 6 + 6 + 8 + 26) / 5 = 50 / 5 = 10. Medyan ise sıralı dizinin 3. terimi olan 6\'dır. 26 aykırı değeri ortalamayı yukarı çekmiştir.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-mat-u7',
      title: '7. Tema: Veriden Olasılığa',
      order: 7,
      topics: [
        {
          id: 'g9-mat-u7-t1',
          unitId: 'g9-mat-u7',
          title: 'Deneysel ve Teorik Olasılık İlişkisi',
          kazanimlar: [
            'MAT.9.7.1. Tekrarlı deneylerden elde edilen göreli sıklık ile teorik olasılık arasındaki ilişkiyi yorumlayabilme',
          ],
          ozet:
            'Bir olayın deneysel olasılığı, olayın gerçekleşme sayısının toplam deney sayısına oranıdır. Deney sayısı büyüdükçe deneysel olasılık teorik olasılık değerine yaklaşır.',
          konuAnlatimi:
            'Rastgele bir deneyde elde edilebilecek tüm sonuçların kümesine örnek uzay (E), örnek uzayın her bir alt kümesine olay (A) denir. Eş olasılıklı bir örnek uzayda A olayının teorik olasılığı P(A) = s(A) / s(E) formülüyle hesaplanır ve her zaman 0 ile 1 arasındadır. İmkansız olayın olasılığı 0, kesin olayın olasılığı 1\'dir.\n\nGerçek hayatta veya simülasyonlarda deneyi N kez tekrarlayıp A olayının k kez gerçekleştiğini gözlemlediğimizde k / N oranı deneysel olasılığı (göreli sıklığı) verir. Az sayıda denemede deneysel olasılık teorik değerden sapabilir; örneğin bir parayı 10 kez attığımızda 7 tura gelebilir. Ancak deneme sayısı yüzlere ve binlere çıktığında göreli sıklık 0,5 teorik değerine yaklaşır.',
          anahtarKavramlar: [
            { term: 'Örnek Uzay', definition: 'Bir rastgele deneyde ortaya çıkabilecek tüm olası sonuçların kümesi.' },
            { term: 'Göreli Sıklık', definition: 'Bir olayın deneyde gerçekleşme sayısının toplam deneme sayısına oranı.' },
          ],
          ornekler: [
            {
              soru: 'Hilesiz bir zar 200 kez atıldığında 6 yüzü 36 kez gelmiştir. Deneysel olasılık ile teorik olasılığı yazınız.',
              cozum: 'Deneysel olasılık = 36 / 200 = 0,18. Teorik olasılık = 1 / 6 ≈ 0,167. Deneme sayısı arttıkça iki değer birbirine daha da yaklaşır.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'g9-mat-q1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u1',
      topicId: 'g9-mat-u1-t1',
      kazanimCode: 'MAT.9.1.1',
      difficulty: 'kazanim',
      stem: 'A = kök(75) - kök(12) + kök(27) işleminin sonucu aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: '4kök(3)' },
        { key: 'B', text: '5kök(3)' },
        { key: 'C', text: '6kök(3)' },
        { key: 'D', text: '7kök(3)' },
        { key: 'E', text: '8kök(3)' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Kök içindeki sayıları en büyük tam kare çarpanıyla yazalım: 75 = 25 × 3, 12 = 4 × 3, 27 = 9 × 3.',
        'Kök dışına çıkardığımızda kök(75) = 5kök(3), kök(12) = 2kök(3) ve kök(27) = 3kök(3) elde edilir.',
        'A = 5kök(3) - 2kök(3) + 3kök(3) = (5 - 2 + 3)kök(3) = 6kök(3).',
      ],
      hint: 'Her terimi a·kök(3) biçimine getirip katsayıları toplayın.',
      tags: ['köklü sayılar', 'işlem'],
      source: 'core',
    },
    {
      id: 'g9-mat-q2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u2',
      topicId: 'g9-mat-u2-t2',
      kazanimCode: 'MAT.9.2.3',
      difficulty: 'standart',
      stem: 'Bir spor salonu iki farklı üyelik seçeneği sunmaktadır. A planında aylık sabit 400 TL ve ders başı 50 TL, B planında ise aylık sabit 220 TL ve ders başı 80 TL alınmaktadır. Bir ayda en az kaç derse katılan bir üye için A planı B planından daha ekonomik olur?',
      options: [
        { key: 'A', text: '5' },
        { key: 'B', text: '6' },
        { key: 'C', text: '7' },
        { key: 'D', text: '8' },
        { key: 'E', text: '9' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Aylık ders sayısına x diyelim. A planının ücreti f(x) = 400 + 50x, B planının ücreti g(x) = 220 + 80x olur.',
        'A planının daha ekonomik olması için 400 + 50x < 220 + 80x eşitsizliği sağlanmalıdır.',
        '400 - 220 < 80x - 50x => 180 < 30x => 6 < x bulunur.',
        '6 derste iki plan eşit (700 TL) olur; A planının daha ekonomik olması için en az x = 7 ders gerekir.',
      ],
      hint: 'İki planı x ders sayısı cinsinden doğrusal fonksiyon olarak yazıp eşitsizlik kurun.',
      tags: ['doğrusal fonksiyon', 'eşitsizlik'],
      source: 'core',
    },
    {
      id: 'g9-mat-q3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u4',
      topicId: 'g9-mat-u4-t1',
      kazanimCode: 'MAT.9.4.2',
      difficulty: 'standart',
      stem: 'Şekildeki ABC üçgeninde |AB| = 7 cm, |AC| = 11 cm ve m(A) > 90° olduğuna göre |BC| = x santimetre cinsinden kaç farklı tam sayı değeri alabilir?',
      svgDiagram: `<svg viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg"><title>Geniş açılı ABC üçgeni</title><polygon points="30,125 110,35 250,125" fill="none" stroke="currentColor" stroke-width="2"/><path d="M 98,48 A 18 18 0 0 0 125,45" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="108" y="25" font-size="13" fill="currentColor">A (&gt;90°)</text><text x="18" y="135" font-size="13" fill="currentColor">B</text><text x="255" y="135" font-size="13" fill="currentColor">C</text><text x="52" y="75" font-size="12" fill="currentColor">7 cm</text><text x="185" y="72" font-size="12" fill="currentColor">11 cm</text><text x="135" y="142" font-size="13" fill="currentColor">x</text></svg>`,
      options: [
        { key: 'A', text: '3' },
        { key: 'B', text: '4' },
        { key: 'C', text: '5' },
        { key: 'D', text: '6' },
        { key: 'E', text: '7' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Üçgen eşitsizliğine göre 11 - 7 < x < 11 + 7, yani 4 < x < 18 olmalıdır.',
        'm(A) > 90° (geniş açı) olduğundan x^2 > 7^2 + 11^2 şartı da sağlanmalıdır.',
        '7^2 + 11^2 = 49 + 121 = 170 olduğundan x^2 > 170 olur. 13^2 = 169 ve 14^2 = 196 olduğundan x >= 14 tam sayısı gerekir.',
        '14 <= x < 18 aralığındaki tam sayılar 14, 15, 16 ve 17 olmak üzere 4 tanedir.',
      ],
      hint: 'Hem üçgen eşitsizliğini hem de geniş açı için x^2 > b^2 + c^2 koşulunu birlikte uygulayın.',
      tags: ['üçgen eşitsizliği', 'geniş açılı üçgen'],
      source: 'core',
    },
    {
      id: 'g9-mat-q4',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u5',
      topicId: 'g9-mat-u5-t1',
      kazanimCode: 'MAT.9.5.2',
      difficulty: 'yeni_nesil',
      stem: 'Güneşli bir öğleden sonra boyu 1,6 m olan Kerem, düz bir zeminde dik duran bir sokak lambasının 4,5 m uzağında durduğunda gölgesi 1,5 m olarak ölçülüyor. Işınlar paralel değil, doğrudan lamba tepesinden geldiğine göre sokak lambasının yerden yüksekliği kaç metredir?',
      svgDiagram: `<svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg"><title>Sokak lambası ve gölge benzerlik modeli</title><line x1="20" y1="130" x2="280" y2="130" stroke="currentColor" stroke-width="2"/><line x1="50" y1="130" x2="50" y2="25" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="22" r="5" fill="currentColor"/><line x1="185" y1="130" x2="185" y2="95" stroke="currentColor" stroke-width="2.5"/><line x1="50" y1="25" x2="230" y2="130" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/><text x="32" y="80" font-size="12" fill="currentColor">h</text><text x="155" y="112" font-size="11" fill="currentColor">1,6 m</text><text x="105" y="145" font-size="11" fill="currentColor">4,5 m</text><text x="197" y="145" font-size="11" fill="currentColor">1,5 m</text></svg>`,
      options: [
        { key: 'A', text: '4,8' },
        { key: 'B', text: '5,4' },
        { key: 'C', text: '6,0' },
        { key: 'D', text: '6,4' },
        { key: 'E', text: '7,2' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Lamba direği ve Kerem zemine dik olduğundan oluşturdukları iki dik üçgen AA (Açı-Açı) benzerliğine göre benzerdir.',
        'Gölge ucunun Kerem\'e uzaklığı 1,5 m, lamba tabanına uzaklığı ise 1,5 + 4,5 = 6 m olur.',
        'Benzerlik oranından 1,5 / 6 = 1,6 / h yazılır.',
        '1 / 4 = 1,6 / h denkleminden h = 4 × 1,6 = 6,4 metre bulunur.',
      ],
      hint: 'Küçük dik üçgenin tabanı 1,5 m iken büyük dik üçgenin tabanı 1,5 + 4,5 = 6 m olur.',
      tags: ['üçgenlerde benzerlik', 'günlük hayat'],
      source: 'core',
    },
    {
      id: 'g9-mat-q5',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u3',
      topicId: 'g9-mat-u3-t1',
      kazanimCode: 'MAT.9.3.1',
      difficulty: 'yeni_nesil',
      stem: 'Bir akış şemasında kullanıcıdan pozitif bir n tam sayısı alınıyor. Şema şu kuralla çalışıyor: S = 0 ve i = 1 ile başla. i <= n olduğu sürece eğer i sayısı 3 ile tam bölünüyorsa S değerine i ekle; ardından i değerini 1 artır. Döngü bittiğinde S ekrana yazılıyor. Kullanıcı n = 13 girdiğinde ekranda hangi sayı görünür?',
      options: [
        { key: 'A', text: '18' },
        { key: 'B', text: '24' },
        { key: 'C', text: '27' },
        { key: 'D', text: '30' },
        { key: 'E', text: '33' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Döngü i = 1 değerinden i = 13 değerine kadar tüm tam sayıları sırayla kontrol eder.',
        '1 ile 13 arasında 3 ile tam bölünen sayılar 3, 6, 9 ve 12 olur.',
        'S toplamına bu sayılar eklendiğinde S = 3 + 6 + 9 + 12 = 30 elde edilir.',
      ],
      hint: '1 ile 13 arasındaki 3\'ün katlarını toplayın.',
      tags: ['algoritma', 'döngü', 'akış şeması'],
      source: 'core',
    },
    {
      id: 'g9-mat-q6',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u2',
      topicId: 'g9-mat-u2-t1',
      kazanimCode: 'MAT.9.2.2',
      difficulty: 'derece',
      stem: 'Gerçek sayılarda tanımlı f(x) = |x - 3| - 2 fonksiyonunun grafiği ile y = 2 doğrusunun sınırladığı kapalı bölgenin alanı kaç birimkaredir?',
      svgDiagram: `<svg viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg"><title>Mutlak değer fonksiyonu ve y=2 doğrusu</title><line x1="20" y1="95" x2="245" y2="95" stroke="currentColor" stroke-width="1.2"/><line x1="65" y1="15" x2="65" y2="150" stroke="currentColor" stroke-width="1.2"/><line x1="25" y1="55" x2="235" y2="55" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/><polyline points="35,45 125,135 215,45" fill="none" stroke="currentColor" stroke-width="2.2"/><text x="220" y="50" font-size="11" fill="currentColor">y = 2</text><text x="115" y="150" font-size="11" fill="currentColor">(3, -2)</text><text x="235" y="108" font-size="11" fill="currentColor">x</text><text x="70" y="24" font-size="11" fill="currentColor">y</text></svg>`,
      options: [
        { key: 'A', text: '8' },
        { key: 'B', text: '12' },
        { key: 'C', text: '16' },
        { key: 'D', text: '20' },
        { key: 'E', text: '24' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'f(x) = |x - 3| - 2 grafiğinin kırılma (tepe) noktası x = 3 için y = -2, yani T(3, -2) noktasıdır.',
        'Grafiğin y = 2 doğrusu ile kesişim noktalarını bulalım: |x - 3| - 2 = 2 => |x - 3| = 4.',
        'Buradan x - 3 = 4 => x = 7 ve x - 3 = -4 => x = -1 elde edilir. Kesişim noktaları A(-1, 2) ve B(7, 2) olur.',
        'Oluşan ATB üçgeninin tabanı |AB| = 7 - (-1) = 8 birim, yüksekliği ise 2 - (-2) = 4 birimdir.',
        'Alan = (8 × 4) / 2 = 16 birimkare bulunur.',
      ],
      hint: 'Tepe noktasını ve y = 2 ile kesişim noktalarını bulup üçgenin taban ve yüksekliğini hesaplayın.',
      tags: ['mutlak değer grafiği', 'alan', 'derece'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'g9-mat-oe1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u1',
      topicId: 'g9-mat-u1-t2',
      kazanimCode: 'MAT.9.1.4',
      prompt:
        'x + y = 9 ve x · y = 14 olduğuna göre x^2 + y^2 ve (x - y)^2 ifadelerinin değerlerini özdeşlik kullanarak adım adım hesaplayınız.',
      maxPoints: 10,
      rubric: [
        { step: '(x + y)^2 = x^2 + 2xy + y^2 özdeşliğini doğru yazar.', points: 3 },
        { step: '81 = x^2 + y^2 + 28 eşitliğinden x^2 + y^2 = 53 bulur.', points: 4 },
        { step: '(x - y)^2 = x^2 - 2xy + y^2 = 53 - 28 = 25 sonucuna ulaşır.', points: 3 },
      ],
      modelAnswer:
        '(x + y)^2 = x^2 + 2xy + y^2 özdeşliğinde verilenleri yerine yazalım: 9^2 = x^2 + y^2 + 2(14) => 81 = x^2 + y^2 + 28 => x^2 + y^2 = 53 bulunur. Ardından (x - y)^2 = x^2 - 2xy + y^2 = 53 - 2(14) = 53 - 28 = 25 olarak hesaplanır.',
    },
    {
      id: 'g9-mat-oe2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u5',
      topicId: 'g9-mat-u5-t1',
      kazanimCode: 'MAT.9.5.2',
      prompt:
        'ABC üçgeninde D noktası [AB] üzerinde, E noktası [AC] üzerinde ve DE // BC olacak biçimde seçilmiştir. |AD| = 6 cm, |DB| = 3 cm ve |BC| = 15 cm olduğuna göre |DE| uzunluğunu ve Alan(ADE) / Alan(ABC) oranını hesaplayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'DE // BC nedeniyle ADE ~ ABC benzerliğini ve benzerlik oranını k = |AD| / |AB| = 6 / 9 = 2/3 olarak yazar.', points: 4 },
        { step: '2/3 = |DE| / 15 orantısından |DE| = 10 cm bulur.', points: 3 },
        { step: 'Alanlar oranının benzerlik oranının karesi olduğunu belirterek (2/3)^2 = 4/9 sonucunu verir.', points: 3 },
      ],
      modelAnswer:
        'DE // BC olduğundan yöndeş açılar eşittir ve ADE üçgeni ABC üçgenine benzerdir. |AB| = 6 + 3 = 9 cm olduğundan benzerlik oranı k = 6 / 9 = 2/3 olur. |DE| / |BC| = 2/3 => |DE| / 15 = 2/3 => |DE| = 10 cm bulunur. Alan(ADE) / Alan(ABC) = k^2 = (2/3)^2 = 4/9 olur.',
    },
    {
      id: 'g9-mat-oe3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u6',
      topicId: 'g9-mat-u6-t1',
      kazanimCode: 'MAT.9.6.2',
      prompt:
        'Bir okul kulübündeki 7 öğrencinin haftalık kitap okuma saatleri şöyledir: 3, 4, 4, 5, 6, 6, 28. Bu veri grubunun aritmetik ortalamasını, medyanını ve açıklığını hesaplayınız. Dağılımın merkezini hangi ölçünün daha iyi temsil ettiğini gerekçesiyle yazınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Aritmetik ortalamayı 56 / 7 = 8 olarak hesaplar.', points: 3 },
        { step: 'Sıralı dizide medyanı 5, açıklığı 28 - 3 = 25 olarak bulur.', points: 4 },
        { step: '28 aykırı değerinin ortalamayı yükselttiğini, bu yüzden medyanın (5) grubu daha doğru yansıttığını açıklar.', points: 3 },
      ],
      modelAnswer:
        'Verilerin toplamı 3 + 4 + 4 + 5 + 6 + 6 + 28 = 56 olduğundan aritmetik ortalama 56 / 7 = 8 saattir. Küçükten büyüğe sıralı 7 verinin ortancası (4. terim) 5 saattir. Açıklık 28 - 3 = 25 saattir. 28 saatlik veri diğer altı öğrenciden çok uzak bir aykırı değerdir ve aritmetik ortalamayı yukarı çekmiştir; bu nedenle grubun tipik okuma süresini medyan olan 5 saat daha iyi temsil eder.',
    },
  ],
  flashcards: [
    {
      id: 'g9-mat-fc1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u1',
      topicId: 'g9-mat-u1-t1',
      front: 'n çift pozitif tam sayı iken n. dereceden kök(x^n) neye eşittir?',
      back: '|x| (mutlak değer x). x negatif ise -x olarak dışarı çıkar.',
      hint: 'Çift kuvvet negatif işareti pozitife çevirir.',
      tags: ['köklü ifadeler'],
    },
    {
      id: 'g9-mat-fc2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u1',
      topicId: 'g9-mat-u1-t2',
      front: 'İki kare farkı özdeşliği nedir?',
      back: 'a^2 - b^2 = (a - b)(a + b)',
      hint: 'Paydayı kökten kurtarmada eşlenik çarpımında kullanılır.',
      tags: ['özdeşlikler'],
    },
    {
      id: 'g9-mat-fc3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u2',
      topicId: 'g9-mat-u2-t1',
      front: 'f(x) = ax + b doğrusal fonksiyonunun sıfırı ve eğimi nedir?',
      back: 'Eğim a katsayısıdır. Fonksiyonun sıfırı f(x) = 0 yapan x = -b/a değeridir.',
      hint: 'x eksenini kestiği noktada y = 0 olur.',
      tags: ['fonksiyonlar'],
    },
    {
      id: 'g9-mat-fc4',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u3',
      topicId: 'g9-mat-u3-t1',
      front: 'p => q ("ise") koşullu önermesi hangi tek durumda yanlıştır (0)?',
      back: 'p = 1 ve q = 0 (1 => 0) durumunda 0 olur; diğer üç durumda 1 değerini alır.',
      hint: 'Yüz numara (100) kuralı ile hatırlanır.',
      tags: ['mantık'],
    },
    {
      id: 'g9-mat-fc5',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u4',
      topicId: 'g9-mat-u4-t1',
      front: 'Üçgen eşitsizliği nasıl yazılır?',
      back: 'Kenarları a, b, c olan üçgende |b - c| < a < b + c sağlanır.',
      hint: 'İki kenarın farkı alt sınır, toplamı üst sınırdır.',
      tags: ['üçgenler'],
    },
    {
      id: 'g9-mat-fc6',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u5',
      topicId: 'g9-mat-u5-t1',
      front: 'Benzerlik oranı k olan iki üçgenin çevre ve alan oranları nasıldır?',
      back: 'Çevreleri oranı k, alanları oranı ise k^2 olur.',
      hint: 'Alan iki boyutlu olduğu için oran karesini alır.',
      tags: ['benzerlik'],
    },
    {
      id: 'g9-mat-fc7',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u6',
      topicId: 'g9-mat-u6-t1',
      front: 'Aykırı değer içeren bir veri grubunda hangi merkezi eğilim ölçüsü tercih edilir?',
      back: 'Medyan (ortanca). Aritmetik ortalama uç değerlerden kolayca etkilenir.',
      hint: 'Sıralı dizinin tam ortasındaki değere odaklanın.',
      tags: ['istatistik'],
    },
    {
      id: 'g9-mat-fc8',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'matematik',
      unitId: 'g9-mat-u7',
      topicId: 'g9-mat-u7-t1',
      front: 'Deney sayısı çok artırıldığında deneysel olasılık neye yaklaşır?',
      back: 'Teorik olasılık değerine yaklaşır (Büyük Sayılar Yasası).',
      hint: 'Hilesiz parayı 10000 kez attığınızı düşünün.',
      tags: ['olasılık'],
    },
  ],
};
