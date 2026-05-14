# Image Credits & Inventory

このプロジェクトの画像は **(A) Unsplash 既存写真**（食物・パンのクローズアップ）と **(B) Studio-generated photography**（雰囲気・店内・抽象）の 2 種類で構成されています。全て `.webp` 形式で `public/images/` 直下に配置済。

---

## (A) Unsplash 既存写真

写実性が求められる被写体は Unsplash 既存写真を使用。`scripts/download_images_phase3.js` でダウンロード → `sharp` で WebP quality 80・最大幅 2000px に変換済。

| 用途 | ファイル | Unsplash ID | URL |
|------|----------|-------------|-----|
| Menu / クロワッサン | `menu-croissant.webp` | PyI2jkhEkcw | https://unsplash.com/photos/PyI2jkhEkcw |
| Menu / パン・オ・ショコラ | `menu-chocolat.webp` | XDS-YmjUUvY | https://unsplash.com/photos/XDS-YmjUUvY |
| Menu / バゲット | `menu-baguette.webp` | KQLmXMyu8Sw | https://unsplash.com/photos/KQLmXMyu8Sw |
| Menu / カンパーニュ | `menu-campagne.webp` | NPYmhef4kX4 | https://unsplash.com/photos/NPYmhef4kX4 |
| Menu / エピ | `menu-epi.webp` | kU7TkW9FIJY | https://unsplash.com/photos/kU7TkW9FIJY |
| Menu / 明太フランス | `menu-mentai.webp` | fT5EYbmJlMU | https://unsplash.com/photos/fT5EYbmJlMU |
| Menu / キッシュ | `menu-quiche.webp` | Jw4rKiZFiSM | https://unsplash.com/photos/Jw4rKiZFiSM |
| Menu / レザン / 角食代用 | `menu-raisin.webp` | iAR6BklhOw0 | https://unsplash.com/photos/iAR6BklhOw0 |
| Menu / ブリオッシュ | `menu-brioche.webp` | co6DpsQwxBA | https://unsplash.com/photos/co6DpsQwxBA |
| Menu / デニッシュ | `menu-danish.webp` | M5XHo05kO78 | https://unsplash.com/photos/M5XHo05kO78 |
| Menu / リュスティック | `menu-rustic.webp` | H_PXix_4Bwc | https://unsplash.com/photos/H_PXix_4Bwc |
| Menu / エスプレッソ | `menu-espresso.webp` | Va27HzSM_Ik | https://unsplash.com/photos/Va27HzSM_Ik |
| Menu / カフェラテ | `menu-latte.webp` | vomfPXp10gU | https://unsplash.com/photos/vomfPXp10gU |
| Menu / ドリップ | `menu-drip.webp` | 5UTIupnXzfQ | https://unsplash.com/photos/5UTIupnXzfQ |
| Story / 小麦のクローズアップ | `story-wheat.webp` | AlYVeeetWug | https://unsplash.com/photos/AlYVeeetWug |
| Story / パリの街角ディテール | `story-paris-detail.webp` | snEAdng3WUQ | https://unsplash.com/photos/snEAdng3WUQ |

合計 **16 枚**

---

## (B) Studio-generated photography

`public/images/` 直下に WebP 形式で配置済。

| ファイル | 解像度 | サイズ | 使用ページ・セクション |
|---------|--------|--------|----------------------|
| `hero.webp` | 2000×1125 (16:9) | 125 KB | TOP / Hero（≥768px、フルスクリーン背景 + OG 画像） |
| `hero-mobile.webp` | 1200×2133 (9:16) | 135 KB | TOP / Hero（< 768px、mobile portrait viewport） |
| `concept.webp` | 1856×2304 (4:5) | 184 KB | TOP / Concept、TOP / Atmosphere（再利用） |
| `atmosphere-counter.webp` | 1792×2400 (3:4) | 209 KB | TOP / Atmosphere（1枚目） |
| `atmosphere-terrace.webp` | 2000×1342 (3:2) | 277 KB | TOP / Atmosphere（2枚目）、Story Ch.2、News サムネ |
| `story-paris.webp` | 1762×1315 (4:3) | 188 KB | TOP / Atmosphere（3枚目）、TOP / OwnerStory（小） |
| `story-process.webp` | 2000×2000 (1:1) | 258 KB | TOP / OwnerStory（メイン） |

**合計 7 枚 / 約 1.4 MB**

### 撮影スタイル

日本人エディトリアルフォトグラファーを起用、Cereal magazine 編集スタイルを参照。Kodak Portra 400 film simulation、35mm/50mm f/2.8–f/4、自然光のみ。「同じ朝・同じカメラマンが撮影」感の統一を狙った。`sharp` 0.34.5 で WebP quality 80・最大幅 2000px に変換済。
