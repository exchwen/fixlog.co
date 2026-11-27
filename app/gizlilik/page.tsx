export const metadata = { title: 'Gizlilik Politikası | FixLog.co' };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-black text-slate-950">Gizlilik Politikası</h1>
        <p className="mt-3 text-sm text-slate-500">Yürürlük tarihi: 27 Kasım 2026</p>
        <div className="mt-8 space-y-7 text-sm leading-7">
          <p>FixLog.co hesap, güvenlik, operasyon, iletişim ve saha verilerini platformu işletmek amacıyla işler. Veriler kullanıcıların verdiği talimatlar ve hesap yetkileri kapsamında kullanılır.</p>
          <p>Şifreler, kimlik doğrulama ve oturum kontrolleri Firebase/Google gibi güvenlik bileşenleriyle korunur. Personel ve patronlara sadece görevleriyle ilgili verilere erişim verilir.</p>
          <p>QR arıza, teklif talebi, dijital imza ve GPS konumu gibi özellikler kullanıldığında ilgili veriler yalnızca bildirim ve hizmet amacıyla işlenir. Kullanıcılar bu özellikleri kullanırken gerekli kişisel veri bilgilendirmesini vermelidir.</p>
          <p>Çerezler ve benzeri teknolojiler oturum, PWA/Push bildirimleri ve temel kullanım deneyimi için kullanılabilir. Analytics veya pazarlama çerezi eklenirse ayrı izin ve bilgi akışı sağlanır.</p>
          <p>Kişisel veri talepleriniz için <a className="font-bold text-blue-700 underline" href="/kvkk">KVKK bölümünü</a> kullanın.</p>
        </div>
      </article>
    </main>
  );
}
