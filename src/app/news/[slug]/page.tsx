import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FadeIn from '@/components/ui/FadeIn';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { NEWS_ARTICLES } from '@/lib/news';
import { cn } from '@/lib/utils';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/news/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `/news/${slug}`,
      type: 'article',
    },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      datePublished: article.date.replace(/\./g, '-'),
      image: article.image ? `https://kotori-bakery.vercel.app${article.image}` : undefined,
      author: {
        '@type': 'Person',
        name: '林田 あおい',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'TOP',
          item: 'https://kotori-bakery.vercel.app',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'お知らせ',
          item: 'https://kotori-bakery.vercel.app/news',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: `https://kotori-bakery.vercel.app/news/${slug}`,
        },
      ],
    },
  ];

  return (
    <div className="pt-32 pb-24 md:pb-32 bg-base">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-default mx-auto px-6">
        <Breadcrumbs items={[{ name: 'News', href: '/news' }, { name: article.title }]} />

        <article className="max-w-narrow mx-auto">
          <FadeIn direction="up">
            <header className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <time className="font-en text-sm text-text-sub tracking-widest">
                  {article.date}
                </time>
                <span className={cn(
                  "text-xxs font-serif px-2 py-0.5 rounded-button tracking-widest border",
                  article.category === '新作' ? "border-accent text-accent" : "border-text-sub text-text-sub"
                )}>
                  {article.category}
                </span>
              </div>
              <h1 className="font-serif text-2xl md:text-4xl text-text-main leading-tight tracking-wider">
                {article.title}
              </h1>
            </header>

            {article.image && (
              <div className="relative aspect-[16/9] mb-12 rounded-button overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 800px, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            <div
              className="font-serif text-text-main leading-loose space-y-8 prose prose-accent max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <div className="mt-20 pt-12 border-t border-border flex justify-center">
              <Link
                href="/news"
                className="inline-flex items-center gap-4 font-serif text-sm tracking-widest hover:text-accent transition-colors"
              >
                <span>←</span>
                <span>お知らせ一覧へ戻る</span>
              </Link>
            </div>
          </FadeIn>
        </article>
      </div>
    </div>
  );
}
