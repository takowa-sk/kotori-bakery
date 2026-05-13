'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { SHOP_DATA, NAVIGATION } from '@/lib/shop';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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
        isScrolled ? 'bg-base/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-[1180px] mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="font-en text-2xl tracking-widest uppercase leading-none">
            {SHOP_DATA.enName}
          </span>
          <span className="font-serif text-[10px] tracking-[0.2em] mt-1 opacity-80">
            コトリ・ベーカリー & コーヒー
          </span>
        </Link>

        {/* PC Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-serif text-sm tracking-widest hover:text-accent transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${SHOP_DATA.tel.replace(/-/g, '')}`}
            className="flex items-center gap-2 bg-accent text-base px-5 py-2.5 rounded-[2px] text-sm font-serif tracking-widest hover:opacity-90 transition-opacity"
          >
            <Phone size={14} />
            テイクアウトのご注文
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-4">
           <a
            href={`tel:${SHOP_DATA.tel.replace(/-/g, '')}`}
            className="p-2 text-accent"
            aria-label="電話をかける"
          >
            <Phone size={20} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2"
            aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-base transition-transform duration-500 ease-in-out md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-2xl tracking-widest"
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${SHOP_DATA.tel.replace(/-/g, '')}`}
            className="flex items-center gap-2 bg-accent text-base px-8 py-4 rounded-[2px] text-lg font-serif tracking-widest mt-4"
          >
            <Phone size={18} />
            お電話でのご注文
          </a>
        </div>
      </div>
    </header>
  );
}
