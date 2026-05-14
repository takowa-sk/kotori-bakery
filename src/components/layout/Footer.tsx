import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { SHOP_DATA, SHOP_NOTES, NAVIGATION } from '@/lib/shop';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-sub pt-20 pb-24 md:pb-12 border-t border-border">
      <div className="max-w-default mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8">
          {/* Brand and Access */}
          <div className="space-y-6">
            <Link
              href="/"
              className="flex flex-col"
              aria-label={SHOP_DATA.name}
            >
              <span
                className="font-en text-2xl tracking-widest uppercase"
                aria-hidden="true"
              >
                {SHOP_DATA.enName}
              </span>
              <span
                className="font-serif text-xs tracking-widest opacity-80 mt-1"
                aria-hidden="true"
              >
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
                <span>{SHOP_DATA.tel.display}</span>
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href={SHOP_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-text-sub hover:bg-accent hover:text-base transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:pl-12">
            <h2 className="font-en text-lg tracking-widest uppercase mb-6">Menu</h2>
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
            <h2 className="font-en text-lg tracking-widest uppercase mb-6">Hours</h2>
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
            <p className="mt-6 text-xs text-text-sub font-serif leading-relaxed">
              {SHOP_NOTES.closingNotice}<br />
              最新の状況はInstagramをご確認ください。
            </p>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xxs text-text-sub tracking-widest uppercase font-sans">
          <p>© {currentYear} {SHOP_DATA.enName} All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
