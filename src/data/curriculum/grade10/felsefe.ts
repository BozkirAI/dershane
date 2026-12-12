import type { SubjectCurriculum } from '../../../types/curriculum';

export const grade10Felsefe: SubjectCurriculum = {
  id: 'felsefe',
  name: 'Felsefe',
  grade: 10,
  curriculumVersion: 'maarif_2024',
  track: 'ortak',
  description:
    '10. sınıf Türkiye Yüzyılı Maarif Modeli Felsefe dersi; felsefenin doğası, mantık ve argümantasyon ile varlık, bilgi, ahlak, sanat, siyaset, din ve bilim felsefesi alanlarını kapsar.',
  units: [
    {
      id: 'g10-fel-u1',
      title: 'Felsefenin Doğası',
      order: 1,
      topics: [
        {
          id: 'g10-fel-u1-t1',
          unitId: 'g10-fel-u1',
          title: 'Felsefi Düşüncenin Özellikleri ve Hikmet Arayışı',
          kazanimlar: [
            'FEL.10.1.1: Felsefe kavramının kökenini ve felsefi düşüncenin sorgulayıcı, refleksif, tutarlı ve yığılımlı özelliklerini açıklar.',
          ],
          ozet:
            'Felsefe (philosophia) bilgelik sevgisi anlamına gelir. Felsefi düşünce dogmatik değildir; merak, şüphe, eleştiri ve refleksiyonla sorular üretir.',
          konuAnlatimi:
            'Yunanca "philia" (sevgi) ve "sophia" (bilgelik) sözcüklerinden türeyen felsefe, kesin bilgiye sahip olduğunu iddia etmek yerine gerçeği akılla aramayı ifade eder. Felsefi düşüncede sorular cevaplardan daha kalıcıdır; aynı problem farklı çağlarda yeni argümanlarla yeniden ele alınır (yığılımlı/kümülatif olma).\n\nRefleksiflik, düşüncenin kendi üzerine dönüp kendi kavramlarını ve varsayımlarını sorgulamasıdır. Felsefe özneldir ancak keyfi değildir: Her filozof görüşünü kendi içinde çelişkisiz (tutarlı) ve gerekçeli bir sistemle savunur. Konuları tek tek parçalara bölmek yerine varlığı ve yaşamı bütün olarak ele alır (evrensel ve sistemli olma).',
          anahtarKavramlar: [
            { term: 'Refleksiyon', definition: 'Zihnin kendi düşünme süreci ve ürettiği kavramlar üzerine yeniden düşünmesi.' },
            { term: 'Kümülatif (Yığılımlı) Olma', definition: 'Felsefi görüşlerin birbirini yok etmeden birikerek çoğalması.' },
          ],
          ornekler: [
            {
              soru: 'Bilimsel bilgi ile felsefi bilginin ilerleme biçimi nasıl farklılaşır?',
              cozum: 'Bilim deneyle yanlışlanan eski kuramları eleyerek doğrusal ilerler; felsefe ise eski filozofların görüşlerini geçersiz kılmadan yeni bakış açıları ekleyerek yığılımlı biçimde genişler.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u2',
      title: 'Felsefe, Mantık ve Argümantasyon',
      order: 2,
      topics: [
        {
          id: 'g10-fel-u2-t1',
          unitId: 'g10-fel-u2',
          title: 'Akıl Yürütme Biçimleri, Argüman Analizi ve Safsatalar',
          kazanimlar: [
            'FEL.10.2.1: Tümdengelim, tümevarım ve analoji akıl yürütme biçimlerini ayırt eder.',
            'FEL.10.2.2: Önerme, tutarlılık, geçerlilik, doğruluk ve temel safsata türlerini metinlerde belirler.',
          ],
          ozet:
            'Bir argüman öncül önermelerden sonuç önermesine ulaşır. Tümdengelim genelden özele, tümevarım özelden genele, analoji ise iki özel durum arasındaki benzerlikten sonuca gider.',
          konuAnlatimi:
            'Doğru veya yanlış yargı bildiren ifadelere önerme denir; soru, emir ve dilek cümleleri önerme değildir. Tümdengelimde (dedüksiyon) genel bir ilkeden zorunlu olarak özel bir sonuca varılır; öncüller doğru ve çıkarım geçerliyse sonuç kesinlikle doğrudur. Tümevarım (endüksiyon) tek tek gözlemlerden genel bir yasaya ulaşır ve olasılıklı sonuç verir. Analoji (benzetim) iki nesne arasındaki ortak özelliklerden yola çıkarak birindeki özelliğin diğerinde de bulunacağını ileri sürer.\n\nGörünüşte ikna edici olup mantık hatası taşıyan çıkarımlara safsata (yanıltmaca) denir. Örneğin kişinin argümanını çürütmek yerine şahsına saldırmak "ad hominem" (kişiye saldırı), bir fikri yalnızca çoğunluk benimsediği için doğru saymak "çoğunluğa başvurma" safsatasıdır.',
          anahtarKavramlar: [
            { term: 'Argüman', definition: 'Bir iddiayı (sonucu) desteklemek üzere sunulan gerekçeler (öncüller) bütünü.' },
            { term: 'Tutarlılık', definition: 'Bir düşünce sistemindeki önermelerin birbiriyle çelişmemesi.' },
            { term: 'Safsata', definition: 'Geçersiz olduğu halde ikna edici görünen hatalı akıl yürütme.' },
          ],
          ornekler: [
            {
              soru: '"Bakır iletkendir, demir iletkendir, altın iletkendir; o halde tüm metaller iletkendir." çıkarımı hangi akıl yürütme türüdür?',
              cozum: 'Tek tek gözlenen özel durumlardan genel bir yargıya ulaşıldığı için tümevarım (eksik tümevarım) akıl yürütmesidir.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u3',
      title: 'Varlık Felsefesi',
      order: 3,
      topics: [
        {
          id: 'g10-fel-u3-t1',
          unitId: 'g10-fel-u3',
          title: 'Ontoloji: Varlığın Mahiyeti ve Temel Yaklaşımlar',
          kazanimlar: [
            'FEL.10.3.1: Realizm, nihilizm, materyalizm, idealizm, düalizm ve fenomenoloji yaklaşımlarını karşılaştırır.',
          ],
          ozet:
            'Ontoloji "Varlık nedir?" sorusunu sorar. Materyalizm varlığı maddeye, idealizm düşünceye/ideaya, düalizm hem maddeye hem ruha indirger; oluşçuluk ise varlığı sürekli değişim olarak görür.',
          konuAnlatimi:
            'Varlık felsefesi gerçek (zaman ve mekânda yer kaplayan masa, ağaç) ile ideal (zihinde var olan sayılar, geometrik şekiller) varlıkları ayırt eder. Varlığın var olduğunu reddeden görüş nihilizm (Gorgias), kabul eden görüş realizmdir.\n\nVarlığın ne olduğu sorusuna verilen başlıca yanıtlar şunlardır: Herakleitos ve Whitehead varlığı "oluş" (sürekli değişim), Platon ve Hegel "idea" (idealizm), Demokritos ve Hobbes "madde" (materyalizm), Descartes "hem madde hem ruh" (düalizm), Edmund Husserl ise bilince görünen "fenomen/öz" (fenomenoloji) olarak açıklar.',
          anahtarKavramlar: [
            { term: 'İdealizm', definition: 'Varlığın temelinin düşünce, zihin veya idea olduğunu savunan yaklaşım.' },
            { term: 'Düalizm', definition: 'Varlığın birbirine indirgenemeyen iki ayrı tözden (ruh ve madde) oluştuğunu savunan Descartes görüşü.' },
          ],
          ornekler: [
            {
              soru: 'Herakleitos un "Aynı ırmakta iki kez yıkanılmaz" sözü hangi varlık anlayışını ifade eder?',
              cozum: 'Varlığın durağan değil, karşıtların çatışmasıyla sürekli akış ve değişim halinde olduğunu savunan oluşçuluğu ifade eder.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u4',
      title: 'Bilgi Felsefesi',
      order: 4,
      topics: [
        {
          id: 'g10-fel-u4-t1',
          unitId: 'g10-fel-u4',
          title: 'Epistemoloji: Bilginin Kaynağı, Sınırı ve Doğruluk Ölçütleri',
          kazanimlar: [
            'FEL.10.4.1: Doğru bilginin imkânı konusunda septisizm, sofizm ve dogmatizmi inceler.',
            'FEL.10.4.2: Rasyonalizm, empirizm, kritisizm, entüisyonizm ve pragmatizm akımlarını doğruluk ölçütleriyle ilişkilendirir.',
          ],
          ozet:
            'Rasyonalizm bilgiyi akla, empirizm duyusal deneyime, kritisizm (Kant) hem deneyime hem aklın formlarına, pragmatizm ise pratik faydaya dayandırır.',
          konuAnlatimi:
            'Bilgi, bilen özne (suje) ile bilinen nesne (obje) arasında kurulan bağdır. Sofistler (Protagoras) bilginin göreceli olduğunu, septikler (Pyrrhon) ise kesin yargıdan kaçınmak (epokhe) gerektiğini savunur.\n\nDoğru bilginin mümkün olduğunu savunan dogmatik akımlar bilginin kaynağına göre ayrılır: Rasyonalizm (Sokrates, Platon, Descartes) doğuştan akıl ilkelerini, empirizm (John Locke, David Hume) "tabula rasa" yani boş levha olarak zihne duyularla gelen deneyimi esas alır. Immanuel Kant kritisizmle iki görüşü uzlaştırır: "Görüsüz kavramlar boş, kavramsız görüler kördür." Bergson ve Gazali sezgiyi (entüisyonizm), William James ve John Dewey ise işe yararlılığı (pragmatizm) merkeze alır. Doğruluk ölçütleri uygunluk, tutarlılık, tümel uzlaşım, apaçıklık ve yarar olarak beş başlıkta toplanır.',
          anahtarKavramlar: [
            { term: 'Empirizm', definition: 'Tüm bilgilerin kaynağının duyu deneyimi olduğunu savunan görüş (Locke: boş levha).' },
            { term: 'Kritisizm', definition: 'Bilginin deneyle başladığını ancak aklın kategorileriyle biçimlendiğini savunan Kant felsefesi.' },
          ],
          ornekler: [
            {
              soru: 'Bir bilginin nesnesiyle örtüşmesine dayanan doğruluk ölçütü hangisidir?',
              cozum: 'Uygunluk ölçütüdür. Örneğin "Dışarıda yağmur yağıyor" önermesi gerçekten yağmur yağıyorsa doğrudur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u5',
      title: 'Ahlak Felsefesi',
      order: 5,
      topics: [
        {
          id: 'g10-fel-u5-t1',
          unitId: 'g10-fel-u5',
          title: 'Etik: Özgürlük, Sorumluluk ve Evrensel Ahlak Yasası',
          kazanimlar: [
            'FEL.10.5.1: Determinizm, indeterminizm, otodeterminizm ve fatalizm kavramlarını ahlaki sorumluluk açısından karşılaştırır.',
            'FEL.10.5.2: Evrensel ahlak yasasını reddeden (hedonizm, egoizm, anarşizm) ve kabul eden (faydacılık, ödev ahlakı) yaklaşımları açıklar.',
          ],
          ozet:
            'Ahlaki sorumluluk için bireyin özgür iradeye sahip olması gerekir. Kant ödev ahlakında sonucu değil iyi niyeti, faydacı etik (Bentham, Mill) ise en çok sayıda insana en yüksek mutluluğu esas alır.',
          konuAnlatimi:
            'Etik, ahlaki eylemlerin temelindeki iyi-kötü, erdem, vicdan ve özgürlük kavramlarını felsefi olarak sorgular. Determinizm insan eylemlerinin doğa ve çevre koşullarınca belirlendiğini ve özgür iradenin olmadığını, indeterminizm tam özgürlüğü, otodeterminizm ise insanın kendi aklıyla kendi değerlerini belirleyerek özgürleşebileceğini savunur.\n\nEvrensel ahlak yasasının varlığını reddeden hedonizm (Epikuros, Aristippos) hazzı, egoizm (Hobbes) bencilliği, varoluşçuluk (Sartre) bireyin kendi özünü özgür seçimleriyle kurmasını öne çıkarır. Evrensel ahlak yasasını kabul eden Bentham ve Mill faydacılığı (utilitarizm), Kant ise koşulsuz buyruğa dayalı "ödev ahlakı"nı savunur: "Öyle davran ki eyleminin ilkesi herkes için evrensel yasa olabilsin."',
          anahtarKavramlar: [
            { term: 'Ödev Ahlakı', definition: 'Kant ın eylemin değerini sonucundaki çıkara değil, ödev duygusuyla yapılan iyi niyete bağlayan ahlak kuramı.' },
            { term: 'Otodeterminizm', definition: 'İnsanın aklını ve bilgisini geliştirerek kendi ahlaki özgürlüğünü kazanabileceğini savunan görüş.' },
          ],
          ornekler: [
            {
              soru: 'Bir esnafın yalnızca müşteri kaybetmemek için dürüst tartması Kant ın ödev ahlakına göre ahlaki sayılır mı?',
              cozum: 'Sayılmaz; eylem ödeve uygundur ancak çıkar beklentisiyle yapıldığı için "ödevden dolayı" yapılmış gerçek ahlaki eylem niteliği taşımaz.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u6',
      title: 'Estetik ve Sanat Felsefesi',
      order: 6,
      topics: [
        {
          id: 'g10-fel-u6-t1',
          unitId: 'g10-fel-u6',
          title: 'Güzellik, Sanat Kuramları ve Ortak Estetik Yargılar',
          kazanimlar: [
            'FEL.10.6.1: Estetik ile sanat felsefesi arasındaki farkı ve taklit, yaratma, oyun sanat kuramlarını açıklar.',
          ],
          ozet:
            'Estetik hem doğadaki hem sanattaki güzelliği inceler; sanat felsefesi yalnızca insan üretimi sanat eserine odaklanır. Sanat taklit (mimesis), yaratma veya oyun olarak açıklanır.',
          konuAnlatimi:
            'Estetik yargılar pratik bir çıkar ya da fayda gözetmeden nesneden duyulan hazza dayanır. Sanatın ne olduğu konusunda üç temel kuram öne çıkar: Taklit kuramı (Platon, Aristoteles) sanatı doğanın yansıtılması olarak görür; yaratma kuramı (Benedetto Croce) sanatçının hayal gücüyle doğada olmayan özgün bir eser ortaya koyduğunu savunur; oyun kuramı (Friedrich Schiller) ise sanatı tıpkı oyun gibi zorunluluktan arınmış özgür bir etkinlik sayar. Ortak estetik yargıların varlığı konusunda öznelciler zevklerin kişisel olduğunu, nesnelciler ise Kant gibi ortak beğeni duygusunun bulunabileceğini ileri sürer.',
          anahtarKavramlar: [
            { term: 'Mimesis (Taklit)', definition: 'Sanatın doğayı ve yaşamı yeniden canlandırması anlayışı.' },
            { term: 'Estetik Haz', definition: 'Bir nesneye sahip olma veya ondan maddi fayda sağlama amacı taşımaksızın duyulan beğeni.' },
          ],
          ornekler: [
            {
              soru: 'Bir gün batımı manzarası estetiğin mi yoksa sanat felsefesinin mi konusudur?',
              cozum: 'Doğal güzellik olduğundan estetiğin konusudur; ancak bir ressamın o gün batımını tuvale aktardığı tablo hem estetiğin hem sanat felsefesinin konusudur.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u7',
      title: 'Siyaset Felsefesi',
      order: 7,
      topics: [
        {
          id: 'g10-fel-u7-t1',
          unitId: 'g10-fel-u7',
          title: 'İktidar, Meşruiyet, Devletin Kökeni ve Ütopyalar',
          kazanimlar: [
            'FEL.10.7.1: Devletin doğal mı yoksa toplumsal sözleşmeyle mi oluştuğunu ve egemenlik türlerini değerlendirir.',
            'FEL.10.7.2: İstenen ütopyalar ile korku ütopyalarını (distopya) özgürlük ve adalet kavramlarıyla ilişkilendirir.',
          ],
          ozet:
            'Platon, Aristoteles ve Farabi devleti insan doğasının gereği olan doğal bir kurum sayarken Hobbes, Locke ve Rousseau devleti insanların özgürce kurduğu toplumsal sözleşmeye dayandırır.',
          konuAnlatimi:
            'Siyaset felsefesi iktidarın kaynağını (meşruiyet), bürokrasiyi, hukuk devleti ve sivil toplum ilişkisini sorgular. Max Weber meşru egemenliği geleneksel, karizmatik ve yasal-ussal (hukuka dayalı) olmak üzere üç tipe ayırır.\n\nDevleti yapay kurum sayan sözleşmecilerden Thomas Hobbes güvenliği sağlamak için güçlü otoriteyi, John Locke doğal hakları (yaşam, özgürlük, mülkiyet) koruyan sınırlı devleti, Jean-Jacques Rousseau ise "genel irade"ye dayalı halk egemenliğini savunur. İdeal devlet tasarımlarına ütopya (Platon - Devlet, Farabi - El-Medinetü l-Fazıla, Thomas More - Ütopya), otoriter geleceğe karşı uyarı niteliğindeki karamsar kurgulara ise distopya (George Orwell - 1984, Aldous Huxley - Cesur Yeni Dünya) denir.',
          anahtarKavramlar: [
            { term: 'Toplumsal Sözleşme', definition: 'Bireylerin güvenlik ve haklarını korumak için ortak uzlaşıyla devleti oluşturduğu kuram.' },
            { term: 'Distopya', definition: 'Baskıcı yönetim ve denetim altında özgürlüklerin yitirildiği karamsar gelecek tasarımı.' },
          ],
          ornekler: [
            {
              soru: 'Farabi nin El-Medinetü l-Fazıla (Erdemli Şehir) eseri siyaset felsefesinde hangi türün örneğidir?',
              cozum: 'Akıl ve erdem temelli ideal toplumu tasarlayan istenen bir ütopya örneğidir.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u8',
      title: 'Din Felsefesi',
      order: 8,
      topics: [
        {
          id: 'g10-fel-u8-t1',
          unitId: 'g10-fel-u8',
          title: 'Din Felsefesi, Teoloji Farkı ve Tanrı Anlayışları',
          kazanimlar: [
            'FEL.10.8.1: Din felsefesi ile teoloji arasındaki yöntem farkını ve teizm, deizm, panteizm, panenteizm, ateizm, agnostisizm yaklaşımlarını ayırt eder.',
          ],
          ozet:
            'Teoloji belirli bir dinin inançlarını savunurken din felsefesi tüm din olgusunu akılcı ve eleştirel biçimde inceler.',
          konuAnlatimi:
            'Din felsefesi Tanrı nın varlığı, evrenin yaratılışı, vahyin imkânı ve ruhun ölümsüzlüğü gibi soruları nesnel, tutarlı ve sorgulayıcı bir yöntemle ele alır. Tanrı nın varlığına ilişkin temel yaklaşımlar şunlardır: Teizm evreni yaratan ve vahiy/peygamberlerle evrene müdahale eden aşkın bir Tanrı yı kabul eder; deizm Tanrı nın evreni yarattığını ancak sonradan vahiy ve mucizeyle müdahale etmediğini savunur; panteizm Tanrı ile evreni tamamen özdeş görür (Spinoza); panenteizm evrenin Tanrı da olduğunu fakat Tanrı nın evreni de aştığını ileri sürer; ateizm Tanrı nın varlığını reddeder; agnostisizm ise Tanrı nın varlığının ya da yokluğunun insan aklıyla bilinemeyeceğini savunur.',
          anahtarKavramlar: [
            { term: 'Teizm vs Deizm', definition: 'Teizm vahyi ve Tanrı nın evrene sürekli etkisini kabul eder; deizm yalnızca yaratıcı bir ilk nedeni kabul edip vahyi reddeder.' },
            { term: 'Agnostisizm', definition: 'Tanrı nın varlığı veya yokluğu konusunda kesin bilgiye ulaşılamayacağını savunan bilinemezcilik.' },
          ],
          ornekler: [
            {
              soru: '"Tanrı eşittir doğa" (Deus sive Natura) ifadesiyle özetlenen Spinoza nın görüşü hangi kavramla adlandırılır?',
              cozum: 'Tanrı ile evreni bir ve aynı gerçeklik kabul eden panteizm (tümtanrıcılık) kavramıyla adlandırılır.',
            },
          ],
        },
      ],
    },
    {
      id: 'g10-fel-u9',
      title: 'Bilim Felsefesi',
      order: 9,
      topics: [
        {
          id: 'g10-fel-u9-t1',
          unitId: 'g10-fel-u9',
          title: 'Bilimin Yöntemi, Ürün ve Etkinlik Olarak Bilim Yaklaşımları',
          kazanimlar: [
            'FEL.10.9.1: Bilimi ürün olarak gören mantıkçı pozitivizm ile etkinlik olarak gören Thomas Kuhn un paradigma yaklaşımını karşılaştırır.',
          ],
          ozet:
            'Bilim felsefesi bilimsel yöntemin sınırlarını ve bilimin nasıl ilerlediğini sorgular. Karl Popper yanlışlanabilirliği, Thomas Kuhn ise paradigma değişimlerini bilimin ölçütü sayar.',
          konuAnlatimi:
            'Bilimi "ürün" olarak ele alan klasik (mantıkçı pozitivist) görüşe göre bilim, nesnel gözlem ve deneylerle doğrulanmış önermelerden oluşur ve birikimli biçimde hep ileri gider. Karl Popper doğrulama yerine "yanlışlanabilirlik" ilkesini getirmiştir: Bir kuramın bilimsel sayılması için deneyle çürütülebilecek açık öngörüler içermesi gerekir.\n\nBilimi "etkinlik" olarak ele alan Thomas Kuhn ise bilimin bilim insanları topluluğunun paylaştığı ortak bakış açısı (paradigma) içinde yürüdüğünü belirtir. Mevcut paradigma yeni gözlemleri (anomalileri) açıklayamaz hale gelince bunalım doğar ve yerini yeni bir paradigmaya bırakan "bilimsel devrim" gerçekleşir (örneğin Batlamyus yer merkezli modelinden Kopernik güneş merkezli modeline geçiş).',
          anahtarKavramlar: [
            { term: 'Paradigma', definition: 'Belirli bir dönemde bilim topluluğunun kabul ettiği ortak kuram, yöntem ve değerler bütünü (Thomas Kuhn).' },
            { term: 'Yanlışlanabilirlik', definition: 'Bir önermenin deney veya gözlemle çürütülebilme olanağı taşıması (Karl Popper).' },
          ],
          ornekler: [
            {
              soru: 'Karl Popper a göre "Bütün kuğular beyazdır" önermesi neden bilimsel bir önermedir?',
              cozum: 'Tek bir siyah kuğu gözlemiyle çürütülebilme imkânı taşıdığı, yani yanlışlanabilir olduğu için bilimseldir.',
            },
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 'g10-fel-q1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u1',
      topicId: 'g10-fel-u1-t1',
      kazanimCode: 'FEL.10.1.1',
      difficulty: 'kazanim',
      stem: 'Bir filozofun "Bilgi nedir?" sorusunu yanıtladıktan sonra dönüp "Bu yanıtı verirken kullandığım akıl ne ölçüde güvenilirdir?" diye kendi düşünme sürecini sorgulaması felsefi düşüncenin hangi özelliğini gösterir?',
      options: [
        { key: 'A', text: 'Dogmatik olma' },
        { key: 'B', text: 'Refleksif olma' },
        { key: 'C', text: 'Deneysel olma' },
        { key: 'D', text: 'Bölgesel olma' },
        { key: 'E', text: 'Kesin sonuçlu olma' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Düşüncenin kendi üzerine yönelerek kendi temelini ve yöntemini yeniden sorgulamasına refleksiyon (refleksiflik) denir.',
      ],
      hint: 'Düşünme üzerine yeniden düşünme kavramını seçin.',
      tags: ['felsefenin-dogasi', 'refleksiyon'],
      source: 'core',
    },
    {
      id: 'g10-fel-q2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u4',
      topicId: 'g10-fel-u4-t1',
      kazanimCode: 'FEL.10.4.2',
      difficulty: 'kazanim',
      stem: 'İnsan zihninin doğuştan "boş bir levha" (tabula rasa) olduğunu ve tüm bilgilerin sonradan duyu deneyimleriyle kazanıldığını savunan bilgi felsefesi akımı aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Rasyonalizm' },
        { key: 'B', text: 'Empirizm' },
        { key: 'C', text: 'Entüisyonizm' },
        { key: 'D', text: 'Septisizm' },
        { key: 'E', text: 'Fenomenoloji' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'John Locke un "tabula rasa" kavramıyla sembolleşen ve bilginin kaynağını duyusal deneyime bağlayan akım empirizmdir (deneycilik).',
      ],
      hint: 'John Locke ve David Hume un temsil ettiği deneyci akımı bulun.',
      tags: ['epistemoloji', 'empirizm'],
      source: 'core',
    },
    {
      id: 'g10-fel-q3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u2',
      topicId: 'g10-fel-u2-t1',
      kazanimCode: 'FEL.10.2.1',
      difficulty: 'standart',
      stem: '"Mars ta da Dünya daki gibi kutup buzulları ve mevsim değişimleri vardır. Dünya da yaşam olduğuna göre Mars ta da mikrobiyal yaşam bulunabilir." biçimindeki akıl yürütme aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Tümdengelim' },
        { key: 'B', text: 'Tam tümevarım' },
        { key: 'C', text: 'Analoji' },
        { key: 'D', text: 'Çelişki kanıtı' },
        { key: 'E', text: 'Kısır döngü' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Dünya ve Mars gibi iki özel varlık arasındaki ortak özelliklerden yola çıkarak birinde bilinen başka bir özelliğin diğerinde de olabileceğini çıkarmak analojidir (benzetim).',
      ],
      hint: 'Özelden özele benzerlik kurarak yapılan çıkarım türünü seçin.',
      tags: ['mantik', 'analoji'],
      source: 'core',
    },
    {
      id: 'g10-fel-q4',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u8',
      topicId: 'g10-fel-u8-t1',
      kazanimCode: 'FEL.10.8.1',
      difficulty: 'standart',
      stem: 'Tanrı nın evreni mükemmel doğa yasalarıyla yarattığını, ancak yaratılıştan sonra vahiy, peygamberlik veya mucizelerle evrenin işleyişine müdahale etmediğini savunan yaklaşım hangisidir?',
      options: [
        { key: 'A', text: 'Teizm' },
        { key: 'B', text: 'Deizm' },
        { key: 'C', text: 'Panteizm' },
        { key: 'D', text: 'Ateizm' },
        { key: 'E', text: 'Agnostisizm' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Deizm yaratıcı bir Tanrı fikrini akılla kabul eder ancak dinleri, vahyi ve evrene sonradan yapılan ilahi müdahaleyi reddeder.',
      ],
      hint: 'Yaratıcıyı kabul edip vahyi reddeden "saatçi Tanrı" benzetmeli yaklaşımı seçin.',
      tags: ['din-felsefesi', 'deizm'],
      source: 'core',
    },
    {
      id: 'g10-fel-q5',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u5',
      topicId: 'g10-fel-u5-t1',
      kazanimCode: 'FEL.10.5.2',
      difficulty: 'yeni_nesil',
      stem: 'Bir okulda sınıf başkanı seçilen Elif, kayıp bir cüzdan bulduğunda kimsenin kendisini görmediği halde yalnızca doğru olan bu olduğu için cüzdanı sahibine teslim etmiştir. Elif in davranışı aşağıdaki ahlak anlayışlarından hangisiyle tam olarak örtüşür?',
      options: [
        { key: 'A', text: 'Aristippos un haz ahlakı (hedonizm)' },
        { key: 'B', text: 'Thomas Hobbes un bencillik kuramı (egoizm)' },
        { key: 'C', text: 'Immanuel Kant ın ödev ahlakı' },
        { key: 'D', text: 'Protagoras ın ahlaki göreceliliği' },
        { key: 'E', text: 'Anarşist kural reddi' },
      ],
      correctKey: 'C',
      solutionSteps: [
        'Elif övgü, ödül veya ceza korkusu gibi bir sonuç beklentisi olmadan yalnızca ödev bilinci ve iyi niyetle hareket etmiştir.',
        'Bu tutum Kant ın koşulsuz buyruk temelli ödev ahlakına doğrudan örnektir.',
      ],
      hint: 'Sonuçtan veya çıkardan bağımsız, yalnızca iyi niyetle yapılan eylemi öne çıkaran filozofu düşünün.',
      tags: ['ahlak-felsefesi', 'kant'],
      source: 'core',
    },
    {
      id: 'g10-fel-q6',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u2',
      topicId: 'g10-fel-u2-t1',
      kazanimCode: 'FEL.10.2.2',
      difficulty: 'yeni_nesil',
      stem: 'Bir panelde konuşmacının "Şehir içi bisiklet yollarını artırmalıyız çünkü karbon salımını ve trafik yoğunluğunu düşürür" argümanına karşı dinleyicilerden biri "Senin zaten araban yok, bu yüzden böyle konuşuyorsun" yanıtını vermiştir. Dinleyicinin yaptığı mantık hatası aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Kişiye saldırı (Ad hominem) safsatası' },
        { key: 'B', text: 'Geçerli tümdengelim çıkarımı' },
        { key: 'C', text: 'Tümel uzlaşım ölçütü' },
        { key: 'D', text: 'Bilimsel yanlışlama yöntemi' },
        { key: 'E', text: 'Karşıt örnek sunma' },
      ],
      correctKey: 'A',
      solutionSteps: [
        'Dinleyici bisiklet yollarının trafiği azaltıp azaltmayacağı iddiasını kanıtla çürütmek yerine konuşmacının kişisel durumuna yönelmiştir.',
        'İddiayı bırakıp kişinin şahsını hedef alan bu yanıltmaca ad hominem safsatasıdır.',
      ],
      hint: 'Argümana değil, argümanı söyleyen kişiye yönelen safsata türünü seçin.',
      tags: ['argumantasyon', 'safsata'],
      source: 'core',
    },
    {
      id: 'g10-fel-q7',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u9',
      topicId: 'g10-fel-u9-t1',
      kazanimCode: 'FEL.10.9.1',
      difficulty: 'derece',
      stem: 'Thomas Kuhn un bilim felsefesi yaklaşımına göre olağan bilim döneminde mevcut kuramların açıklayamadığı bulgular (anomaliler) birikerek bunalıma yol açtığında gerçekleşen dönüşüm aşağıdakilerden hangisidir?',
      options: [
        { key: 'A', text: 'Bilimsel bilgi deneyden koparak tamamen dogmaya dönüşür.' },
        { key: 'B', text: 'Mevcut paradigma terk edilir ve yeni bir paradigmanın egemen olduğu bilimsel devrim yaşanır.' },
        { key: 'C', text: 'Bilim insanları tüm gözlem araçlarını bırakıp yalnızca tümdengelime döner.' },
        { key: 'D', text: 'Eski ve yeni kuramlar hiçbir değişiklik olmadan tek doğrusal çizgide toplanır.' },
        { key: 'E', text: 'Bilim topluluğunun uzlaşısı bilimsel süreçte etkisiz hale gelir.' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Kuhn a göre bilim kesintisiz doğrusal bir birikimle değil; olağan bilim -> anomaliler -> bunalım -> bilimsel devrim (paradigma değişimi) -> yeni olağan bilim döngüsüyle ilerler.',
      ],
      hint: 'Kuhn un paradigma kayması ve bilimsel devrim kavramlarını hatırlayın.',
      tags: ['bilim-felsefesi', 'kuhn', 'derece'],
      source: 'core',
    },
    {
      id: 'g10-fel-q8',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u4',
      topicId: 'g10-fel-u4-t1',
      kazanimCode: 'FEL.10.4.2',
      difficulty: 'derece',
      stem: 'Immanuel Kant ın "Görüsüz kavramlar boş, kavramsız görüler kördür" sözü bilgi felsefesindeki hangi tartışmayı uzlaştırmayı amaçlamaktadır?',
      options: [
        { key: 'A', text: 'Materyalizm ile idealizm arasındaki varlık tartışmasını' },
        { key: 'B', text: 'Rasyonalizm (akılcılık) ile empirizm (deneycilik) arasındaki bilginin kaynağı tartışmasını' },
        { key: 'C', text: 'Teizm ile ateizm arasındaki inanç tartışmasını' },
        { key: 'D', text: 'Determinizm ile fatalizm arasındaki kader tartışmasını' },
        { key: 'E', text: 'Taklit ile oyun arasındaki sanat tartışmasını' },
      ],
      correctKey: 'B',
      solutionSteps: [
        'Kant a göre duyu verisi (görü) olmadan aklın kavramları boş kalır, aklın düzenleyici formları (kavramlar) olmadan da duyu verileri anlamsız ve kör kalır.',
        'Böylece rasyonalizm ile empirizmi kritisizm çatısında sentezlemiştir.',
      ],
      hint: 'Kavram = akıl (rasyonalizm), görü = duyu deneyimi (empirizm).',
      tags: ['kritisizm', 'kant', 'derece'],
      source: 'core',
    },
  ],
  openEndedQuestions: [
    {
      id: 'g10-fel-oe1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u7',
      topicId: 'g10-fel-u7-t1',
      kazanimCode: 'FEL.10.7.1',
      prompt: 'Devletin kökeni konusunda "doğal kurum" görüşü (Aristoteles, Farabi) ile "yapay/sözleşme kurumu" görüşü (Hobbes, Locke, Rousseau) arasındaki temel farkı açıklayınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Doğal kurum görüşünün insanın doğası gereği toplumsal varlık olmasına dayandığının yazılması', points: 5 },
        { step: 'Yapay kurum görüşünün insanların hak ve güvenlik için toplumsal sözleşmeyle devleti sonradan kurduğuna dayandığının yazılması', points: 5 },
      ],
      modelAnswer:
        'Doğal kurum görüşüne göre insan tek başına tüm ihtiyaçlarını karşılayamadığı için doğası gereği toplumsal ve siyasal bir varlıktır; devlet, aile ve köyün doğal devamı olarak ortaya çıkar. Yapay kurum görüşüne göre ise insanlar başlangıçta devletsiz bir doğa durumunda yaşamış, can güvenliğini ve özgürlüklerini korumak amacıyla kendi aralarında yaptıkları toplumsal sözleşme ile devleti sonradan ve bilinçli biçimde kurmuştur.',
    },
    {
      id: 'g10-fel-oe2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u5',
      topicId: 'g10-fel-u5-t1',
      kazanimCode: 'FEL.10.5.1',
      prompt: 'Ahlak felsefesinde determinizm ile otodeterminizm görüşlerinin "insanın ahlaki sorumluluğu" konusuna nasıl yaklaştığını karşılaştırınız.',
      maxPoints: 10,
      rubric: [
        { step: 'Determinizmde eylemlerin dış ve iç nedenlerce zorunlu kılındığı için tam özgürlük ve ahlaki sorumluluktan söz edilemeyeceğinin belirtilmesi', points: 5 },
        { step: 'Otodeterminizmde insanın aklını ve kişiliğini geliştirerek kendi ilkelerini belirleyebildiği ölçüde özgür ve sorumlu olduğunun açıklanması', points: 5 },
      ],
      modelAnswer:
        'Determinizm insan davranışlarının genetik, psikolojik ve toplumsal nedenler zinciriyle önceden belirlendiğini savunur; bu durumda birey başka türlü davranamadığı için gerçek özgürlük ve ahlaki sorumluluk mümkün olmaz. Otodeterminizm ise özgürlüğün insana hazır verilmediğini ancak bireyin bilgisini, bilincini ve aklını geliştirerek kendi ahlaki yasasını koyabileceğini ve bu özgürlük oranında eylemlerinden sorumlu olduğunu savunur.',
    },
    {
      id: 'g10-fel-oe3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u9',
      topicId: 'g10-fel-u9-t1',
      kazanimCode: 'FEL.10.9.1',
      prompt: 'Karl Popper ın yanlışlanabilirlik ilkesinin ne anlama geldiğini bir bilimsel önerme ve bir yanlışlanamayan önerme örneği vererek açıklayınız.',
      maxPoints: 15,
      rubric: [
        { step: 'Yanlışlanabilirliğin bir iddianın gözlem veya deneyle çürütülebilir sınama koşulu sunması olarak tanımlanması', points: 5 },
        { step: 'Geçerli bir yanlışlanabilir bilimsel önerme örneği verilmesi', points: 5 },
        { step: 'Yanlışlanamayan (her durumu açıklayan veya sınanamayan) bir önerme örneği verilip farkın gösterilmesi', points: 5 },
      ],
      modelAnswer:
        'Popper a göre bir önermenin bilimsel olması için onu doğrulayan örnekler bulmak yetmez; hangi gözlem gerçekleşirse o önermenin yanlış çıkacağını önceden açıkça gösterebilmek gerekir. "Saf su 1 atm basınçta 100 °C de kaynar" önermesi deneyle test edilip farklı bir sonuç çıkarsa yanlışlanabileceği için bilimseldir. Buna karşılık "Yarın yağmur yağabilir veya yağmayabilir" ya da "Görünmez ve hiçbir aletle ölçülemeyen bir güç olayları yönlendiriyor" ifadeleri hiçbir gözlemle çürütülemediği için bilimsel değildir.',
    },
  ],
  flashcards: [
    {
      id: 'g10-fel-fc1',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u2',
      topicId: 'g10-fel-u2-t1',
      front: 'Tümdengelim, tümevarım ve analoji arasındaki yön farkı nedir?',
      back: 'Tümdengelim genelden özele, tümevarım özelden genele, analoji ise özelden özele (benzerlikten) yapılan akıl yürütmedir.',
      hint: 'Genel -> Özel, Özel -> Genel, Özel -> Özel.',
      tags: ['mantik'],
    },
    {
      id: 'g10-fel-fc2',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u3',
      topicId: 'g10-fel-u3-t1',
      front: 'Descartes ın varlık felsefesindeki düalizm (ikicilik) görüşü hangi iki tözü kabul eder?',
      back: 'Düşünen töz (ruh/zihin) ve yer kaplayan töz (madde).',
      hint: 'İki ayrı temel varlık türü.',
      tags: ['ontoloji', 'dualizm'],
    },
    {
      id: 'g10-fel-fc3',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u4',
      topicId: 'g10-fel-u4-t1',
      front: 'Doğruluğun beş temel ölçütü nelerdir?',
      back: 'Uygunluk, tutarlılık, tümel uzlaşım, apaçıklık ve yarar (pragmatizm).',
      hint: 'Nesneye uyum, çelişkisizlik, genel kabul, açıklık ve işe yararlık.',
      tags: ['epistemoloji'],
    },
    {
      id: 'g10-fel-fc4',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u5',
      topicId: 'g10-fel-u5-t1',
      front: 'Utilitarizm (faydacı etik) iyi eylemi nasıl tanımlar?',
      back: 'En çok sayıda insan için en yüksek düzeyde mutluluk ve fayda üreten eylem iyidir (Jeremy Bentham, John Stuart Mill).',
      hint: 'Bireysel değil toplumsal fayda.',
      tags: ['etik', 'utilitarizm'],
    },
    {
      id: 'g10-fel-fc5',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u6',
      topicId: 'g10-fel-u6-t1',
      front: 'Estetik ile sanat felsefesi arasındaki kapsam farkı nedir?',
      back: 'Estetik hem doğadaki hem de sanattaki güzelliği inceler; sanat felsefesi yalnızca insan elinden çıkan sanat eserlerini inceler.',
      hint: 'Estetik daha geniş kümedir.',
      tags: ['estetik', 'sanat'],
    },
    {
      id: 'g10-fel-fc6',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u7',
      topicId: 'g10-fel-u7-t1',
      front: 'Max Weber e göre üç meşru egemenlik biçimi hangileridir?',
      back: 'Geleneksel egemenlik, karizmatik egemenlik ve yasal-ussal (hukuka dayalı) egemenlik.',
      hint: 'Gelenek, lider karizması ve anayasal hukuk.',
      tags: ['siyaset-felsefesi'],
    },
    {
      id: 'g10-fel-fc7',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u8',
      topicId: 'g10-fel-u8-t1',
      front: 'Panteizm ile panenteizm arasındaki fark nedir?',
      back: 'Panteizm Tanrı ile evreni tamamen özdeş görür (Tanrı = Evren); panenteizm evrenin Tanrı da olduğunu fakat Tanrı nın evreni aşan bir yönü bulunduğunu savunur.',
      hint: 'Pan-en-teizm: her şey Tanrı nın içindedir, ama Tanrı bundan fazladır.',
      tags: ['din-felsefesi'],
    },
    {
      id: 'g10-fel-fc8',
      grade: 10,
      curriculumVersion: 'maarif_2024',
      subjectId: 'felsefe',
      unitId: 'g10-fel-u9',
      topicId: 'g10-fel-u9-t1',
      front: 'Thomas Kuhn un paradigma kavramı neyi anlatır?',
      back: 'Belirli bir çağda bilim topluluğunun paylaştığı ortak kuramlar, araştırma yöntemleri ve problem çözme çerçevesidir.',
      hint: 'Örneğin Newton fiziği kendi çağının baskın paradigmasıydı.',
      tags: ['bilim-felsefesi', 'paradigma'],
    },
  ],
};
