import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogArticles } from '../content';

type BlogPostPageProps = {
  params: { slug: string };
};

const publishedDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const article = blogArticles.find(({ slug }) => slug === params.slug);
  if (!article) return { robots: { index: false, follow: false } };

  const canonical = `https://fixlog.co/blog/${article.slug}`;
  return {
    title: `${article.title} | FixLog.co`,
    description: article.excerpt,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      title: `${article.title} | FixLog.co`,
      description: article.excerpt,
      publishedTime: `${article.publishedAt}T00:00:00.000Z`,
      authors: ['FixLog.co'],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const article = blogArticles.find(({ slug }) => slug === params.slug);
  if (!article) notFound();

  const canonical = `https://fixlog.co/blog/${article.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: `${article.publishedAt}T00:00:00.000Z`,
    dateModified: `${article.publishedAt}T00:00:00.000Z`,
    author: { '@type': 'Organization', name: 'FixLog.co' },
    publisher: {
      '@type': 'Organization',
      name: 'FixLog.co',
      logo: {
        '@type': 'ImageObject',
        url: 'https://fixlog.co/icons/icon-512x512.png',
      },
    },
    mainEntityOfPage: canonical,
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <header className="border-b border-slate-200 bg-slate-50 px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Sayfa yolu" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-700">Ana Sayfa</Link>
            <span className="px-2" aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-blue-700">Blog</Link>
          </nav>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
            {article.category}
          </p>
          <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{article.excerpt}</p>
          <div className="mt-5 flex gap-4 text-sm text-slate-500">
            <time dateTime={article.publishedAt}>{publishedDate(article.publishedAt)}</time>
            <span>{article.readMinutes} dk okuma</span>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-lg leading-8 text-slate-700">{article.introduction}</p>
        <div className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-7 text-slate-700">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-slate-700">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
        <aside className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          Bu içerik operasyonel kayıt düzeni hakkındadır; teknik bakım talimatı veya mevzuat görüşü yerine
          geçmez. Teknik inceleme ve müdahalelerde firmanızın prosedürlerini ve yetkili personelin
          yönlendirmesini izleyin.
        </aside>
        <div className="mt-10 rounded-2xl bg-slate-950 p-6 text-white">
          <h2 className="text-xl font-bold">İlgili rehberler</h2>
          <ul className="mt-4 space-y-3">
            {blogArticles
              .filter(({ slug }) => article.relatedSlugs.includes(slug))
              .map((related) => (
                <li key={related.slug}>
                  <Link href={`/blog/${related.slug}`} className="text-cyan-200 hover:text-white">
                    {related.title} →
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/blog" className="text-cyan-200 hover:text-white">Tüm yazıları görüntüle →</Link>
            </li>
          </ul>
        </div>
      </article>
    </main>
  );
}
