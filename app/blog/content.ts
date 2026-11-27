export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  publishedAt: string;
  introduction: string;
  sections: BlogSection[];
  relatedSlugs: string[];
};

export const blogArticles: BlogArticle[] = [
  {
    slug: 'asansor-bakim-takip-cizelgesi',
    title: 'Asansör bakım takip çizelgesi nasıl hazırlanır?',
    excerpt:
      'Bina, asansör, bakım tarihi ve iş sonucu alanlarıyla bakım çizelgenizi düzenleyin; yaklaşan ve tamamlanmayan işleri kolayca görün.',
    category: 'Bakım planlama',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-bakim-planlama',
      'asansor-bakim-programi-secim-rehberi',
      'asansor-bakim-excel-mi-yazilim-mi',
    ],
    introduction:
      'Asansör bakım takip çizelgesi, bir bakım ekibinin hangi binaya ne zaman gideceğini ve yapılan işi nasıl kaydedeceğini görünür kılar. İyi bir çizelge yalnızca tarih listesi değildir; planlanan görevle sahada tamamlanan işi birbirine bağlar.',
    sections: [
      {
        heading: 'Önce bina ve asansör listesini düzenleyin',
        paragraphs: [
          'Bakım çizelgesinin temelinde doğru envanter vardır. Her binayı ayrı kaydedin; aynı binada birden fazla asansör varsa her cihazın kendi kaydı ve tanımlayıcı bilgisi bulunsun. Böylece bakım geçmişi yanlış cihaza yazılmaz.',
          'Müşteri veya bina yöneticisi iletişim bilgilerini yalnızca operasyon için gereken kapsamda tutun. Eski kayıtları temizleyip aktif portföyü belirlemek, çizelgenin güvenilirliğini artırır.',
        ],
        bullets: [
          'Bina veya müşteri adı ve adres',
          'Asansörü diğer cihazlardan ayıran kayıt numarası',
          'Bakım periyodu ve son tamamlanma tarihi',
          'Sorumlu ekip veya teknisyen',
        ],
      },
      {
        heading: 'Planlanan işi gerçekleşen işten ayırın',
        paragraphs: [
          'Tek bir “bakım yapıldı” sütunu planlama ve tamamlanma durumlarını karıştırabilir. Planlanan tarih, işin durumu ve tamamlanma tarihi ayrı tutulursa geciken, devam eden ve biten işler daha anlaşılır olur.',
          'İş ertelendiğinde yeni tarihi ve kısa nedenini kaydedin. Böylece eski planı silmek yerine değişikliğin geçmişi korunur.',
        ],
      },
      {
        heading: 'Sahadan gelen sonucu aynı kayda ekleyin',
        paragraphs: [
          'Teknisyen işi tamamladığında yapılan işlemi, varsa kullanılan malzemeyi ve takip gerektiren notları ilgili iş kaydına eklesin. Fotoğraf veya müşteri onayı gerekiyorsa bunları da aynı kayıtta tutun.',
          'Bu düzen, ofisin daha sonra telefon mesajları veya ayrı dosyalar arasında bilgi aramasını azaltır. Kayıtların kim tarafından ne zaman güncellendiğinin izlenmesi de ekip içi koordinasyona yardımcı olur.',
        ],
      },
      {
        heading: 'Çizelgeyi düzenli gözden geçirin',
        paragraphs: [
          'Haftalık kısa bir kontrolle yaklaşan işleri, gecikenleri ve henüz teknisyene atanmamış görevleri gözden geçirin. Portföy büyüdükçe yalnızca ay sonu raporuna bakmak, yoğun günleri önceden fark etmeyi zorlaştırabilir.',
          'Excel kullanıyorsanız sütun adlarını standartlaştırın, tarih biçimini tutarlı seçin ve dosyanın güncel kopyasının kimde olduğunu belirleyin. Birden fazla kişi aynı dosyayı güncelliyorsa kayıt çakışmalarını ayrıca kontrol edin.',
        ],
      },
      {
        heading: 'Ne zaman dijital bakım programına geçmeli?',
        paragraphs: [
          'Bakım listesi farklı dosyalara bölünmeye, teknisyen durumu telefonla sorulmaya veya servis formu tamamlandıktan sonra ofise geç ulaşmaya başladıysa tek bir dijital iş akışı değerlendirmeye değer olabilir. Önemli olan yazılım almak değil; plan, atama ve tamamlanma kayıtlarının aynı yerde güncel kalmasıdır.',
          'FixLog.co’da bina ve asansör kayıtları, planlı işler ve saha güncellemeleri aynı operasyon akışında takip edilebilir. Önce mevcut çizelgenizde en çok zaman kaybettiren adımı belirleyip çözümün o ihtiyacı gerçekten karşılayıp karşılamadığını inceleyin.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-ariza-kaydi-qr-ile-takip',
    title: 'Asansör arıza kayıtlarını düzenli takip etme rehberi',
    excerpt:
      'Arıza bildirimini doğru bina ve asansörle eşleştirin; sorumlu ekip, işlem durumu ve çözüm notlarını tek kayıtta izleyin.',
    category: 'Arıza yönetimi',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-is-emri-takibi',
      'asansor-teknik-servis-programi',
      'asansor-servis-formu-ornek',
    ],
    introduction:
      'Bir arıza bildirimi telefon, mesaj veya farklı formlardan geldiğinde ilk ihtiyaç, bildirimin hangi asansörle ilgili olduğunu ve kimin takip edeceğini netleştirmektir. Standart bir kayıt akışı, bilgi kaybını azaltır ve ofis ile saha ekibinin aynı durumu görmesini sağlar.',
    sections: [
      {
        heading: 'İlk bildirimde gereken bilgileri alın',
        paragraphs: [
          'Bildirimi alan kişi, daha sonra tekrar aramak zorunda kalmamak için başlangıçta temel bilgileri toplamalıdır. İletişim bilgisi ve bildirim zamanı yanında, bina ve asansörün ayırt edilebilir şekilde belirtilmesi önemlidir.',
        ],
        bullets: [
          'Bina adı ve açık adres',
          'İlgili asansörü belirleyen kayıt veya konum bilgisi',
          'Bildirimi yapan kişinin geri dönüş bilgisi',
          'Sorunun kısa ve bildireni yansıtan açıklaması',
          'Bildirimin alındığı tarih ve saat',
        ],
      },
      {
        heading: 'Kaydı doğru asansörle eşleştirin',
        paragraphs: [
          'Aynı binada birden fazla asansör bulunabilir. Yalnızca bina adına göre kayıt açmak geçmiş arızaların cihaz bazında izlenmesini zorlaştırır. Envanterdeki asansör kaydını seçin; emin olunamıyorsa görevlendirmeden önce bilgiyi doğrulayın.',
          'Asansöre özel QR kodu, bildirim formunu doğru cihaz kaydıyla ilişkilendirmek için kullanılabilir. QR kullanılsa bile gelen açıklamanın ve bina bilgisinin makul olup olmadığını kontrol etmek gerekir.',
        ],
      },
      {
        heading: 'Sorumlu kişiyi ve iş durumunu belirleyin',
        paragraphs: [
          'Her kayıt için bir sorumlu ekip veya kişi belirleyin. İşin durumu; yeni, planlandı, müdahale sürüyor veya tamamlandı gibi ekip içinde anlaşılan ifadelerle gösterilebilir. Bu adlar firmanın kendi sürecine göre seçilmelidir.',
          'Güvenlik veya acil müdahale gerektiren bir durum söz konusuysa yazılım kaydının yerine geçecek şekilde değerlendirme yapmayın; firmanın acil durum prosedürünü ve yetkili personelin yönlendirmesini izleyin.',
        ],
      },
      {
        heading: 'Müdahale sonucunu ve takip ihtiyacını kaydedin',
        paragraphs: [
          'İş kapatılırken yapılan işlemi, değişen parçaları ve yeniden kontrol gerekip gerekmediğini kısa, anlaşılır notlarla yazın. Fotoğraf veya servis formu gibi ekler ilgili arıza kaydında saklanırsa benzer bildirimlerde geçmişe dönmek kolaylaşır.',
          'Sorun çözülemediyse kaydı kapatmak yerine bir sonraki adımı, sorumlu kişiyi ve planlanan takibi belirtin. Tamamlanma durumu ile müşteri bilgilendirmesini ayrı ayrı izleyin.',
        ],
      },
      {
        heading: 'Tekrarlanan arızalardan operasyon içgörüsü çıkarın',
        paragraphs: [
          'Belirli bina veya cihazlarda benzer bildirimler tekrarlanıyorsa kayıt geçmişi, teknik ekibin incelemesi için bağlam sağlar. Bu veriler tek başına arızanın nedenini kanıtlamaz; yalnızca inceleme ve planlama için düzenli bir geçmiş oluşturur.',
          'Dijital arıza takip sistemi; bildirim, atama, saha notu ve kapanış bilgisini aynı yerde toplar. FixLog.co’da QR üzerinden gelen arıza bildirimi ilgili asansör kaydıyla ilişkilendirilebilir ve iş durumu ekip tarafından güncellenebilir.',
        ],
      },
    ],
  },
  {
    slug: 'dijital-servis-formu-rehberi',
    title: 'Dijital servis formunda hangi bilgiler bulunmalı?',
    excerpt:
      'Saha servis formunu iş emri, yapılan işlem, kullanılan malzeme ve müşteri onayıyla ilişkilendirerek düzenli kayıt oluşturun.',
    category: 'Saha servis',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-is-emri-takibi',
      'asansor-bakim-raporu',
      'asansor-teknik-servis-programi',
    ],
    introduction:
      'Servis formu, sahada yapılan işin ofise ve müşteriye anlaşılır biçimde aktarılmasına yardımcı olur. Formun işe yaraması için uzun olması değil, her kayıtta aynı temel bilgileri tutarlı biçimde toplaması gerekir.',
    sections: [
      {
        heading: 'Formu belirli bir iş emrine bağlayın',
        paragraphs: [
          'Formun hangi müşteri, bina ve asansör için doldurulduğu açıkça görünmelidir. İş emri numarası veya benzer bir kayıt bağlantısı, formu doğru iş geçmişinde bulmayı kolaylaştırır.',
          'Formda tarih, görevli ekip ve işin türü gibi bağlam bilgileri de bulunmalıdır. Bu alanları her seferinde serbest metinle yazmak yerine mümkün olduğunda sistemdeki kayıtlardan seçmek yazım farklılıklarını azaltır.',
        ],
      },
      {
        heading: 'Yapılan işi ve sonucu anlaşılır yazın',
        paragraphs: [
          '“Kontrol edildi” gibi tek başına belirsiz ifadeler yerine, yapılan işi ve gözlenen sonucu kısa, tarafsız cümlelerle kaydedin. Teknik değerlendirme ve müdahale yalnızca yetkili personelin çalışma usulleri kapsamında yapılmalıdır.',
          'Tamamlanmayan bir iş varsa nedenini ve takip adımını belirtin. Böylece form, yalnızca tamamlanan işleri değil, açık kalan işi de görünür kılar.',
        ],
      },
      {
        heading: 'Malzeme ve fotoğraf eklerini bağlamıyla saklayın',
        paragraphs: [
          'Kullanılan veya değiştirilen malzeme kaydı gerekiyorsa miktarı ve ilgili iş emrini belirtin. Fotoğraflara, neyi gösterdiklerini açıklayan kısa not eklemek aylar sonra inceleyen kişinin bağlamı anlamasını sağlar.',
          'Fotoğraf veya açıklamalarda kişisel ya da işle ilgisiz bilgileri toplamaktan kaçının. Erişim izinleri ve saklama süresi firmanın veri koruma süreciyle uyumlu olmalıdır.',
        ],
      },
      {
        heading: 'Müşteri bilgilendirmesini kayıt altına alın',
        paragraphs: [
          'İşin sonucu müşteriye aktarılacaksa formda bilgilendirme veya onay alanı bulunabilir. İmza ya da dijital onay kullanımı tek başına her hukuki gerekliliği karşıladığı anlamına gelmez; sözleşme ve mevzuat gereksinimleri ayrıca değerlendirilmelidir.',
          'Müşterinin göreceği özet ile ekip içi teknik notları ayırın. Böylece paylaşılması gerekmeyen iç notlar yanlışlıkla dışarı gönderilmez.',
        ],
      },
      {
        heading: 'Formu tamamlandıktan sonra bulunabilir tutun',
        paragraphs: [
          'Dijital formun değeri, daha sonra doğru müşteri ve asansör kaydından bulunabilmesine bağlıdır. Standart alanlar, anlaşılır dosya adları ve tutarlı iş emri bağlantıları arşiv aramasını kolaylaştırır.',
          'FixLog.co’da teknisyen saha kaydına yapılan işlemi, kullanılan malzemeyi, fotoğrafları ve müşteri imzasını ekleyebilir. Firmanızın mevcut formuyla örnek bir iş üzerinden deneyip ihtiyaç duyduğunuz alanların gerçekten karşılandığını kontrol edin.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-bakim-programi-secim-rehberi',
    title: 'Asansör bakım programı seçerken nelere dikkat edilmeli?',
    excerpt:
      'Asansör bakım programı arayan firmalar için bina ve cihaz kayıtları, planlama, saha güncellemeleri ve raporlama özelliklerini karşılaştırma rehberi.',
    category: 'Yazılım seçimi',
    readMinutes: 6,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-bakim-excel-mi-yazilim-mi',
      'asansor-teknik-servis-programi',
      'asansor-firma-musteri-takibi',
    ],
    introduction:
      'Asansör bakım programı seçerken yalnızca özellik listesini değil, firmanın günlük iş akışını ne kadar iyi karşıladığını değerlendirin. Amaç; bina ve asansör kayıtlarından planlı işlere, saha sonucundan ofis takibine kadar bilgiyi doğru yerde ve güncel tutmaktır.',
    sections: [
      {
        heading: 'Önce çözmek istediğiniz operasyon sorununu belirleyin',
        paragraphs: [
          'Yazılım arayışını başlatan sorun; yaklaşan bakımların gözden kaçması, işlerin ekipler arasında dağılması, servis formlarının geç ulaşması veya geçmiş kayıtların bulunamaması olabilir. İhtiyacı somutlaştırmak, gereksiz özellikler yerine günlük kullanımda karşılığı olan bir çözüm seçmenizi sağlar.',
          'Mevcut sürecinizde bir işi bildirimden kapanışa kadar izleyin. Hangi bilgi nerede tutuluyor, kim güncelliyor ve en sık nerede bekleme yaşanıyor? Bu kısa değerlendirmeyi sağlayıcıya soracağınız soruların temeli yapın.',
        ],
      },
      {
        heading: 'Asansör envanteri ve bakım planı birlikte çalışmalı',
        paragraphs: [
          'Her bina ve asansörün ayrı, bulunabilir bir kaydı olmalı. Planlanan bakım veya servis işi bu kayıtla ilişkilendirildiğinde cihazın geçmişi farklı dosyalarda aranmak zorunda kalmaz. Aynı binada birden fazla asansör varsa cihaz düzeyinde ayrım özellikle önemlidir.',
          'Programın yaklaşan, atanmış, ertelenmiş ve tamamlanmış işleri açıkça ayırıp ayırmadığını inceleyin. Tarih değişiklikleri geçmişi silmeden güncellenebilmeli; ofis hangi işin neden beklediğini anlayabilmelidir.',
        ],
        bullets: [
          'Bina ve asansör bazında aranabilir kayıt',
          'Planlanan iş ile tamamlanma durumunun ayrılması',
          'Sorumlu ekip veya teknisyen atama akışı',
          'Sahadan not ve ek belge iliştirme olanağı',
        ],
      },
      {
        heading: 'Saha ekibinin kullanabileceği bir akış arayın',
        paragraphs: [
          'Bir sistem yalnızca ofiste güncel tutuluyorsa saha ile ofis arasında yeni bir aktarım adımı oluşturabilir. Teknisyenin kendisine atanan işi bulması, durumunu güncellemesi ve sonuç bilgisini ilgili kayda eklemesi kolay olmalıdır.',
          'Demo sırasında gerçek bir örnek işi uçtan uca deneyin: kayıt bulunabiliyor mu, iş sonucu ekleniyor mu, ofis güncellemeyi görebiliyor mu? Gösterişli özelliklerden önce bu temel akışın kullanım kolaylığını ölçün.',
        ],
      },
      {
        heading: 'Veri erişimi, dışa aktarma ve destek koşullarını sorun',
        paragraphs: [
          'Müşteri, adres ve saha kayıtları işletmeniz için değerlidir. Kullanıcı yetkilerinin nasıl yönetildiğini, yedekleme ve dışa aktarma seçeneklerini, hizmet sona erdiğinde verilerinize nasıl erişeceğinizi sağlayıcıdan açıkça öğrenin.',
          'Fiyatı değerlendirirken kullanıcı sayısı, kayıt veya dosya sınırları, destek kapsamı ve ek ücretleri birlikte karşılaştırın. FixLog.co’yu da bu kontrol listesiyle, kendi iş akışınızdan bir senaryo kullanarak değerlendirebilirsiniz.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-bakim-planlama',
    title: 'Asansör bakım planlama sistemi nasıl kurulur?',
    excerpt:
      'Asansör bakım planlamasında envanteri, iş periyotlarını, ekip kapasitesini ve tamamlanma kayıtlarını tek bir düzen içinde takip edin.',
    category: 'Bakım planlama',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-bakim-takip-cizelgesi',
      'asansor-bakim-programi-secim-rehberi',
      'asansor-is-emri-takibi',
    ],
    introduction:
      'Asansör bakım planlama, yalnızca takvime tarih eklemekten ibaret değildir. İşin doğru bina ve cihaz için açılması, sorumlu ekibe atanması ve sahada tamamlandığının kaydedilmesi gerekir. Bu adımlar birlikte tasarlandığında gecikmeleri ve belirsiz görevleri daha erken fark edebilirsiniz.',
    sections: [
      {
        heading: 'Planlamanın temelini güncel envanterle oluşturun',
        paragraphs: [
          'Aktif müşteri ve bina listenizi gözden geçirerek başlayın. Her asansör ayrı tanımlanmalı; aynı adrese ait cihazlar birbirinden ayırt edilebilmelidir. Eksik veya yinelenen kayıtlar, planın doğruluğunu daha ilk aşamada zayıflatır.',
          'Bakım periyodu ve son iş tarihi gibi planlama alanlarını firmanızın tanımlı sürecine göre kaydedin. Takvimdeki hatırlatma, uzman değerlendirmesinin veya uygulanması gereken prosedürlerin yerine geçmez.',
        ],
      },
      {
        heading: 'İşleri kapasiteye göre haftalara dağıtın',
        paragraphs: [
          'Tüm işleri aynı günlere yığmak yerine ekiplerin mevcut görevlerini, bölgeyi ve tahmini iş yükünü hesaba katın. Ulaşım ve beklenmedik saha işleri için kapasite payı bırakmak, günlük planın daha gerçekçi kalmasına yardımcı olur.',
          'İş atamalarını ve tarih değişikliklerini görünür tutun. Erteleme olduğunda yeni tarihi ve operasyonel nedeni kaydedin; eski planı tamamen silmek yerine değişiklik geçmişini koruyun.',
        ],
      },
      {
        heading: 'Planlanan ve tamamlanan işi ayrı izleyin',
        paragraphs: [
          'Bir işin takvimde görünmesi tamamlandığı anlamına gelmez. Yeni, atandı, devam ediyor, takip gerekiyor ve tamamlandı gibi ekipçe anlaşılan durumlar kullanın. Durum adlarının az ve açık olması raporlamayı kolaylaştırır.',
          'Teknisyen işi bitirdiğinde sonucu, ilgili notları ve gerekiyorsa takip adımını aynı iş kaydına eklesin. Böylece ofis, sözlü teyit beklemeden sahadaki son durumu görebilir.',
        ],
      },
      {
        heading: 'Haftalık plan kontrolünü kısa bir rutine dönüştürün',
        paragraphs: [
          'Haftanın başında yaklaşan işleri, atanmamış görevleri ve geciken kayıtları gözden geçirin. Hafta sonunda tamamlanmayan işleri ve nedenlerini kontrol ederek sonraki planı güncelleyin.',
          'İş sayısı arttıkça bu kontrolü tek bir güncel listeden yürütmek önem kazanır. Bakım çizelgesi, görev ataması ve saha sonucu aynı akışta tutulabiliyorsa planı farklı dosyalardan birleştirmek için harcanan zaman azalır.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-bakim-excel-mi-yazilim-mi',
    title: 'Asansör bakım takibi Excel’de mi, yazılımla mı yapılmalı?',
    excerpt:
      'Excel ile asansör bakım takibinin hangi ölçekte işe yaradığını ve ekip, kayıt ya da dosya sayısı arttığında nelere bakmanız gerektiğini karşılaştırın.',
    category: 'Operasyon yönetimi',
    readMinutes: 6,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-bakim-takip-cizelgesi',
      'asansor-bakim-programi-secim-rehberi',
      'asansor-bakim-planlama',
    ],
    introduction:
      'Asansör bakım takibini Excel’de başlatmak düşük maliyetli ve esnek olabilir. Ancak birden fazla kişi aynı kayıtları güncelliyor, saha sonuçları farklı kanallardan geliyor veya güncel dosyayı bulmak zorlaşıyorsa mevcut yöntemin toplam iş yükünü değerlendirme zamanı gelmiş olabilir.',
    sections: [
      {
        heading: 'Excel hangi durumlarda yeterli olabilir?',
        paragraphs: [
          'Küçük ve az değişen bir portföyde, dosyanın tek bir sorumlusu ve açık bir güncelleme rutini varsa elektronik tablo temel bir liste işlevi görebilir. Bina, cihaz, planlanan tarih, sorumlu ve iş durumu gibi alanları standartlaştırmak görünürlüğü artırır.',
          'Dosyanın kim tarafından ve ne zaman güncelleneceğini belirleyin. Sütun adları ve tarih biçimleri tutarlı olmalı; eski kopyaların yeni kayıtlarla karışmaması için tek bir güncel kaynak kullanılmalıdır.',
        ],
      },
      {
        heading: 'Kayıt ve ekip arttığında ortaya çıkan işaretler',
        paragraphs: [
          'Birden fazla dosyanın farklı sürümleri dolaşıyor, teknisyen sonucu mesajla iletiyor veya ofis her işin durumunu tek tek soruyorsa takip için ek emek harcanıyor olabilir. Bu işaretler tek başına yazılıma geçme zorunluluğu değildir; mevcut sürecin maliyetini ölçmek için başlangıç noktasıdır.',
        ],
        bullets: [
          'Aynı bina veya asansör için yinelenen kayıtlar',
          'Yaklaşan ve geciken işleri elle birleştirme ihtiyacı',
          'Saha sonucu ile iş emrinin eşleşmemesi',
          'Fotoğraf ve servis formlarının farklı klasörlerde kalması',
          'Rapor hazırlamak için veriyi tekrar düzenleme',
        ],
      },
      {
        heading: 'Bakım yazılımı neyi değiştirmeli?',
        paragraphs: [
          'Bir bakım takip yazılımı; envanter, plan, atama ve tamamlanma bilgisini ilişkili kayıtlar halinde tutmalıdır. Saha ekibinin iş sonucunu güncellemesiyle ofisin aynı kaydı görebilmesi, ayrı dosyaları ve tekrar veri girişini azaltmaya yardımcı olabilir.',
          'Yazılım seçerken önce mevcut Excel listenizden bir örnek veriyle demo isteyin. Bilgilerin nasıl aktarılacağını, verinin dışa alınıp alınamayacağını ve ekibin günlük kullanımda hangi adımları izleyeceğini netleştirin.',
        ],
      },
      {
        heading: 'Kararı toplam iş yüküne göre verin',
        paragraphs: [
          'Karşılaştırmaya yalnızca lisans ücretini değil, dosyaları birleştirme, yanlış kaydı düzeltme, durum sorma ve rapor hazırlama için harcanan zamanı da ekleyin. Yazılım bu işleri gerçekten azaltmıyorsa geçişin operasyonel faydası sınırlı kalabilir.',
          'Önce küçük bir ekip ve sınırlı sayıda kayıtla pilot yapın. Kullanıcı geri bildirimini, işlerin güncel kalma oranını ve ofiste harcanan takip süresini gözlemleyerek devam kararını verin.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-teknik-servis-programi',
    title: 'Asansör teknik servis programı saha ve ofis işlerini nasıl birleştirir?',
    excerpt:
      'Asansör teknik servis programı seçerken iş atama, teknisyen güncellemesi, servis kaydı ve ofis görünürlüğü akışlarını değerlendirin.',
    category: 'Saha operasyonları',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-is-emri-takibi',
      'asansor-ariza-kaydi-qr-ile-takip',
      'dijital-servis-formu-rehberi',
    ],
    introduction:
      'Asansör teknik servis programı, ofisin açtığı işin sahadaki ekibe ulaşması ve tamamlanma bilgisinin tekrar ofise dönmesi için kullanılan operasyon akışını ifade eder. İyi bir akış, telefonla durum sorma ihtiyacını azaltırken işin hangi aşamada olduğunu ekipçe anlaşılır kılar.',
    sections: [
      {
        heading: 'İş emrini doğru bina ve cihazla ilişkilendirin',
        paragraphs: [
          'Servis görevi oluşturulurken müşteri, bina ve ilgili asansör seçilebilmelidir. Tanımlı envanterden seçim yapmak serbest metindeki yazım farklılıklarını azaltır ve geçmiş servis kayıtlarını aynı cihaz altında bulmayı kolaylaştırır.',
          'İşin türü, öncelik seviyesi ve beklenen takip adımı ekip içinde netleştirilmeli; acil durum veya teknik müdahale kararları yazılımın otomatik sınıflandırmasına bırakılmamalıdır.',
        ],
      },
      {
        heading: 'Atama ve durum güncellemelerini sade tutun',
        paragraphs: [
          'Ofis görevi sorumlu kişi veya ekibe atamalı, teknisyen de işi bulup durumunu kolayca güncelleyebilmelidir. Her iş için farklı ve belirsiz ifadeler yerine ekipçe kullanılan sınırlı bir durum listesi belirleyin.',
          'İş ertelendiğinde veya ek takip gerektiğinde sorumlu ve bir sonraki adım kayıtta görünür olsun. Böylece açık işler yalnızca kişisel mesajlarda kalmaz.',
        ],
      },
      {
        heading: 'Saha sonucunu aynı kayıtta tamamlayın',
        paragraphs: [
          'Tamamlanma notu, kullanılan malzeme bilgisi ve gerekiyorsa fotoğraf ya da servis formu ilgili iş emrine eklenmelidir. Kayıt kısa ama anlaşılır olmalı; teknik değerlendirme ve müdahale yetkili personelin çalışma usulleri kapsamında yürütülmelidir.',
          'Ofis, saha güncellemesini merkezi kayıttan görebildiğinde aynı bilginin tekrar tekrar telefonla aktarılması azalabilir. Bu faydayı ürün demosunda gerçek bir örnek görevle test edin.',
        ],
      },
      {
        heading: 'Programı seçmeden önce iş akışını deneyin',
        paragraphs: [
          'Bir görev açma, teknisyene atama, sahadan güncelleme ve işi kapatma adımlarını birlikte deneyin. Mobil kullanım, bağlantı koşulları, ek dosyalar, kullanıcı yetkileri ve kayıtların dışa aktarılması gibi konuları da sağlayıcıya sorun.',
          'FixLog.co’da planlı işler ve saha güncellemeleri aynı operasyon akışında takip edilebilir. Kendi ekibinizin senaryosuyla deneyerek mevcut sürecinize uygunluğunu değerlendirin.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-is-emri-takibi',
    title: 'Asansör iş emri takibi nasıl düzenlenir?',
    excerpt:
      'Asansör servis iş emirlerini kayıt, atama, saha güncellemesi ve kapanış adımlarıyla uçtan uca takip etmek için pratik bir iş akışı kurun.',
    category: 'İş emri yönetimi',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-teknik-servis-programi',
      'asansor-ariza-kaydi-qr-ile-takip',
      'dijital-servis-formu-rehberi',
    ],
    introduction:
      'Asansör iş emri, yapılacak servis işinin kime, hangi bina ve cihaz için verildiğini ve nasıl sonuçlandığını bir arada tutar. Standart bir takip akışı, sözlü görev aktarımından kaynaklanan unutma ve bilgi kaybı riskini azaltmaya yardımcı olur.',
    sections: [
      {
        heading: 'İş emrinde bulunması gereken temel bilgiler',
        paragraphs: [
          'İş emrini açan kişi, görevin doğru ekibe yönlendirilmesi için asgari bağlamı sağlamalıdır. Bilgiler kısa ve standart olursa teknisyen sahada görevin kapsamını daha kolay anlar.',
        ],
        bullets: [
          'Bina ve ilgili asansörün envanter kaydı',
          'İşin açılma zamanı ve kaydı oluşturan kişi',
          'İşin türü ve bildirimin açık özeti',
          'Atanan ekip veya sorumlu teknisyen',
          'Durum, tamamlanma notu ve gerekiyorsa takip adımı',
        ],
      },
      {
        heading: 'Açık iş ile tamamlanan işi karıştırmayın',
        paragraphs: [
          'İş emri yaşam döngüsünü ekip içinde ortaklaştırın: yeni, atandı, devam ediyor, takip gerekiyor ve tamamlandı gibi açık durumlar kullanılabilir. Firmanızın işleyişine göre adları değiştirin ancak aynı anlama gelen çok sayıda seçenek oluşturmaktan kaçının.',
          'Görev başka bir güne alındığında eski tarihi silmek yerine yeni planı ve kısa nedeni kaydedin. Bu, işin neden beklediğini ve kimin takip edeceğini görünür kılar.',
        ],
      },
      {
        heading: 'Saha güncellemesini kapanışın parçası yapın',
        paragraphs: [
          'Teknisyen iş sonunda yapılan işlemi ve gözlemini kısa biçimde eklemeli; gerekiyorsa malzeme, fotoğraf veya servis formunu ilgili emre bağlamalıdır. Tamamlanmadıysa işi kapatmak yerine açık kalan adımı belirtin.',
          'Müşteri bilgilendirmesi gerekiyorsa bunun yapılıp yapılmadığını iş durumundan ayrı takip etmek, operasyon tamamlandı ile bilgilendirme tamamlandı kavramlarını karıştırmamayı sağlar.',
        ],
      },
      {
        heading: 'İş emri raporlarıyla darboğazları bulun',
        paragraphs: [
          'Düzenli olarak atanmamış, uzun süredir açık veya tekrar planlanmış işleri inceleyin. Bu liste ekip kapasitesi, bilgi eksikliği veya koordinasyon darboğazlarını araştırmak için sinyal verir; tek başına teknik neden veya performans değerlendirmesi kanıtı değildir.',
          'İş emri, servis formu ve bina/asansör geçmişi aynı kayda bağlandığında geçmişe dönmek kolaylaşır. Sürecin hangi adımında bekleme olduğunu görmek için kayıt alanlarını tutarlı kullanın.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-servis-formu-ornek',
    title: 'Asansör servis formu örneği: hangi alanlar bulunmalı?',
    excerpt:
      'Asansör servis formu örneği arayan ekipler için iş emri, cihaz, yapılan iş ve takip notlarını kapsayan pratik alan listesi.',
    category: 'Saha servis',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'dijital-servis-formu-rehberi',
      'asansor-is-emri-takibi',
      'asansor-bakim-raporu',
    ],
    introduction:
      'Asansör servis formu, sahadaki işin ne zaman ve hangi kayıt kapsamında yürütüldüğünü anlaşılır biçimde belgelemeye yarar. Aşağıdaki örnek, operasyonel kayıt düzeni için alan önerisidir; teknik kontrol listesi, resmi form veya mevzuata uygunluk garantisi değildir.',
    sections: [
      {
        heading: 'Kopyalayıp uyarlayabileceğiniz temel servis formu alanları',
        paragraphs: [
          'Formu firmanızın iş akışına göre düzenleyin. Her alanın kimin tarafından ve ne zaman doldurulacağını belirlemek, boş ya da tutarsız kayıtların önüne geçmeye yardımcı olur.',
        ],
        bullets: [
          'Servis kaydı veya iş emri numarası',
          'Müşteri ve bina adı, servis adresi',
          'İlgili asansörü tanımlayan kayıt numarası',
          'Servis tarihi ve görevlendirilen ekip',
          'İş talebinin veya görevin kısa açıklaması',
          'Yapılan işlemin özeti ve sonuç durumu',
          'Takip gerekiyorsa sorumlu ve sonraki adım',
          'İlgili malzeme, fotoğraf veya ek dosya bilgisi',
          'Müşteriye yapılan bilgilendirme veya onay kaydı',
        ],
      },
      {
        heading: 'Formu anlaşılır ve işe özel tutun',
        paragraphs: [
          'Her servis türünde kullanılmayan alanları zorunlu kılmak formu uzatır ve kullanıcıların gelişigüzel veri girmesine yol açabilir. Temel alanları sabit tutup yalnızca ilgili iş türünde gereken ek alanları gösterin.',
          '“İşlem tamamlandı” gibi tek satırlık ifadeler yerine yapılan işi ve gözlenen sonucu tarafsız biçimde açıklayın. Teknik değerlendirme ve müdahale kayıtları yetkili personelin prosedürlerine uygun olmalıdır.',
        ],
      },
      {
        heading: 'Kapanış ve takip adımını ayrı kaydedin',
        paragraphs: [
          'İş tamamlanmadıysa formda açık kalan konuyu, sorumlu kişiyi ve planlanan takibi belirtin. Tamamlanma bilgisi ile müşteri bilgilendirmesini ayrı alanlarda izlemek, ekibin hangi adımın eksik olduğunu anlamasını kolaylaştırır.',
          'Fotoğraf veya ek dosya kullanılıyorsa hangi işi gösterdiğini açıklayan not ekleyin. Gereksiz kişisel verileri toplamaktan kaçının ve erişim ile saklama düzeninizi firmanızın veri koruma süreciyle uyumlu yönetin.',
        ],
      },
      {
        heading: 'Kağıt formdan dijital servis formuna geçiş',
        paragraphs: [
          'Dijital servis formu, bilgileri doğru iş emri ve cihaz kaydına bağlayıp ofisin daha hızlı görmesini sağlayabilir. Geçişte mevcut formunuzdaki gerçekten kullanılan alanları koruyun, fazlalıkları ayıklayın ve ekiple örnek bir iş üzerinden test edin.',
          'Form kaydı sonradan müşteri, bina ve asansör üzerinden bulunabiliyor mu diye kontrol edin. FixLog.co’da teknisyen saha kaydına işlem notu, malzeme, fotoğraf ve imza ekleyebilir; bu akışı kendi operasyonunuzdaki bir örnekle deneyebilirsiniz.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-bakim-raporu',
    title: 'Asansör bakım raporu nasıl hazırlanır ve düzenli saklanır?',
    excerpt:
      'Asansör bakım raporunda işin bağlamını, yapılan işlemi, sonucu ve takip ihtiyacını anlaşılır biçimde kaydetmek için temel bir düzen kurun.',
    category: 'Raporlama',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'dijital-servis-formu-rehberi',
      'asansor-servis-formu-ornek',
      'asansor-is-emri-takibi',
    ],
    introduction:
      'Asansör bakım raporu, saha çalışmasının hangi bina ve cihazla ilgili olduğunu, işin nasıl sonuçlandığını ve başka bir takip gerekip gerekmediğini kayda geçirir. Raporun amacı yalnızca dosya üretmek değil; daha sonra okuyan kişinin kaydın bağlamını anlayabilmesini sağlamaktır.',
    sections: [
      {
        heading: 'Her raporu doğru iş ve cihazla eşleştirin',
        paragraphs: [
          'Rapor üzerinde bina, asansör, tarih ve ilgili iş emri tanımlanmalıdır. Aynı adreste birden fazla cihaz bulunuyorsa yalnızca bina adını yazmak yeterli olmayabilir; firmanızın envanterinde kullanılan cihaz tanımını da ekleyin.',
          'Kayıtlar farklı dosya isimleriyle kaydediliyorsa ortak bir adlandırma düzeni belirleyin. Dijital sistem kullanılıyorsa raporu ilişkili iş emri veya cihaz kaydına ekleyin.',
        ],
      },
      {
        heading: 'Yapılan iş ve sonucu açıkça anlatın',
        paragraphs: [
          'Raporu okuyan kişi yapılan işi ve sonucunu ayırt edebilmeli. Genel ifadeler yerine gerçekleştirilen işlem, gözlem ve varsa açık kalan iş hakkında kısa, tarafsız notlar kullanın.',
          'Teknik tespit ve müdahale ayrıntıları yalnızca yetkili personel tarafından firmanın prosedürlerine göre kaydedilmelidir. Operasyon raporu, mevzuatın veya teknik dokümantasyonun yerine geçmez.',
        ],
      },
      {
        heading: 'Takip gereken işleri raporda açık bırakın',
        paragraphs: [
          'İş tamamlanmadıysa rapor, bir sonraki adımı ve sorumlu kişiyi göstermelidir. Tamamlandı olarak işaretlemek için hangi şartların gerektiğini ekipçe belirleyin; aksi durumda açık işler raporlarda yanlışlıkla kapanmış görünebilir.',
          'Kullanılan malzeme, fotoğraf ve ek formlar gerekiyorsa ilgili kayıtla ilişkilendirin. Eklerin neyi gösterdiğini belirten kısa bir açıklama eklemek, arşivden daha sonra yararlanmayı kolaylaştırır.',
        ],
      },
      {
        heading: 'Raporlardan operasyon görünümü çıkarın',
        paragraphs: [
          'Dönemsel raporlar; tamamlanan işler, açık takipler, tekrar planlanan görevler ve eksik kayıtlar gibi operasyon başlıklarını gözden geçirmenize yardımcı olabilir. Veriyi karşılaştırmadan önce ekiplerin aynı alanları tutarlı biçimde doldurduğundan emin olun.',
          'Raporlama için bilgiyi tekrar tekrar kopyalamak gerekiyorsa iş emri ve saha formunun aynı dijital kayda bağlanıp bağlanamayacağını değerlendirin. Böylece rapor, ayrı bir yazım işi yerine operasyon kayıtlarının düzenli görünümü haline gelir.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-firma-musteri-takibi',
    title: 'Asansör firması müşteri takibi nasıl düzenlenir?',
    excerpt:
      'Asansör firmalarında müşteri, bina, cihaz ve servis geçmişini ilişkilendirerek günlük müşteri takibini daha düzenli hale getirin.',
    category: 'Müşteri yönetimi',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-bakim-programi-secim-rehberi',
      'asansor-bakim-sozlesmesi-takibi',
      'dijital-servis-formu-rehberi',
    ],
    introduction:
      'Asansör firmalarında müşteri takibi yalnızca telefon numaralarını saklamak değildir. Müşteriyle ilişkili binaları, asansörleri ve yapılan servis işlerini bir arada bulabilmek; talebi doğru ekibe yönlendirmeyi ve önceki kayıtları görmeyi kolaylaştırır.',
    sections: [
      {
        heading: 'Müşteri, bina ve asansör kayıtlarını ayırın',
        paragraphs: [
          'Bir müşterinin birden fazla binası, bir binanın da birden çok asansörü olabilir. Bu kayıtları tek bir uzun metin alanında tutmak arama ve geçmiş takibini zorlaştırır. Müşteri kaydını bina ve cihaz kayıtlarıyla ilişkilendiren bir yapı kurun.',
          'Her düzeyde yalnızca operasyon için gereken bilgileri saklayın. Yinelenen müşteri kayıtlarını belirlemek ve iletişim bilgilerinin güncelliğini belirli aralıklarla kontrol etmek kayıt kalitesini korumaya yardımcı olur.',
        ],
      },
      {
        heading: 'Talepleri ve servis geçmişini aynı bağlamda görün',
        paragraphs: [
          'Müşteriden gelen bir talep, ilgili bina ve asansörle eşleştirilerek iş emrine dönüştürülebilmelidir. İşin durumu, sorumlusu ve saha sonucu görüldüğünde müşteri geri dönüşü için gerekli bağlamı farklı mesajlarda aramak gerekmez.',
          'Görüşme notlarını kısa, tarihli ve işle ilgili tutun. Kimin ne zaman güncellediği anlaşılır olursa ekip değişikliğinde bile geçmişi takip etmek kolaylaşır.',
        ],
      },
      {
        heading: 'Ekip içinde sorumluluk ve geri dönüş adımı belirleyin',
        paragraphs: [
          'Her açık müşteri talebinin bir sorumlusu ve sonraki adımı olmalı. Talep alındı, iş planlandı, sahada ve geri dönüş bekleniyor gibi durumlar ekip içinde ortak anlam taşımalıdır.',
          'Müşteri bilgilendirme kaydını servis işinin teknik kapanışından ayrı tutun. Böylece iş tamamlanmış olsa da müşteriye dönüş yapılması gerekiyorsa bu adım görünür kalır.',
        ],
      },
      {
        heading: 'Kişisel verileri ihtiyaca göre yönetin',
        paragraphs: [
          'İletişim ve adres bilgilerine yalnızca ilgili görev için ihtiyaç duyan kişilerin erişmesini sağlayın. Gereksiz kişisel veri toplamamak, güncel olmayan kayıtları gözden geçirmek ve firmanızın saklama politikasını uygulamak iyi kayıt yönetiminin parçasıdır.',
          'Bir müşteri takip aracı seçerken kullanıcı yetkileri, kayıt geçmişi, veri dışa aktarma ve hizmet sonlandığında verilerin nasıl teslim edileceğini sorun. Teknik özelliklerin yanı sıra bu süreçleri de sağlayıcıyla netleştirin.',
        ],
      },
    ],
  },
  {
    slug: 'asansor-bakim-sozlesmesi-takibi',
    title: 'Asansör bakım sözleşmesi takibi için operasyon kayıtları',
    excerpt:
      'Müşteri, bina, ilgili cihazlar, planlanan işler ve tarih hatırlatmalarını bir arada tutarak bakım sözleşmesi operasyonlarını takip edin.',
    category: 'Operasyon yönetimi',
    readMinutes: 5,
    publishedAt: '2026-11-27',
    relatedSlugs: [
      'asansor-firma-musteri-takibi',
      'asansor-bakim-planlama',
      'asansor-bakim-programi-secim-rehberi',
    ],
    introduction:
      'Asansör bakım sözleşmesi takibinde operasyon ekibinin ihtiyacı, hangi müşteri ve cihazların hangi iş planıyla ilişkili olduğunu zamanında görebilmektir. Aşağıdaki yaklaşım tarih, kayıt ve iş akışını düzenlemeye yöneliktir; sözleşme hazırlama veya hukuki yorum yerine geçmez.',
    sections: [
      {
        heading: 'Sözleşme kaydını müşteri ve cihazlarla ilişkilendirin',
        paragraphs: [
          'Müşteri, bina ve kapsamdaki asansörleri ayrı kayıtlar halinde tutun. Sözleşme veya hizmet kaydını bu ilişkilerle bağlamak, hangi işin hangi müşteri ve cihazlarla ilgili olduğunu bulmayı kolaylaştırır.',
          'Kayıt üzerinde sorumlu kişi, başlangıç ve bitiş gibi işletmenizin izlediği tarihleri ve ilgili belge bağlantısını bulundurabilirsiniz. Hukuki geçerlilik ve sözleşme hükümleri için yetkili uzman görüşüne başvurun.',
        ],
      },
      {
        heading: 'Tarihleri iş planıyla birlikte gözden geçirin',
        paragraphs: [
          'Hatırlatma takvimini yalnızca tek bir bitiş tarihinden ibaret bırakmayın. İşletmenizin takip ettiği gözden geçirme veya müşteriyle iletişim adımlarını sorumlu ve tarih bilgisiyle kaydedin.',
          'Tarih değişikliklerini kimin güncellediği ve hangi yeni planın geçerli olduğu anlaşılmalıdır. Düzenli kontrol, yaklaşan tarihlerin kişisel ajandalarda veya e-posta dizilerinde kaybolma riskini azaltır.',
        ],
      },
      {
        heading: 'Hizmet kayıtlarıyla bağlantıyı koruyun',
        paragraphs: [
          'Sözleşmeyle ilişkili planlı işler, servis formları ve takip notları aynı müşteri veya cihaz geçmişinden bulunabilmelidir. Bu ilişki, müşteri sorusu geldiğinde önceki kayıtları bir araya getirmeyi kolaylaştırır.',
          'İşin tamamlanma durumu ile sözleşme veya müşteri iletişimi adımlarını ayrı izleyin. Operasyonel kayıtlar sözleşmedeki yükümlülüklerin yerine getirildiğine dair tek başına hukuki kanıt oluşturduğu varsayımıyla kullanılmamalıdır.',
        ],
      },
      {
        heading: 'Takip listesini ekipçe yönetin',
        paragraphs: [
          'Haftalık veya aylık kontrol sırasında yaklaşan tarihler, eksik belgeler ve sorumlusu atanmamış takipleri inceleyin. Açık maddeler için bir sonraki adım ve sorumlu kişi belirleyin.',
          'Portföy genişlediğinde bu listeyi müşteri ve bina kayıtlarıyla aynı sistemde yönetmek, ayrı tabloları uzlaştırma ihtiyacını azaltabilir. Bir araç seçmeden önce örnek bir müşteri kaydıyla tarih, cihaz ve servis geçmişinin birlikte görüntülenebildiğini test edin.',
        ],
      },
    ],
  },
];
