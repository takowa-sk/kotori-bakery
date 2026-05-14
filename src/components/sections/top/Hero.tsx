import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import { SHOP_DATA } from '@/lib/shop';

const HERO_ALT = '朝の光が差し込む店内に並ぶ焼き立てのパン';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-base">
      {/* Mobile hero (< 768px, portrait 9:16) */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="/images/hero-mobile.webp"
          alt={HERO_ALT}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 0vw"
          className="object-cover object-center brightness-[0.9]"
        />
      </div>

      {/* Desktop hero (≥ 768px, landscape 16:9) */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/hero.webp"
          alt={HERO_ALT}
          fill
          priority
          sizes="(min-width: 768px) 100vw, 0vw"
          className="object-cover object-center brightness-[0.9]"
        />
      </div>

      {/* Gradient overlay (shared) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-base/20" />

      <div className="relative h-full max-w-[1380px] mx-auto px-6 flex flex-col justify-start pt-28 md:pt-32 lg:pt-[310px]">
        <div className="max-w-[min(85vw,22rem)] md:max-w-[min(60vw,28rem)] lg:max-w-[min(55vw,36rem)]">
          <FadeIn delay={0.2} direction="none">
            <span className="font-hand text-2xl md:text-3xl text-text-main mb-6 block [text-shadow:0_1px_2px_rgba(250,248,245,0.4)]">
              since {SHOP_DATA.foundingYear} / Yakuin, Fukuoka
            </span>
          </FadeIn>

          <FadeIn delay={0.4} direction="up" distance={30}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.2] md:leading-[1.15] text-text-main [word-break:keep-all] [overflow-wrap:anywhere] [line-break:strict] [text-shadow:0_1px_2px_rgba(250,248,245,0.45),0_0_8px_rgba(250,248,245,0.25)]">
              静かな朝、<br /><span className="whitespace-nowrap">一枚のクロワッサンから。</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.6} direction="up" distance={20}>
            <p className="mt-6 md:mt-8 font-serif text-base md:text-lg text-text-main leading-relaxed [word-break:keep-all] [overflow-wrap:anywhere] [line-break:strict] [text-shadow:0_1px_2px_rgba(250,248,245,0.4)]">
              パリの薫りをのせて、朝7時30分。<br className="hidden md:block" />
              薬院の街並みに寄り添う、小さなベーカリー。
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.8} direction="up" distance={10}>
          <div className="mt-8 md:mt-12 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="bg-accent text-white px-8 py-4 rounded-button font-serif tracking-widest hover:opacity-90 transition-opacity"
            >
              Menu
            </a>
            <a
              href="#access"
              className="bg-base/40 backdrop-blur-md border border-white/30 text-text-main px-8 py-4 rounded-button font-serif tracking-widest hover:bg-base/60 transition-all"
            >
              Access
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="font-en text-xxs tracking-[0.3em] uppercase text-text-main [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-text-main to-transparent" />
      </div>
    </section>
  );
}
