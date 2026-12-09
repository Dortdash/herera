import Link from 'next/link';
import type { Metadata } from 'next';
import { getContent, bg, hideIf } from '@/lib/content';

export const metadata: Metadata = {
  
  description: "Her Era by Aura is a community for women building businesses, careers and lives on their own terms. We empower African women, redefine norms, and ignite change.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", description: "Her Era by Aura is a community for women building businesses, careers and lives on their own terms. We empower African women, redefine norms, and ignite change." },
};

export default async function HomePage() {
  const c = await getContent();
  return (
    <>


<section id="top" style={{ position: "relative", overflow: "hidden", background: "#FBF5F0" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-260px", top: "-220px", width: "980px", height: "980px", borderRadius: "50%", background: "#F5D6CC" }} />
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-120px", top: "-80px", width: "700px", height: "700px", borderRadius: "50%", border: "2px solid #991B1B" }} />
<div aria-hidden="true" style={{ position: "absolute", right: "-20px", top: "20px", width: "500px", height: "500px", borderRadius: "50%", border: "1.5px solid rgba(153,27,27,0.45)" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "56px 32px 72px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px" }}>
<div style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
<div className="up" style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.28em", textTransform: "uppercase", color: "#991B1B" }}>
<span aria-hidden="true" style={{ width: "40px", height: "2px", background: "#991B1B" }} />By women, for women · An Aura community
</div>
<h1 className="up d1" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(42px, 7vw, 108px)", lineHeight: "0.94", textTransform: "uppercase", letterSpacing: "-0.005em" }}>We empower <span style={{ color: "#991B1B" }}>African women,</span> redefine norms, and ignite change.</h1>
<p className="up d2" style={{ margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#3A3F3A", maxWidth: "500px" }}>Her Era is a community for women building businesses, careers and lives on their own terms. Come connect, grow and lift each other up.</p>
<div className="up d3" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
<Link className="btn-red" href="/join" style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px" }}>Join the community</Link>
<Link className="btn-line" href="/events" style={{ background: "transparent", color: "#0A0F0A", border: "2px solid #0A0F0A", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 28px", borderRadius: "999px" }}>Explore events</Link>
</div>
</div>
<div style={{ flex: "1 1 440px", minWidth: "0", display: "flex", justifyContent: "center" }}>
<div className="up d2" style={{ position: "relative", width: "460px", maxWidth: "100%", aspectRatio: "1 / 1" }}>
<div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#991B1B", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", width: "74%", height: "74%", borderRadius: "50%", background: "#7A1515" }} />
<div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "112px", lineHeight: "0.8", letterSpacing: "-0.05em", color: "#FFFFFF" }}>her</span>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "112px", lineHeight: "0.8", letterSpacing: "-0.05em", color: "#F5D6CC" }}>era.</span>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "16px", color: "#FFFFFF", marginTop: "14px" }}>by <span style={{ fontSize: "28px", fontWeight: "800" }}>aura</span></span>
</div>
</div>
<svg className="he-spin" aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", left: "-36px", bottom: "-20px", width: "170px", height: "170px" }}>
<defs><path id="he-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
<circle cx="100" cy="100" r="96" fill="#0A0F0A" />
<text fill="#F5D6CC" style={{ fontFamily: "var(--font-josefin), sans-serif", fontSize: "15.5px", fontWeight: "700", letterSpacing: "4px" }}><textPath href="#he-ring">SELL · CONNECT · GROW · IT'S HER ERA · </textPath></text>
<circle cx="100" cy="100" r="18" fill="#991B1B" />
</svg>
<div style={{ position: "absolute", right: "-8px", top: "24px", background: "#FFFFFF", color: "#0A0F0A", borderRadius: "999px", padding: "12px 20px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", boxShadow: "0 10px 30px rgba(10,15,10,0.12)" }}>Women only</div>
</div>
</div>
</div>
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "0 32px 64px" }}>
<div className="up d4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", borderTop: "2px solid #0A0F0A" }}>
<div style={{ padding: "24px 24px 0 0", display: "flex", alignItems: "baseline", gap: "14px" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "48px", letterSpacing: "-0.03em", color: "#991B1B" }}>{c.home.statWomen}</span><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase" }}>Women in the community</span></div>
<div style={{ padding: "24px 24px 0 0", display: "flex", alignItems: "baseline", gap: "14px" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "48px", letterSpacing: "-0.03em", color: "#991B1B" }}>{c.home.statEvents}</span><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase" }}>Events hosted</span></div>
<div style={{ padding: "24px 24px 0 0", display: "flex", alignItems: "baseline", gap: "14px" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "48px", letterSpacing: "-0.03em", color: "#991B1B" }}>{c.home.statBrands}</span><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase" }}>Women-owned brands showcased</span></div>
</div>
</div>
</section>


