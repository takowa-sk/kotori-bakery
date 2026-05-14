import Link from 'next/link';
import { Metadata } from 'next';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { NEWS_ARTICLES } from '@/lib/news';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'お知らせ',
  description: 'コトリ・ベーカリー & コーヒーからの最新情報をお届けします。季節の新作パンの紹介や、休業日のご案内、パン作りにまつわるコラムなどをご紹介しています。',
  alternates: {
    canonical: '/news',
  },
  openGraph: {
    title: 'お知らせ',
    url: '/news',
  },
};

export default function NewsPage() {
  const jsonLd = {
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
    ],
  };

  return (
    <div className="pt-32 pb-24 md:pb-32 bg-base">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-default mx-auto px-6">
        <Breadcrumbs items={[{ name: 'News' }]} />

        <SectionHeader en="News & Updates" ja="お知らせ" align="left" />

        <div className="max-w-narrow mx-auto space-y-8">
          {NEWS_ARTICLES.map((article, index) => (
            <FadeIn key={article.slug} delay={index * 0.1} direction="up">
              <Link
                href={`/news/${article.slug}`}
                className="group block bg-base-sub/30 hover:bg-base-sub/60 transition-colors p-6 md:p-8 rounded-button border border-border/50"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                  <time className="font-en text-sm text-text-sub tracking-widest">
                    {article.date}
                  </time>
                  <span className={cn(
                    "w-fit text-xxs font-serif px-2 py-0.5 rounded-button tracking-widest border",
                    article.category === '新作' ? "border-accent text-accent" : "border-text-sub text-text-sub"
                  )}>
                    {article.category}
                  </span>
                </div>
                <h2 className="font-serif text-xl text-text-main group-hover:text-accent transition-colors mb-4 leading-tight">
                  {article.title}
                </h2>
                <p className="font-serif text-sm text-text-sub leading-relaxed line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-2 font-en text-xxs tracking-widest uppercase text-accent group-hover:gap-4 transition-all">
                  Read More <span>→</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
