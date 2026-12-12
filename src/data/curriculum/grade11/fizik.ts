import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Fizik: SubjectCurriculum = {
  id: 'fizik',
  name: 'Fizik',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'sayisal',
  description:
    '11. sınıf Anadolu ve Fen Lisesi fizik müfredatı: kuvvet ve hareket (vektörler, bağıl hareket, Newton yasaları, atışlar, enerji, momentum, tork ve basit makineler) ile elektrik ve manyetizma.',
  units: [
    {
      id: 'fiz11-u1',
      title: 'Kuvvet ve Hareket',
      order: 1,
      topics: [
        {
          id: 'fiz11-u1-t1',
          unitId: 'fiz11-u1',
          title: 'Vektörler ve Bağıl Hareket',
          kazanimlar: [
            '11.1.1.1. Vektörlerin özelliklerini açıklar ve iki/üç boyutta bileşke vektörü bulur.',
            '11.1.2.1. Sabit hızlı iki cismin birbirine göre bağıl hareketini ve nehir problemlerini çözer.',
          ],
          ozet:
            'Vektörler uç uca ekleme, paralelkenar veya bileşenlere ayırma yöntemiyle toplanır. Bağıl hız v_bağıl = v_gözlenen - v_gözlemci bağıntısıyla bulunur.',
          konuAnlatimi:
            'Büyüklüğü yanında yönü ve doğrultusu da bulunan niceliklere vektör denir. İki vektörün aralarındaki açı alpha ise bileşkenin büyüklüğü R^2 = F1^2 + F2^2 + 2*F1*F2*cos(alpha) bağıntısıyla hesaplanır. Özel açılarda eşit büyüklüklü iki F vektörünün bileşkesi 60 derecede F*kök(3), 90 derecede F*kök(2), 120 derecede ise F olur. Çok sayıda vektör verildiğinde her vektör x ve y eksenlerindeki dik bileşenlerine (Fx = F*cos(theta), Fy = F*sin(theta)) ayrılarak toplanır.\n\nBağıl harekette bir gözlemcinin başka bir cismi nasıl gördüğü v_bağıl = v_gözlenen - v_gözlemci vektörel farkıyla bulunur. Nehir problemlerinde yüzücünün yere göre hızı v_yer = v_suya_göre + v_akıntı toplamıdır. Karşı kıyıya geçme süresi yalnızca kıyıya dik hız bileşenine ve nehir genişliğine bağlıdır (t = d / v_dik); akıntı hızı karşıya geçme süresini değiştirmez, sadece yatay sürüklenme mesafesini (x = v_yatay * t) etkiler.',
          anahtarKavramlar: [
            {
              term: 'Bileşke Vektör',
              definition:
                'Birden fazla vektörün etkisini tek başına gösteren vektörel toplamdır.',
            },
            {
              term: 'Bağıl Hız',
              definition:
                'Gözlenen cismin hızından gözlemcinin hızının vektörel olarak çıkarılmasıyla bulunan hızdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Doğuya 10 m/s hızla giden K aracındaki gözlemci, kuzeye 10 m/s hızla giden L aracını hangi yönde ve kaç m/s hızla görür?',
              cozum:
                'v_bağıl = v_L - v_K = (kuzeye 10) + (batıya 10) olur. İki vektör dik olduğundan bileşke kuzeybatı yönünde 10*kök(2) m/s bulunur.',
            },
          ],
        },
        {
          id: 'fiz11-u1-t2',
          unitId: 'fiz11-u1',
          title: 'Newtonun Hareket Yasaları ve Sabit İvmeli Hareket',
          kazanimlar: [
            '11.1.3.1. Net kuvvetin yönünü belirleyerek statik ve kinetik sürtünmeli yüzeylerde ivme hesaplar.',
            '11.1.4.1. Bir boyutta sabit ivmeli hareketin konum-zaman, hız-zaman ve ivme-zaman grafiklerini yorumlar.',
          ],
          ozet:
            'F_net = m * a temel yasası doğrusal ve eğik düzlem sistemlerinin ivmesini belirler. Hız-zaman grafiğinin eğimi ivmeyi, altındaki alan yer değiştirmeyi verir.',
          konuAnlatimi:
            'Bir cisim üzerindeki net kuvvet sıfırsa cisim durmaya veya sabit hızla gitmeye devam eder (eylemsizlik). Net kuvvet sıfırdan farklıysa cisim net kuvvet yönünde a = F_net / m ivmesiyle hareket eder. Sürtünme kuvveti statik durumda uygulanan kuvvete eşit büyüklükte ve zıttır, maksimum değeri fs_max = k_s * N olur. Cisim harekete geçtiğinde kinetik sürtünme fk = k_k * N sabit değerini alır. Eğik düzlemde kütlenin düzleme paralel ağırlık bileşeni m*g*sin(alpha), yüzeye dik bileşeni m*g*cos(alpha) şeklindedir.\n\nSabit ivmeli harekette üç temel denklem sıkça kullanılır: v = v0 + a*t, x = v0*t + (1/2)*a*t^2 ve zamansız hız denklemi v^2 = v0^2 + 2*a*x. Grafik analizinde hız-zaman grafiğinin altındaki alan yer değiştirmeyi, eğimi ivmeyi verir; ivme-zaman grafiğinin altındaki alan ise hız değişimini (delta v) verir.',
          anahtarKavramlar: [
            {
              term: 'Eylemsizlik',
              definition:
                'Cismin mevcut durgunluk veya sabit hızlı hareket durumunu koruma eğilimidir.',
            },
            {
              term: 'Statik ve Kinetik Sürtünme',
              definition:
                'Durgun cismin harekete geçmesini engelleyen kuvvet statik, hareketli cisme etkiyen kuvvet kinetik sürtünmedir.',
            },
          ],
          ornekler: [
            {
              soru: 'Sürtünme katsayısı k = 0,2 olan yatay düzlemde duran 5 kg kütleli cisme 30 N yatay kuvvet uygulanıyor. Cismin ivmesi kaç m/s^2 olur? (g = 10 m/s^2)',
              cozum:
                'Sürtünme kuvveti fs = k*m*g = 0,2 * 5 * 10 = 10 N olur. F_net = 30 - 10 = 20 N olduğundan a = F_net / m = 20 / 5 = 4 m/s^2 bulunur.',
            },
          ],
        },
        {
          id: 'fiz11-u1-t3',
          unitId: 'fiz11-u1',
          title: 'İki Boyutta Hareket (Atışlar)',
          kazanimlar: [
            '11.1.5.1. Hava direncinin ihmal edildiği ve edildiği ortamda düşen cisimlerin hareketini ve limit hızı açıklar.',
            '11.1.5.2. Yatay ve eğik atış hareketlerini iki boyutlu bileşenlerine ayırarak analiz eder.',
          ],
          ozet:
            'Hava sürtünmesiz ortamda yatay hız bileşeni sabit kalır, düşey bileşen ise g = 10 m/s^2 yerçekimi ivmesiyle değişir.',
          konuAnlatimi:
            'Serbest bırakılan bir cisim her saniye hızını g kadar artırır ve h = (1/2)*g*t^2 kadar yol alır (g = 10 m/s^2 için 5, 15, 25, 35 m). Hava dirençli ortamda hız arttıkça direnç kuvveti F_d = k*A*v^2 büyür; direnç kuvveti cismin ağırlığına eşitlendiğinde net kuvvet sıfır olur ve cisim sabit limit hızla (v_limit = kök(m*g / (k*A))) inmeye devam eder.\n\nYatay atışta cisim yatayda sabit v0 hızıyla x = v0 * t yolunu alırken düşeyde serbest düşme yapar (h = (1/2)*g*t^2). Eğik atışta başlangıç hızı vx = v0*cos(alpha) ve vy = v0*sin(alpha) olarak ayrılır. Çıkış süresi t_çıkış = vy / g, uçuş süresi t_uçuş = 2*vy / g, maksimum yükseklik h_max = vy^2 / (2g) ve yatay menzil x_menzil = vx * t_uçuş formülleriyle hesaplanır. Aynı hızla atılan cisimlerden atış açıları toplamı 90 derece olanların yatay menzilleri eşittir; en uzun menzil 45 derecede elde edilir.',
          anahtarKavramlar: [
            {
              term: 'Limit Hız',
              definition:
                'Hava direncinin cismin ağırlığına eşitlendiği anda ulaştığı en büyük sabit düşüş hızıdır.',
            },
            {
              term: 'Menzil',
              definition:
                'Yatay veya eğik atılan bir cismin yere düşene kadar yatay doğrultuda aldığı toplam mesafedir.',
            },
          ],
          ornekler: [
            {
              soru: 'Yerden 50 m/s hızla yatayla 37 derece açı yapacak şekilde atılan cismin uçuş süresi ve menzili nedir? (sin37 = 0,6; cos37 = 0,8; g = 10 m/s^2)',
              cozum:
                'vy = 50*0,6 = 30 m/s ve vx = 50*0,8 = 40 m/s olur. t_çıkış = 30/10 = 3 s, t_uçuş = 6 s bulunur. Menzil x = vx * t_uçuş = 40 * 6 = 240 m olur.',
            },
          ],
        },
        {
          id: 'fiz11-u1-t4',
          unitId: 'fiz11-u1',
          title: 'Enerji ve Hareket, İtme ve Çizgisel Momentum',
          kazanimlar: [
            '11.1.6.1. Esneklik potansiyel enerjisini ve mekanik enerjinin korunumunu uygular.',
            '11.1.7.1. İtme ile çizgisel momentum değişimi arasındaki ilişkiyi kurar ve çarpışma problemlerini çözer.',
          ],
          ozet:
            'Dış kuvvet ve sürtünme yoksa mekanik enerji korunur; net itme I = F*delta(t) cismin momentum değişimine delta(P) eşittir.',
          konuAnlatimi:
            'Bir cisme etki eden net kuvvetin yaptığı iş kinetik enerji değişimine eşittir (W_net = delta E_k). Esnek bir yay x kadar sıkıştırıldığında veya uzatıldığında E_yay = (1/2)*k*x^2 esneklik potansiyel enerjisi depolanır. Sürtünmesiz ortamlarda E_k + E_p + E_yay = sabit kalır; sürtünme varsa mekanik enerjideki kayıp sürtünme kuvvetinin yaptığı iş (ısıya dönüşen enerji) kadardır.\n\nÇizgisel momentum P = m * v vektörel bir niceliktir. Bir cisme delta(t) süre boyunca etki eden net kuvvetin oluşturduğu itme I = F_net * delta(t) = delta(P) = P_son - P_ilk eşitliğini verir. Kuvvet-zaman grafiğinin altındaki alan itmeyi (momentum değişimini) gösterir. Dış kuvvetlerin sıfır olduğu tüm çarpışmalarda ve patlamalarda toplam momentum vektörel olarak korunur (P_ilk = P_son). Esnek çarpışmalarda ayrıca kinetik enerji de korunur; esnek olmayan (kenetlenmeli) çarpışmalarda kinetik enerjinin bir kısmı ısıya ve şekil değişikliğine dönüşür.',
          anahtarKavramlar: [
            {
              term: 'Esneklik Potansiyel Enerjisi',
              definition:
                'Yay sabiti k olan yayın x kadar denge konumundan ayrılmasıyla depolanan (1/2)*k*x^2 enerjisidir.',
            },
            {
              term: 'İtme (İmpuls)',
              definition:
                'Kuvvet ile uygulama süresinin çarpımıdır (I = F*delta t) ve momentum değişimine eşittir.',
            },
            {
              term: 'Momentum Korunumu',
              definition:
                'Sisteme dışarıdan net kuvvet etki etmedikçe toplam çizgisel momentumun sabit kalmasıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Yay sabiti k = 400 N/m olan yay 0,2 m sıkıştırıldığında kaç Joule enerji depolar?',
              cozum:
                'E_yay = (1/2) * 400 * (0,2)^2 = 200 * 0,04 = 8 J bulunur.',
            },
          ],
        },
        {
          id: 'fiz11-u1-t5',
          unitId: 'fiz11-u1',
          title: 'Tork, Denge, Ağırlık Merkezi ve Basit Makineler',
          kazanimlar: [
            '11.1.8.1. Tork kavramını açıklar ve bir cismin denge şartlarını uygular.',
            '11.1.9.1. Ağırlık merkezi ve kütle merkezi hesaplamaları yapar.',
            '11.1.10.1. Basit makinelerde kuvvet kazancı ve verim hesaplar.',
          ],
          ozet:
            'Bir cismin tam dengede kalması için hem net kuvvet hem de herhangi bir noktaya göre net tork sıfır olmalıdır. Basit makineler iş veya enerjiden kazanç sağlamaz.',
          konuAnlatimi:
            'Kuvvetin bir cismi bir eksen etrafında döndürme etkisine tork denir. Torkun büyüklüğü tau = F * d_dik = F * r * sin(alpha) ile hesaplanır; yönü sağ el kuralıyla (dört parmak dönme yönü, başparmak tork yönü) bulunur. Bir cismin statik dengede olabilmesi için iki koşul gerekir: toplam kuvvet sıfır (Sigma F = 0) ve seçilen herhangi bir eksene göre toplam tork sıfır (Sigma tau = 0).\n\nKesişen üç kuvvetin dengesinde Lami teoremi kullanılır: F1 / sin(alpha1) = F2 / sin(alpha2) = F3 / sin(alpha3). Kaldıraç, makara, palanga, eğik düzlem, çıkrık, dişli çark, kasnak ve vida gibi basit makineler kuvvetin yönünü veya büyüklüğünü değiştirerek iş kolaylığı sağlar. Kuvvet kazancı = Yük / Kuvvet oranıdır. İdeal (sürtünmesiz ve ağırlıksız) bir makinede kuvvetten kazanç oranında yoldan kayıp olur; verim = (Yükün kazandığı enerji / Kuvvetin yaptığı iş) şeklinde hesaplanır.',
          anahtarKavramlar: [
            {
              term: 'Tork',
              definition:
                'Kuvvetin dönme noktasına dik uzaklığıyla çarpımına eşit olan döndürme etkisidir (tau = F*d).',
            },
            {
              term: 'Kuvvet Kazancı',
              definition:
                'Basit makinede dengelenen yükün uygulanan kuvvete oranıdır (P / F).',
            },
          ],
          ornekler: [
            {
              soru: 'Adımı a = 2 mm ve kol uzunluğu b = 10 cm olan bir vidada kuvvet kazancı kaçtır? (pi = 3)',
              cozum:
                'Vida denge eşitliği F * 2*pi*b = R * a şeklindedir. b = 100 mm olduğundan R / F = (2 * 3 * 100) / 2 = 300 bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'fiz11-u2',
      title: 'Elektrik ve Manyetizma',
      order: 2,
      topics: [
        {
          id: 'fiz11-u2-t1',
          unitId: 'fiz11-u2',
          title: 'Elektriksel Kuvvet, Elektrik Alan ve Elektriksel Potansiyel',
          kazanimlar: [
            '11.2.1.1. Coulomb yasasını ve noktasal yüklerin oluşturduğu elektrik alanı vektörel olarak hesaplar.',
            '11.2.2.1. Elektriksel potansiyel enerji, potansiyel ve elektriksel iş kavramlarını ilişkilendirir.',
          ],
          ozet:
            'Coulomb kuvveti ve elektrik alan vektörel, elektriksel potansiyel ve potansiyel enerji ise skaler büyüklüklerdir (yük işaretleri formüllere yazılır).',
          konuAnlatimi:
            'Aralarında d uzaklığı bulunan q1 ve q2 noktasal yüklerinin birbirine uyguladığı Coulomb kuvveti F = k * |q1 * q2| / d^2 şeklindedir. Aynı işaretli yükler iter, zıt işaretliler çeker. Elektrik alan, birim (+1 C) test yüküne etkiyen kuvvettir: E = k * |q| / d^2. Alan çizgileri artı yükten dışarı, eksi yüke içeri doğru çizilir ve birbirini asla kesmez.\n\nElektriksel potansiyel enerji E_p = k * q1 * q2 / d, bir noktadaki elektriksel potansiyel ise V = k * q / d bağıntısıyla bulunur. Skaler oldukları için yüklerin (+) veya (-) işaretleri işleme doğrudan katılır. Bir q yükünü A noktasından B noktasına taşımak için yapılan elektriksel iş W_AB = q * (V_B - V_A) olur. Yapılan iş pozitifse elektriksel kuvvetlere karşı dış iş yapılmış ve sistemin potansiyel enerjisi artmıştır.',
          anahtarKavramlar: [
            {
              term: 'Coulomb Yasası',
              definition:
                'İki noktasal yük arasındaki etkileşim kuvvetinin yükler çarpımıyla doğru, uzaklığın karesiyle ters orantılı olmasıdır.',
            },
            {
              term: 'Elektriksel Potansiyel',
              definition:
                'Birim pozitif yük başına düşen elektriksel potansiyel enerjidir (V = k*q / d, birimi Volt).',
            },
          ],
          ornekler: [
            {
              soru: 'Aralarındaki uzaklık d olan +q ve -2q yüklerinin potansiyel enerjisi kaç k*q^2/d olur?',
              cozum:
                'Skaler işaretlerle birlikte E_p = k*(+q)*(-2q)/d = -2*k*q^2/d bulunur.',
            },
          ],
        },
        {
          id: 'fiz11-u2-t2',
          unitId: 'fiz11-u2',
          title: 'Düzgün Elektrik Alan ve Sığa (Kondansatörler)',
          kazanimlar: [
            '11.2.3.1. Paralel levhalar arasındaki düzgün elektrik alanı ve yüklü parçacıkların hareketini inceler.',
            '11.2.4.1. Sığanın bağlı olduğu değişkenleri ve sığaçların kullanım alanlarını açıklar.',
          ],
          ozet:
            'Paralel levhalar arasında elektrik alan E = V/d ile sabittir. Bir sığacın sığası yalnızca geometrisine ve aradaki dielektrik ortama bağlıdır: C = epsilon * A / d.',
          konuAnlatimi:
            'Aralarında d mesafesi olan ve V potansiyel farkına bağlı iki paralel iletken levha arasında şiddeti her yerde aynı olan E = V / d düzgün elektrik alanı oluşur. Bu alandaki q yüklü m kütleli parçacığa F = q * E = q * V / d sabit kuvveti etki eder; parçacığın ivmesi a = q*V / (m*d) olur. Bir levhadan diğerine ulaşan parçacığın kazandığı kinetik enerji mesafeden bağımsız olarak W = q * V kadardır.\n\nYük ve elektrik enerjisi depolayan devre elemanına sığaç (kondansatör) denir. Paralel levhalı bir sığacın sığası C = epsilon * A / d formülüyle hesaplanır (birimi Farad). Depolanan yük q = C * V, depolanan enerji ise E = (1/2) * C * V^2 = (1/2) * q * V olur. Sığaç üreteçten ayrılmadıysa V sabit kalır; üreteçten ayrıldıysa üzerindeki toplam yük q sabit kalır.',
          anahtarKavramlar: [
            {
              term: 'Düzgün Elektrik Alan',
              definition:
                'Paralel levhalar arasında şiddeti ve yönü her noktada aynı olan E = V/d alanıdır.',
            },
            {
              term: 'Sığa (Kapasitans)',
              definition:
                'Bir sığacın birim potansiyel fark başına depolayabildiği yük miktarıdır (C = q/V = epsilon*A/d).',
            },
          ],
          ornekler: [
            {
              soru: '12 V üreteçte yüklenen 5 mikrofaradlık bir sığaçta depolanan yük kaç mikrocoulomb olur?',
              cozum:
                'q = C * V = 5 uF * 12 V = 60 uC bulunur.',
            },
          ],
        },
        {
          id: 'fiz11-u2-t3',
          unitId: 'fiz11-u2',
          title: 'Manyetizma, Elektromanyetik İndüklenme ve Alternatif Akım',
          kazanimlar: [
            '11.2.5.1. Akım geçen düz tel, halka ve akım makarasının oluşturduğu manyetik alanı ve manyetik kuvveti hesaplar.',
            '11.2.6.1. Manyetik akı değişimi, Faraday yasası ve Lenz kanununu uygular.',
            '11.2.7.1. Alternatif akım, RLC devreleri ve transformatörlerin çalışma ilkesini açıklar.',
          ],
          ozet:
            'Manyetik akı değişimi devrede indüksiyon emk oluşturur (epsilon = -delta(Phi)/delta(t)). Lenz yasasına göre oluşan akım kendini doğuran akı değişimine karşı koyar. İdeal transformatörlerde V_p/V_s = N_p/N_s = I_s/I_p geçerlidir.',
          konuAnlatimi:
            'Akım geçen düz telden d uzaklıkta oluşan manyetik alan B = 2*k*i / d (yönü sağ el kuralıyla: başparmak akım, kıvrılan dört parmak manyetik alan). B manyetik alanı içindeki i akımı taşıyan L uzunluğundaki tele etki eden manyetik kuvvet F = B * i * L * sin(alpha), v hızıyla giren q yüklü parçacığa etki eden Lorentz kuvveti ise F = q * v * B * sin(alpha) olur.\n\nBir yüzeyden geçen manyetik alan çizgilerinin ölçüsü manyetik akı Phi = B * A * cos(theta) şeklindedir. Akı değiştiğinde iletkende indüksiyon elektromotor kuvveti epsilon = -N * delta(Phi) / delta(t) oluşur. Düzgün B alanında v hızıyla çekilen L uzunluğundaki iletken çubukta oluşan emk epsilon = B * v * L olur. Lenz kanunu, indüksiyon akımının manyetik akıdaki artışı azaltacak, azalışı ise artıracak yönde manyetik alan ürettiğini söyler.\n\nYönü ve büyüklüğü zamanla periyodik olarak değişen akıma alternatif akım (AC) denir. Bobinin ACye gösterdiği direnç XL = 2*pi*f*L (indüktif reaktans), sığacın gösterdiği direnç XC = 1 / (2*pi*f*C) (kapasitif reaktans) olur. XL = XC olduğunda devre rezonans hâlindedir ve empedans en küçük değerini (Z = R) alır. Transformatörler yalnızca AC ile çalışır ve gerilimi sarım sayılarına göre değiştirir: V_p / V_s = N_p / N_s. İdeal transformatörde güç kaybı yoktur (V_p * I_p = V_s * I_s).',
          anahtarKavramlar: [
            {
              term: 'Lenz Kanunu',
              definition:
                'İndüksiyon akımının yönü, her zaman kendisini oluşturan manyetik akı değişimine karşı koyacak şekildedir.',
            },
            {
              term: 'Empedans (Z)',
              definition:
                'Bir alternatif akım devresinde direnç, bobin ve sığacın oluşturduğu toplam eşdeğer dirençtir.',
            },
            {
              term: 'Transformatör',
              definition:
                'Elektromanyetik indüksiyon yoluyla alternatif gerilimi yükseltip alçaltan devre elemanıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Primer sarımı 400, sekonder sarımı 100 olan ideal transformatörün girişine 220 V AC uygulanırsa çıkış gerilimi kaç V olur?',
              cozum:
                'V_p / V_s = N_p / N_s => 220 / V_s = 400 / 100 = 4 => V_s = 55 V bulunur.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'fiz11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t1',
      kazanimCode: '11.1.1.1',
      difficulty: 'kazanim',
      stem: 'Aynı noktaya etki eden ve aralarında 90 derece açı bulunan F1 = 6 N ile F2 = 8 N büyüklüğündeki iki kuvvetin bileşkesi kaç Newton olur?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 150"><line x1="40" y1="120" x2="170" y2="120" stroke="#2563eb" stroke-width="2.5"/><polygon points="170,115 180,120 170,125" fill="#2563eb"/><line x1="40" y1="120" x2="40" y2="35" stroke="#dc2626" stroke-width="2.5"/><polygon points="35,35 40,25 45,35" fill="#dc2626"/><line x1="40" y1="120" x2="170" y2="35" stroke="#16a34a" stroke-dasharray="5 3" stroke-width="2"/><rect x="40" y="106" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.2"/><text x="100" y="138" font-size="12" fill="#2563eb">F2 = 8 N</text><text x="8" y="75" font-size="12" fill="#dc2626">F1 = 6 N</text><text x="112" y="65" font-size="12" fill="#16a34a">R = ?</text></svg>',
      options: [
        { key: 'A', text: '2' },
        { key: 'B', text: '7' },
        { key: 'C', text: '10' },
        { key: 'D', text: '12' },
        { key: 'E', text: '14' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'İki vektör birbirine dik olduğundan Pisagor bağıntısı uygulanır: R = kök(F1^2 + F2^2).',
        'R = kök(6^2 + 8^2) = kök(36 + 64) = kök(100) = 10 N bulunur.',
      ],
      hint: '6-8-10 özel dik üçgenini kullan.',
      tags: ['vektorler', 'bileske'],
      source: 'core',
    },
    {
      id: 'fiz11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t1',
      kazanimCode: '11.1.2.1',
      difficulty: 'standart',
      stem: 'Akıntı hızının sabit 3 m/s olduğu 60 m genişliğindeki bir nehirde, bir yüzücü suya göre 4 m/s hızla kıyıya dik olarak yüzmeye başlıyor. Yüzücü karşı kıyıya hedeflediği noktadan kaç metre uzakta çıkar?',
      options: [
        { key: 'A', text: '20' },
        { key: 'B', text: '30' },
        { key: 'C', text: '45' },
        { key: 'D', text: '60' },
        { key: 'E', text: '75' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Karşı kıyıya geçiş süresi yalnızca kıyıya dik hıza bağlıdır: t = d / v_yüzücü = 60 / 4 = 15 s.',
        'Bu süre boyunca akıntı yüzücüyü yatayda x = v_akıntı * t = 3 * 15 = 45 m sürükler.',
      ],
      hint: 'Önce karşıya geçme süresini bul, sonra akıntı hızıyla çarp.',
      tags: ['bagil-hareket', 'nehir'],
      source: 'core',
    },
    {
      id: 'fiz11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t3',
      kazanimCode: '11.1.5.2',
      difficulty: 'standart',
      stem: 'Hava direncinin ihmal edildiği ortamda yerden 80 m yükseklikten 20 m/s yatay hızla atılan bir taş, atıldığı noktanın düşeyinden kaç metre uzağa düşer? (g = 10 m/s^2)',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160"><rect x="15" y="45" width="40" height="95" fill="#cbd5e1" stroke="#334155"/><line x1="15" y1="140" x2="230" y2="140" stroke="#0f172a" stroke-width="2"/><line x1="55" y1="45" x2="105" y2="45" stroke="#dc2626" stroke-width="2"/><polygon points="105,41 113,45 105,49" fill="#dc2626"/><path d="M 55 45 Q 145 45 185 140" fill="none" stroke="#2563eb" stroke-dasharray="5 3" stroke-width="2"/><text x="65" y="36" font-size="11" fill="#dc2626">v0 = 20 m/s</text><text x="20" y="95" font-size="11" fill="#0f172a">h=80m</text><text x="115" y="154" font-size="11" fill="#0f172a">x = ?</text></svg>',
      options: [
        { key: 'A', text: '40' },
        { key: 'B', text: '60' },
        { key: 'C', text: '80' },
        { key: 'D', text: '100' },
        { key: 'E', text: '120' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Düşeyde serbest düşme yapılır: h = (1/2)*g*t^2 => 80 = 5*t^2 => t^2 = 16 => t = 4 s bulunur.',
        'Yatay hız sabit kaldığından x = v0 * t = 20 * 4 = 80 m elde edilir.',
      ],
      hint: 'h = 5*t^2 bağıntısından uçuş süresini bul.',
      tags: ['atislar', 'yatay-atis'],
      source: 'core',
    },
    {
      id: 'fiz11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t4',
      kazanimCode: '11.1.7.1',
      difficulty: 'yeni_nesil',
      stem: 'Sürtünmesiz yatay ray üzerinde +6 m/s hızla ilerleyen 2 kg kütleli bir vagon, rayda durmakta olan 4 kg kütleli başka bir vagona çarpıp kenetleniyor. Bu çarpışma sırasında ısıya dönüşen kinetik enerji kaç Joule olur?',
      options: [
        { key: 'A', text: '12' },
        { key: 'B', text: '18' },
        { key: 'C', text: '24' },
        { key: 'D', text: '30' },
        { key: 'E', text: '36' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Momentum korunumundan m1*v1 + m2*v2 = (m1 + m2)*v_ortak => 2*6 + 4*0 = 6*v_ortak => v_ortak = 2 m/s bulunur.',
        'Çarpışma öncesi kinetik enerji E_ilk = (1/2)*2*6^2 = 36 J olur.',
        'Çarpışma sonrası kinetik enerji E_son = (1/2)*6*2^2 = 12 J olur.',
        'Isıya dönüşen enerji E_ilk - E_son = 36 - 12 = 24 J elde edilir.',
      ],
      hint: 'Önce ortak hızı momentum korunumundan bul, sonra ilk ve son kinetik enerjilerin farkını al.',
      tags: ['momentum', 'carpisma', 'enerji'],
      source: 'core',
    },
    {
      id: 'fiz11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t5',
      kazanimCode: '11.1.8.1',
      difficulty: 'yeni_nesil',
      stem: 'Sol ucundaki O menteşesinden duvara bağlı 4 m uzunluğundaki homojen ve 20 N ağırlığındaki çubuk, sağ ucundan çubukla 30 derece açı yapan bir iple yatay dengede tutuluyor. O noktasından 1 m uzağa 30 N ağırlığında bir yük asılırsa ipteki gerilme kuvveti T kaç Newton olur? (sin30 = 0,5)',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150"><rect x="16" y="20" width="12" height="110" fill="#94a3b8"/><line x1="28" y1="95" x2="228" y2="95" stroke="#0f172a" stroke-width="5"/><circle cx="28" cy="95" r="4" fill="#dc2626"/><line x1="228" y1="95" x2="28" y2="25" stroke="#2563eb" stroke-width="2"/><line x1="78" y1="95" x2="78" y2="128" stroke="#0f172a" stroke-width="1.5"/><rect x="66" y="128" width="24" height="16" fill="#f59e0b"/><text x="68" y="140" font-size="10" fill="#0f172a">30N</text><text x="120" y="88" font-size="11" fill="#0f172a">P=20N (2m)</text><text x="155" y="55" font-size="11" fill="#2563eb">T</text><text x="180" y="90" font-size="10" fill="#2563eb">30°</text><text x="32" y="110" font-size="11" fill="#dc2626">O</text></svg>',
      options: [
        { key: 'A', text: '25' },
        { key: 'B', text: '30' },
        { key: 'C', text: '35' },
        { key: 'D', text: '40' },
        { key: 'E', text: '50' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Homojen çubuğun 20 N ağırlığı tam ortasından, yani O noktasından 2 m uzaklıktan aşağı etkir.',
        'O noktasına göre tork dengesi yazılır: 30*1 + 20*2 = T*sin(30)*4.',
        '30 + 40 = T * 0,5 * 4 => 70 = 2*T => T = 35 N bulunur.',
      ],
      hint: 'İpin çubuğa dik bileşeni T*sin(30) olur; çubuğun ağırlığını tam ortasından al.',
      tags: ['tork', 'denge'],
      source: 'core',
    },
    {
      id: 'fiz11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t2',
      kazanimCode: '11.2.4.1',
      difficulty: 'standart',
      stem: 'Bir üreteçte yüklü hâlde bağlı duran hava dielektrikli paralel levha sığacının levhaları arasındaki uzaklık yarıya indirilirken, levhalar arasına dielektrik katsayısı havanın 3 katı olan bir yalıtkan yerleştiriliyor. Sığacın sığası C ve üzerindeki yük q nasıl değişir?',
      options: [
        { key: 'A', text: 'C 3 katına çıkar, q değişmez.' },
        { key: 'B', text: 'C 6 katına çıkar, q değişmez.' },
        { key: 'C', text: 'C 6 katına çıkar, q 6 katına çıkar.' },
        { key: 'D', text: 'C 3/2 katına çıkar, q 3/2 katına çıkar.' },
        { key: 'E', text: 'C yarıya iner, q yarıya iner.' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Sığa formülü C = epsilon * A / d şeklindedir.',
        'epsilon 3 katına çıkıp d yarıya indiğinde C_yeni = (3*epsilon*A)/(d/2) = 6*C olur.',
        'Sığaç üreteçte bağlı kaldığı için potansiyel fark V sabittir; q = C*V bağıntısından yük de 6 katına çıkar.',
      ],
      hint: 'Üreteçte bağlı sığaçta V sabit kalır, ayrılmış sığaçta q sabit kalır.',
      tags: ['siga', 'kondansator'],
      source: 'core',
    },
    {
      id: 'fiz11-q7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t3',
      kazanimCode: '11.2.6.1',
      difficulty: 'derece',
      stem: 'Sayfa düzlemine dik B = 2 T şiddetindeki düzgün manyetik alan içinde bulunan, üzerinde R = 2 ohm direnç bağlı sürtünmesiz paralel raylarda L = 0,5 m uzunluğundaki iletken çubuk sabit v = 4 m/s hızla çekiliyor. Çubuğun sabit hızla ilerlemesi için uygulanması gereken dış kuvvet kaç Newton olur?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 130"><line x1="30" y1="30" x2="210" y2="30" stroke="#0f172a" stroke-width="2"/><line x1="30" y1="100" x2="210" y2="100" stroke="#0f172a" stroke-width="2"/><line x1="30" y1="30" x2="30" y2="100" stroke="#0f172a" stroke-width="2"/><rect x="22" y="50" width="16" height="30" fill="#fde68a" stroke="#b45309"/><text x="8" y="70" font-size="11" fill="#b45309">R</text><line x1="145" y1="22" x2="145" y2="108" stroke="#2563eb" stroke-width="4"/><line x1="149" y1="65" x2="195" y2="65" stroke="#dc2626" stroke-width="2"/><polygon points="195,61 203,65 195,69" fill="#dc2626"/><text x="160" y="57" font-size="11" fill="#dc2626">v=4 m/s</text><text x="80" y="70" font-size="12" fill="#475569">x  x  B = 2T</text></svg>',
      options: [
        { key: 'A', text: '1' },
        { key: 'B', text: '2' },
        { key: 'C', text: '4' },
        { key: 'D', text: '6' },
        { key: 'E', text: '8' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Hareket eden çubukta oluşan indüksiyon emk: epsilon = B * v * L = 2 * 4 * 0,5 = 4 V olur.',
        'Devreden geçen indüksiyon akımı: I = epsilon / R = 4 / 2 = 2 A bulunur.',
        'Akım geçen çubuğa harekete zıt yönde etki eden manyetik kuvvet F_m = B * I * L = 2 * 2 * 0,5 = 2 N olur.',
        'Sabit hızla çekmek için uygulanacak dış kuvvet F_dış = F_m = 2 N olmalıdır.',
      ],
      hint: 'Önce epsilon = B*v*L ve I = epsilon/R hesapla, sonra çubuğa etkiyen manyetik kuvveti F = B*I*L ile bul.',
      tags: ['manyetizma', 'induksiyon', 'faraday'],
      source: 'core',
    },
    {
      id: 'fiz11-q8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t3',
      kazanimCode: '11.2.7.1',
      difficulty: 'derece',
      stem: 'Primer sarım sayısı 200, sekonder sarım sayısı 600 olan ideal bir transformatörün primer ucuna 100 V etkin alternatif gerilim uygulanmıştır. Sekonder ucuna 60 ohm değerinde bir direnç bağlandığında primer devreden geçen akım kaç Amper olur?',
      options: [
        { key: 'A', text: '5' },
        { key: 'B', text: '10' },
        { key: 'C', text: '15' },
        { key: 'D', text: '20' },
        { key: 'E', text: '30' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'İdeal transformatörde V_p / V_s = N_p / N_s => 100 / V_s = 200 / 600 = 1/3 => V_s = 300 V bulunur.',
        'Sekonder akımı Ohm yasasından I_s = V_s / R = 300 / 60 = 5 A olur.',
        'İdeal transformatörde giriş gücü çıkış gücüne eşittir: V_p * I_p = V_s * I_s => 100 * I_p = 300 * 5 => I_p = 15 A bulunur.',
      ],
      hint: 'Sekonder gerilimi ve akımı bulduktan sonra V_p * I_p = V_s * I_s güç eşitliğini kullan.',
      tags: ['transformator', 'alternatif-akim'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'fiz11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t3',
      kazanimCode: '11.1.5.2',
      prompt:
        'Hava direncinin ihmal edildiği ortamda yerden 40 m/s hızla yatayla 53 derece açı yapacak biçimde eğik atılan bir cismin çıkabileceği maksimum yüksekliği ve yatay menzilini adım adım hesaplayınız. (sin53 = 0,8; cos53 = 0,6; g = 10 m/s^2)',
      maxPoints: 10,
      rubric: [
        { step: 'İlk hızın yatay (24 m/s) ve düşey (32 m/s) bileşenlerini doğru bulma', points: 3 },
        { step: 'Çıkış süresini 3,2 s ve h_max = 51,2 m değerini hesaplama', points: 4 },
        { step: 'Uçuş süresini 6,4 s ve yatay menzili 153,6 m olarak bulma', points: 3 },
      ],
      modelAnswer:
        'Yatay hız vx = 40 * 0,6 = 24 m/s, düşey hız vy = 40 * 0,8 = 32 m/s olur. Çıkış süresi t_çıkış = vy / g = 32 / 10 = 3,2 s olduğundan maksimum yükseklik h_max = vy^2 / (2g) = 1024 / 20 = 51,2 m bulunur. Toplam uçuş süresi t_uçuş = 2 * 3,2 = 6,4 s olur ve yatay menzil x = vx * t_uçuş = 24 * 6,4 = 153,6 m elde edilir.',
    },
    {
      id: 'fiz11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t4',
      kazanimCode: '11.1.6.1',
      prompt:
        'Sürtünmesiz bir rayda yerden 5 m yükseklikten serbest bırakılan 2 kg kütleli bir blok, rayın yatay kısmında bulunan yay sabiti k = 800 N/m olan yaya çarpıp yayı durana kadar sıkıştırıyor. Yay en fazla kaç cm sıkışır? (g = 10 m/s^2)',
      maxPoints: 10,
      rubric: [
        { step: 'Başlangıç çekim potansiyel enerjisini E_p = m*g*h = 100 J olarak hesaplama', points: 3 },
        { step: 'Mekanik enerji korunumuyla m*g*h = (1/2)*k*x^2 eşitliğini kurma', points: 4 },
        { step: 'x = 0,5 m = 50 cm sonucunu birim dönüşümüyle yazma', points: 3 },
      ],
      modelAnswer:
        'Sürtünme olmadığı için blokun başlangıçtaki çekim potansiyel enerjisi tamamen yayda esneklik potansiyel enerjisine dönüşür. E_p = 2 * 10 * 5 = 100 J olur. 100 = (1/2) * 800 * x^2 => 400 * x^2 = 100 => x^2 = 1/4 => x = 0,5 m = 50 cm bulunur.',
    },
    {
      id: 'fiz11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t3',
      kazanimCode: '11.2.6.1',
      prompt:
        'Bir bobinin içine bir çubuk mıknatısın N kutbu hızla yaklaştırıldığında bobinde neden bir indüksiyon akımı oluştuğunu Faraday ve Lenz yasaları çerçevesinde açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Mıknatısın yaklaşmasıyla bobinden geçen manyetik akının arttığını belirtme', points: 3 },
        { step: 'Faraday yasasına göre zamana bağlı akı değişiminin indüksiyon emk ürettiğini açıklama', points: 3 },
        { step: 'Lenz yasasına göre bobinin yaklaşan N kutbunu itecek (N kutbu oluşturacak) yönde akım ürettiğini açıklama', points: 4 },
      ],
      modelAnswer:
        'Mıknatıs bobine yaklaşırken bobin sarımlarının içinden geçen manyetik alan çizgilerinin sayısı, yani manyetik akı artar. Faraday yasasına göre manyetik akıdaki bu zamana bağlı değişim bobin uçlarında bir indüksiyon emk (epsilon = -N*delta Phi / delta t) oluşturur. Lenz kanununa göre oluşan indüksiyon akımı, artan akıyı azaltmak için mıknatısın yaklaşan N kutbunu itecek biçimde bobinin o ucunda N kutbu meydana getirir.',
    },
  ],
  flashcards: [
    {
      id: 'fiz11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t1',
      front: 'Nehir problemlerinde akıntı hızı yüzücünün karşı kıyıya geçme süresini etkiler mi?',
      back: 'Hayır. Geçiş süresi yalnızca nehir genişliğine ve yüzücünün kıyıya dik hız bileşenine (t = d / v_dik) bağlıdır.',
      hint: 'Akıntı hızı nehir kıyısına paraleldir.',
      tags: ['bagil-hareket'],
    },
    {
      id: 'fiz11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t3',
      front: 'Aynı ilk hızla eğik atılan iki cismin yatay menzilleri hangi açı koşulunda eşit olur?',
      back: 'Atış açılarının toplamı 90 derece olduğunda (örneğin 30 ve 60 derece) menziller eşit olur.',
      hint: 'sin(2*alpha) ifadesini düşün.',
      tags: ['atislar'],
    },
    {
      id: 'fiz11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t4',
      front: 'Kuvvet-zaman (F-t) grafiğinin altındaki alan neyi verir?',
      back: 'Cisme uygulanan itmeyi (I), yani çizgisel momentum değişimini (delta P) verir.',
      hint: 'I = F * delta(t).',
      tags: ['momentum', 'itme'],
    },
    {
      id: 'fiz11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u1',
      topicId: 'fiz11-u1-t5',
      front: 'Bir cismin statik dengede kalması için gereken iki şart nedir?',
      back: '1) Üzerindeki net kuvvet sıfır olmalıdır (Sigma F = 0). 2) Herhangi bir noktaya göre net tork sıfır olmalıdır (Sigma tau = 0).',
      hint: 'Hem öteleme hem dönme olmamalıdır.',
      tags: ['tork', 'denge'],
    },
    {
      id: 'fiz11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t1',
      front: 'Elektrik alan ve elektriksel potansiyelden hangisi vektörel, hangisi skalerdir?',
      back: 'Elektrik alan (E) vektörel, elektriksel potansiyel (V) skalerdir.',
      hint: 'Potansiyel hesabında yük işaretleri doğrudan toplanır.',
      tags: ['elektrik'],
    },
    {
      id: 'fiz11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t2',
      front: 'Paralel levhalı bir sığacın sığası (C) hangi büyüklüklere bağlıdır?',
      back: 'Levhalar arası ortamın dielektrik katsayısına (epsilon), levha alanına (A) ve levhalar arası uzaklığa (d): C = epsilon * A / d.',
      hint: 'Uygulanan gerilime veya yüke bağlı değildir.',
      tags: ['siga'],
    },
    {
      id: 'fiz11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t3',
      front: 'RLC alternatif akım devresinde rezonans koşulu nedir?',
      back: 'İndüktif reaktansın kapasitif reaktansa eşit olmasıdır (XL = XC). Bu durumda empedans en küçük (Z = R), akım en büyük olur.',
      hint: 'Bobin ve sığaç dirençleri birbirini sıfırlar.',
      tags: ['alternatif-akim'],
    },
    {
      id: 'fiz11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'fizik',
      unitId: 'fiz11-u2',
      topicId: 'fiz11-u2-t3',
      front: 'Transformatörler doğru akım (DC) ile neden çalışmaz?',
      back: 'Sabit DC akım zamanla değişen bir manyetik akı oluşturmaz; akı değişimi olmadan sekonder bobinde indüksiyon gerilimi doğmaz.',
      hint: 'Faraday yasasındaki delta(Phi)/delta(t) terimini hatırla.',
      tags: ['transformator'],
    },
  ],
};
