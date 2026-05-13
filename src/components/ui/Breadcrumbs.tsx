import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbsProps {
  items: { name: string; href?: string }[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center gap-2 font-serif text-[10px] md:text-xs tracking-widest text-text-sub mb-8 md:mb-12">
      <Link href="/" className="hover:text-accent transition-colors">
        TOP
      </Link>
      {items.map((item) => (
        <div key={item.name} className="flex items-center gap-2">
          <ChevronRight size={12} className="opacity-40" />
          {item.href ? (
            <Link href={item.href} className="hover:text-accent transition-colors">
              {item.name.toUpperCase()}
            </Link>
          ) : (
            <span className="text-text-main">{item.name.toUpperCase()}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