<div aria-hidden="true" style={{ background: "#991B1B", color: "#FFFFFF", overflow: "hidden", padding: "22px 0", transform: "rotate(-1.2deg)", margin: "8px -20px 0" }}>
<div className="he-track" style={{ display: "flex", width: "max-content", gap: "40px", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "44px", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
<span>Empower</span><span style={{ color: "#F5D6CC" }}>●</span><span>Redefine norms</span><span style={{ color: "#F5D6CC" }}>●</span><span>Ignite change</span><span style={{ color: "#F5D6CC" }}>●</span><span>It's her era.</span><span style={{ color: "#F5D6CC" }}>●</span><span>Empower</span><span style={{ color: "#F5D6CC" }}>●</span><span>Redefine norms</span><span style={{ color: "#F5D6CC" }}>●</span><span>Ignite change</span><span style={{ color: "#F5D6CC" }}>●</span><span>It's her era.</span><span style={{ color: "#F5D6CC" }}>●</span>
</div>
</div>


<section id="about" style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px 120px", display: "flex", flexWrap: "wrap", gap: "32px 64px" }}>
<div style={{ flex: "0 1 220px", minWidth: "0" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(01) Who we are</span>
</div>
<div style={{ flex: "1 1 760px", minWidth: "0", display: "flex", flexDirection: "column", gap: "40px" }}>
<p className="rv" style={{ margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "clamp(30px, 3.6vw, 52px)", lineHeight: "1.18", letterSpacing: "-0.02em" }}>We believe this is <span style={{ color: "#991B1B" }}>our moment.</span> Women are building businesses, leading teams, raising families, starting over and starting fresh, often all at once. <span style={{ color: "#A89A93" }}>Her Era exists so that no woman has to do any of it alone.</span></p>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px 40px" }}>
<Link className="btn-ink" href="/about" style={{ background: "#0A0F0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 28px", borderRadius: "999px" }}>Read our story</Link>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A", maxWidth: "440px" }}>Through events, honest conversations, learning sessions and collaborations, we turn connection into real progress.</span>
</div>
</div>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "40px" }}>
<h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Thriving in every<br />area of life.</h2>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(02) Our focus</span>
</div>
<div style={{ borderBottom: "2px solid #0A0F0A" }}>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>01</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Careers and business</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Grow your business, lead with confidence and take the leap you've been planning.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>02</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Finances</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Earn more, save smarter and build wealth that lasts.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>03</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Wellbeing</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Protect your health, your peace and your energy while you build.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>04</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Community</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Friendships and networks that last long after the event ends.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
</div>
</section>


<section id="events" style={{ position: "relative", background: "#0A0F0A", color: "#FFFFFF", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", left: "-300px", top: "-300px", width: "900px", height: "900px", borderRadius: "50%", border: "1.5px solid rgba(245,214,204,0.18)" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "128px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "72px 96px" }}>
<div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center" }}>
<div className="rv" style={{ position: "relative", width: "420px", maxWidth: "100%", aspectRatio: "4 / 5", background: "#FBF5F0", color: "#0A0F0A", transform: "rotate(-3deg)", boxShadow: "0 30px 80px rgba(0,0,0,0.5)", overflow: "hidden", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-110px", top: "-110px", width: "340px", height: "340px", borderRadius: "50%", background: "#F5D6CC" }} />
<div aria-hidden="true" style={{ position: "absolute", right: "-50px", top: "-50px", width: "220px", height: "220px", borderRadius: "50%", border: "1.5px solid #991B1B" }} />
<div style={{ position: "relative", display: "flex", justifyContent: "space-between", fontSize: "10px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}><span>Aura presents</span><span>Women only</span></div>
<div style={{ position: "relative", marginTop: "36px", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "92px", lineHeight: "0.8", letterSpacing: "-0.05em" }}>her<br /><span style={{ color: "#991B1B" }}>era.</span></div>
<div style={{ position: "relative", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "12px", marginTop: "10px" }}>by <span style={{ fontSize: "20px", fontWeight: "800" }}>aura</span></div>
<div style={{ position: "relative", marginTop: "20px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.05", textTransform: "uppercase" }}>A day by women,<br />for women.</div>
<div style={{ position: "relative", marginTop: "auto", borderTop: "1.5px solid #0A0F0A", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
<div><div style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "18px", textTransform: "uppercase" }}>{c.event.date}</div><div style={{ fontSize: "11px", color: "#4A4F4A", marginTop: "2px" }}>Lagos</div></div>
<span style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "9px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", padding: "8px 10px" }}>Tickets · aura.ng</span>
</div>
</div>
</div>
<div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#F5D6CC" }}>(03) Next up · The pop-up</span>
<h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Come for the market. <span style={{ color: "#F5D6CC" }}>Leave with a new era.</span></h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#C9C2BD", maxWidth: "520px" }}>Shop the pop-up, cheer on women-led SMEs at the business pitch, dance to women DJs and hear honest talk from women who've built it. A daytime, women-only pop-up in Lagos. {c.event.summary} No plus-ones. Just your girls.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0", borderTop: "1px solid #2A2F2A" }}>
<div style={{ padding: "18px 16px 18px 0", borderBottom: "1px solid #2A2F2A", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", color: "#991B1B", fontSize: "18px" }}>01</span><span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "500", fontSize: "22px", textTransform: "uppercase" }}>Women-owned pop-up market</span></div>
<div style={{ padding: "18px 16px 18px 0", borderBottom: "1px solid #2A2F2A", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", color: "#991B1B", fontSize: "18px" }}>02</span><span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "500", fontSize: "22px", textTransform: "uppercase" }}>Live sets</span></div>
<div style={{ padding: "18px 16px 18px 0", borderBottom: "1px solid #2A2F2A", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", color: "#991B1B", fontSize: "18px" }}>03</span><span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "500", fontSize: "22px", textTransform: "uppercase" }}>The panel</span></div>
<div style={{ padding: "18px 16px 18px 0", borderBottom: "1px solid #2A2F2A", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", color: "#991B1B", fontSize: "18px" }}>04</span><span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "500", fontSize: "22px", textTransform: "uppercase" }}>Performances</span></div>
<div style={{ gridColumn: "1 / -1", padding: "18px 16px 18px 0", borderBottom: "1px solid #2A2F2A", display: "flex", gap: "14px", alignItems: "baseline" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", color: "#991B1B", fontSize: "18px" }}>05</span><span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "500", fontSize: "22px", textTransform: "uppercase" }}>The business pitch for SMEs</span></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: "4px" }}>
<Link className="btn-red" href="/events" style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px" }}>Get tickets</Link>
<Link href="/apply" style={{ color: "#F5D6CC", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textUnderlineOffset: "6px", padding: "12px 0" }}>Sell or pitch</Link>
</div>
</div>
</div>
</section>


<section id="foundation" style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 64px", alignItems: "flex-end", marginBottom: "64px" }}>
<div style={{ flex: "1 1 560px", minWidth: "0" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(04) The foundation</span>
<h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Empowering girls and women, all year.</h2>
</div>
<div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}><p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#4A4F4A" }}>The Her Era Foundation gives young girls and women the mentorship, skills and opportunities to step fully into their era.</p><Link className="btn-ink" href="/foundation" style={{ background: "#0A0F0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 28px", borderRadius: "999px" }}>Explore the foundation</Link></div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "48px 0" }}>
<div className="rv" style={{ padding: "0 40px 0 0", display: "flex", flexDirection: "column", gap: "18px" }}>
<div aria-hidden="true" style={{ position: "relative", width: "88px", height: "88px" }}><div style={{ position: "absolute", inset: "0", borderRadius: "50%", border: "2px solid #991B1B" }} /><div style={{ position: "absolute", inset: "22px", borderRadius: "50%", background: "#991B1B" }} /></div>
<h3 style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "32px", textTransform: "uppercase" }}>Mentorship</h3>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A" }}>Girls and young women matched with women who have walked the path.</p>
</div>
<div className="rv" style={{ padding: "0 40px", borderLeft: "2px solid #EADDD5", display: "flex", flexDirection: "column", gap: "18px" }}>
<div aria-hidden="true" style={{ position: "relative", width: "88px", height: "88px" }}><div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#F5D6CC" }} /><div style={{ position: "absolute", inset: "14px", borderRadius: "50%", border: "2px solid #991B1B" }} /><div style={{ position: "absolute", inset: "32px", borderRadius: "50%", background: "#0A0F0A" }} /></div>
<h3 style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "32px", textTransform: "uppercase" }}>Skills and learning</h3>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A" }}>Practical workshops that build confidence and independence.</p>
</div>
<div className="rv" style={{ padding: "0 0 0 40px", borderLeft: "2px solid #EADDD5", display: "flex", flexDirection: "column", gap: "18px" }}>
<div aria-hidden="true" style={{ position: "relative", width: "88px", height: "88px" }}><div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#0A0F0A" }} /><div style={{ position: "absolute", left: "44px", top: "0", width: "88px", height: "88px", borderRadius: "50%", border: "2px solid #991B1B" }} /></div>
<h3 style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "32px", textTransform: "uppercase" }}>Access to opportunity</h3>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A" }}>Open doors for women-led businesses and the next generation of founders.</p>
</div>
</div>
</section>


<section style={{ position: "relative", background: "#F5D6CC", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-380px", top: "50%", width: "640px", height: "640px", marginTop: "-320px", borderRadius: "50%", border: "2px solid #991B1B" }} />
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-220px", top: "50%", width: "400px", height: "400px", marginTop: "-200px", borderRadius: "50%", background: "#991B1B" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "136px 32px" }}>
<p className="rv" style={{ margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "clamp(52px, 8vw, 128px)", lineHeight: "0.92", letterSpacing: "-0.04em", maxWidth: "820px" }}>This isn't a moment. <span style={{ color: "#991B1B" }}>It's a movement.</span></p>
<p style={{ margin: "32px 0 0", fontSize: "20px", lineHeight: "1.6", color: "#3A2E2A", maxWidth: "520px" }}>Whoever you are and whatever season you're in, there's a seat for you at Her Era.</p>
</div>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "48px" }}>
<div>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(05) Stories · On Aura</span>
<h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Women in their era.</h2>
</div>
<a className="btn-ink" href="https://aura.ng" style={{ background: "#0A0F0A", color: "#FFFFFF", fontSize: "13px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "16px 24px", borderRadius: "999px" }}>Read more on aura.ng</a>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
<a className="story rv" href={c.home.stories[0].link} style={{ flex: "1 1 560px", minWidth: "0", textDecoration: "none", color: "#0A0F0A", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ position: "relative", height: "460px", background: "#991B1B", overflow: "hidden", display: "flex", alignItems: "flex-end", padding: "24px", boxSizing: "border-box", backgroundImage: bg(c.home.stories[0].image), backgroundSize: "cover", backgroundPosition: "center" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-80px", top: "-80px", width: "380px", height: "380px", borderRadius: "50%", background: "#7A1515", display: hideIf(c.home.stories[0].image) }} />
<div aria-hidden="true" style={{ position: "absolute", right: "-150px", top: "-150px", width: "520px", height: "520px", borderRadius: "50%", border: "1.5px solid rgba(245,214,204,0.5)", display: hideIf(c.home.stories[0].image) }} />
<span style={{ position: "relative", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F5D6CC" }}>{c.home.stories[0].image ? null : '[Feature photo]'}</span>
</div>
<span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em", textTransform: "uppercase", color: "#991B1B" }}>{c.home.stories[0].category}</span>
<span className="story-title" style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "38px", textTransform: "uppercase", lineHeight: "1.05" }}>{c.home.stories[0].title}</span>
</a>
<div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
<a className="story rv" href={c.home.stories[1].link} style={{ textDecoration: "none", color: "#0A0F0A", display: "flex", gap: "20px", alignItems: "flex-start", borderTop: "2px solid #0A0F0A", paddingTop: "24px" }}>
<div style={{ flex: "0 0 160px", height: "160px", background: "#0A0F0A", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5D6CC", fontSize: "11px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", backgroundImage: bg(c.home.stories[1].image), backgroundSize: "cover", backgroundPosition: "center" }}>{c.home.stories[1].image ? null : '[Photo]'}</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em", textTransform: "uppercase", color: "#991B1B" }}>{c.home.stories[1].category}</span><span className="story-title" style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "26px", textTransform: "uppercase", lineHeight: "1.1" }}>{c.home.stories[1].title}</span></div>
</a>
<a className="story rv" href={c.home.stories[2].link} style={{ textDecoration: "none", color: "#0A0F0A", display: "flex", gap: "20px", alignItems: "flex-start", borderTop: "2px solid #0A0F0A", paddingTop: "24px" }}>
<div style={{ flex: "0 0 160px", height: "160px", background: "#F5D6CC", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#991B1B", fontSize: "11px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", backgroundImage: bg(c.home.stories[2].image), backgroundSize: "cover", backgroundPosition: "center" }}>{c.home.stories[2].image ? null : '[Photo]'}</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}><span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em", textTransform: "uppercase", color: "#991B1B" }}>{c.home.stories[2].category}</span><span className="story-title" style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "26px", textTransform: "uppercase", lineHeight: "1.1" }}>{c.home.stories[2].title}</span></div>
</a>
</div>
</div>
</section>


<section id="join" style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div style={{ marginBottom: "48px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(06) Get involved</span>
<h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Pull up a seat.</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
<Link className="lift rv" href="/join" style={{ textDecoration: "none", background: "#991B1B", color: "#FFFFFF", borderRadius: "24px", padding: "36px", minHeight: "380px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid rgba(245,214,204,0.5)" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "72px", lineHeight: "1", color: "#F5D6CC" }}>01</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Join the community</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#F5D6CC", flexGrow: "1" }}>Meet women who get it, pick up new skills and be first to hear about every event.</span>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase" }}>Join the community →</span>
</Link>
<Link className="lift rv" href="/apply" style={{ textDecoration: "none", background: "#F5D6CC", color: "#0A0F0A", borderRadius: "24px", padding: "36px", minHeight: "380px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #991B1B" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "72px", lineHeight: "1", color: "#991B1B" }}>02</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Sell or pitch</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A2E2A", flexGrow: "1" }}>Your business deserves a spotlight. Apply for a stall at the pop-up or a spot in the SME business pitch.</span>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#991B1B" }}>Apply to sell or pitch →</span>
</Link>
<Link className="lift rv" href="/partner" style={{ textDecoration: "none", background: "#0A0F0A", color: "#FFFFFF", borderRadius: "24px", padding: "36px", minHeight: "380px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid rgba(245,214,204,0.35)" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "72px", lineHeight: "1", color: "#991B1B" }}>03</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Partner with us</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#C9C2BD", flexGrow: "1" }}>Work with us to create experiences, opportunities and resources that truly serve women.</span>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F5D6CC" }}>Start a conversation →</span>
</Link>
</div>
<div style={{ marginTop: "72px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px 40px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#4A4F4A" }}>Brands we've worked with</span>
<div style={{ flex: "1 1 600px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "12px" }}>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[0]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[0] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[1]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[1] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[2]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[2] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[3]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[3] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[4]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[4] ? null : '[Logo]'}</div>
</div>
</div>
</section>



    </>
  );
}
