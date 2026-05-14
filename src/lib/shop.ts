export const SHOP_DATA = {
  name: 'コトリ・ベーカリー & コーヒー',
  enName: 'kotori bakery & coffee',
  url: 'https://kotori-bakery.vercel.app',
  owner: '林田 あおい',
  ownerEn: 'Aoi Hayashida',
  address: '福岡県福岡市中央区薬院2-X-XX 薬院パークサイドビル1F',
  tel: {
    display: '092-741-1234',  // human-readable form (with hyphens)
    link: '0927411234',        // digits only, for `tel:` href (dialer-friendly)
  },
  instagram: '@kotori_bakery',
  instagramUrl: 'https://www.instagram.com/kotori_bakery',
  // 時刻表記スタイル：
  // - Hero subtitle 等の詩的文脈：「7時30分」（漢数字式）
  // - その他機能的表示（営業時間表・お問い合わせ）：「7:30」（数値式）
  businessHours: {
    tueToSat: '7:30 - 18:00',
    sun: '8:00 - 15:00',
    holiday: '月曜（祝日の場合は翌火曜）',
  },
  concept: '毎朝、ここから1日を始めたい。',
  foundingYear: 2021,
  location: {
    lat: 33.5828, // Dummy coordinates for Yakuin area
    lng: 130.3984,
  },
} as const;

export const NAVIGATION = [
  { name: 'Top', href: '/' },
  { name: 'Menu', href: '/menu' },
  { name: 'Story', href: '/story' },
  { name: 'News', href: '/news' },
  { name: 'Access', href: '/access' },
];

export const SHOP_NOTES = {
  closingNotice: '※ パンが無くなり次第、営業を終了させていただく場合がございます。',
  holidayNotice: '※ 祝日が月曜日の場合は営業し、翌火曜日を振替休業日とさせていただきます。',
} as const;

export const CTA_LABELS = {
  phoneOrder: 'お電話でのご注文',
} as const;
