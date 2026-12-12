import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade9Cografya: SubjectCurriculum = {
  id: 'cografya',
  name: 'Coğrafya',
  grade: 9,
  curriculumVersion: 'maarif_2024',
  track: 'ortak',
  description:
    '9. sınıf Türkiye Yüzyılı Maarif Modeli Coğrafya programı; Coğrafyanın Doğası, Mekansal Bilgi Teknolojileri, Doğal Sistemler, Beşeri Sistemler, Ekonomik Faaliyetler, Afetler ve Bölgeler ünitelerini kapsar.',
  units: [
    {
      id: 'g9-cog-u1',
      title: '1. Ünite: Coğrafyanın Doğası',
      order: 1,
      topics: [
        {
          id: 'g9-cog-u1-t1',
          unitId: 'g9-cog-u1',
          title: 'Coğrafya Bilimi, Alt Dalları ve Tarihsel Gelişimi',
          kazanimlar: [
            'COĞ.9.1.1. Coğrafya biliminin konusunu, insan-doğa etkileşimini ve alt bölümlerini açıklayabilme',
            'COĞ.9.1.2. Coğrafyanın tarihsel gelişimine katkı sağlayan bilim insanlarını (Strabon, İdrisi, Piri Reis, Katip Çelebi, Humboldt) değerlendirebilme',
          ],
          ozet:
            'Coğrafya yeryüzündeki doğal ve beşeri olayları nedensellik, dağılış ve karşılıklı ilgi ilkeleriyle inceler. Fiziki coğrafya doğa unsurlarını, beşeri coğrafya ise insan faaliyetlerini konu alır.',
          konuAnlatimi:
            'Doğal ortam atmosfer (hava küre), litosfer (taş küre), hidrosfer (su küre) ve biyosfer (canlı küre) olmak üzere dört ana bileşenden oluşur. Coğrafya bu doğal ortamlarla insan arasındaki karşılıklı etkileşimi inceler. Coğrafyayı diğer bilimlerden ayıran en özgün yöntem dağılış ilkesidir; yani bir olayın yeryüzünde nerelerde görüldüğünü harita üzerinde ortaya koyar.\n\nCoğrafya iki ana dala ayrılır: jeomorfoloji (yer şekilleri), klimatoloji (iklim), hidrografya (sular) ve biyocoğrafya fiziki coğrafyanın alt dallarıdır; nüfus, yerleşme, tarım, sanayi, ulaşım ve turizm ise beşeri coğrafyanın inceleme alanlarıdır. Tarihsel süreçte İlk Çağ\'da Eratosthenes ve Amasyalı Strabon, Orta Çağ İslam dünyasında Biruni ve İdrisi, Osmanlı döneminde Kitab-ı Bahriye ile Piri Reis ve Cihannüma ile Katip Çelebi, modern dönemde ise Alexander von Humboldt ve Carl Ritter coğrafyanın bilimsel temelini kurmuştur.',
          anahtarKavramlar: [
            { term: 'Dağılış İlkesi', definition: 'Coğrafi olayların yeryüzündeki mekansal yayılışını harita ve verilerle belirleme ilkesi.' },
            { term: 'Klimatoloji', definition: 'İklim tiplerini, iklim elemanlarını ve bunların yeryüzündeki dağılışını inceleyen fiziki coğrafya dalı.' },
          ],
          ornekler: [
            {
              soru: 'Akarsuların oluşturduğu delta ovalarını inceleyen dal ile bu ovalardaki tarım üretimini inceleyen dal hangileridir?',
              cozum: 'Delta ovalarının yer şekli olarak oluşumunu jeomorfoloji (fiziki coğrafya), bu alanlardaki tarım faaliyetlerini ise tarım coğrafyası (beşeri coğrafya) inceler.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-cog-u2',
      title: '2. Ünite: Mekansal Bilgi Teknolojileri',
      order: 2,
      topics: [
        {
          id: 'g9-cog-u2-t1',
          unitId: 'g9-cog-u2',
          title: 'Harita Okuryazarlığı, İzohipsler, Türkiye\'nin Konumu ve CBS',
          kazanimlar: [
            'COĞ.9.2.1. Harita elemanlarını, ölçek hesaplamalarını ve izohips yöntemini kullanarak yer şekillerini yorumlayabilme',
            'COĞ.9.2.2. Türkiye\'nin mutlak ve göreceli konumunun sonuçlarını ve CBS/uzaktan algılama uygulamalarını açıklayabilme',
          ],
          ozet:
            'Harita kuş bakışı görünümün belirli bir ölçekle düzleme aktarılmasıdır. İzohips eğrilerinin sıklaştığı yerlerde eğim fazladır. Türkiye 36-42 kuzey paralelleri ve 26-45 doğu meridyenleri arasında yer alır.',
          konuAnlatimi:
            'Dünya küresel olduğu için düzleme aktarılırken projeksiyon yöntemleri (silindirik, konik, düzlem) kullanılır. Büyük ölçekli haritalarda (örneğin 1/25.000) payda küçüktür, ayrıntı fazladır ve hata oranı azdır; küçük ölçekli haritalarda (örneğin 1/2.000.000) ise geniş alanlar daha az ayrıntıyla gösterilir. İzohips (eş yükselti) haritalarında deniz kıyısı 0 metredir; eğriler birbirini kesmez, sıklaştıkları yerde yamaç diktir, seyreltikleri yerde eğim azdır. V harfinin sivri ucu yükseltinin arttığı yöne bakıyorsa vadi, azaldığı yöne bakıyorsa sırt oluşur.\n\nTürkiye 36°-42° kuzey paralelleri (orta kuşak, dört mevsim belirgin, güneyden kuzeye güneş ışınlarının geliş açısı küçülür) ve 26°-45° doğu meridyenleri (en doğu ile en batı arasında 19 × 4 = 76 dakika yerel saat farkı) arasındadır. Günümüzde Coğrafi Bilgi Sistemleri (CBS) ve uydu tabanlı uzaktan algılama, afet yönetiminden şehir planlamasına ve tarım rekolte tahminine kadar pek çok alanda mekansal veri katmanlarını analiz etmek için kullanılır.',
          anahtarKavramlar: [
            { term: 'İzohips (Eş Yükselti Eğrisi)', definition: 'Deniz seviyesinden aynı yükseklikteki noktaların birleştirilmesiyle elde edilen kapalı eğri.' },
            { term: 'CBS (Coğrafi Bilgi Sistemleri)', definition: 'Mekansal verileri toplayan, depolayan, katmanlar halinde analiz edip haritalayan bilgisayar tabanlı sistem.' },
          ],
          ornekler: [
            {
              soru: '1/500.000 ölçekli bir haritada iki şehir arasındaki uzaklık 6 cm ölçülüyorsa gerçek kuş uçuşu uzaklık kaç km olur?',
              cozum: 'Gerçek uzaklık = Harita uzaklığı × Ölçek paydası. 500.000 cm = 5 km olduğundan 6 × 5 = 30 km bulunur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-cog-u3',
      title: '3. Ünite: Doğal Sistemler ve Süreçler',
      order: 3,
      topics: [
        {
          id: 'g9-cog-u3-t1',
          unitId: 'g9-cog-u3',
          title: 'Hava Olayları, İklim Sistemi, İklim Tipleri ve İklim Değişikliği',
          kazanimlar: [
            'COĞ.9.3.1. Hava durumu ile iklim arasındaki farkı ve iklim elemanlarını (sıcaklık, basınç, rüzgar, nem, yağış) açıklayabilme',
            'COĞ.9.3.2. Büyük iklim tiplerini ve küresel iklim değişikliğinin nedenleri ile sonuçlarını değerlendirebilme',
          ],
          ozet:
            'Hava durumu dar alanda kısa süreli atmosfer koşulları, iklim ise geniş alanda uzun yılların (en az 30 yıl) ortalamasıdır. Sıcaklık yükseldikçe her 200 metrede yaklaşık 1 °C azalır; sera gazlarının artışı küresel iklim değişikliğini hızlandırır.',
          konuAnlatimi:
            'Atmosferin en alt katmanı olan troposferde su buharının tamamına yakını bulunduğu için tüm iklim ve hava olayları bu katmanda gerçekleşir. Sıcaklığın dağılışını güneş ışınlarının düşme açısı (enlem), yükselti, kara-deniz dağılışı, okyanus akıntıları ve bakı etkiler. Rüzgarlar her zaman yüksek basınçtan alçak basınca doğru eser; Dünya\'nın eksen hareketi (Coriolis etkisi) nedeniyle Kuzey Yarım Küre\'de sağa, Güney Yarım Küre\'de sola sapar.\n\nYeryüzünde sıcak iklimler (ekvatoral, savan, muson, çöl), ılıman iklimler (Akdeniz, okyanusal, karasal, step) ve soğuk iklimler (tundra, kutup, yüksek dağ) görülür. Fosil yakıt kullanımının artması ve ormansızlaşma nedeniyle atmosferde CO2 ve metan gibi sera gazları birikmekte, bu da küresel ortalama sıcaklık artışına, buzulların erimesine ve kuraklık ya da aşırı yağış gibi ekstrem hava olaylarının sıklaşmasına yol açmaktadır.',
          anahtarKavramlar: [
            { term: 'Troposfer', definition: 'Yeryüzüne temas eden, meteorolojik olayların gerçekleştiği en alt atmosfer katmanı.' },
            { term: 'Bağıl Nem', definition: 'Havadaki mevcut nem miktarının (mutlak nem) o sıcaklıkta havanın taşıyabileceği en fazla neme (maksimum nem) yüzde oranı.' },
          ],
          ornekler: [
            {
              soru: 'Deniz kıyısındaki (0 m) bir merkezde sıcaklık 22 °C iken aynı bölgede 1600 m yükseklikteki yaylada sıcaklık yaklaşık kaç °C olur?',
              cozum: 'Yükselti arttıkça her 200 metrede sıcaklık yaklaşık 1 °C azalır. 1600 / 200 = 8 °C düşüş olur; yaylada sıcaklık 22 - 8 = 14 °C civarındadır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-cog-u4',
      title: '4. Ünite: Beşeri Sistemler ve Süreçler',
      order: 4,
      topics: [
        {
          id: 'g9-cog-u4-t1',
          unitId: 'g9-cog-u4',
          title: 'Nüfus, Demografik Dönüşüm, Nüfus Piramitleri ve Göçler',
          kazanimlar: [
            'COĞ.9.4.1. Dünya ve Türkiye\'de nüfusun alansal dağılışını etkileyen doğal ve beşeri faktörleri analiz edebilme',
            'COĞ.9.4.2. Nüfus piramitlerinden ve demografik dönüşüm modelinden ülkelerin gelişmişlik özelliklerine dair çıkarım yapabilme',
          ],
          ozet:
            'Nüfus piramitlerinin tabanı doğum oranını, tepesi ise yaşlı nüfus oranını ve ortalama yaşam süresini gösterir. Geniş tabanlı üçgen piramit yüksek doğurganlığı, arı kovanı piramit ise gelişmiş ve dengeli nüfus yapısını yansıtır.',
          konuAnlatimi:
            'Dünya nüfusu yeryüzüne dengeli dağılmamıştır; ılıman iklim, verimli alüvyal topraklar, su kaynakları ve sanayi-ticaret merkezleri (Güneydoğu Asya, Batı Avrupa, ABD\'nin doğusu) yoğun nüfusludur. Kutup bölgeleri, büyük çöller ve çok yüksek dağlık alanlar ise seyrektir.\n\nNüfus piramitleri bir ülkenin yaş ve cinsiyet yapısını tek bakışta gösterir. Kenarları içe çökük üçgen piramit yüksek doğum ve ölüm oranlarını, düzgün üçgen piramit hızla artan genç nüfusu, arı kovanı piramit düşük doğum ve düşük ölüm oranlarına sahip gelişmiş ülkeleri, çan şeklindeki piramit ise düşük doğum sonrasında yeniden doğum artışına geçen ülkeleri temsil eder. Türkiye\'de son yıllarda doğum hızının düşmesi ve ortalama yaşam süresinin uzamasıyla piramidin tabanı daralmakta, ortanca yaş yükselmektedir.',
          anahtarKavramlar: [
            { term: 'Ortanca Yaş', definition: 'Bir toplumda nüfus küçükten büyüğe sıralandığında tam ortada kalan kişinin yaşı.' },
            { term: 'Demografik Dönüşüm', definition: 'Toplumların sanayileşme ve kentleşme sürecinde yüksek doğum-ölüm oranlarından düşük doğum-ölüm oranlarına geçiş modeli.' },
          ],
          ornekler: [
            {
              soru: 'Tabanı hızla daralan ve üst kısmı genişleyen bir nüfus piramidi ülke hakkında ne gösterir?',
              cozum: 'Doğum oranlarının azaldığını, sağlık koşullarının iyileşerek ortalama yaşam süresinin uzadığını ve nüfusun yaşlanma eğilimine girdiğini gösterir.',
            },
          ],
        },
      ],
    },
    {
      id: 'g9-cog-u5',
      title: '5. Ünite: Ekonomik Faaliyetler ve Etkileri',
      order: 5,
      topics: [
        {
          id: 'g9-cog-u5-t1',
          unitId: 'g9-cog-u5',
          title: 'Ekonomik Faaliyet Türleri ve Doğal-Beşeri Faktörler',
          kazanimlar: [
            'COĞ.9.5.1. Birincil, ikincil ve üçüncül ekonomik faaliyetleri ayırt ederek bu faaliyetleri etkileyen faktörleri açıklayabilme',
          ],
          ozet:
            'Tarım, hayvancılık ve madencilik birincil; sanayi ve enerji üretimi ikincil; eğitim, sağlık, ulaşım, turizm ve ticaret üçüncül ekonomik faaliyetlerdir. Gelişmiş ülkelerde çalışanların büyük bölümü hizmet ve bilgi sektörlerindedir.',
          konuAnlatimi:
            'İnsanların geçimini sağlamak ve ihtiyaçlarını karşılamak için yürüttüğü üretim, dağıtım ve tüketim süreçleri ekonomik faaliyetleri oluşturur. Doğrudan doğadan ham madde elde etmeye dayanan tarım, ormancılık, balıkçılık ve madencilik birincil faaliyetlerdir. Ham maddeleri işleyip ürüne dönüştüren sanayi ve inşaat ikincil faaliyetlerdir. Eğitim, sağlık, bankacılık, turizm ve lojistik gibi hizmetler üçüncül; yazılım, veri analitiği ve Ar-Ge dördüncül; üst düzey karar vericilik ise beşincil faaliyet olarak sınıflandırılır. İklim, yer şekilleri ve su kaynakları doğal faktörleri; sermaye, ulaşım ağı, iş gücü ve pazar olanakları ise beşeri faktörleri oluşturur.',
          anahtarKavramlar: [
            { term: 'Birincil Ekonomik Faaliyet', definition: 'Tarım, hayvancılık, balıkçılık ve madencilik gibi doğrudan doğadan üretim yapılan sektör.' },
            { term: 'Üçüncül Ekonomik Faaliyet', definition: 'Hizmet, eğitim, sağlık, ticaret, ulaşım ve turizm alanlarını kapsayan sektör.' },
          ],
        },
      ],
    },
    {
      id: 'g9-cog-u6',
      title: '6. Ünite: Afetler ve Sürdürülebilir Çevre',
      order: 6,
      topics: [
        {
          id: 'g9-cog-u6-t1',
          unitId: 'g9-cog-u6',
          title: 'Tehlike, Risk, Afet Türleri ve Bütüncül Afet Yönetimi',
          kazanimlar: [
            'COĞ.9.6.1. Tehlike, risk ve afet kavramlarını ayırt ederek Türkiye\'de sık görülen afetlere karşı risk azaltma yöntemlerini açıklayabilme',
          ],
          ozet:
            'Doğa olayı yerleşimlere ve insan yaşamına zarar verdiğinde afete dönüşür. Bütüncül afet yönetimi afet öncesi risk azaltma ve hazırlık, afet sırası müdahale ve afet sonrası iyileştirme aşamalarından oluşur.',
          konuAnlatimi:
            'Deprem, heyelan, sel, çığ ve orman yangını gibi doğa kaynaklı tehlikeler, yanlış arazi kullanımı ve dayanıksız yapılaşma ile birleştiğinde büyük can ve mal kayıplarına (afete) yol açar. Türkiye genç tektonik yapısı nedeniyle aktif fay hatları üzerinde yer alır (Kuzey Anadolu, Doğu Anadolu ve Batı Anadolu fay sistemleri); engebeli topoğrafya ve yoğun yağış alan Karadeniz kıyılarında heyelan ve sel riski yüksektir.\n\nModern bütüncül afet yönetimi yalnızca kriz anında kurtarma yapmaya odaklanmaz; asıl vurgu afet öncesi risk azaltma (mikrobölgeleme, dere yataklarına yapı yapmama, depreme dayanıklı bina tasarımı, ağaçlandırma ve afet çantası/toplanma alanı hazırlığı) aşamasındadır.',
          anahtarKavramlar: [
            { term: 'Bütüncül Afet Yönetimi', definition: 'Afet öncesi risk azaltma ve hazırlık ile afet sırası müdahale ve sonrası iyileştirmeyi kapsayan döngüsel yönetim süreci.' },
            { term: 'Heyelan', definition: 'Eğimli arazilerde suya doygun killi toprak ve kaya kütlelerinin yer çekimi etkisiyle aşağı kayması.' },
          ],
        },
      ],
    },
    {
      id: 'g9-cog-u7',
      title: '7. Ünite: Bölgeler, Ülkeler ve Küresel Bağlantılar',
      order: 7,
      topics: [
        {
          id: 'g9-cog-u7-t1',
          unitId: 'g9-cog-u7',
          title: 'Bölge Kavramı, Şekilsel-İşlevsel Bölgeler ve Sınırların Değişimi',
          kazanimlar: [
            'COĞ.9.7.1. Şekilsel ve işlevsel bölge türlerini sınıflandırarak bölge sınırlarının zaman içindeki değişimini yorumlayabilme',
          ],
          ozet:
            'Benzer doğal veya beşeri özellikler taşıyan alanlar şekilsel bölge, belirli bir merkez etrafında hizmet veya yönetim ağıyla örgütlenen alanlar ise işlevsel bölge olarak adlandırılır.',
          konuAnlatimi:
            'Coğrafyacılar yeryüzünü daha anlaşılır incelemek için ortak ölçütlere göre bölgelere ayırır. Şekilsel bölgeler kendi içinde doğal (dağlık bölge, Akdeniz iklim bölgesi, maki bitki bölgesi) ve beşeri (yoğun nüfuslu bölge, sanayi bölgesi, tarım bölgesi) olarak ikiye ayrılır. İşlevsel bölgeler ise bir merkezden yönetilen veya hizmet akışı sağlayan alanlardır (mülki idare bölgeleri, kalkınma projeleri olan GAP veya DOKAP, meteoroloji veya karayolları hizmet bölgeleri).\n\nDoğal şekilsel bölgelerin sınırları (örneğin dağlık alanlar) çok uzun jeolojik zamanlarda değişirken, beşeri ve işlevsel bölgelerin sınırları (sanayi bölgeleri, siyasi birlikler, kalkınma projeleri) çok daha kısa sürede değişebilir veya tamamen ortadan kalkabilir.',
          anahtarKavramlar: [
            { term: 'Şekilsel Bölge', definition: 'İklim, yer şekli, nüfus veya ekonomi gibi somut ölçütlerde benzerlik gösteren bölge.' },
            { term: 'İşlevsel Bölge', definition: 'Bir merkez ve çevresi arasındaki yönetim, hizmet, ticaret veya kalkınma etkileşimine göre oluşturulan bölge.' },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'g9-cog-q1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u2',
      topicId: 'g9-cog-u2-t1',
      kazanimCode: 'COĞ.9.2.1',
      difficulty: 'kazanim',
      stem: '1/400.000 ölçekli bir haritada A ve B kentleri arasındaki uzaklık 5 cm olarak ölçülüyor. Buna göre iki kent arasındaki gerçek kuş uçuşu uzaklık kaç kilometredir?',
      options: [
        { key: 'A', text: '10' },
        { key: 'B', text: '15' },
        { key: 'C', text: '20' },
        { key: 'D', text: '25' },
        { key: 'E', text: '40' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Ölçek paydasından 5 sıfır silinerek km cinsine çevrilir: 400.000 cm = 4 km.',
        'Haritada 1 cm gerçekte 4 km gösterdiğine göre 5 cm uzaklık 5 × 4 = 20 km olur.',
      ],
      hint: '1 km = 100.000 cm olduğu için ölçek paydasından beş sıfır atın.',
      tags: ['harita ölçeği', 'hesaplama'],
      source: 'core',
    },
    {
      id: 'g9-cog-q2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u2',
      topicId: 'g9-cog-u2-t1',
      kazanimCode: 'COĞ.9.2.1',
      difficulty: 'standart',
      stem: 'Aşağıdaki izohips haritasında deniz kıyısı (0 m) ve eş yükselti eğrileri 100\'er metre aralıkla çizilmiştir. Buna göre K ve L noktaları arasındaki yükselti farkı kaç metredir?',
      svgDiagram: `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><title>İzohips haritası K ve L noktaları</title><ellipse cx="130" cy="80" rx="105" ry="58" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="130" cy="80" rx="75" ry="42" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="130" cy="80" rx="45" ry="26" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="130" cy="80" rx="18" ry="11" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="55" cy="80" r="3.5" fill="currentColor"/><circle cx="148" cy="80" r="3.5" fill="currentColor"/><text x="15" y="25" font-size="11" fill="currentColor">Deniz (0 m)</text><text x="42" y="72" font-size="12" fill="currentColor">K</text><text x="152" y="75" font-size="12" fill="currentColor">L</text></svg>`,
      options: [
        { key: 'A', text: '100' },
        { key: 'B', text: '200' },
        { key: 'C', text: '300' },
        { key: 'D', text: '400' },
        { key: 'E', text: '500' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'En dıştaki kıyı çizgisi 0 m dir.',
        'İçe doğru her eğri 100 m arttığından K noktası 2. iç çizgide yani 100 m eğrisi üzerindedir.',
        'L noktası en içteki çizgi üzerinde yani 300 m eğrisi üzerindedir.',
        'Yükselti farkı 300 - 100 = 200 metredir.',
      ],
      hint: 'Dıştan içe doğru eğrileri 0 m, 100 m, 200 m, 300 m diye sayın.',
      tags: ['izohips', 'harita okuma'],
      source: 'core',
    },
    {
      id: 'g9-cog-q3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u3',
      topicId: 'g9-cog-u3-t1',
      kazanimCode: 'COĞ.9.3.2',
      difficulty: 'standart',
      stem: 'Yazları sıcak ve kurak, kışları ılık ve yağışlı geçen; doğal bitki örtüsü kızılçam ormanları ve bunların tahribiyle oluşan makiler olan iklim tipi aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Okyanusal iklim' },
        { key: 'B', text: 'Akdeniz iklimi' },
        { key: 'C', text: 'Savan iklimi' },
        { key: 'D', text: 'Tundra iklimi' },
        { key: 'E', text: 'Muson iklimi' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Yaz kuraklığı, ılık ve yağışlı kışlar, kızılçam ve maki bitki örtüsü 30°-40° enlemleri civarında görülen Akdeniz ikliminin ayırt edici özellikleridir.',
      ],
      hint: 'Türkiye\'nin güney ve batı kıyılarında baskın olan iklim tipini düşünün.',
      tags: ['iklim tipleri', 'akdeniz iklimi'],
      source: 'core',
    },
    {
      id: 'g9-cog-q4',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u4',
      topicId: 'g9-cog-u4-t1',
      kazanimCode: 'COĞ.9.4.2',
      difficulty: 'yeni_nesil',
      stem: 'Şekildeki gibi tabanı dar, orta ve üst yaş grupları geniş (arı kovanına yakın) bir nüfus piramidine sahip olan bir ülke için aşağıdaki çıkarımlardan hangisi yanlıştır?',
      svgDiagram: `<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg"><title>Gelişmiş ülke nüfus piramidi</title><line x1="110" y1="15" x2="110" y2="125" stroke="currentColor" stroke-width="1.5"/><path d="M 110,20 Q 75,30 62,65 Q 60,95 78,125 L 142,125 Q 160,95 158,65 Q 145,30 110,20 Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="15" y="30" font-size="10" fill="currentColor">65+ yaş</text><text x="15" y="75" font-size="10" fill="currentColor">15-64 yaş</text><text x="15" y="122" font-size="10" fill="currentColor">0-14 yaş</text></svg>`,
      options: [
        { key: 'A', text: 'Ortalama yaşam süresi uzundur.' },
        { key: 'B', text: 'Doğum oranları düşüktür.' },
        { key: 'C', text: 'Ortanca yaş yüksektir.' },
        { key: 'D', text: 'Çalışan nüfusun büyük kısmı tarım sektöründedir.' },
        { key: 'E', text: 'Sağlık ve eğitim hizmetleri gelişmiştir.' },
      ],
      correctKey: 'D',
      solutionSteps: [
        'Tabanı dar ve yaşlı nüfus oranı yüksek piramitler gelişmiş ülkelere aittir.',
        'Gelişmiş ülkelerde ortalama ömür uzun, doğum oranı düşük, ortanca yaş yüksek ve çalışanların büyük kısmı hizmet ile sanayi sektörlerindedir; tarımda çalışan oranı çok düşüktür.',
      ],
      hint: 'Gelişmiş ülkelerde çalışan nüfusun çoğunluğu hangi sektördedir?',
      tags: ['nüfus piramidi', 'gelişmişlik'],
      source: 'core',
    },
    {
      id: 'g9-cog-q5',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u7',
      topicId: 'g9-cog-u7-t1',
      kazanimCode: 'COĞ.9.7.1',
      difficulty: 'yeni_nesil',
      stem: 'Aşağıdaki bölge eşleştirmelerinden hangisinde sınırların diğerlerine göre çok daha kısa sürede değişmesi beklenir?',
      options: [
        { key: 'A', text: 'Himalaya Dağlık Bölgesi' },
        { key: 'B', text: 'Amazon Ekvatoral İklim Bölgesi' },
        { key: 'C', text: 'Avrupa Birliği Siyasi-Ekonomik Bölgesi' },
        { key: 'D', text: 'Sahra Çöl Bölgesi' },
        { key: 'E', text: 'Kuzey Anadolu Fay Hattı Bölgesi' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Dağlık alanlar, iklim kuşakları, çöller ve fay sistemleri doğal şekilsel bölgelerdir; sınırları çok yavaş değişir.',
        'Avrupa Birliği gibi beşeri-siyasi bölgelerin sınırları ise yeni üye katılımı veya ayrılmalarla (örneğin Birleşik Krallık\'ın ayrılması) kısa sürede değişebilir.',
      ],
      hint: 'Doğal bölgelerin sınırları kalıcı, beşeri ve siyasi bölgelerin sınırları değişkendir.',
      tags: ['bölge sınıflandırması', 'beşeri bölge'],
      source: 'core',
    },
    {
      id: 'g9-cog-q6',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u2',
      topicId: 'g9-cog-u2-t1',
      kazanimCode: 'COĞ.9.2.2',
      difficulty: 'derece',
      stem: 'Türkiye\'nin 36°-42° kuzey paralelleri ve 26°-45° doğu meridyenleri arasında yer alması (mutlak konum) ile üç kıtanın kesişiminde yüksek ve engebeli bir yarımada olması (göreceli konum) farklı coğrafi sonuçlar doğurur. Buna göre aşağıdakilerden hangisi yalnızca Türkiye\'nin göreceli (özel) konumunun sonucudur?',
      options: [
        { key: 'A', text: 'Güneyden kuzeye gidildikçe gece-gündüz süre farkının artması' },
        { key: 'B', text: 'Dağların güney yamaçlarının bakı nedeniyle daha fazla güneşlenmesi' },
        { key: 'C', text: 'Aynı anda kıyı şeridinde denize girilirken yüksek iç kesimlerde kayak yapılabilmesi' },
        { key: 'D', text: 'En doğu ile en batı arasında 76 dakikalık yerel saat farkı bulunması' },
        { key: 'E', text: '21 Haziran\'da yılın en uzun gündüzünün yaşanması' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'A, B, D ve E seçenekleri doğrudan enlem ve boylam değerlerine (Kuzey Yarım Küre, orta kuşak, 19 meridyen farkı) bağlı olan mutlak konum sonuçlarıdır.',
        'Aynı günde kısa mesafede farklı mevsim özelliklerinin yaşanması ise yükselti, yer şekilleri ve denizellikten kaynaklanan göreceli (özel) konum sonucudur.',
      ],
      hint: 'Enlem veya boylamla açıklanamayan, yer şekilleri ve yükseltiye bağlı sonucu seçin.',
      tags: ['mutlak konum', 'göreceli konum', 'derece'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'g9-cog-oe1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u3',
      topicId: 'g9-cog-u3-t1',
      kazanimCode: 'COĞ.9.3.1',
      prompt:
        'Hava durumu ile iklim arasındaki iki temel farkı yazınız ve her birine Türkiye\'den birer cümlelik örnek veriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'Süre ve alan farkını doğru belirtir (hava durumu kısa süreli-dar alan, iklim uzun yıllar ortalaması-geniş alan).', points: 5 },
        { step: 'Hava durumuna güncel/kısa süreli bir örnek ve iklime uzun dönemli bir örnek verir.', points: 5 },
      ],
      modelAnswer:
        'Hava durumu dar bir alanda kısa süreli (saatlik veya günlük) gerçekleşen değişken atmosfer koşullarıdır; iklim ise geniş bir bölgede uzun yıllar (en az 30 yıl) boyunca gözlenen hava olaylarının ortalama karakteridir. Hava durumu örneği: "Yarın öğleden sonra İzmir\'de sağanak yağış bekleniyor." İklim örneği: "Erzurum\'da kışlar uzun, soğuk ve kar yağışlı geçer."',
    },
    {
      id: 'g9-cog-oe2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u6',
      topicId: 'g9-cog-u6-t1',
      kazanimCode: 'COĞ.9.6.1',
      prompt:
        'Doğu Karadeniz kıyı kesiminde heyelan ve sel riskinin yüksek olmasının iki doğal nedenini yazınız ve bu riski azaltmak için afet öncesinde alınabilecek iki önlem öneriniz.',
      maxPoints: 10,
      rubric: [
        { step: 'Dik eğimli arazi, bol yağış ve suya doygun killi toprak yapısı gibi iki doğal nedeni yazar.', points: 5 },
        { step: 'Dere yataklarına bina yapılmaması, istinat duvarı/drenaj kanalları, doğal bitki örtüsünün korunması ve erken uyarı sistemleri gibi iki önlem belirtir.', points: 5 },
      ],
      modelAnswer:
        'Doğu Karadeniz\'de yamaç eğiminin çok fazla olması, yıl boyu yoğun yağış düşmesi ve tabakaların killi yapıda olup suya doygunlaşması heyelan ile sel riskini artırır. Riski azaltmak için dere yatakları ile heyelan potansiyeli yüksek yamaçlar imara kapatılmalı, yamaçlarda suyun birikmesini önleyen drenaj kanalları ile istinat duvarları yapılmalı ve doğal orman örtüsü korunmalıdır.',
    },
    {
      id: 'g9-cog-oe3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u2',
      topicId: 'g9-cog-u2-t1',
      kazanimCode: 'COĞ.9.2.2',
      prompt:
        'Coğrafi Bilgi Sistemleri (CBS) bir belediyenin afet veya ulaşım planlamasında nasıl kullanılır? İki somut uygulama örneğiyle açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'CBS\'nin farklı mekansal veri katmanlarını (yol, fay hattı, nüfus, bina yaşı vb.) üst üste analiz ettiğini belirtir.', points: 4 },
        { step: 'Acil toplanma alanı/riskli yapı haritalama, yeni toplu taşıma hattı optimizasyonu veya sel taşkın alanı modelleme gibi iki somut örnek verir.', points: 6 },
      ],
      modelAnswer:
        'CBS; nüfus yoğunluğu, fay hatları, zemin yapısı, yol ağı ve hastane konumları gibi farklı veri katmanlarını dijital harita üzerinde çakıştırarak karar üretmeye yarar. Örneğin bir belediye, zemin sıvılaşma haritası ile eski bina envanterini üst üste getirerek kentsel dönüşüm önceliği taşıyan mahalleleri belirleyebilir. Ulaşım planlamasında ise nüfus artışı yüksek semtler ile trafik yoğunluk verilerini analiz ederek yeni metro veya otobüs hatlarının en verimli güzergahını seçebilir.',
    },
  ],
  flashcards: [
    {
      id: 'g9-cog-fc1',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u1',
      topicId: 'g9-cog-u1-t1',
      front: 'Coğrafyayı diğer bilimlerden ayıran en özgün ilke hangisidir?',
      back: 'Dağılış ilkesi (coğrafi olayların nerede ve nasıl yayıldığını haritalama).',
      hint: 'Nedensellik ve karşılıklı ilgi diğer bilimlerde de bulunur.',
      tags: ['coğrafya ilkeleri'],
    },
    {
      id: 'g9-cog-fc2',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u2',
      topicId: 'g9-cog-u2-t1',
      front: 'İzohips haritasında eğrilerin birbirine çok yaklaşması ne anlama gelir?',
      back: 'O bölgede eğimin çok fazla (yamaçların dik) olduğunu gösterir; kıyıdaysa falez (yalıyar) bulunur.',
      hint: 'Kısa yatay mesafede yükselti hızla değişir.',
      tags: ['izohips'],
    },
    {
      id: 'g9-cog-fc3',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u2',
      topicId: 'g9-cog-u2-t1',
      front: 'Türkiye\'nin mutlak (matematik) konum koordinatları nelerdir?',
      back: '36°-42° Kuzey paralelleri ve 26°-45° Doğu meridyenleri.',
      hint: 'En doğu ile en batı arasında 19 meridyen (76 dakika) fark vardır.',
      tags: ['türkiye konumu'],
    },
    {
      id: 'g9-cog-fc4',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u3',
      topicId: 'g9-cog-u3-t1',
      front: 'Troposferde yükseldikçe sıcaklık ortalama nasıl değişir?',
      back: 'Her 200 metrede yaklaşık 1 °C azalır (yerden yansıyan ışınlarla ısınma nedeniyle).',
      hint: 'Dağ zirvelerinin daha soğuk olmasının temel nedenidir.',
      tags: ['sıcaklık'],
    },
    {
      id: 'g9-cog-fc5',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u3',
      topicId: 'g9-cog-u3-t1',
      front: 'Rüzgarlar hangi basınç alanından hangi basınç alanına doğru eser?',
      back: 'Yüksek basınç (antisiklon) alanından alçak basınç (siklon) alanına doğru eser.',
      hint: 'Basınç farkı büyüdükçe rüzgar hızı artar.',
      tags: ['basınç ve rüzgar'],
    },
    {
      id: 'g9-cog-fc6',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u4',
      topicId: 'g9-cog-u4-t1',
      front: 'Nüfus piramidinin tabanının geniş olması neyi gösterir?',
      back: 'Doğum oranlarının ve genç (0-14 yaş) bağımlı nüfus oranının yüksek olduğunu gösterir.',
      hint: 'Genellikle gelişmekte olan veya az gelişmiş ülkelerde görülür.',
      tags: ['nüfus'],
    },
    {
      id: 'g9-cog-fc7',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u5',
      topicId: 'g9-cog-u5-t1',
      front: 'Yazılım geliştirme, veri bilimi ve Ar-Ge kaçıncı ekonomik faaliyet grubuna girer?',
      back: 'Dördüncül (kuaterner) ekonomik faaliyetler.',
      hint: 'Bilgi ve teknoloji üretimine dayalı sektördür.',
      tags: ['ekonomik faaliyetler'],
    },
    {
      id: 'g9-cog-fc8',
      grade: 9,
      curriculumVersion: 'maarif_2024',
      subjectId: 'cografya',
      unitId: 'g9-cog-u7',
      topicId: 'g9-cog-u7-t1',
      front: 'GAP ve DOKAP gibi bölgesel kalkınma projeleri hangi bölge türüne örnektir?',
      back: 'İşlevsel (planlama/kalkınma) bölgeler.',
      hint: 'Belirli bir amaç ve yönetim merkezi etrafında örgütlenirler.',
      tags: ['bölgeler'],
    },
  ],
};
