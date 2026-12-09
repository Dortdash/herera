import { ImageResponse } from 'next/og';
import { ogFonts } from '@/lib/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#991B1B', fontFamily: 'Outfit' }}>
        <div style={{ width: 132, height: 132, borderRadius: 9999, background: '#7A1515', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 0.85, letterSpacing: -2, color: '#FFFFFF', display: 'flex' }}>her</div>
          <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 0.85, letterSpacing: -2, color: '#F5D6CC', display: 'flex' }}>era.</div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
