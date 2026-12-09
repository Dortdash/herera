import Link from 'next/link';
import type { SiteContent } from '@/lib/content';

export default function Footer({ c }: { c: SiteContent }) {
  return (

<footer id="newsletter" style={{ position: "relative", background: "#0A0F0A", color: "#FFFFFF", overflow: "hidden" }}>
<div style={{ maxWidth: "1320px", margin: "0 auto", padding: "112px 32px 0", display: "flex", flexDirection: "column", gap: "80px" }}>
<div className="rv" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "40px 80px" }}>
<div style={{ flex: "1 1 480px", minWidth: "0" }}>
<h2 style={{ margin: "0 0 14px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Join the <span style={{ color: "#F5D6CC" }}>sisterhood.</span></h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#C9C2BD", maxWidth: "460px" }}>Be the first to hear about tickets, vendor calls and new stories from the community.</p>
</div>
<form data-form-type="newsletter" style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexWrap: "wrap", gap: "10px", background: "#1A1F1A", borderRadius: "999px", padding: "8px" }}><input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: "0" }} />
<label htmlFor="nl-email" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Email address</label>
<input id="nl-email" name="email" type="email" required placeholder="Your email address" style={{ flex: "1 1 220px", minWidth: "0", height: "56px", boxSizing: "border-box", padding: "0 22px", border: "0", borderRadius: "999px", fontFamily: "var(--font-josefin), sans-serif", fontSize: "16px", color: "#FFFFFF", background: "transparent" }} />
<button className="btn-red" type="submit" data-newsletter style={{ height: "56px", padding: "0 30px", border: "0", borderRadius: "999px", background: "#991B1B", color: "#FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer" }}>Sign me up</button>
</form>
</div>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "24px", padding: "32px 0", borderTop: "1px solid #2A2F2A", borderBottom: "1px solid #2A2F2A", fontSize: "13px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 28px" }}>
<Link className="nl" href="/about" style={{ color: "#FFFFFF", textDecoration: "none" }}>About us</Link>
<Link className="nl" href="/events" style={{ color: "#FFFFFF", textDecoration: "none" }}>Events</Link>
<Link className="nl" href="/foundation" style={{ color: "#FFFFFF", textDecoration: "none" }}>Foundation</Link>
<Link className="nl" href="/join" style={{ color: "#FFFFFF", textDecoration: "none" }}>Join us</Link>
<Link className="nl" href="/partner" style={{ color: "#FFFFFF", textDecoration: "none" }}>Partner with us</Link>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 28px" }}>
<a href="mailto:partnership@aura.ng" style={{ color: "#F5D6CC", textDecoration: "none", textTransform: "none", letterSpacing: "0.04em" }}>partnership@aura.ng</a>
<a href={c.general.instagram} style={{ color: "#F5D6CC", textDecoration: "none" }}>Instagram</a>
<a href="https://aura.ng" style={{ color: "#F5D6CC", textDecoration: "none" }}>aura.ng</a>
</div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", paddingBottom: "24px" }}>
<div aria-hidden="true" style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "clamp(76px, 17vw, 270px)", lineHeight: "0.78", letterSpacing: "-0.06em", whiteSpace: "nowrap" }}>her <span style={{ color: "#991B1B" }}>era.</span></div>
<div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px", paddingBottom: "12px" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "18px" }}>by <span style={{ fontSize: "30px", fontWeight: "800" }}>aura</span></span>
<span style={{ fontSize: "12px", color: "#A89A93" }}>We empower African women, redefine norms, and ignite change.</span>
<span style={{ fontSize: "12px", color: "#A89A93" }}>© 2026 Her Era by Aura. All rights reserved.</span>
</div>
</div>
</div>
</footer>
  );
}
