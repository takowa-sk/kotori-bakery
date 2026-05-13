import { cn } from '@/lib/utils';
import FadeIn from './FadeIn';

interface SectionHeaderProps {
  en: string;
  ja: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeader({
  en,
  ja,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <FadeIn
      className={cn(
        'mb-12 md:mb-20',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      <span className="block font-en text-accent-sub text-sm tracking-[0.3em] uppercase mb-3">
        {en}
      </span>
      <h2 className="font-serif text-3xl md:text-4xl tracking-wider text-text-main">
        {ja}
      </h2>
    </FadeIn>
  );
}
