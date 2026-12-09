import { ImageResponse } from 'next/og';
import { OgCard, ogFonts } from '@/lib/og';

export const alt = 'her era. by aura: We empower African women, redefine norms, and ignite change.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(<OgCard eyebrow="Her Era by Aura" title="We empower African women, redefine norms, and ignite change." />, {
    ...size,
    fonts: await ogFonts(),
  });
}
