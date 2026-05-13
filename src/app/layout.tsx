import type { Metadata } from 'next';
import Script from 'next/script';
import { 
  shipporiMincho, 
  zenKakuGothic, 
  marcellus, 
  lora, 
  homemadeApple 
} from '@/lib/fonts';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBar from '@/components/layout/MobileBar';
import { SHOP_DATA } from '@/lib/shop';

// TODO: Vercel デプロイ後に正式 URL に差し替え
const BASE_URL = 'https://kotori-bakery.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    template: `%s | ${SHOP_DATA.name}`,
    default: `${SHOP_DATA.name}｜福岡市中央区薬院のパン屋`,
  },
  description: `福岡市中央区薬院のベーカリー「${SHOP_DATA.name}」。パリで修業した店主が、九州産小麦と発酵バターで焼き上げるヴィエノワズリー。毎朝7:30から、自家焙煎コーヒーと共にお待ちしております。`,
  openGraph: {
    title: {
      template: `%s | ${SHOP_DATA.name}`,
      default: `${SHOP_DATA.name}｜福岡市中央区薬院のパン屋`,
    },
    description: `福岡市中央区薬院のベーカリー「${SHOP_DATA.name}」。パリで修業した店主が、九州産小麦と発酵バターで焼き上げるヴィエノワズリー。毎朝7:30から、自家焙煎コーヒーと共にお待ちしております。`,
    type: 'website',
    locale: 'ja_JP',
    siteName: SHOP_DATA.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: SHOP_DATA.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SHOP_DATA.name}｜福岡市中央区薬院のパン屋`,
    description: `${SHOP_DATA.name}は、福岡市薬院にある小さなパン屋とコーヒースタンドです。パリで修業した店主が毎日約30種類のパンを焼き上げます。`,
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: SHOP_DATA.name,
    image: `${BASE_URL}/images/hero.webp`,
    '@id': `${BASE_URL}/#bakery`,
    url: BASE_URL,
    telephone: SHOP_DATA.tel,
    priceRange: '¥¥',
    servesCuisine: ['Bakery', 'French', 'Coffee'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '薬院2-X-XX 薬院パークサイドビル1F',
      addressLocality: '福岡市中央区',
      addressRegion: '福岡県',
      postalCode: '810-0022',
      addressCountry: 'JP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.5833,
      longitude: 130.3986,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:30',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '08:00',
        closes: '15:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/kotori_bakery',
    ],
  };

  return (
    <html lang="ja" className="h-full scroll-smooth">
      <body
        className={`${shipporiMincho.variable} ${zenKakuGothic.variable} ${marcellus.variable} ${lora.variable} ${homemadeApple.variable} font-sans min-h-full flex flex-col bg-base text-text-main antialiased`}
      >
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-grow pt-[80px] md:pt-0">
          {children}
        </main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
