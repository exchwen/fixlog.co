export const metadata = {
  title: 'KVKK Aydınlatma Metni | FixLog.co',
};

export default function KvkkPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-black text-slate-950">KVKK Aydınlatma Metni</h1>
        <p className="mt-3 text-sm text-slate-500">Yürürlük tarihi: 27 Kasım 2026</p>

        <div className="mt-8 space-y-7 text-sm leading-7">
          <section>
            <h2 className="text-lg font-black text-slate-900">1. Veri sorumlusu ve veri işleme ilişkisi</h2>
            <p>FixLog.co platformunda hesap oluşturan veya platformu kullanan firmalar, kendi müşterilerine ve çalışanlarına ait kişisel veriler bakımından bağımsız veri sorumlusu olabilir. FixLog.co, hizmet kapsamındaki verilerin işlenmesinde müşterisi firmanın talimatları doğrultusunda veri işleyen sıfatıyla hareket edebilir.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">2. İşlenen veri kategorileri</h2>
            <p>Kimlik ve iletişim bilgileri, firma bilgileri, personel bilgileri, müşteri adı ve iletişim bilgileri, adres ve varlık bilgileri, iş kayıtları, fotoğraflar, dijital imzalar, cihaz ve log verileri, GPS konumu, destek talepleri ve işlem güvenliği kayıtları işlenebilir.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">3. İşleme amaçları ve hukuki sebepler</h2>
            <p>Kişisel veriler; hesap ve üyelik işlemleri, saha hizmetlerinin yürütülmesi, bakım ve arıza süreçleri, teklif ve sözleşme yönetimi, müşteri ilişkileri, destek taleplerinin cevaplanması, güvenlik ve mevzuata uyum amaçlarıyla işlenir. İşleme, sözleşmenin kurulması veya ifası, açık rıza, hukuki yükümlülük ve meşru menfaat hukuki sebeplerine dayandırılabilir.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">4. Aktarım</h2>
            <p>Veriler; bulut altyapı, bildirim, kimlik doğrulama, depolama ve gerektiğinde WhatsApp/SMS gibi açıkça seçilen iletişim hizmetleri gibi hizmet sağlayıcılara aktarılabilir. Aktarımda amaç, veri minimizasyonu ve sözleşme güvenlik önlemleri esas alınır.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">5. Saklama süresi</h2>
            <p>Veriler, işlem amacı için gerekli sürede, ilgili mevzuat ve sözleşme yükümlülükleri gereği gereken yasal saklama süresince tutulur. Süre sonunda güvenli biçimde silinir, yok edilir veya anonim hale getirilir.</p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-900">6. Veri sahibi hakları</h2>
            <p>KVKK kapsamında bilgi talebi, düzeltme, silme/yok etme, işleme itirazı ve taşınabilirlik talepleriniz için destek talebi açabilir veya <a className="font-bold text-blue-700 underline" href="mailto:fixlog.co@gmail.com">fixlog.co@gmail.com</a> adresine başvurabilirsiniz.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
