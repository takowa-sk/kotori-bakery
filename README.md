# kotori bakery & coffee

福岡市中央区薬院にある架空の小規模 artisan ベーカリーのポートフォリオサイトです。築 40 年の日本家屋をリノベートした 1 階店舗、店主はパリ 10 区で 3 年間修業した日本人女性、という設定で「日常に寄り添う、丁寧に焼かれたパン」というブランド世界観を web 上で表現することを目的としています。

## 技術スタック

- **Framework**：Next.js 16 (App Router, Turbopack build)
- **言語**：TypeScript
- **スタイル**：Tailwind CSS v4
- **アニメーション**：Framer Motion
- **画像**：Next.js Image コンポーネント、`.webp` 形式に統一
- **デプロイ**：Vercel

## 主要ページ

| Route | 内容 |
|-------|------|
| `/` | TOP（Hero / Concept / Recommend / Atmosphere / Owner Story / Info） |
| `/menu` | 全メニュー一覧（meal / savory / sweet / seasonal / drink カテゴリ） |
| `/story` | 店主のストーリー（パリ修業時代から薬院開業まで） |
| `/news` | お知らせ・コラム |
| `/news/[slug]` | 個別記事ページ |
| `/access` | 店舗アクセス情報 |

## ローカル開発

```bash
npm install
npm run dev
```

`http://localhost:3000` を開く。

## ビルド

```bash
npm run lint
npm run build
```

## 画像クレジット

`public/images/CREDITS.md` を参照（Unsplash 写真 16 枚 + Studio 撮影 6 枚）。

## ライセンス

ポートフォリオ目的の架空プロジェクト。コードは個人ポートフォリオとして公開、画像出典については各 CREDITS を確認のこと。
