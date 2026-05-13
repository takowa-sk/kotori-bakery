import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';

const RECOMMEND_BREADS = [
  {
    name: 'クロワッサン・オ・ブール',
    price: '320',
    description: 'AOP発酵バターを使用。27層に折り重ね、高温で一気に焼き上げることで、外側のキャラメリゼされたような香ばしさと、内側のしっとりとした気泡のコントラストを追求しました。',
    image: '/images/menu-croissant.webp',
  },
  {
    name: 'パン・オ・ショコラ',
    price: '360',
    description: '仏ヴァローナ社のバトンショコラを贅沢に2本包み込みました。バターの塩気とカカオの苦味が調和する、パリの朝の定番です。',
    image: '/images/menu-chocolat.webp',
  },
  {
    name: '季節のフルーツデニッシュ',
    price: '450',
    description: '自家製カスタードと、地元・福岡の旬の果実を合わせました。生地のサクサク感を損なわないよう、提供直前に仕上げています。',
    image: '/images/menu-danish.webp',
  },
  {
    name: 'リュスティック',
    price: '280',
    description: '長時間低温発酵により、小麦本来の甘みを最大限に引き出しました。クラストの力強い食感と、加水率を高めたクラムのみずみずしさが特徴です。',
    image: '/images/menu-rustic.webp',
  },
];

export default function Recommend() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-base-sub">
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionHeader en="Today's Bread" ja="本日のおすすめ" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {RECOMMEND_BREADS.map((bread, index) => (
            <FadeIn key={bread.name} delay={index * 0.1} direction="up" distance={20}>
              <div className="group bg-base rounded-[2px] overflow-hidden shadow-premium h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={bread.image}
                    alt={bread.name}
                    fill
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
