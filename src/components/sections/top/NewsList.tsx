import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';

const NEWS_ITEMS = [
  {
    date: '2026.05.10',
    category: '新作',
    title: '初夏の新作「レモンとホワイトチョコのリュスティック」販売開始のお知らせ',
    href: '#',
  },
  {
    date: '2026.05.01',
    category: 'お知らせ',
    title: '5月の休業日とゴールデンウィークの営業時間について',
    href: '#',
  },
  {
    date: '2026.04.15',
    category: 'お知らせ',
    title: '【重要】5月1日より一部商品の価格改定をさせていただきます',
    href: '#',
  },
];

export default function NewsList() {
  return (
    <section className="py-24 md:py-32 bg-base">
      <div className="max-w-[800px] mx-auto px-6">
        <SectionHeader en="News & Updates" ja="お知らせ" />

        <div className="space-y-2">
          {NEWS_ITEMS.map((news, index) => (
            <FadeIn key={news.title} delay={index * 0.1} direction="up" distance={10}>
              <Link
                href={news.href}
                className="group flex flex-col md:flex-row md:items-center gap-2 md:gap-8 py-6 border-b border-border hover:bg-base-sub/50 transition-colors px-4 -mx-4"
              >
                <div className="flex items-center gap-4 shrink-0">
                  <time className="font-en text-sm text-text-sub tracking-widest">
                    {news.date}
                  </time>
                  <span className={cn(
                    "text-[10px] font-serif px-2 py-0.5 rounded-[2px] tracking-widest border",
                    news.category === '新作' ? "border-accent text-accent" : "border-text-sub text-text-sub"
                  )}>
                    {news.category}
                  </span>
                </div>
                <h3 className="font-serif text-base text-text-main group-hover:text-accent transition-colors line-clamp-1">
                  {news.title}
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

// Inline helper for cn since this file might be imported in contexts where it's needed
import { cn } from '@/lib/utils';
