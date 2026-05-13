export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'meal' | 'savory' | 'sweet' | 'seasonal' | 'drink';
  allergens?: string[];
}

export const MENU_ITEMS: MenuItem[] = [
  // Meal Breads
  {
    id: 'croissant',
    name: 'クロワッサン・オ・ブール',
    price: 320,
    description: 'AOP発酵バターを使用。27層に折り重ね、高温で一気に焼き上げることで、外側のキャラメリゼされたような香ばしさと、内側のしっとりとした気泡のコントラストを追求しました。',
    image: '/images/menu-croissant.webp',
    category: 'meal',
    allergens: ['小麦', '乳', '卵'],
  },
  {
    id: 'pain-au-chocolat',
    name: 'パン・オ・ショコラ',
    price: 360,
    description: '仏ヴァローナ社のバトンショコラを2本包み込みました。バターの塩気とカカオの苦味が調和する、パリの朝の定番です。',
    image: '/images/menu-chocolat.webp',
    category: 'meal',
    allergens: ['小麦', '乳', '卵'],
  },
  {
    id: 'baguette',
    name: 'バゲット・コトリ',
    price: 300,
    description: '24時間低温熟成させた当店のシグネチャー。九州産小麦と石臼挽き全粒粉を配合し、力強い穀物の香りとみずみずしいクラムが特徴です。',
    image: '/images/menu-baguette.webp',
    category: 'meal',
    allergens: ['小麦'],
  },
  {
    id: 'campagne',
    name: 'カンパーニュ',
    price: 480,
    description: '自家製レーズン酵母を使用。ライ麦を15%配合し、じっくりと焼き込むことで、厚みのあるクラストと芳醇な酸味を引き出しました。',
    image: '/images/menu-campagne.webp',
    category: 'meal',
    allergens: ['小麦'],
  },
  {
    id: 'pain-de-mie',
    name: '角食パン',
    price: 420,
    description: '北海道産ゆめちからを100%使用。湯種製法により、翌朝も吸い付くような「もっちり」とした食感が持続します。',
    image: '/images/menu-raisin.webp', // Placeholder
    category: 'meal',
    allergens: ['小麦', '乳'],
  },

  // Savory Breads
  {
    id: 'bacon-epi',
    name: '自家製ベーコンのエピ',
    price: 340,
    description: 'ブラックペッパーを効かせた自家製ベーコンを包みました。麦の穂を模した形状で、どこを食べても香ばしいクラストが楽しめます。',
    image: '/images/menu-epi.webp',
    category: 'savory',
    allergens: ['小麦', '豚肉'],
  },
  {
    id: 'mentai-france',
    name: '明太フランス',
    price: 380,
    description: '博多の老舗明太子を使用した自家製ペーストを、歯切れの良いバゲットにたっぷりと挟みました。有塩バターのコクと辛味が調和します。',
    image: '/images/menu-mentai.webp',
    category: 'savory',
    allergens: ['小麦', '乳'],
  },
  {
    id: 'seasonal-quiche',
    name: '季節のキッシュ',
    price: 520,
    description: '地元の旬野菜と厚切りベーコン、グリュイエールチーズを贅沢に使用。サクサクのパイ生地と濃厚なアパレイユが特徴です。',
    image: '/images/menu-quiche.webp',
    category: 'savory',
    allergens: ['小麦', '乳', '卵'],
  },

  // Sweet Breads
  {
    id: 'brioche',
    name: 'ブリオッシュ・ナンテール',
    price: 380,
    description: '卵とバターを贅沢に配合した、ケーキのようにリッチな生地。口の中で解けるような軽やかな食感と、甘い香りが広がります。',
    image: '/images/menu-brioche.webp',
    category: 'sweet',
    allergens: ['小麦', '乳', '卵'],
  },
  {
    id: 'raisin-bread',
    name: 'パン・オ・レザン',
    price: 340,
    description: 'ラム酒に漬け込んだ2種類のレーズンと、自家製カスタードを巻き込みました。デニッシュ生地の層から溢れる香りが魅力です。',
    image: '/images/menu-raisin.webp',
    category: 'sweet',
    allergens: ['小麦', '乳', '卵'],
  },
  {
    id: 'fruit-danish',
    name: '季節のデニッシュ',
    price: 450,
    description: '旬の果実を主役に、自家製カスタードと合わせた一品。生地のサクサク感を損なわないよう、提供直前に仕上げています。',
    image: '/images/menu-danish.webp',
    category: 'sweet',
    allergens: ['小麦', '乳', '卵'],
  },

  // Seasonal
  {
    id: 'lemon-rustic',
    name: 'レモンとホワイトチョコのリュスティック',
    price: 320,
    description: '【初夏限定】瀬戸内レモンのピールと、クリーミーなホワイトチョコを練り込みました。爽やかな酸味と甘みのバランス。',
    image: '/images/menu-rustic.webp',
    category: 'seasonal',
    allergens: ['小麦', '乳'],
  },

  // Drinks
  {
    id: 'espresso',
    name: 'エスプレッソ',
    price: 400,
    description: '当店のオリジナルブレンドを使用。濃厚なクレマと、ナッツのような香ばしさが特徴のダブルショットです。',
    image: '/images/menu-espresso.webp',
    category: 'drink',
  },
  {
    id: 'cafe-latte',
    name: 'カフェラテ',
    price: 550,
    description: 'エスプレッソに、きめ細かくスチームしたミルクを合わせました。ミルクの甘みが引き立つ、優しい味わいです。',
    image: '/images/menu-latte.webp',
    category: 'drink',
    allergens: ['乳'],
  },
  {
    id: 'drip-coffee',
    name: '自家焙煎ドリップコーヒー',
    price: 500,
    description: 'ご注文を頂いてから、1杯ずつ丁寧にハンドドリップいたします。季節に合わせて厳選した豆の個性を引き出します。',
    image: '/images/menu-drip.webp',
    category: 'drink',
  },
];
