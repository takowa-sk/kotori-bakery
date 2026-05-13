import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';

const ATMOSPHERE_IMAGES = [
  { src: '/images/atmosphere-counter.webp', alt: '温かみのある木のカウンター席' },
  { src: '/images/atmosphere-terrace.webp', alt: '薬院の風を感じるテラス席' },
  { src: '/images/story-paris.webp', alt: '店内に飾られたパリの思い出' },
  { src: '/images/concept.webp', alt: '職人のこだわりが詰まったパン' },
];

export default function Atmosphere() {
  return (
    <section className="py-24 md:py-32 bg-base overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-6">
        <SectionHeader en="Inside the Cafe" ja="店内の雰囲気" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {ATMOSPHERE_IMAGES.map((image, index) => (
            <FadeIn
              key={image.src}
              delay={index * 0.1}
              direction="up"
              distance={20}
              className={index % 2 === 1 ? 'md:mt-12' : ''}
            >
              <div className="relative aspect-[3/4] group overflow-hidden rounded-[2px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.6} className="mt-16 text-center">
          <p className="font-serif text-sm text-text-sub max-w-lg mx-auto leading-loose">
            イートインカウンター4席と、公園の緑を望むテラス席をご用意しております。<br />
            朝の柔らかな光の中で、ゆっくりとお過ごしください。
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
