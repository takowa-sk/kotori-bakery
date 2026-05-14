'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-base px-6">
      <div className="max-w-[600px] w-full text-center">
        <span className="font-en text-accent tracking-[0.3em] uppercase text-sm block mb-6">
          System Error
        </span>
        <h1 className="font-serif text-2xl md:text-3xl text-text-main mb-8 tracking-wider">
          申し訳ございません。エラーが発生しました。
        </h1>
        <p className="font-serif text-sm text-text-sub leading-loose mb-12">
          一時的な問題が発生している可能性があります。<br />
          時間を置いてもう一度お試しいただくか、トップページへお戻りください。
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="px-8 py-4 bg-accent text-white font-serif text-sm tracking-widest hover:opacity-90 transition-opacity"
          >
            もう一度試す
          </button>
          <Link
            href="/"
            className="px-8 py-4 border border-border font-serif text-sm tracking-widest hover:bg-base-sub transition-colors"
          >
            トップページへ
          </Link>
        </div>
      </div>
    </div>
  );
}
