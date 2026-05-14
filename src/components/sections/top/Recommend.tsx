import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { MENU_ITEMS } from '@/lib/menu';

export default function Recommend() {
  const featured = MENU_ITEMS.filter((item) => item.featured);

  return (
    <section id="menu" className="py-24 md:py-32 bg-base-sub">
      <div className="max-w-default mx-auto px-6">
        <SectionHeader en="Today's Bread" ja="本日のおすすめ" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((bread, index) => (
            <FadeIn key={bread.id} delay={index * 0.1} direction="up" distance={20}>
              <div className="group bg-base rounded-button overflow-hidden shadow-premium h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={bread.image}
                    alt={bread.name}
                    fill
                    sizes="(min-width: 1024px) 290px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-serif text-lg leading-tight text-text-main">
                      {bread.name}
                    </h3>
                    <span className="font-en text-accent text-lg">
                      ¥{bread.price}
                    </span>
                  </div>
                  <p className="font-serif text-xs leading-loose text-text-sub flex-grow">
                    {bread.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-4 font-en text-sm tracking-[0.2em] uppercase text-text-main group"
          >
            <span className="relative">
              All Menus
              <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left" />
            </span>
            <span className="text-accent">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
