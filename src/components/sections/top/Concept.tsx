import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';

export default function Concept() {
  return (
    <section className="py-24 md:py-32 bg-base overflow-hidden">
      <div className="max-w-default mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <SectionHeader 
              en="Our Philosophy" 
              ja="コンセプト" 
              align="left" 
              className="mb-8"
            />
            
            <FadeIn delay={0.2} direction="up">
              <div className="font-serif text-text-main leading-loose space-y-8 text-justify md:text-left">
                <p>
                  パリ10区の路地裏。冬の朝の凍えるような寒さの中で、オーブンの前だけが唯一の安らぎでした。3年間の修業で学んだのは、完璧な層を成すクロワッサンを作る技術だけではありません。それは、まだ街が眠っている時間に誰かの朝を準備する、職人としての静かな誇りです。
                </p>
                <p>
                  2021年、地元である福岡・薬院。薬院公園の緑を望むこの場所に、小さな看板を掲げました。店名の『コトリ』は、パリの公園でパンくずを待っていた小鳥たちのように、ここが誰かにとっての憩いの場になればという願いから。
                </p>
                <p>
                  派手な演出はありませんが、発酵バターの香りと共に、今日も変わらない毎日のパンをお届けします。私たちが焼くのは、特別な日のための一品ではなく、明日もまた食べたいと思える日常のパン。ここ薬院で、皆様の1日が穏やかに始まるお手伝いができれば幸いです。
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Image Content */}
          <div className="order-1 lg:order-2 relative">
            <FadeIn direction="right" distance={40}>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/concept.webp"
                  alt="生地を捏ねる職人の手元"
                  fill
                  sizes="(min-width: 1024px) 570px, 100vw"
                  className="object-cover rounded-button shadow-premium"
                />
                {/* Decorative Elements */}
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l border-b border-accent/30 hidden md:block" />
                <div className="absolute -top-6 -right-6 w-32 h-32 border-r border-t border-accent/30 hidden md:block" />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
