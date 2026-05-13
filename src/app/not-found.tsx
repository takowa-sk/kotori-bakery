import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-base px-6">
      <div className="max-w-[600px] w-full text-center">
        <FadeIn>
          <span className="font-en text-accent tracking-[0.3em] uppercase text-sm block mb-6">
            404 Not Found
          </span>
          <h1 className="font-serif text-2xl md:text-3xl text-text-main mb-8 tracking-wider">
            お探しのページが見つかりませんでした。
          </h1>
          <p className="font-serif text-sm text-text-sub leading-loose mb-12">
            アクセスされたページは削除されたか、URLが変更された可能性があります。<br />
            以下のリンクより、主要なページへお戻りいただけます。
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <Link
              href="/"
              className="px-6 py-4 border border-border font-serif text-xs tracking-widest hover:bg-base-sub transition-colors"
            >
              トップページ
            </Link>
            <Link
              href="/menu"
              className="px-6 py-4 border border-border font-serif text-xs tracking-widest hover:bg-base-sub transition-colors"
            >
              お品書き
            </Link>
            <Link
              href="/story"
              className="px-6 py-4 border border-border font-serif text-xs tracking-widest hover:bg-base-sub transition-colors"
            >
              私たちについて
            </Link>
            <Link
              href="/news"
              className="px-6 py-4 border border-border font-serif text-xs tracking-widest hover:bg-base-sub transition-colors"
            >
              お知らせ
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
