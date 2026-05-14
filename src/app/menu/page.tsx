import Image from 'next/image';
import { Metadata } from 'next';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { MENU_ITEMS } from '@/lib/menu';

export const metadata: Metadata = {
  title: 'お品書き',
  description: 'コトリ・ベーカリーのメニュー。パリ仕込みのクロワッサンから、薬院ならではの明太フランス、自家焙煎コーヒーまで、職人のラインナップをご紹介します。',
  alternates: {
    canonical: '/menu',
  },
  openGraph: {
    title: 'お品書き',
    url: '/menu',
  },
};

const CATEGORIES = [
  { id: 'meal', name: 'Meal Bread', ja: 'お食事のパン' },
  { id: 'savory', name: 'Savory Bread', ja: 'お惣菜のパン' },
  { id: 'sweet', name: 'Sweet Bread', ja: 'お菓子のパン' },
  { id: 'seasonal', name: 'Seasonal', ja: '季節限定' },
  { id: 'drink', name: 'Drinks', ja: 'お飲み物' },
] as const;

export default function MenuPage() {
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
        name: 'お品書き',
        item: 'https://kotori-bakery.vercel.app/menu',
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
        <Breadcrumbs items={[{ name: 'Menu' }]} />
        
        <SectionHeader en="Our Menu" ja="お品書き" align="left" />

        <div className="space-y-24 md:space-y-32">
          {CATEGORIES.map((cat) => {
            const items = MENU_ITEMS.filter((item) => item.category === cat.id);
            if (items.length === 0) return null;

            return (
              <section key={cat.id} className="scroll-mt-32" id={cat.id}>
                <FadeIn direction="up">
                  <div className="flex items-baseline gap-4 border-b border-border pb-4 mb-12">
                    <h2 className="font-en text-2xl tracking-[0.2em] uppercase text-accent-sub">
                      {cat.name}
                    </h2>
                    <span className="font-serif text-sm text-text-sub">
                      {cat.ja}
                    </span>
                  </div>
                </FadeIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                  {items.map((item, index) => (
                    <FadeIn key={item.id} delay={index * 0.05} direction="up" distance={20}>
                      <div className="group">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-button mb-6">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-serif text-lg text-text-main leading-tight">
                            {item.name}
                          </h3>
                          <span className="font-en text-accent text-lg">
                            ¥{item.price}
                          </span>
                        </div>
                        <p className="font-serif text-xs leading-loose text-text-sub mb-4">
                          {item.description}
                        </p>
                        {item.allergens && (
                          <div className="flex gap-2">
                            {item.allergens.map((allergen) => (
                              <span
                                key={allergen}
                                className="text-xxs font-serif border border-border px-1.5 py-0.5 text-text-sub rounded-[1px]"
                              >
                                {allergen}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <FadeIn delay={0.4} className="mt-32 p-12 bg-base-sub rounded-button text-center border border-border/50">
          <p className="font-serif text-sm text-text-sub leading-loose">
            ※ 表示価格はすべて税込です。<br />
            ※ 商品は毎日店舗で手作りしているため、数に限りがございます。<br />
            ※ 季節や仕入れ状況により、メニューの内容が一部変更になる場合がございます。
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
