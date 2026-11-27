import type { Metadata } from 'next';
import Link from 'next/link';
import { blogArticles } from './content';

export const metadata: Metadata = {
  title: 'Asansör Bakım Rehberi ve Saha Operasyonları | FixLog.co',
  description:
    'Asansör bakım programı seçimi, bakım planlama, arıza ve iş emri takibi ile dijital servis formları hakkında pratik rehberler.',
  alternates: { canonical: 'https://fixlog.co/blog' },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm font-semibold text-slate-300 hover:text-white">
            FixLog.co
          </Link>
          <p className="mt-10 text-sm font-bold uppercase tracking-[0.16em] text-cyan-300">
            FixLog.co Blog
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            Asansör bakım ve saha operasyonları için rehber
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Asansör bakım programı seçiminden bakım planlamaya, arıza ve iş emri takibinden dijital
            servis formlarına kadar asansör firmalarının günlük işlerine yönelik pratik içerikler.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {article.category}
              </p>
              <h2 className="mt-3 text-xl font-bold leading-snug text-slate-950">
                <Link href={`/blog/${article.slug}`} className="hover:text-blue-700">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{article.excerpt}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <time dateTime={article.publishedAt}>
                  {new Date(`${article.publishedAt}T00:00:00Z`).toLocaleDateString('tr-TR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}
                </time>
                <span>{article.readMinutes} dk okuma</span>
              </div>
              <Link
                href={`/blog/${article.slug}`}
                className="mt-4 inline-flex items-center text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                Yazıyı oku <span className="ml-1" aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
