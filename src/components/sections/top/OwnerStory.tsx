import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { SHOP_DATA } from '@/lib/shop';

export default function OwnerStory() {
  return (
    <section className="py-24 md:py-32 bg-base">
      <div className="max-w-default mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Content */}
          <div className="relative">
            <FadeIn direction="left" distance={40}>
              <div className="relative aspect-[4/3] md:aspect-square w-full">
                <Image
                  src="/images/story-process.webp"
                  alt="生地を扱う職人の手元"
                  fill
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover rounded-button"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.4} direction="up" className="absolute -bottom-10 -right-4 md:-right-10 w-2/3">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/story-paris.webp"
                  alt="パリの街角の風景"
                  fill
                  sizes="(min-width: 1024px) 380px, 66vw"
                  className="object-cover rounded-button shadow-2xl border-4 border-base"
                />
              </div>
            </FadeIn>
          </div>

          {/* Text Content */}
          <div className="mt-12 lg:mt-0">
            <SectionHeader 
              en="Baker's Story" 
              ja="パンを焼く人" 
              align="left" 
              className="mb-8"
            />
            
            <FadeIn delay={0.2} direction="up">
              <div className="font-serif text-text-main leading-loose space-y-6">
                <h3 className="text-xl font-bold mb-4">林田 あおい / Aoi Hayashida</h3>
                <p>
                  パリの老舗ベーカリーでの修業時代、一番の転機は『生地の仕込み』を任された日でした。パンの出来栄えは、その日の気温や湿度に敏感に反応します。師匠からは『レシピではなく、生地の声を聞け』と何度も叩き込まれました。
                </p>
                <p>
                  初めて一人で仕込んだ翌朝、焼き上がったクロワッサンを一口食べた師匠が、何も言わずに頷いた瞬間の安堵感は今も忘れられません。その時の手の感覚が、現在の『コトリ』の味の根底にあります。
                </p>
                
                <div className="pt-8 flex flex-col items-start">
                   <p className="font-hand text-3xl text-accent mb-4">
                    {SHOP_DATA.ownerEn}
                  </p>
                  <Link
                    href="/story"
                    className="inline-flex items-center gap-4 font-en text-sm tracking-[0.2em] uppercase text-text-main group"
                  >
                    <span>Read More</span>
                    <span className="text-accent">→</span>
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
