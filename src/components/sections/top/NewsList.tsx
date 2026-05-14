import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { NEWS_ARTICLES } from '@/lib/news';
import { cn } from '@/lib/utils';

export default function NewsList() {
  const items = NEWS_ARTICLES.slice(0, 3);

  return (
    <section className="py-24 md:py-32 bg-base">
      <div className="max-w-narrow mx-auto px-6">
        <SectionHeader en="News & Updates" ja="お知らせ" />

        <div className="space-y-2">
          {items.map((article, index) => (
            <FadeIn key={article.slug} delay={index * 0.1} direction="up" distance={10}>
              <Link
                href={`/news/${article.slug}`}
                className="group flex flex-col md:flex-row md:items-center gap-2 md:gap-8 py-6 border-b border-border hover:bg-base-sub/50 transition-colors px-4 -mx-4"
              >
                <div className="flex items-center gap-4 shrink-0">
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
                <h3 className="font-serif text-base text-text-main group-hover:text-accent transition-colors line-clamp-1">
                  {article.title}
                </h3>
              </Link>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/news"
            className="inline-flex items-center gap-4 font-en text-sm tracking-[0.2em] uppercase text-text-main group"
          >
            <span className="relative">
              View All
              <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left" />
            </span>
            <span className="text-accent">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
