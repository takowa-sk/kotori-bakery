'use client';

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { SHOP_DATA } from '@/lib/shop';
import { cn } from '@/lib/utils';

export default function MobileBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-500 ease-in-out',
        isVisible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="bg-base/90 backdrop-blur-md border-t border-border flex divide-x divide-border h-14">
        <a
          href={SHOP_DATA.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 text-xs font-serif tracking-widest text-text-sub"
        >
          <InstagramIcon size={16} />
          <span>Instagram</span>
        </a>
        <div
          className="flex-1 flex items-center justify-center gap-2 text-xs font-serif tracking-widest text-text-sub"
          aria-label={`営業時間（火曜〜土曜） ${SHOP_DATA.businessHours.tueToSat}`}
        >
          <Clock size={16} aria-hidden="true" />
          <span>営業 {SHOP_DATA.businessHours.tueToSat}</span>
        </div>
      </div>
    </div>
  );
}
