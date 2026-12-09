import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const font = (pkg: string, file: string) => readFile(join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file));

export async function ogFonts() {
  const [outfit900, outfit800, oswald700] = await Promise.all([
    font('outfit', 'outfit-latin-900-normal.woff'),
    font('outfit', 'outfit-latin-800-normal.woff'),
    font('oswald', 'oswald-latin-700-normal.woff'),
  ]);
  return [
    { name: 'Outfit', data: outfit900, weight: 900 as const, style: 'normal' as const },
    { name: 'Outfit', data: outfit800, weight: 800 as const, style: 'normal' as const },
    { name: 'Oswald', data: oswald700, weight: 700 as const, style: 'normal' as const },
  ];
}

export function OgCard({ title, eyebrow }: { title: string; eyebrow: string }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#991B1B', color: '#FFFFFF', overflow: 'hidden', fontFamily: 'Outfit' }}>
      <div style={{ position: 'absolute', right: -170, top: -120, width: 760, height: 760, borderRadius: 9999, border: '3px solid rgba(245,214,204,0.45)', display: 'flex' }} />
      <div style={{ position: 'absolute', right: -40, top: 25, width: 470, height: 470, borderRadius: 9999, background: '#7A1515', display: 'flex' }} />
      <div style={{ position: 'absolute', right: 70, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.82, letterSpacing: -6, display: 'flex' }}>her</div>
        <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 0.82, letterSpacing: -6, color: '#F5D6CC', display: 'flex' }}>era.</div>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 16, display: 'flex', alignItems: 'baseline' }}>
          by <span style={{ fontSize: 36, marginLeft: 8 }}>aura</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 72, top: 80, bottom: 80, width: 560, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 6, textTransform: 'uppercase', color: '#F5D6CC', display: 'flex' }}>{eyebrow}</div>
        <div style={{ fontFamily: 'Oswald', fontSize: 64, fontWeight: 700, lineHeight: 1, textTransform: 'uppercase', display: 'flex' }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, fontWeight: 800, color: '#F5D6CC' }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: '#F5D6CC', display: 'flex' }} />
          By women, for women
        </div>
      </div>
    </div>
  );
}
