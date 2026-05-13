import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { SHOP_DATA, NAVIGATION } from '@/lib/shop';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-sub pt-20 pb-24 md:pb-12 border-t border-border">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand and Access */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="font-en text-2xl tracking-widest uppercase">
                {SHOP_DATA.enName}
              </span>
              <span className="font-serif text-xs tracking-widest opacity-80 mt-1">
                コトリ・ベーカリー & コーヒー
              </span>
            </Link>
            <div className="space-y-3 font-serif text-sm leading-relaxed text-text-sub">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>{SHOP_DATA.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <span>{SHOP_DATA.tel}</span>
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-sub hover:bg-accent hover:text-base transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:pl-12">
            <h3 className="font-en text-lg tracking-widest uppercase mb-6">Menu</h3>
            <ul className="space-y-4 font-serif text-sm tracking-widest">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-accent transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-en text-lg tracking-widest uppercase mb-6">Hours</h3>
            <dl className="space-y-4 font-serif text-sm">
              <div className="flex justify-between border-b border-border pb-2">
                <dt>火曜 - 土曜</dt>
                <dd>{SHOP_DATA.businessHours.tueToSat}</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <dt>日曜</dt>
                <dd>{SHOP_DATA.businessHours.sun}</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <dt>定休日</dt>
                <dd className="text-accent">{SHOP_DATA.businessHours.holiday}</dd>
              </div>
            </dl>
            <p className="mt-6 text-[11px] text-text-sub font-serif leading-relaxed">
              ※ パンが無くなり次第終了となる場合がございます。<br />
              最新の状況はInstagramをご確認ください。
            </p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-text-sub tracking-widest uppercase font-sans">
          <p>© {currentYear} {SHOP_DATA.enName} All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-text-main">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
