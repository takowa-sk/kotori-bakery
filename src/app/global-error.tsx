'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ja">
      <body className="bg-[#FAF8F5] text-[#2C2825] min-h-screen flex items-center justify-center font-sans">
        <div className="max-w-[600px] w-full text-center px-6">
          <h1 className="text-2xl font-serif mb-6 tracking-wider">
            致命的なエラーが発生しました
          </h1>
          <p className="text-sm text-[#78706A] leading-loose mb-10">
            システムの深部で予期せぬ問題が発生しました。ブラウザを更新するか、以下のボタンから再読み込みをお試しください。
          </p>
          <button
            onClick={() => reset()}
            className="px-8 py-4 bg-[#AD5D4E] text-white rounded-[2px] text-sm tracking-widest hover:opacity-90 transition-opacity"
          >
            アプリを再起動する
          </button>
        </div>
      </body>
    </html>
  );
}
