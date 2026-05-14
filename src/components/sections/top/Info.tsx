import FadeIn from '@/components/ui/FadeIn';
import SectionHeader from '@/components/ui/SectionHeader';
import { SHOP_DATA, SHOP_NOTES } from '@/lib/shop';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Info() {
  return (
    <section id="access" className="py-24 md:py-32 bg-base-sub">
      <div className="max-w-default mx-auto px-6">
        <SectionHeader en="Visit Us" ja="アクセス・営業時間" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Shop Information */}
          <FadeIn direction="left">
            <div className="space-y-12">
              <div className="space-y-6">
                <h3 className="font-serif text-xl font-bold border-b border-border pb-4">
                  {SHOP_DATA.name}
                </h3>
                <div className="space-y-4 font-serif text-text-main">
                  <div className="flex items-start gap-4">
                    <MapPin className="shrink-0 text-accent mt-1" size={20} />
                    <div>
                      <p className="leading-relaxed">{SHOP_DATA.address}</p>
                      <p className="text-sm text-text-sub mt-2">
                        地下鉄薬院駅 徒歩4分 / 西鉄薬院駅 徒歩2分
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="shrink-0 text-accent" size={20} />
                    <p>{SHOP_DATA.tel.display}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="font-serif text-xl font-bold border-b border-border pb-4 flex items-center gap-3">
                  <Clock size={20} className="text-accent" />
                  営業時間
                </h3>
                <dl className="grid grid-cols-1 gap-4 font-serif text-text-main">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <dt>火曜 - 土曜</dt>
                    <dd>{SHOP_DATA.businessHours.tueToSat}</dd>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <dt>日曜</dt>
                    <dd>{SHOP_DATA.businessHours.sun}</dd>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <dt>定休日</dt>
                    <dd className="text-accent font-bold">{SHOP_DATA.businessHours.holiday}</dd>
                  </div>
                </dl>
                <p className="font-serif text-xs text-text-sub leading-relaxed">
                  {SHOP_NOTES.closingNotice}<br />
                  {SHOP_NOTES.holidayNotice}
                </p>
              </div>

              <div className="pt-4">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${SHOP_DATA.location.lat},${SHOP_DATA.location.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-white px-8 py-4 rounded-button font-serif tracking-widest inline-block hover:opacity-90 transition-opacity"
                >
                  Google Maps で見る
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Map Embed */}
          <FadeIn direction="right" className="relative h-[400px] lg:h-full min-h-[400px]">
            <div className="absolute inset-0 bg-border/20 rounded-button overflow-hidden">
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
        </div>
      </div>
    </section>
  );
}
