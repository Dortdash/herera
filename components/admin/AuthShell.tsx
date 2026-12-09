export default function AuthShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="adm-auth">
      <div className="adm-ring" aria-hidden="true" style={{ right: -200, top: -200, width: 640, height: 640, border: '2px solid rgba(245,214,204,0.35)' }} />
      <div className="adm-ring" aria-hidden="true" style={{ left: -160, bottom: -160, width: 420, height: 420, background: '#7A1515' }} />
      <div className="adm-card">
        <div style={{ fontFamily: 'var(--font-outfit), sans-serif', fontWeight: 900, fontSize: 34, letterSpacing: '-0.045em', marginBottom: 6 }}>
          her <span style={{ color: '#991B1B' }}>era.</span>{' '}
          <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: 0 }}>admin</span>
        </div>
        <h1 style={{ fontSize: 28, marginTop: 12 }}>{title}</h1>
        <p style={{ color: '#5A5450', lineHeight: 1.5, margin: '10px 0 24px' }}>{intro}</p>
        {children}
      </div>
    </div>
  );
}
