'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '@/lib/site';

const outfit = 'var(--font-outfit), sans-serif';
const oswald = 'var(--font-oswald), sans-serif';

function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export default function Header({ announcement }: { announcement: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 980 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const joinActive = pathname === '/join';

  return (
    <>
      <Link href="/events" style={{ display: 'block', background: '#0A0F0A', color: '#F5D6CC', textDecoration: 'none' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '11px 32px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '6px 14px', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <span className="pulse" aria-hidden="true" style={{ flex: '0 0 8px', width: 8, height: 8, borderRadius: '50%', background: '#991B1B' }} />
            {announcement}
          </span>
          <span className="bar-more" style={{ color: '#FFFFFF' }}>Find out more →</span>
        </div>
      </Link>

      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(251,245,240,0.86)', backdropFilter: 'saturate(160%) blur(16px)', WebkitBackdropFilter: 'saturate(160%) blur(16px)', borderBottom: '1px solid rgba(10,15,10,0.08)' }}>
        <nav aria-label="Main" style={{ maxWidth: 1320, margin: '0 auto', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
          <Link href="/" aria-label={`${SITE.shortName} by aura, home`} style={{ display: 'flex', alignItems: 'baseline', gap: 10, textDecoration: 'none', padding: '6px 0' }}>
            <span style={{ fontFamily: outfit, fontWeight: 900, fontSize: 34, letterSpacing: '-0.045em', lineHeight: 1, color: '#0A0F0A' }}>
              her <span style={{ color: '#991B1B' }}>era.</span>
            </span>
            <span style={{ fontFamily: outfit, fontWeight: 700, fontSize: 13, color: '#0A0F0A' }}>
              by <span style={{ fontSize: 19, fontWeight: 800 }}>aura</span>
            </span>
          </Link>

          <div className="nav-links" style={{ alignItems: 'center', gap: 40 }}>
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link key={l.href} className="nl" href={l.href} aria-current={active ? 'page' : undefined} style={{ position: 'relative', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', color: active ? '#991B1B' : '#0A0F0A', padding: '14px 0' }}>
                  {l.label}
                  {active && <span aria-hidden="true" style={{ position: 'absolute', left: '50%', bottom: -12, width: 6, height: 6, marginLeft: -3, borderRadius: '50%', background: '#991B1B' }} />}
                </Link>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link className="nav-pill nav-join" href="/join" style={{ display: 'flex', alignItems: 'center', gap: 12, background: joinActive ? '#991B1B' : '#0A0F0A', color: '#FFFFFF', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '7px 7px 7px 22px', borderRadius: 999 }}>
              Join us
              <span className="nav-pill-ic" style={{ width: 34, height: 34, borderRadius: '50%', background: '#991B1B', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Arrow />
              </span>
            </Link>
            <button className="nav-burger" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)} style={{ width: 48, height: 48, borderRadius: '50%', border: '1.5px solid #0A0F0A', background: 'transparent', color: '#0A0F0A', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8h16M4 16h10" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div id="mobile-menu" className="menu-in" role="dialog" aria-modal="true" aria-label="Menu" style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#0A0F0A', color: '#FFFFFF', overflowX: 'hidden', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <div aria-hidden="true" style={{ position: 'absolute', right: -160, bottom: -160, width: 420, height: 420, borderRadius: '50%', border: '2px solid rgba(245,214,204,0.25)', pointerEvents: 'none' }} />
          <div aria-hidden="true" style={{ position: 'absolute', right: -60, bottom: -60, width: 220, height: 220, borderRadius: '50%', background: '#991B1B', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #2A2F2A' }}>
            <Link href="/" onClick={() => setOpen(false)} aria-label={`${SITE.shortName} by aura, home`} style={{ display: 'flex', alignItems: 'baseline', gap: 8, textDecoration: 'none' }}>
              <span style={{ fontFamily: outfit, fontWeight: 900, fontSize: 30, letterSpacing: '-0.045em', color: '#FFFFFF' }}>
                her <span style={{ color: '#F5D6CC' }}>era.</span>
              </span>
              <span style={{ fontFamily: outfit, fontWeight: 700, fontSize: 12, color: '#FFFFFF' }}>
                by <span style={{ fontSize: 17, fontWeight: 800 }}>aura</span>
              </span>
            </Link>
            <button type="button" aria-label="Close menu" autoFocus onClick={() => setOpen(false)} style={{ width: 48, height: 48, borderRadius: '50%', border: '1.5px solid #FFFFFF', background: 'transparent', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" style={{ position: 'relative', padding: '24px 24px 0', display: 'flex', flexDirection: 'column' }}>
            {NAV_LINKS.map((l, i) => (
              <Link key={l.href} className="m-link" href={l.href} onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'baseline', gap: 18, padding: '18px 0', borderBottom: '1px solid #2A2F2A', textDecoration: 'none', color: pathname === l.href ? '#F5D6CC' : '#FFFFFF', fontFamily: oswald, fontWeight: 700, fontSize: 'clamp(30px, 9vw, 44px)', lineHeight: 1, textTransform: 'uppercase' }}>
                <span style={{ fontFamily: outfit, fontWeight: 900, fontSize: 14, color: '#991B1B', width: 24 }}>0{i + 1}</span>
                {l.label}
              </Link>
            ))}
          </nav>
          <div style={{ position: 'relative', padding: '32px 24px 40px', display: 'flex', flexDirection: 'column', gap: 18, marginTop: 'auto' }}>
            <Link href="/join" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#991B1B', color: '#FFFFFF', fontSize: 14, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '10px 10px 10px 26px', borderRadius: 999 }}>
              Join the community
              <span style={{ width: 44, height: 44, borderRadius: '50%', background: '#FFFFFF', color: '#991B1B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Arrow />
              </span>
            </Link>
            <a href={`mailto:${SITE.email}`} style={{ color: '#F5D6CC', fontSize: 15, fontWeight: 700, textDecoration: 'none', padding: '6px 0' }}>
              {SITE.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
