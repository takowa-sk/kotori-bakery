import { ImageResponse } from 'next/og';
import { BRAND_COLORS } from '@/lib/colors';

export const runtime = 'edge';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 120,
          background: BRAND_COLORS.accent,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: BRAND_COLORS.base,
          borderRadius: '24px',
          fontWeight: 'bold',
        }}
      >
        k
      </div>
    ),
    {
      ...size,
    }
  );
}
