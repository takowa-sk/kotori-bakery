import { ImageResponse } from 'next/og';
import { SHOP_DATA } from '@/lib/shop';

export const runtime = 'edge';

export const alt = SHOP_DATA.name;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  // Load fonts
  const marcellus = fetch(
    new URL('https://fonts.gstatic.com/s/marcellus/v13/6xK3sY6F9-9pS7EVDfSUfA.ttf')
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          background: '#FAF8F5',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: '24px solid #E3DDD3',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #AD5D4E',
            padding: '60px 80px',
          }}
        >
          <div
            style={{
              fontSize: 24,
              color: '#AD5D4E',
              letterSpacing: '0.4em',
              marginBottom: 20,
              textTransform: 'uppercase',
            }}
          >
            since {SHOP_DATA.foundingYear}
          </div>
          <div
            style={{
              fontSize: 72,
              color: '#2C2825',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: 20,
            }}
          >
            {SHOP_DATA.enName}
          </div>
          <div
            style={{
              fontSize: 20,
              color: '#75848C',
              letterSpacing: '0.6em',
              textTransform: 'uppercase',
            }}
          >
            Yakuin, Fukuoka
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Marcellus',
          data: await marcellus,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  );
}
