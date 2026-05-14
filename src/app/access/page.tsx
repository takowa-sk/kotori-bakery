import { Metadata } from 'next';
import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { SHOP_DATA, SHOP_NOTES } from '@/lib/shop';
import { MapPin, Phone, Clock, Train, Car } from 'lucide-react';

export const metadata: Metadata = {
  title: 'アクセス・営業時間',
  description: 'コトリ・ベーカリー & コーヒーへのアクセス方法。地下鉄薬院駅・西鉄薬院駅からの詳細なルート案内、営業時間、地図をご覧いただけます。駐車場のご案内もこちら。',
  alternates: {
    canonical: '/access',
  },
  openGraph: {
    title: 'アクセス・営業時間',
    url: '/access',
  },
};

export default function AccessPage() {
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
        name: 'アクセス・営業時間',
        item: 'https://kotori-bakery.vercel.app/access',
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
        <Breadcrumbs items={[{ name: 'Access' }]} />
        
        <SectionHeader en="Access & Info" ja="店舗情報・アクセス" align="left" />

        <div className="space-y-24">
          {/* Map Section */}
          <FadeIn direction="up">
            <div className="relative h-[400px] md:h-[600px] w-full rounded-button overflow-hidden border border-border">
              <iframe
                title="コトリ・ベーカリーの所在地（Google マップ）"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.846636733221!2d130.39868777644264!3d33.58334467333668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x354191986427a1df%3A0x7d0e427187a55250!2z6Jas6Zmi6aeF!5e0!3m2!1sja!2sjp!4v1715569800000!5m2!1sja!2sjp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale contrast-[1.1] opacity-80"
              />
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column: Basic Info */}
            <FadeIn direction="left">
              <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl font-bold flex items-center gap-3">
                    <MapPin className="text-accent" />
                    所在地
                  </h2>
                  <div className="font-serif text-text-main space-y-4">
                    <p className="text-lg">{SHOP_DATA.address}</p>
                    <p className="flex items-center gap-3">
                      <Phone size={18} className="text-accent" />
                      {SHOP_DATA.tel.display}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="font-serif text-2xl font-bold flex items-center gap-3">
                    <Clock className="text-accent" />
                    営業時間
                  </h2>
                  <dl className="grid grid-cols-1 gap-4 font-serif text-text-main max-w-md">
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <dt>火曜 - 土曜</dt>
                      <dd>{SHOP_DATA.businessHours.tueToSat}</dd>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <dt>日曜</dt>
                      <dd>{SHOP_DATA.businessHours.sun}</dd>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <dt>定休日</dt>
                      <dd className="text-accent font-bold">{SHOP_DATA.businessHours.holiday}</dd>
                    </div>
                  </dl>
                  <p className="font-serif text-xs text-text-sub leading-loose">
                    {SHOP_NOTES.closingNotice}<br />
                    {SHOP_NOTES.holidayNotice}
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Right Column: Directions */}
            <FadeIn direction="right">
              <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl font-bold flex items-center gap-3">
                    <Train className="text-accent" />
                    電車でお越しの方
                  </h2>
                  <div className="font-serif text-text-main space-y-6">
                    <div className="space-y-2">
                      <p className="font-bold">地下鉄七隈線「薬院駅」より徒歩4分</p>
                      <p className="text-sm leading-relaxed text-text-sub">
                        1番出口を出て、薬院公園方面へ直進します。公園の南側の角を右に曲がり、30mほど進んだ右手のビル1Fにございます。
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-bold">西鉄天神大牟田線「薬院駅」より徒歩2分</p>
                      <p className="text-sm leading-relaxed text-text-sub">
                        南口改札を出て、線路沿いを南へ進みます。最初の交差点を右折し、薬院公園の手前、左側のビル1Fです。
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="font-serif text-2xl font-bold flex items-center gap-3">
                    <Car className="text-accent" />
                    お車でお越しの方
                  </h2>
                  <div className="font-serif text-text-main">
                    <p className="text-sm leading-relaxed text-text-sub">
                      当店専用の駐車場はございません。恐れ入りますが、近隣のコインパーキング（薬院公園周辺に多数ございます）をご利用ください。路上駐車は近隣住民の方へのご迷惑となりますので、ご遠慮いただけますようお願い申し上げます。
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
