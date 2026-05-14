import { ImageResponse } from 'next/og';
import { SHOP_DATA } from '@/lib/shop';
import { BRAND_COLORS } from '@/lib/colors';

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
          background: BRAND_COLORS.base,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: `24px solid ${BRAND_COLORS.border}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: `1px solid ${BRAND_COLORS.accent}`,
            padding: '60px 80px',
          }}
        >
          <div
            style={{
              fontSize: 24,
              color: BRAND_COLORS.accent,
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
              color: BRAND_COLORS.textMain,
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
              color: BRAND_COLORS.accentSub,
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
