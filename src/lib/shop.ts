export const SHOP_DATA = {
  name: 'コトリ・ベーカリー & コーヒー',
  enName: 'kotori bakery & coffee',
  owner: '林田 葵',
  ownerEn: 'Aoi Hayashida',
  address: '福岡県福岡市中央区薬院2-X-XX 薬院パークサイドビル1F',
  tel: '092-XXX-XXXX',
  instagram: '@kotori_bakery',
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
