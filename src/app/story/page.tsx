import Image from 'next/image';
import { Metadata } from 'next';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { SHOP_DATA } from '@/lib/shop';

export const metadata: Metadata = {
  title: '私たちについて',
  description: 'コトリ・ベーカリーの歩み。パリでの修業時代、薬院という地を選んだ理由、店名に込めた想い、店主・林田あおいのパン作りへのこだわりをお伝えします。',
  alternates: {
    canonical: '/story',
  },
  openGraph: {
    title: '私たちについて',
    url: '/story',
  },
};

export default function StoryPage() {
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
        name: '私たちについて',
        item: 'https://kotori-bakery.vercel.app/story',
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
        <Breadcrumbs items={[{ name: 'Story' }]} />
        
        <SectionHeader en="Our Story" ja="私たちについて" align="left" />

        <div className="space-y-32">
          {/* Section 1: Paris */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left" className="order-2 lg:order-1">
              <div className="relative aspect-[3/2] rounded-button overflow-hidden">
                <Image src="/images/story-paris-detail.webp" alt="パリの古い街角" fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
              </div>
            </FadeIn>
            <FadeIn direction="right" className="order-1 lg:order-2">
              <div className="space-y-6">
                <span className="font-en text-accent tracking-widest uppercase text-sm">Chapter 01</span>
                <h2 className="font-serif text-2xl md:text-3xl tracking-wider text-text-main">パリ10区、夜明け前の静寂の中で。</h2>
                <div className="font-serif text-text-main leading-loose space-y-6 text-justify">
                  <p>
                    パン職人を志し、単身フランスへ渡ったのは20代半ばのことでした。パリ10区にある小さな、しかし地元で長く愛されるベーカリーでの修業は、想像以上に過酷なものでした。冬のパリは日が短く、朝4時の出勤時はまだ街全体が深い眠りの中にあります。凍てつく空気の中、地下の作業場へ降り、最初に行うのは石床の掃除とオーブンの火入れ。あの重厚な鉄扉から漏れ出る熱気だけが、唯一の温もりでした。
                  </p>
                  <p>
                    師匠のジャンは、言葉数の少ない、しかし生地に触れる指先が驚くほど繊細な人でした。フランス語もままならない私に彼が求めたのは、正確な計量ではなく「生地の呼吸」を感じること。少しの気温の変化、粉の状態の揺らぎ。それらを掌で捉え、その日その時の正解を導き出す。3年間の月日は、単なる技術の習得ではなく、パンという生き物と対話するための『感覚』を研ぎ澄ます時間でした。
                  </p>
                </div>
              </div>
            </FadeIn>
          </section>

          {/* Section 2: Yakuin */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div className="space-y-6">
                <span className="font-en text-accent tracking-widest uppercase text-sm">Chapter 02</span>
                <h2 className="font-serif text-2xl md:text-3xl tracking-wider text-text-main">福岡・薬院。街の温度に惹かれて。</h2>
                <div className="font-serif text-text-main leading-loose space-y-6 text-justify">
                  <p>
                    帰国後、自分の店を持つ場所を探して全国を歩きました。最終的に選んだのは、故郷である福岡の、中心部から少し離れた「薬院」という街でした。ここには、都会の利便性がありながら、どこかゆったりとした時間が流れています。早朝、公園を散歩する人、通勤途中に立ち止まって空を見上げる人。そんな街の穏やかな温度感が、私が作りたかった「日常のパン」の風景にぴったりと重なったのです。
                  </p>
                  <p>
                    開業前は、パリで学んだ本格的なヴィエノワズリーが、福岡の人々に受け入れられるのかという不安もありました。しかし、薬院の人々は新しいものを柔軟に楽しみつつ、本質的な良さを大切にする審美眼を持っています。この街で、誰かの1日の始まりに寄り添う一皿を提供できることに、今は大きな喜びを感じています。
                  </p>
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="relative aspect-[3/2] rounded-button overflow-hidden">
                <Image src="/images/atmosphere-terrace.webp" alt="薬院の街並み" fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
              </div>
            </FadeIn>
          </section>

          {/* Section 3: Origin */}
          <section className="bg-base-sub -mx-6 px-6 py-24 md:py-32">
            <div className="max-w-narrow mx-auto text-center space-y-8">
              <FadeIn direction="up">
                <span className="font-en text-accent tracking-widest uppercase text-sm">The Origin</span>
                <h2 className="font-serif text-2xl md:text-3xl tracking-wider text-text-main mt-4">店名「コトリ」に込めた願い。</h2>
                <div className="font-serif text-text-main leading-loose space-y-6 mt-8">
                  <p>
                    パリの修業時代、唯一の息抜きは休憩時間に近くの公園でバゲットの端切れをかじることでした。すると、どこからともなく小鳥たちが集まってきて、足元で小さく囀りながらパン屑を待つのです。その光景は、どんなに仕事が厳しくても、私を優しい気持ちにさせてくれました。
                  </p>
                  <p>
                    「コトリ」という店名には、あの小鳥たちのように、誰もがふらりと立ち寄って、ほんの少しの安らぎと美味しいパンを持ち帰れる場所でありたい、という願いを込めています。派手な羽はありませんが、街の片隅で静かに歌うように、毎日パンを焼き続けています。
                  </p>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* Section 4: Commitments */}
          <section>
             <SectionHeader en="Our Commitment" ja="3つのこだわり" />
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                  {
                    title: '粉との対話',
                    text: '九州産の小麦を中心に、フランス産の石臼挽き粉など、パンの種類に合わせて10種類以上の粉を使い分けます。レシピの数値以上に、その日の湿度や粉の状態を見て、最適な配合と水分量を調整しています。'
                  },
                  {
                    title: '発酵の時間',
                    text: '最短でも18時間、長いものでは48時間。低温でゆっくりと発酵させることで、小麦本来の甘みと深みを最大限に引き出します。時間はかかりますが、このプロセスこそが翌朝の美味しさを決めます。'
                  },
                  {
                    title: '「今」を届ける',
                    text: '一度にたくさん焼くのではなく、1日の中で数回に分けて焼き上げることで、常に良い状態のパンを店頭に並べられるよう工夫しています。朝、昼、夕方、それぞれの時間帯に合うパンをご用意しています。'
                  }
                ].map((item, i) => (
                  <FadeIn key={item.title} delay={i * 0.1} direction="up" className="text-center">
                    <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6 font-en text-xl">
                      0{i + 1}
                    </div>
                    <h3 className="font-serif text-xl mb-4">{item.title}</h3>
                    <p className="font-serif text-sm text-text-sub leading-loose">{item.text}</p>
                  </FadeIn>
                ))}
             </div>
          </section>

          {/* Signature */}
          <FadeIn delay={0.4} className="pt-24 text-center">
            <div className="max-w-[400px] mx-auto border-t border-border pt-12">
              <p className="font-serif text-sm text-text-sub mb-6">Owner Baker</p>
              <p className="font-hand text-5xl text-accent">{SHOP_DATA.ownerEn}</p>
              <p className="font-serif text-lg mt-4 tracking-[0.3em]">{SHOP_DATA.owner}</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
