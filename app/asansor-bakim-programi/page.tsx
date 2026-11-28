import type { Metadata } from 'next';
import Link from 'next/link';

const canonical = 'https://fixlog.co/asansor-bakim-programi';

export const metadata: Metadata = {
  title: 'Asansör Bakım Programı ve Takip Yazılımı | FixLog',
  description:
    'Asansör bakım programıyla bina ve asansör envanterini, periyodik bakım planını, arıza kayıtlarını ve saha ekiplerini tek yerde takip edin. FixLog’u 30 gün ücretsiz deneyin.',
  alternates: { canonical },
  openGraph: {
    type: 'website',
    url: canonical,
    title: 'Asansör Bakım Programı | FixLog',
    description:
      'Periyodik bakım, arıza takibi, servis formları ve teknisyen işlerini asansör firmanız için tek yerde yönetin.',
    siteName: 'FixLog',
    locale: 'tr_TR',
  },
};

const faqs = [
  {
    question: 'Asansör bakım programı ne işe yarar?',
    answer:
      'Asansör bakım programı; bakım firmalarının müşteri, bina ve asansör kayıtlarını, planlanan işleri, arıza taleplerini ve sahada yapılan işlemleri birlikte takip etmesine yardımcı olur.',
  },
  {
    question: 'FixLog ile periyodik bakımları ve ekip işlerini takip edebilir miyim?',
    answer:
      'Evet. Bakım işleri planlanabilir ve saha ekibine atanabilir. Ekipler iş durumunu mobil cihazlarından güncelleyebilir; yönetim de açık ve tamamlanan işleri takip edebilir.',
  },
  {
    question: 'Her asansörün bakım ve arıza geçmişi ayrı tutulabilir mi?',
    answer:
      'Evet. Asansör kayıtları müşteri ve bina kayıtlarıyla ilişkilendirilebilir. Servis ve arıza işleri ilgili asansör kaydına bağlanarak geçmişin bulunmasını kolaylaştırır.',
  },
  {
    question: 'Saha teknisyenleri servis sonucunu sisteme ekleyebilir mi?',
    answer:
      'Teknisyenler mobil iş emirlerini güncelleyebilir; yapılan işlem, fotoğraf ve müşteri imzası gibi bilgileri iş kaydına ekleyebilir.',
  },
  {
    question: 'FixLog’u denemek için nasıl başlayabilirim?',
    answer:
      'Kayıt sayfasından hesap oluşturup FixLog’u 30 gün ücretsiz deneyebilirsiniz. Özellik ve güncel abonelik koşulları kayıt ve fiyatlandırma ekranlarında gösterilir.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${canonical}#software`,
      name: 'FixLog',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Android, iOS',
      inLanguage: 'tr-TR',
      url: canonical,
      description:
        'Asansör bakım firmaları için periyodik bakım planlama, asansör envanteri, arıza takibi ve saha ekibi yönetim yazılımı.',
      publisher: { '@id': 'https://fixlog.co/#organization' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export default function AsansorBakimProgramiPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm font-bold text-slate-300 hover:text-white">
            FixLog.co
          </Link>
          <p className="mt-12 text-sm font-bold uppercase tracking-[0.16em] text-cyan-300">
            Asansör firmaları için saha yönetimi
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">
            Asansör bakım programı ile işleri tek yerden takip edin
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            Periyodik bakım planını, bina ve asansör envanterini, arıza kayıtlarını ve saha
            ekibinizin işlerini FixLog’da bir araya getirin. Ofis ve teknisyenler aynı güncel iş
            kaydı üzerinden ilerlesin.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              30 gün ücretsiz deneyin
            </Link>
            <Link
              href="/#fiyatlandirma"
              className="rounded-xl border border-white/20 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Özellikleri ve fiyatları görün
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-400">Kredi kartı gerektirmeyen deneme.</p>
        </div>
      </header>

      <section className="px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="sorunlar">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Günlük operasyon</p>
          <h2 id="sorunlar" className="mt-3 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">
            Bakım planından saha kaydına kadar aynı akış
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Bir bakım programı, yaklaşan işleri göstermenin yanında her görevi doğru bina ve
            asansör kaydıyla ilişkilendirmelidir. FixLog, planlama ve sahadaki iş sonucunu aynı
            operasyon düzeninde tutmanıza yardımcı olur.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Periyodik bakım planlama', 'Bakımı yaklaşan asansörleri ve ekiplere atanmış işleri düzenleyin; planlanan ve tamamlanan adımları takip edin.'],
              ['Bina ve asansör envanteri', 'Müşteri, bina ve cihaz bilgilerini ilişkilendirin. Teknik bilgilere ve ilgili servis geçmişine kaydın içinden ulaşın.'],
              ['Arıza ve iş emri takibi', 'Arıza bildirimlerini ilgili asansörle eşleştirin, sorumlu ekibe iletin ve çözüm durumunu güncel tutun.'],
              ['Mobil servis kayıtları', 'Teknisyenler iş durumunu sahadan güncelleyip yapılan işlemi, fotoğrafı ve müşteri imzasını kayda ekleyebilsin.'],
              ['QR kodla cihaza erişim', 'Asansöre özel QR kodla doğru cihaz kaydını açın; müşterilerin ilgili asansör için arıza bildirimi göndermesini kolaylaştırın.'],
              ['Ekip ve iş yükü görünümü', 'Açık işleri ve ekip durumlarını tek panelden izleyerek ofis ile saha arasındaki bilgi akışını düzenleyin.'],
            ].map(([title, description]) => (
              <article key={title} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="nasil-calisir">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Nasıl kullanılır?</p>
            <h2 id="nasil-calisir" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Firmanızın iş akışını dijitalde birleştirin
            </h2>
          </div>
          <ol className="space-y-6">
            {[
              ['Envanteri düzenleyin', 'Müşteri, bina ve asansör kayıtlarını oluşturun; her cihazı kendi teknik bilgileriyle tanımlayın.'],
              ['Bakım işlerini planlayın', 'Bakım ve servis görevlerini oluşturup ekiplere atayın. Ofis, işlerin durumunu aynı panelden izlesin.'],
              ['Sahadaki sonucu kaydedin', 'Teknisyen mobil cihazından işi güncellesin; işlem notu, fotoğraf ve imza ilgili kayıtta toplansın.'],
            ].map(([title, description], index) => (
              <li key={title} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 font-black text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="sss">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Sık sorulan sorular</p>
          <h2 id="sss" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Asansör bakım programı hakkında
          </h2>
          <div className="mt-8 divide-y divide-slate-200">
            {faqs.map(({ question, answer }) => (
              <article key={question} className="py-6">
                <h3 className="text-lg font-bold">{question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-700 px-5 py-14 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">Bakım operasyonunuzu FixLog’da deneyin</h2>
            <p className="mt-2 text-blue-100">Kendi müşteri, bina ve ekip akışınızla başlayın.</p>
          </div>
          <Link href="/register" className="rounded-xl bg-white px-6 py-3.5 font-bold text-blue-800 hover:bg-blue-50">
            Ücretsiz hesap oluşturun
          </Link>
        </div>
      </section>

      <nav aria-label="İlgili sayfalar" className="mx-auto max-w-6xl px-5 py-8 text-sm sm:px-8">
        <Link href="/" className="font-semibold text-blue-700 hover:text-blue-900">FixLog ana sayfa</Link>
        <span className="mx-3 text-slate-400">·</span>
        <Link href="/blog/asansor-bakim-programi-secim-rehberi" className="font-semibold text-blue-700 hover:text-blue-900">
          Asansör bakım programı seçim rehberi
        </Link>
      </nav>
    </main>
  );
}
