import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade11Kimya: SubjectCurriculum = {
  id: 'kimya',
  name: 'Kimya',
  grade: 11,
  curriculumVersion: 'eski_ayt',
  track: 'sayisal',
  description:
    '11. sınıf Anadolu ve Fen Lisesi kimya müfredatı: modern atom teorisi, gazlar, sıvı çözeltiler ve çözünürlük, kimyasal tepkimelerde enerji, hız ve denge.',
  units: [
    {
      id: 'kim11-u1',
      title: 'Modern Atom Teorisi',
      order: 1,
      topics: [
        {
          id: 'kim11-u1-t1',
          unitId: 'kim11-u1',
          title: 'Atomun Kuantum Modeli, Elektron Dizilimleri ve Periyodik Özellikler',
          kazanimlar: [
            '11.1.1.1. Kuantum sayılarını ve orbitallerin enerji sıralamasını açıklar.',
            '11.1.2.1. Aufbau, Pauli ve Hund kurallarına göre atom ve iyonların elektron dizilimini yazar.',
            '11.1.3.1. Periyodik özelliklerin değişimini ve yükseltgenme basamaklarını açıklar.',
          ],
          ozet:
            'Modern atom modelinde elektronların bulunma olasılığının yüksek olduğu bölgelere orbital denir; orbitaller dört kuantum sayısıyla (n, l, ml, ms) tanımlanır.',
          konuAnlatimi:
            'Heisenberg belirsizlik ilkesine göre bir elektronun konumu ve hızı aynı anda kesin olarak ölçülemez. Bu yüzden Bohr modelindeki kesin yörüngeler yerine elektron bulutu (orbital) kavramı kullanılır. Baş kuantum sayısı (n = 1, 2, 3...) elektronun enerji düzeyini, açısal momentum kuantum sayısı (l = 0, 1, ..., n-1) orbital türünü (l=0: s, l=1: p, l=2: d, l=3: f), manyetik kuantum sayısı (ml = -l ile +l arası) orbitalin uzaydaki yönelimini, spin kuantum sayısı (ms = +1/2 veya -1/2) ise elektronun kendi ekseni etrafındaki dönme yönünü belirtir.\n\nElektron dizilimi üç kurala göre yazılır: Aufbau ilkesine göre elektronlar önce enerjisi en düşük (n + l değeri en küçük) orbitalden başlayarak yerleşir (n + l eşitse n değeri küçük olan önce dolar). Pauli dışlama ilkesine göre bir atomda dört kuantum sayısı da aynı olan iki elektron bulunamaz; bir orbital en fazla zıt spinli iki elektron alır. Hund kuralına göre eş enerjili orbitallere elektronlar önce aynı spinli ve teker teker yerleşir.\n\nSon orbitali tam dolu (s2, p6, d10, f14) veya yarı dolu (s1, p3, d5, f7) olan atomlar küresel simetri kazanır ve daha kararlı olur. Bu nedenle 24Cr ([Ar] 4s1 3d5) ve 29Cu ([Ar] 4s1 3d10) atomlarında 4s orbitalinden 3d orbitaline kendiliğinden elektron geçer. Katyon oluşurken elektron her zaman baş kuantum sayısı en büyük olan en dış kabuktan koparılır (örneğin Fe atomundan ilk elektronlar 3d yerine 4s orbitalinden kopar).',
          anahtarKavramlar: [
            {
              term: 'Orbital',
              definition:
                'Elektronun çekirdek çevresinde bulunma olasılığının en yüksek olduğu üç boyutlu hacimsel bölgedir.',
            },
            {
              term: 'Küresel Simetri',
              definition:
                'Elektron dizilimindeki son orbital türünün tüm alt orbitallerinin tam dolu veya yarı dolu olması durumudur.',
            },
            {
              term: 'Hund Kuralı',
              definition:
                'Eş enerjili orbitallere elektronların önce aynı spinle tek tek yerleşmesi, sonra eşleşmesidir.',
            },
          ],
          ornekler: [
            {
              soru: 'n = 3, l = 2 kuantum sayılarına sahip alt kabukta en fazla kaç elektron bulunabilir?',
              cozum:
                'n = 3 ve l = 2, 3d alt kabuğunu gösterir. ml değerleri -2, -1, 0, +1, +2 olmak üzere 5 orbital vardır. Her orbital 2 elektron alacağından en fazla 10 elektron bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'kim11-u2',
      title: 'Gazlar',
      order: 2,
      topics: [
        {
          id: 'kim11-u2-t1',
          unitId: 'kim11-u2',
          title: 'Gaz Yasaları, İdeal Gaz Denklemi, Kinetik Teori ve Gerçek Gazlar',
          kazanimlar: [
            '11.2.1.1. Gazların basınç, hacim, sıcaklık ve mol sayısı ilişkilerini açıklar.',
            '11.2.2.1. İdeal gaz yasası ve kısmi basınçlarla ilgili hesaplamalar yapar.',
            '11.2.3.1. Graham difüzyon yasasını ve gerçek gazların idealden sapma koşullarını yorumlar.',
          ],
          ozet:
            'İdeal gaz davranışı P·V = n·R·T denklemiyle ifade edilir. Gazların yayılma hızı mutlak sıcaklığın kareköküyle doğru, mol kütlesinin kareköküyle ters orantılıdır.',
          konuAnlatimi:
            'Gazların durumunu dört değişken belirler: basınç (P, atm), hacim (V, L), mol sayısı (n) ve mutlak sıcaklık (T, Kelvin; T = t°C + 273). Boyle yasasına göre sabit sıcaklık ve molde P·V sabittir; Charles yasasına göre sabit basınçta V/T sabittir; Avogadro yasasına göre sabit sıcaklık ve basınçta V/n sabittir. Bu yasalar P·V = n·R·T ideal gaz denkleminde birleşir (R = 0,082 L·atm/(mol·K) veya 22,4/273). Gaz yoğunluğu P·MA = d·R·T bağıntısıyla hesaplanır.\n\nBir gaz karışımındaki her gazın tek başına oluşturduğu basınca kısmi basınç denir (Dalton Yasası). Bir A gazının kısmi basıncı P_A = P_toplam · (n_A / n_toplam) bağıntısıyla bulunur. Kinetik teoriye göre aynı sıcaklıktaki tüm gazların ortalama kinetik enerjileri eşittir. Graham difüzyon yasasına göre iki gazın yayılma hızları oranı v1 / v2 = kök((MA2 · T1) / (MA1 · T2)) olur.\n\nDoğadaki gerçek gazlar yüksek sıcaklıkta, düşük basınçta ve düşük mol kütlesinde ideale yaklaşır. Sıcaklık kritik sıcaklığın altına düşürüldüğünde gazlar basınç uygulanarak sıvılaştırılabilir; Joule-Thomson olayında hızla genleşen gaz molekülleri kendi enerjilerini harcadıkları için ortamı soğutur.',
          anahtarKavramlar: [
            {
              term: 'İdeal Gaz Denklemi',
              definition:
                'Moleküller arası çekim kuvvetinin ve öz hacmin ihmal edildiği gazlar için P·V = n·R·T bağıntısıdır.',
            },
            {
              term: 'Graham Difüzyon Yasası',
              definition:
                'Gazların yayılma hızlarının mol kütlelerinin kareköküyle ters orantılı olmasını ifade eden yasadır.',
            },
            {
              term: 'Kritik Sıcaklık',
              definition:
                'Bir gazın ne kadar basınç uygulanırsa uygulansın sıvılaştırılamadığı en yüksek sıcaklık sınırıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'Aynı sıcaklıkta CH4 (MA = 16) ve SO2 (MA = 64) gazlarının difüzyon hızları oranı v(CH4)/v(SO2) kaçtır?',
              cozum:
                'v(CH4)/v(SO2) = kök(64 / 16) = kök(4) = 2 bulunur. CH4 gazı SO2 gazından 2 kat hızlı yayılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'kim11-u3',
      title: 'Sıvı Çözeltiler ve Çözünürlük',
      order: 3,
      topics: [
        {
          id: 'kim11-u3-t1',
          unitId: 'kim11-u3',
          title: 'Derişim Birimleri, Koligatif Özellikler ve Çözünürlük',
          kazanimlar: [
            '11.3.2.1. Molarite, molalite, mol kesri ve ppm derişim birimleriyle hesaplamalar yapar.',
            '11.3.3.1. Buhar basıncı alçalması, kaynama noktası yükselmesi ve donma noktası alçalmasını hesaplar.',
            '11.3.4.1. Sıcaklık ve basıncın katı ve gazların çözünürlüğüne etkisini açıklar.',
          ],
          ozet:
            'Molarite 1 litre çözeltideki mol sayısı (M = n/V), molalite 1 kg çözücüdeki mol sayısıdır (m = n/kg). Uçucu olmayan katı eklendikçe kaynama noktası yükselir, donma noktası düşer.',
          konuAnlatimi:
            'Çözünme sürecinde "benzer benzeri çözer" ilkesi geçerlidir: polar maddeler polar çözücülerde, apolar maddeler apolar çözücülerde iyi çözünür. Molarite M = n / V(L) bağıntısıyla hesaplanır; çözelti seyreltildiğinde veya deriştirildiğinde çözünen mol sayısı sabit kaldığı için M1·V1 = M2·V2 eşitliği kullanılır. Molalite m = n_çözünen / m_çözücü(kg) olarak tanımlanır ve sıcaklıktan etkilenmez.\n\nÇözünen maddenin türüne değil yalnızca birim hacimdeki toplam tanecik derişimine bağlı özelliklere koligatif özellikler denir. Raoult yasasına göre uçucu olmayan bir katı eklendiğinde çözeltinin buhar basıncı düşer (P_çözelti = P0 · X_çözücü). Kaynama noktası yükselmesi delta T_k = K_k · m · i, donma noktası alçalması ise delta T_d = K_d · m · i formülleriyle hesaplanır (i, formül başına oluşan iyon sayısıdır; şeker gibi moleküler katılarda i = 1, NaCl için i = 2, CaCl2 için i = 3 alınır).\n\nGazların sudaki çözünürlüğü daima ekzotermiktir; bu nedenle sıcaklık arttıkça gazların çözünürlüğü azalır, basınç arttıkça artar. Katı ve sıvıların çözünürlüğü basınçtan etkilenmez.',
          anahtarKavramlar: [
            {
              term: 'Molarite (M)',
              definition: '1 litre çözeltide çözünmüş maddenin mol sayısıdır (M = n / V).',
            },
            {
              term: 'Koligatif Özellik',
              definition:
                'Çözünenin kimyasal cinsinden bağımsız olarak yalnızca çözeltideki toplam tanecik derişimine bağlı özelliklerdir.',
            },
          ],
          ornekler: [
            {
              soru: '0,4 M 200 mL NaCl çözeltisine kaç mL saf su eklenirse derişim 0,1 M olur?',
              cozum:
                'M1·V1 = M2·V2 => 0,4 · 200 = 0,1 · V2 => V2 = 800 mL olur. Eklenmesi gereken su 800 - 200 = 600 mL bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'kim11-u4',
      title: 'Kimyasal Tepkimelerde Enerji',
      order: 4,
      topics: [
        {
          id: 'kim11-u4-t1',
          unitId: 'kim11-u4',
          title: 'Tepkime Entalpisi, Oluşum Entalpisi, Bağ Enerjisi ve Hess Yasası',
          kazanimlar: [
            '11.4.1.1. Endotermik ve ekzotermik tepkimeleri potansiyel enerji grafikleriyle yorumlar.',
            '11.4.2.1. Standart oluşum entalpisi ve ortalama bağ enerjilerinden tepkime entalpisini hesaplar.',
            '11.4.3.1. Hess yasasını kullanarak tepkime ısılarının toplanabilirliğini uygular.',
          ],
          ozet:
            'Tepkime entalpisi delta H = Sigma H_ürün - Sigma H_giren formülüyle hesaplanır. delta H < 0 ise tepkime ekzotermik, delta H > 0 ise endotermiktir.',
          konuAnlatimi:
            'Sabit basınçta bir tepkimede alınan veya verilen ısıya tepkime entalpisi (delta H) denir. Ürünlerin toplam entalpisi girenlerden küçükse ısı açığa çıkar (delta H < 0, ekzotermik); büyükse ortamdan ısı alınır (delta H > 0, endotermik). Elementlerin standart koşullardaki (25°C, 1 atm) en kararlı hâllerinin oluşum entalpisi sıfır kabul edilir. Tepkime entalpisi delta H = Sigma delta H°_f(ürünler) - Sigma delta H°_f(girenler) bağıntısıyla bulunur.\n\nBağ enerjileri üzerinden hesaplamada sıra tersine döner: bağ kırılması ısı alır, bağ oluşumu ısı verir. Bu yüzden delta H = Sigma E_kırılan(girenler) - Sigma E_oluşan(ürünler) kullanılır. Hess yasasına göre bir tepkime birden fazla basamakta gerçekleşiyorsa toplam entalpi ara basamakların entalpileri toplamına eşittir. Bir tepkime ters çevrilirse delta H işaret değiştirir, bir katsayıyla çarpılırsa delta H de aynı sayıyla çarpılır.',
          anahtarKavramlar: [
            {
              term: 'Standart Oluşum Entalpisi',
              definition:
                '1 mol bileşiğin standart koşullarda elementlerinin en kararlı hâllerinden oluşması sırasındaki ısı değişimidir.',
            },
            {
              term: 'Hess Yasası',
              definition:
                'Bir tepkimenin entalpi değişiminin izlenen yola bağlı olmayıp yalnızca ilk ve son hâle bağlı olduğunu belirten toplanabilirlik yasasıdır.',
            },
          ],
          ornekler: [
            {
              soru: 'A -> B tepkimesi için delta H = +40 kJ ve B -> C tepkimesi için delta H = -100 kJ ise C -> A tepkimesinin delta H değeri kaç kJ olur?',
              cozum:
                'İki tepkime toplanırsa A -> C için delta H = +40 + (-100) = -60 kJ olur. Ters çevrilirse C -> A için delta H = +60 kJ bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'kim11-u5',
      title: 'Kimyasal Tepkimelerde Hız',
      order: 5,
      topics: [
        {
          id: 'kim11-u5-t1',
          unitId: 'kim11-u5',
          title: 'Çarpışma Teorisi, Hız Denklemi ve Hıza Etki Eden Faktörler',
          kazanimlar: [
            '11.5.1.1. Etkin çarpışma ve aktifleşme enerjisi kavramlarını açıklar.',
            '11.5.2.1. Tek basamaklı ve mekanizmalı tepkimelerde hız bağıntısını yazar.',
            '11.5.2.2. Derişim, sıcaklık, katalizör ve temas yüzeyinin tepkime hızına etkisini yorumlar.',
          ],
          ozet:
            'Mekanizmalı bir tepkimenin hızını en yavaş (aktifleşme enerjisi en yüksek) basamak belirler. Katalizör aktifleşme enerjisini düşürerek tepkimeyi hızlandırır ancak delta H değerini değiştirmez.',
          konuAnlatimi:
            'Bir çarpışmanın ürünle sonuçlanması (etkin çarpışma) için taneciklerin uygun geometride çarpışması ve en az eşik (aktifleşme) enerjisi Ea kadar kinetik enerjiye sahip olması gerekir. Aktifleşme enerjisi her zaman pozitiftir ve tepkimenin entalpisini delta H = Ea_ileri - Ea_geri ilişkisi belirler.\n\nHız bağıntısına yalnızca girenlerdeki gazlar ve sulu çözeltiler yazılır; saf katı ve sıvıların derişimleri sabit olduğundan hız denkleminde yer almaz. Mekanizmalı tepkimelerde hız denklemi yavaş basamağın girenlerine göre yazılır. Bir basamakta oluşup sonraki basamakta harcanan maddeye ara ürün, ilk basamakta girip son basamakta değişmeden çıkan maddeye katalizör denir.\n\nSıcaklık artışı hem taneciklerin hızını hem de eşik enerjisini aşan tanecik sayısını artırdığından tüm tepkimeleri (endotermik ve ekzotermik) hızlandırır ve hız sabiti k değerini büyütür. Katalizör, Ea_ileri ve Ea_geri değerlerini eşit miktarda düşürür; bu nedenle delta H değişmez.',
          anahtarKavramlar: [
            {
              term: 'Aktifleşme Enerjisi (Ea)',
              definition:
                'Giren taneciklerin aktifleşmiş kompleks oluşturup ürüne dönüşebilmesi için aşması gereken en düşük enerji engelidir.',
            },
            {
              term: 'Hız Sabiti (k)',
              definition:
                'Tepkimenin cinsine, sıcaklığa, katalizöre ve temas yüzeyine bağlı katsayıdır; derişimden bağımsızdır.',
            },
          ],
          ornekler: [
            {
              soru: 'İleri aktifleşme enerjisi 75 kJ ve geri aktifleşme enerjisi 110 kJ olan tepkimenin entalpi değişimi kaç kJ olur?',
              cozum:
                'delta H = Ea_ileri - Ea_geri = 75 - 110 = -35 kJ bulunur (ekzotermik tepkime).',
            },
          ],
        },
      ],
    },
    {
      id: 'kim11-u6',
      title: 'Kimyasal Tepkimelerde Denge',
      order: 6,
      topics: [
        {
          id: 'kim11-u6-t1',
          unitId: 'kim11-u6',
          title: 'Kimyasal Denge, Le Chatelier İlkesi, Asit-Baz ve Çözünürlük Dengesi',
          kazanimlar: [
            '11.6.1.1. Kimyasal dengeyi ve Kc ile Kp arasındaki ilişkiyi (Kp = Kc·(R·T)^delta n) kurar.',
            '11.6.2.1. Le Chatelier ilkesine göre derişim, hacim/basınç ve sıcaklığın dengeye etkisini analiz eder.',
            '11.6.3.1. Sulu çözeltilerde pH, pOH, zayıf asit-baz dengesi, tampon çözelti ve titrasyon hesaplamaları yapar.',
            '11.6.4.1. Çözünürlük çarpımı (Kçç) ve ortak iyon etkisini hesaplar.',
          ],
          ozet:
            'Dengede ileri ve geri tepkime hızları eşitlenir, madde derişimleri sabit kalır. Denge sabitleri (Kc, Kp, Ka, Kb, Kçç) yalnızca sıcaklıkla değişir.',
          konuAnlatimi:
            'Kapalı bir kapta ve sabit sıcaklıkta ileri tepkime hızı geri tepkime hızına eşitlendiğinde sistem dinamik dengeye ulaşır. Derişimler türünden denge sabiti Kc = [ürünler] / [girenler] (saf katı ve sıvılar yazılmaz). Kısmi basınçlar türünden denge sabiti Kp = Kc · (R·T)^delta n formülüyle ilişkilidir (delta n = gaz ürün katsayıları toplamı - gaz giren katsayıları toplamı). Le Chatelier ilkesine göre dengedeki bir sisteme dışarıdan bir etki yapıldığında sistem bu etkiyi azaltacak yöne kayar. Denge sabiti Kc yalnızca sıcaklıkla değişir; derişim, basınç veya katalizör Kc değerini değiştirmez.\n\n25°C sıcaklıkta saf suyun otoiyonizasyon sabiti Ksu = [H+][OH-] = 10^-14 ve pH + pOH = 14 olur. Kuvvetli asit ve bazlar suda %100 iyonlaşırken zayıf asitler (Ka) ve zayıf bazlar (Kb) kısmen iyonlaşır; eşlenik asit-baz çifti için Ka · Kb = Ksu geçerlidir. Az çözünen iyonik katıların doygun sulu çözeltilerindeki iyon derişimleri çarpımı Kçç (çözünürlük çarpımı) olarak adlandırılır; ortama ortak iyon eklenmesi dengeyi katı yönüne kaydırarak çözünürlüğü azaltır.',
          anahtarKavramlar: [
            {
              term: 'Le Chatelier İlkesi',
              definition:
                'Dengedeki bir sisteme dış etki uygulandığında sistemin bu etkiyi kısmen giderecek yönde tepki vermesidir.',
            },
            {
              term: 'Tampon Çözelti',
              definition:
                'Zayıf asit ve eşlenik tuzu (veya zayıf baz ve eşlenik tuzu) içeren, az miktarda asit/baz eklendiğinde pH değişimine direnen çözeltidir.',
            },
            {
              term: 'Çözünürlük Çarpımı (Kçç)',
              definition:
                'Az çözünen bir tuzun doygun çözeltisindeki iyon derişimlerinin katsayıları üs alınarak çarpılmasıyla bulunan denge sabitidir.',
            },
          ],
          ornekler: [
            {
              soru: '25°C sıcaklıkta [H+] = 10^-3 M olan bir sulu çözeltinin pH ve pOH değerleri kaçtır?',
              cozum:
                'pH = -log(10^-3) = 3 bulunur. 25°C sıcaklıkta pH + pOH = 14 olduğundan pOH = 11 olur.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'kim11-q1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u1',
      topicId: 'kim11-u1-t1',
      kazanimCode: '11.1.2.1',
      difficulty: 'kazanim',
      stem: 'Atom numarası 24 olan krom (24Cr) atomunun temel hâl elektron dizilimiyle ilgili aşağıdakilerden hangisi doğrudur?',
      options: [
        { key: 'A', text: 'Elektron dizilimi 4s2 3d4 ile biter.' },
        { key: 'B', text: '4s orbitalinde 1, 3d orbitallerinde 5 elektron bulunur ve küresel simetri gösterir.' },
        { key: 'C', text: 'l = 2 kuantum sayısına sahip toplam 4 elektronu vardır.' },
        { key: 'D', text: 's orbitallerindeki toplam elektron sayısı 8 olur.' },
        { key: 'E', text: 'Temel hâlde tüm orbitalleri tam doludur.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '24Cr atomu küresel simetri kararlılığı nedeniyle [Ar] 4s2 3d4 yerine [Ar] 4s1 3d5 şeklinde dizilir.',
        'Bu dizilimde s orbitallerinde 2 + 2 + 2 + 1 = 7 elektron, 3d (l = 2) orbitallerinde ise 5 yarı dolu elektron bulunur.',
        'Son alt kabuk (3d5) yarı dolu olduğu için atom küresel simetri özelliği gösterir.',
      ],
      hint: '24Cr ve 29Cu istisnasını hatırla.',
      tags: ['modern-atom', 'elektron-dizilimi', 'kuresel-simetri'],
      source: 'core',
    },
    {
      id: 'kim11-q2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u2',
      topicId: 'kim11-u2-t1',
      kazanimCode: '11.2.2.1',
      difficulty: 'standart',
      stem: '27°C sıcaklıkta 4,1 litre hacimli sabit hacimli kapalı bir kapta 0,5 mol ideal gaz bulunmaktadır. Kaptaki gaz basıncı kaç atm olur? (R = 0,082 L·atm/(mol·K))',
      options: [
        { key: 'A', text: '1,5' },
        { key: 'B', text: '2' },
        { key: 'C', text: '3' },
        { key: 'D', text: '4,5' },
        { key: 'E', text: '6' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Sıcaklık Kelvin birimine çevrilir: T = 27 + 273 = 300 K.',
        'İdeal gaz denkleminde P · V = n · R · T yerine yazılır: P · 4,1 = 0,5 · 0,082 · 300.',
        '0,082 · 300 = 24,6 ve 0,5 · 24,6 = 12,3 bulunur.',
        'P = 12,3 / 4,1 = 3 atm elde edilir.',
      ],
      hint: 'Sıcaklığı Kelvin birimine (t + 273) çevirmeden P·V = n·R·T denklemine yazma.',
      tags: ['gazlar', 'ideal-gaz'],
      source: 'core',
    },
    {
      id: 'kim11-q3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u3',
      topicId: 'kim11-u3-t1',
      kazanimCode: '11.3.3.1',
      difficulty: 'standart',
      stem: '500 gram saf suda 0,2 mol CaCl2 katısı tamamen çözülerek sulu çözelti hazırlanıyor. Bu çözeltinin 1 atm dış basınç altında kaynamaya başlama sıcaklığı kaç °C olur? (Su için Kk = 0,52 °C/m)',
      options: [
        { key: 'A', text: '100,208' },
        { key: 'B', text: '100,416' },
        { key: 'C', text: '100,624' },
        { key: 'D', text: '101,040' },
        { key: 'E', text: '101,248' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Çözücü kütlesi 500 g = 0,5 kg olduğundan molalite m = 0,2 mol / 0,5 kg = 0,4 molal olur.',
        'CaCl2 suda 1 Ca2+ ve 2 Cl- olmak üzere toplam i = 3 iyon verir.',
        'Kaynama noktası yükselmesi delta Tk = Kk · m · i = 0,52 · 0,4 · 3 = 0,624 °C bulunur.',
        'Saf su 1 atm basınçta 100°C sıcaklıkta kaynadığından çözelti 100,624°C sıcaklıkta kaynamaya başlar.',
      ],
      hint: 'Molaliteyi kg cinsinden çözücü kütlesine bölerek bul ve CaCl2 için i = 3 al.',
      tags: ['cozeltiler', 'koligatif'],
      source: 'core',
    },
    {
      id: 'kim11-q4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u4',
      topicId: 'kim11-u4-t1',
      kazanimCode: '11.4.1.1',
      difficulty: 'yeni_nesil',
      stem: 'Aşağıdaki potansiyel enerji - tepkime koordinatı grafiği verilen tek basamaklı tepkimenin geri aktifleşme enerjisi (Ea_geri) ve entalpi değişimi (delta H) sırasıyla kaç kJ olur?',
      svgDiagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 165"><line x1="35" y1="140" x2="245" y2="140" stroke="#0f172a" stroke-width="1.6"/><line x1="35" y1="140" x2="35" y2="15" stroke="#0f172a" stroke-width="1.6"/><path d="M 45 95 L 85 95 Q 130 10 175 120 L 225 120" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="35" y1="36" x2="130" y2="36" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="35" y1="95" x2="45" y2="95" stroke="#94a3b8" stroke-dasharray="3 2"/><line x1="35" y1="120" x2="175" y2="120" stroke="#94a3b8" stroke-dasharray="4 3"/><text x="6" y="40" font-size="11" fill="#0f172a">130</text><text x="10" y="99" font-size="11" fill="#0f172a">40</text><text x="10" y="124" font-size="11" fill="#0f172a">15</text><text x="48" y="88" font-size="10" fill="#334155">Girenler</text><text x="180" y="113" font-size="10" fill="#334155">Ürünler</text><text x="132" y="156" font-size="10" fill="#0f172a">Tepkime Koordinatı</text><text x="40" y="24" font-size="10" fill="#0f172a">PE (kJ)</text></svg>',
      options: [
        { key: 'A', text: '90 kJ ve +25 kJ' },
        { key: 'B', text: '90 kJ ve -25 kJ' },
        { key: 'C', text: '115 kJ ve -25 kJ' },
        { key: 'D', text: '115 kJ ve +25 kJ' },
        { key: 'E', text: '130 kJ ve -15 kJ' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Aktifleşmiş kompleksin enerjisi 130 kJ, girenlerin enerjisi 40 kJ, ürünlerin enerjisi 15 kJ olarak okunur.',
        'Geri aktifleşme enerjisi Ea_geri = 130 - 15 = 115 kJ olur.',
        'Tepkime entalpisi delta H = H_ürün - H_giren = 15 - 40 = -25 kJ bulunur (ekzotermik).',
      ],
      hint: 'Ea_geri tepe noktası ile ürün enerjisi arasındaki farktır; delta H ise ürün eksi girendir.',
      tags: ['enerji', 'entalpi', 'grafik'],
      source: 'core',
    },
    {
      id: 'kim11-q5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u5',
      topicId: 'kim11-u5-t1',
      kazanimCode: '11.5.2.1',
      difficulty: 'standart',
      stem: 'Sabit sıcaklıkta 2X(g) + Y(g) -> Z(g) tepkimesi için üç deney sonucu şöyledir: 1. deneyde [X]=0,1 M, [Y]=0,1 M iken hız 2·10^-4 M/s; 2. deneyde [X]=0,2 M, [Y]=0,1 M iken hız 8·10^-4 M/s; 3. deneyde [X]=0,2 M, [Y]=0,3 M iken hız 2,4·10^-3 M/s ölçülüyor. Bu tepkimenin hız bağıntısı ve hız sabiti k nedir?',
      options: [
        { key: 'A', text: 'r = k·[X]·[Y], k = 0,02' },
        { key: 'B', text: 'r = k·[X]^2·[Y], k = 0,2' },
        { key: 'C', text: 'r = k·[X]^2·[Y], k = 2' },
        { key: 'D', text: 'r = k·[X]·[Y]^2, k = 0,2' },
        { key: 'E', text: 'r = k·[X]^2, k = 0,02' },
      ],
      correctKey: 'B',
      solutionSteps: [
        '1. ve 2. deneyde [Y] sabitken [X] 2 katına çıktığında hız 4 katına (2^2) çıkmıştır; tepkime X maddesine göre 2. derecedendir.',
        '2. ve 3. deneyde [X] sabitken [Y] 3 katına çıktığında hız 3 katına (8·10^-4 -> 24·10^-4) çıkmıştır; tepkime Y maddesine göre 1. derecedendir.',
        'Hız bağıntısı r = k · [X]^2 · [Y] olur. 1. deney verileri yazıldığında 2·10^-4 = k · (0,1)^2 · (0,1) = k · 10^-3 => k = 0,2 bulunur.',
      ],
      hint: 'Bir maddenin derişiminin sabit kaldığı deney çiftlerini karşılaştır.',
      tags: ['hiz', 'hiz-bagintisi'],
      source: 'core',
    },
    {
      id: 'kim11-q6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      kazanimCode: '11.6.2.1',
      difficulty: 'yeni_nesil',
      stem: 'Sabit hacimli kapalı bir kapta N2(g) + 3H2(g) <=> 2NH3(g) + ısı tepkimesi dengededir. Sistemin sıcaklığı artırıldığında yeniden kurulan denge için aşağıdakilerden hangisi gerçekleşir?',
      options: [
        { key: 'A', text: 'Denge ürünler yönüne kayar ve Kc artar.' },
        { key: 'B', text: 'Denge girenler yönüne kayar ve Kc azalır.' },
        { key: 'C', text: 'Denge girenler yönüne kayar ancak Kc değişmez.' },
        { key: 'D', text: 'Toplam mol sayısı azalır ve NH3 derişimi artar.' },
        { key: 'E', text: 'İleri tepkime hızı azalırken geri tepkime hızı artar.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Tepkime ekzotermiktir (ısı ürünler tarafındadır).',
        'Sıcaklık artırıldığında Le Chatelier ilkesine göre denge ısıyı azaltmak için girenler yönüne kayar.',
        'Ürün derişimi [NH3] azalıp giren derişimleri arttığından Kc = [NH3]^2 / ([N2][H2]^3) değeri küçülür.',
      ],
      hint: 'Ekzotermik tepkimelerde ısıyı ürünler tarafında bir madde gibi düşün.',
      tags: ['denge', 'le-chatelier'],
      source: 'core',
    },
    {
      id: 'kim11-q7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      kazanimCode: '11.6.3.1',
      difficulty: 'derece',
      stem: '25°C sıcaklıkta 250 mL 0,08 M HCl sulu çözeltisi ile 250 mL 0,10 M NaOH sulu çözeltisi karıştırılıyor. Oluşan son çözeltinin pH değeri kaç olur?',
      options: [
        { key: 'A', text: '2' },
        { key: 'B', text: '7' },
        { key: 'C', text: '11' },
        { key: 'D', text: '12' },
        { key: 'E', text: '13' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Asitten gelen n(H+) = 0,08 M · 0,25 L = 0,020 mol bulunur.',
        'Bazdan gelen n(OH-) = 0,10 M · 0,25 L = 0,025 mol bulunur.',
        'Nötrleşme sonrası artan OH- miktarı 0,025 - 0,020 = 0,005 mol olur.',
        'Toplam hacim 0,5 L olduğundan [OH-] = 0,005 / 0,5 = 0,01 = 10^-2 M => pOH = 2 ve pH = 14 - 2 = 12 elde edilir.',
      ],
      hint: 'Artan OH- mol sayısını toplam hacme (0,5 L) bölerek pOH değerini bul.',
      tags: ['asit-baz', 'notrlesme', 'ph'],
      source: 'core',
    },
    {
      id: 'kim11-q8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      kazanimCode: '11.6.4.1',
      difficulty: 'derece',
      stem: 'Belirli bir sıcaklıkta Ag2CrO4 katısının saf sudaki molar çözünürlüğü 10^-4 mol/L olarak ölçülüyor. Aynı sıcaklıkta Ag2CrO4 tuzunun çözünürlük çarpımı (Kçç) kaçtır?',
      options: [
        { key: 'A', text: '1 · 10^-8' },
        { key: 'B', text: '2 · 10^-12' },
        { key: 'C', text: '4 · 10^-12' },
        { key: 'D', text: '4 · 10^-8' },
        { key: 'E', text: '1 · 10^-12' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Çözünme denklemi: Ag2CrO4(k) <=> 2 Ag+(suda) + CrO4^2-(suda).',
        'Molar çözünürlük s = 10^-4 M ise dengede [Ag+] = 2s = 2·10^-4 M ve [CrO4^2-] = s = 10^-4 M olur.',
        'Kçç = [Ag+]^2 · [CrO4^2-] = (2·10^-4)^2 · (10^-4) = 4·10^-8 · 10^-4 = 4·10^-12 bulunur.',
      ],
      hint: 'Ag+ iyonunun katsayısı 2 olduğundan hem derişimini 2s al hem de Kçç ifadesinde karesini al.',
      tags: ['cozunurluk-dengesi', 'kcc'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'kim11-oe1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u1',
      topicId: 'kim11-u1-t1',
      kazanimCode: '11.1.2.1',
      prompt:
        'Atom numarası 26 olan demir (26Fe) atomunun temel hâl elektron dizilimini ve Fe3+ iyonunun elektron dizilimini yazarak elektronların hangi orbitallerden koptuğunu açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: '26Fe temel hâl dizilimini 1s2 2s2 2p6 3s2 3p6 4s2 3d6 olarak doğru yazma', points: 4 },
        { step: 'Elektronların önce en yüksek baş kuantum sayılı 4s orbitalinden koptuğunu belirtme', points: 3 },
        { step: 'Fe3+ iyonu için 1s2 2s2 2p6 3s2 3p6 3d5 dizilimini yazma', points: 3 },
      ],
      modelAnswer:
        '26Fe atomunun temel hâl elektron dizilimi 1s2 2s2 2p6 3s2 3p6 4s2 3d6 şeklindedir. Katyon oluşurken elektronlar daima çekirdekten en uzak, yani baş kuantum sayısı (n) en büyük olan kabuktan kopar. Bu nedenle 3 elektronun ikisi 4s orbitalinden, üçüncüsü ise 3d orbitalinden ayrılır ve Fe3+ iyonunun dizilimi 1s2 2s2 2p6 3s2 3p6 3d5 olur.',
    },
    {
      id: 'kim11-oe2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u4',
      topicId: 'kim11-u4-t1',
      kazanimCode: '11.4.2.1',
      prompt:
        'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(s) tepkimesinin standart entalpi değişimini (delta H°) hesaplayınız. (Standart oluşum entalpileri: CH4 = -75 kJ/mol, CO2 = -394 kJ/mol, H2O(s) = -286 kJ/mol)',
      maxPoints: 10,
      rubric: [
        { step: 'O2(g) elementinin standart oluşum entalpisini 0 kJ/mol alma', points: 2 },
        { step: 'Ürünlerin toplam entalpisini (-394) + 2·(-286) = -966 kJ hesaplama', points: 4 },
        { step: 'delta H° = -966 - (-75) = -891 kJ sonucunu ve tepkimenin ekzotermik olduğunu yazma', points: 4 },
      ],
      modelAnswer:
        'Elementlerin en kararlı hâllerinin standart oluşum entalpisi sıfırdır (O2 = 0). Ürünler toplamı: (-394) + 2·(-286) = -394 - 572 = -966 kJ. Girenler toplamı: (-75) + 0 = -75 kJ. Tepkime entalpisi delta H° = (-966) - (-75) = -891 kJ bulunur. Değer negatif olduğundan yanma tepkimesi ekzotermiktir.',
    },
    {
      id: 'kim11-oe3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      kazanimCode: '11.6.1.1',
      prompt:
        '2SO2(g) + O2(g) <=> 2SO3(g) tepkimesi 2 litrelik sabit hacimli kapta 0,4 mol SO2, 0,2 mol O2 ve 0,8 mol SO3 ile dengededir. Tepkimenin bu sıcaklıktaki Kc değerini hesaplayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Maddelerin molar derişimlerini 2 litreye bölerek [SO2]=0,2 M, [O2]=0,1 M, [SO3]=0,4 M bulma', points: 4 },
        { step: 'Kc = [SO3]^2 / ([SO2]^2 · [O2]) bağıntısını doğru yazma', points: 3 },
        { step: 'Kc = (0,4)^2 / ((0,2)^2 · 0,1) = 40 sonucunu hesaplama', points: 3 },
      ],
      modelAnswer:
        'Denge derişimleri: [SO2] = 0,4 / 2 = 0,2 M; [O2] = 0,2 / 2 = 0,1 M; [SO3] = 0,8 / 2 = 0,4 M olur. Denge bağıntısı Kc = [SO3]^2 / ([SO2]^2 · [O2]) = (0,16) / (0,04 · 0,1) = 0,16 / 0,004 = 40 bulunur.',
    },
  ],
  flashcards: [
    {
      id: 'kim11-fc1',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u1',
      topicId: 'kim11-u1-t1',
      front: 's, p, d ve f orbitallerinin l kuantum sayıları ve alabilecekleri maksimum elektron sayıları nelerdir?',
      back: 's (l=0): 2 e-, p (l=1): 6 e-, d (l=2): 10 e-, f (l=3): 14 e-.',
      hint: 'Orbital sayısı 2l + 1 formülüyle bulunur.',
      tags: ['modern-atom'],
    },
    {
      id: 'kim11-fc2',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u2',
      topicId: 'kim11-u2-t1',
      front: 'Gerçek gazlar hangi koşullarda ideal gaz davranışına en çok yaklaşır?',
      back: 'Yüksek sıcaklık, düşük basınç ve küçük mol kütlesi (zayıf moleküller arası çekim) koşullarında.',
      hint: 'Moleküller birbirinden uzaklaştıkça etkileşim azalır.',
      tags: ['gazlar'],
    },
    {
      id: 'kim11-fc3',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u3',
      topicId: 'kim11-u3-t1',
      front: 'Molarite (M) ile Molalite (m) arasındaki temel fark nedir?',
      back: 'Molarite 1 litre çözeltideki mol sayısıdır (sıcaklıkla değişir). Molalite 1 kg çözücüdeki mol sayısıdır (sıcaklıktan bağımsızdır).',
      hint: 'Paydada birinde hacim, diğerinde kütle vardır.',
      tags: ['cozeltiler'],
    },
    {
      id: 'kim11-fc4',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u4',
      topicId: 'kim11-u4-t1',
      front: 'Bağ enerjileri kullanılarak tepkime entalpisi delta H nasıl hesaplanır?',
      back: 'delta H = Sigma E(kırılan bağlar / girenler) - Sigma E(oluşan bağlar / ürünler).',
      hint: 'Oluşum entalpisinin aksine girenden ürün çıkarılır.',
      tags: ['enerji', 'entalpi'],
    },
    {
      id: 'kim11-fc5',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u5',
      topicId: 'kim11-u5-t1',
      front: 'Katalizör bir kimyasal tepkimede neleri değiştirir, neleri değiştirmez?',
      back: 'Aktifleşme enerjisini düşürür, hız sabiti k değerini ve tepkime hızını artırır. Tepkime entalpisini (delta H), ürün verimini ve denge sabitini değiştirmez.',
      hint: 'İleri ve geri eşik enerjilerini aynı miktarda aşağı çeker.',
      tags: ['hiz', 'katalizor'],
    },
    {
      id: 'kim11-fc6',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      front: 'Kp ile Kc arasındaki bağlantı formülü nedir?',
      back: 'Kp = Kc · (R · T)^delta n (delta n = gaz ürün katsayıları - gaz giren katsayıları).',
      hint: 'Köpek Kaçırtan kısaltmasıyla hatırlanır.',
      tags: ['denge'],
    },
    {
      id: 'kim11-fc7',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      front: 'Denge sabiti (Kc, Kp, Ka, Kb, Kçç) hangi etkiyle değişir?',
      back: 'Yalnızca sıcaklıkla değişir. Derişim, basınç, hacim veya katalizör denge sabitinin sayısal değerini değiştirmez.',
      hint: 'Tek değişken sıcaklıktır.',
      tags: ['denge'],
    },
    {
      id: 'kim11-fc8',
      grade: 11,
      curriculumVersion: 'eski_ayt',
      subjectId: 'kimya',
      unitId: 'kim11-u6',
      topicId: 'kim11-u6-t1',
      front: 'Ortak iyon eklenmesi az çözünen bir tuzun çözünürlüğünü ve Kçç değerini nasıl etkiler?',
      back: 'Çözünürlüğü azaltır (denge girenler yönüne kayar), sıcaklık sabit kaldığı için Kçç değeri değişmez.',
      hint: 'Le Chatelier ilkesini ve Kçç kuralını birlikte düşün.',
      tags: ['kcc', 'ortak-iyon'],
    },
  ],
};
