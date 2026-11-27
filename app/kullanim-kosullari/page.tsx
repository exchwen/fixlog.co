export const metadata = { title: 'Kullanım Koşulları | FixLog.co' };

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-black text-slate-950">Kullanım Koşulları</h1>
        <p className="mt-3 text-sm text-slate-500">Yürürlük tarihi: 27 Kasım 2026</p>
        <div className="mt-8 space-y-7 text-sm leading-7">
          <p>FixLog.co&apos;yu kullanan kullanıcılar, hukuka aykırı, yetkisiz veya güvenlik önlemlerini aşan işlemler yapamaz. Hesap güvenliğinin korunması kullanıcı sorumluluğundadır.</p>
          <p>Kullanıcılar hizmete yükledikleri verilerin işlenmesi için gerekli yasal yetkiye sahip olduğunu, müşteri ve çalışanlarından gerekli bilgilendirmeyi yaptığını kabul eder.</p>
          <p>Hizmet “olduğu gibi” sunulur. Kesinti, veri kaybı, üçüncü taraf servisleri ve mücbir sebeplerden doğan sınırlı sorumluluklar ilgili sözleşme ve zorunlu mevzuatla belirlenir.</p>
          <p>Yeni kayıtlar kredi kartı gerektirmeyen 30 günlük deneme süresiyle başlar. Deneme sonrasında ücret, kayıtlı asansör adedine, seçilen aylık/yıllık döneme ve fiyatlandırma sayfasında yayımlanan KDV dahil güncel tarifeye göre hesaplanır. Tarife yönetim panelinden güncellenebilir ve yeni hesaplamalarda sistem genelinde uygulanır. 0 asansör kaydı için ücret alınmaz; 500 ve üzeri asansör için firma bazında özel teklif gerekir. Otomatik tahsilat etkin değildir; ücretli dönem, ödeme kontrolü ve abonelik onayı sonrasında başlar. Hizmet ücretleri önceden bildirilen değişiklikler çerçevesinde güncellenebilir. Abonelik iptali faturalama dönemi sonunda uygulanır.</p>
          <p>İhtilaflarda tüketici hukuku ve yürürlükteki zorunlu kurallar saklıdır.</p>
        </div>
      </article>
    </main>
  );
}
