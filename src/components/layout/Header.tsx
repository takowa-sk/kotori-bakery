'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { SHOP_DATA, NAVIGATION, CTA_LABELS } from '@/lib/shop';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // On TOP page, while the hero image is behind the transparent header (not yet scrolled),
  // use the cream/white token on DESKTOP only (the desktop hero image's nav-area is dark).
  // On MOBILE the portrait hero image's top edge is light cream, so cream text would
  // disappear — keep mobile always dark. After scroll-through or on any other page, all
  // viewports revert to dark.
  const useLightText = pathname === '/' && !isScrolled;
  const textColor = useLightText ? 'text-text-main md:text-base' : 'text-text-main';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        // Mobile (< 768px): always solid cream header (scrolled-state look)
        // — keeps logo legible on the portrait hero's light top edge
        'bg-base/90 backdrop-blur-md py-3 shadow-sm',
        // Desktop (≥ 768px): revert to transparent + larger padding on home top
        !isScrolled && 'md:bg-transparent md:backdrop-blur-none md:py-6 md:shadow-none'
      )}
    >
      <div className="max-w-default mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex flex-col"
          aria-label={SHOP_DATA.name}
        >
          <span
            className={cn(
              'font-en text-2xl tracking-widest uppercase leading-none transition-colors duration-300',
              textColor
            )}
            aria-hidden="true"
          >
            {SHOP_DATA.enName}
          </span>
          <span
            className={cn(
              'font-serif text-xxs tracking-[0.2em] mt-1 opacity-80 transition-colors duration-300',
              textColor
            )}
            aria-hidden="true"
          >
            コトリ・ベーカリー & コーヒー
          </span>
        </Link>

        {/* PC Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'font-serif text-sm tracking-widest hover:text-accent transition-colors duration-300',
                textColor
              )}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${SHOP_DATA.tel.link}`}
            className="flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-button text-sm font-serif tracking-widest hover:opacity-90 transition-opacity"
          >
            <Phone size={14} />
            {CTA_LABELS.phoneOrder}
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-4 relative z-50">
           <a
            href={`tel:${SHOP_DATA.tel.link}`}
            className="p-3 text-accent"
            aria-label="電話をかける"
          >
            <Phone size={20} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-3 text-text-main [filter:drop-shadow(0_1px_2px_rgba(250,248,245,0.7))] transition-all duration-300"
            aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-base overflow-y-auto transition-transform duration-500 ease-in-out md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="min-h-full flex flex-col items-center justify-center pt-20 pb-12 gap-6 leading-normal text-text-main">
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-2xl tracking-widest text-text-main hover:text-accent transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${SHOP_DATA.tel.link}`}
            className="flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-button text-lg font-serif tracking-widest mt-4"
          >
            <Phone size={18} />
            {CTA_LABELS.phoneOrder}
          </a>
        </div>
      </div>
    </header>
  );
}
