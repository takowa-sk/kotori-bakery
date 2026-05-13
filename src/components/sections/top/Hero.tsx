'use client';

import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import { SHOP_DATA } from '@/lib/shop';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-base">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.webp"
          alt="朝の光が差し込む店内に並ぶ焼き立てのパン"
          fill
          priority
          className="object-cover object-center brightness-[0.9]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-base/20" />
      </div>

      <div className="relative h-full max-w-[1180px] mx-auto px-6 flex flex-col justify-center">
        <FadeIn delay={0.2} direction="none">
          <span className="font-hand text-2xl md:text-3xl text-accent mb-6 block">
            since {SHOP_DATA.foundingYear} / Yakuin, Fukuoka
          </span>
        </FadeIn>
        
        <FadeIn delay={0.4} direction="up" distance={30}>
          <h1 className="font-serif text-4xl md:text-7xl leading-[1.2] md:leading-[1.1] text-text-main max-w-4xl">
            静かな朝、<br className="md:hidden" />一枚のクロワッサンから。
          </h1>
        </FadeIn>

        <FadeIn delay={0.6} direction="up" distance={20}>
          <p className="mt-8 font-serif text-lg md:text-xl text-text-main/80 max-w-2xl leading-relaxed">
            パリの薫りをのせて、朝7時30分。 <br className="hidden md:block" />
            薬院の街並みに寄り添う、小さなベーカリー。
          </p>
        </FadeIn>

        <FadeIn delay={0.8} direction="up" distance={10}>
          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="bg-accent text-base px-8 py-4 rounded-[2px] font-serif tracking-widest hover:opacity-90 transition-opacity"
            >
              Menu
            </a>
            <a
              href="#access"
              className="bg-base/40 backdrop-blur-md border border-white/30 text-text-main px-8 py-4 rounded-[2px] font-serif tracking-widest hover:bg-base/60 transition-all"
            >
              Access
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="font-en text-[10px] tracking-[0.3em] uppercase text-text-main/60 vertical-text">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
        }
      `}</style>
    </section>
  );
}
