import Link from 'next/link';
import type { Metadata } from 'next';
import { getContent, bg } from '@/lib/content';

export const metadata: Metadata = {
  title: "About us",
  description: "Her Era is a community brand built by women, for women: a space to connect, grow and lift each other up.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About us", description: "Her Era is a community brand built by women, for women: a space to connect, grow and lift each other up." },
};

export default async function AboutPage() {
  const c = await getContent();
  return (
    <>


<section style={{ position: "relative", overflow: "hidden", background: "#FBF5F0" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-260px", top: "-220px", width: "900px", height: "900px", borderRadius: "50%", background: "#F5D6CC" }} />
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-120px", top: "-80px", width: "640px", height: "640px", borderRadius: "50%", border: "2px solid #991B1B" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "72px 32px 96px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px" }}>
<div style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
<div className="up" style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}><span aria-hidden="true" style={{ width: "40px", height: "2px", background: "#991B1B" }} />About us</div>
<h1 className="up d1" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(42px, 9vw, 124px)", lineHeight: "0.92", textTransform: "uppercase" }}>Built by women, <span style={{ color: "#991B1B" }}>for women.</span></h1>
<p className="up d2" style={{ margin: "0", fontSize: "21px", lineHeight: "1.6", color: "#3A3F3A", maxWidth: "520px" }}>Her Era is a community brand built by women, for women. It's a space for women to connect, grow and lift each other up.</p>
<div className="up d3" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><Link className="btn-red" href="/join" style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px" }}>Join the community</Link><Link className="btn-line" href="/partner" style={{ background: "transparent", color: "#0A0F0A", border: "2px solid #0A0F0A", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 28px", borderRadius: "999px" }}>Partner with us</Link></div>
</div>
<div className="up d2" style={{ flex: "1 1 420px", minWidth: "0", position: "relative", height: "480px" }}>
<div style={{ position: "absolute", left: "0", top: "0" }}><div style={{ width: "300px", height: "300px", borderRadius: "50%", background: "#991B1B", color: "#F5D6CC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", backgroundImage: bg(c.about.photos[0]), backgroundSize: "cover", backgroundPosition: "center" }}>{c.about.photos[0] ? null : '[Photo]'}</div></div>
<div style={{ position: "absolute", right: "0", top: "120px" }}><div style={{ width: "240px", height: "240px", borderRadius: "50%", background: "#0A0F0A", color: "#F5D6CC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", border: "8px solid #FBF5F0", backgroundImage: bg(c.about.photos[1]), backgroundSize: "cover", backgroundPosition: "center" }}>{c.about.photos[1] ? null : '[Photo]'}</div></div>
<div style={{ position: "absolute", left: "120px", bottom: "0" }}><div style={{ width: "180px", height: "180px", borderRadius: "50%", background: "#F5D6CC", color: "#991B1B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", border: "8px solid #FBF5F0", backgroundImage: bg(c.about.photos[2]), backgroundSize: "cover", backgroundPosition: "center" }}>{c.about.photos[2] ? null : '[Photo]'}</div></div>
<svg className="he-spin" aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", right: "40px", bottom: "-10px", width: "160px", height: "160px" }}>
<defs><path id="he-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
<circle cx="100" cy="100" r="96" fill="#0A0F0A" />
<text fill="#F5D6CC" style={{ fontFamily: "var(--font-josefin), sans-serif", fontSize: "15.5px", fontWeight: "700", letterSpacing: "4px" }}><textPath href="#he-ring">BY WOMEN · FOR WOMEN · BY WOMEN · </textPath></text>
<circle cx="100" cy="100" r="18" fill="#991B1B" />
</svg>
</div>
</div>
</section>

<div aria-hidden="true" style={{ background: "#991B1B", color: "#FFFFFF", overflow: "hidden", padding: "22px 0", transform: "rotate(-1.2deg)", margin: "8px -20px 0" }}>
<div className="he-track" style={{ display: "flex", width: "max-content", gap: "40px", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "44px", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}><span>Connect</span><span style={{ color: "#F5D6CC" }}>●</span><span>Grow</span><span style={{ color: "#F5D6CC" }}>●</span><span>Lift each other up</span><span style={{ color: "#F5D6CC" }}>●</span><span>It's her era.</span><span style={{ color: "#F5D6CC" }}>●</span><span>Connect</span><span style={{ color: "#F5D6CC" }}>●</span><span>Grow</span><span style={{ color: "#F5D6CC" }}>●</span><span>Lift each other up</span><span style={{ color: "#F5D6CC" }}>●</span><span>It's her era.</span><span style={{ color: "#F5D6CC" }}>●</span></div>
</div>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px 120px", display: "flex", flexWrap: "wrap", gap: "32px 64px" }}>
<div style={{ flex: "0 1 220px", minWidth: "0" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(01) Why we exist</span></div>
<p className="rv" style={{ flex: "1 1 760px", minWidth: "0", margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "clamp(30px, 3.6vw, 52px)", lineHeight: "1.18", letterSpacing: "-0.02em" }}>We believe this is <span style={{ color: "#991B1B" }}>our moment.</span> Women are building businesses, leading teams, raising families, starting over and starting fresh, often all at once. <span style={{ color: "#A89A93" }}>Her Era exists so that no woman has to do any of it alone.</span></p>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px 64px", marginBottom: "40px" }}>
<div style={{ flex: "1 1 520px", minWidth: "0" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(02) What we do</span><h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Real connections. Honest stories. Practical support.</h2></div>
<p style={{ flex: "1 1 360px", minWidth: "0", margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#4A4F4A" }}>Our events, conversations, learning sessions and collaborations bring women together for real connections, honest stories and practical support.</p>
</div>
<div style={{ borderBottom: "2px solid #0A0F0A" }}>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>01</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Events</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Pop-ups, business pitches, live sets and panels, built around women.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>02</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Conversations</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Candid talks on work, money, wellbeing and starting over.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>03</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Learning sessions</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Practical skills you can put to work the very next day.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
<div className="row rv" style={{ borderTop: "2px solid #0A0F0A", padding: "28px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", color: "#0A0F0A" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "22px", width: "48px" }}>04</span>
<span style={{ flex: "1 1 360px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(32px, 3.6vw, 52px)", textTransform: "uppercase", lineHeight: "1" }}>Collaborations</span>
<span className="row-sub" style={{ flex: "1 1 280px", fontSize: "17px", lineHeight: "1.5", color: "#4A4F4A" }}>Projects with brands and women who share our values.</span>
<span className="row-arrow" aria-hidden="true" style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#0A0F0A", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
</div>
</div>
<p className="rv" style={{ margin: "56px 0 0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "clamp(24px, 2.6vw, 36px)", lineHeight: "1.3", maxWidth: "940px" }}>Our members leave with friendships, new skills, opportunities <span style={{ color: "#991B1B" }}>and the confidence to go after what they want.</span></p>
</section>


<section style={{ background: "#0A0F0A", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", left: "-260px", bottom: "-260px", width: "760px", height: "760px", borderRadius: "50%", border: "1.5px solid rgba(245,214,204,0.2)" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "128px 32px", display: "flex", flexWrap: "wrap", gap: "24px" }}>
<div className="lift rv" style={{ flex: "1 1 520px", minWidth: "0", background: "#991B1B", borderRadius: "24px", padding: "48px", display: "flex", flexDirection: "column", gap: "22px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-80px", top: "-80px", width: "260px", height: "260px", borderRadius: "50%", background: "#7A1515" }} />
<span style={{ position: "relative", fontSize: "13px", fontWeight: "700", letterSpacing: "0.28em", textTransform: "uppercase", color: "#F5D6CC" }}>Our mission</span>
<p style={{ position: "relative", margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(30px, 3vw, 42px)", lineHeight: "1.1", textTransform: "uppercase" }}>To create a community where women thrive in every area of life.</p>
<div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "8px" }}>
<span style={{ background: "#FFFFFF", color: "#991B1B", fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 16px", borderRadius: "999px" }}>Careers and businesses</span>
<span style={{ background: "#FFFFFF", color: "#991B1B", fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 16px", borderRadius: "999px" }}>Finances</span>
<span style={{ background: "#FFFFFF", color: "#991B1B", fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 16px", borderRadius: "999px" }}>Wellbeing</span>
<span style={{ background: "#FFFFFF", color: "#991B1B", fontSize: "13px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", padding: "10px 16px", borderRadius: "999px" }}>Community</span>
</div>
</div>
<div className="lift rv" style={{ flex: "1 1 520px", minWidth: "0", background: "#F5D6CC", color: "#0A0F0A", borderRadius: "24px", padding: "48px", display: "flex", flexDirection: "column", gap: "22px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.28em", textTransform: "uppercase", color: "#991B1B" }}>Our vision</span>
<p style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(30px, 3vw, 42px)", lineHeight: "1.1", textTransform: "uppercase" }}>A world where every woman has the support, network and confidence to step fully into <span style={{ color: "#991B1B" }}>her era.</span></p>
</div>
</div>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px 96px" }}>
<div className="rv" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center" }}>
<div style={{ position: "relative", width: "380px", maxWidth: "100%", aspectRatio: "1 / 1", borderRadius: "50%", background: "#991B1B", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", inset: "-40px", borderRadius: "50%", border: "2px solid #991B1B" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "96px", lineHeight: "0.8", letterSpacing: "-0.05em", color: "#FFFFFF" }}>her</span>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "96px", lineHeight: "0.8", letterSpacing: "-0.05em", color: "#F5D6CC" }}>era.</span>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "15px", color: "#FFFFFF", marginTop: "14px" }}>by <span style={{ fontSize: "26px", fontWeight: "800" }}>aura</span></span>
</div>
</div>
<div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(03) The name</span>
<h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>"In my era."</h2>
<p style={{ margin: "0", fontSize: "19px", lineHeight: "1.7", color: "#3A3F3A" }}>It's how women mark the season they stop waiting and start building. "Era" and "Aura" also sound alike, so the name always travels with the magazine: <strong style={{ color: "#0A0F0A" }}>Her Era by Aura</strong>, the lifestyle magazine for young Nigerian women.</p>
</div>
</section>


<section style={{ position: "relative", background: "#F5D6CC", overflow: "hidden" }}>
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "120px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 80px" }}>
<div style={{ flex: "1 1 620px", minWidth: "0" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(04) Partner with us</span>
<h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Let's build something together.</h2>
<p style={{ margin: "20px 0 0", fontSize: "19px", lineHeight: "1.7", color: "#3A2E2A", maxWidth: "620px" }}>We work with brands and organisations that share our values to create experiences, opportunities and resources that truly serve women. If that sounds like you, we'd love to build something together.</p>
</div>
<div style={{ flex: "0 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
<Link className="btn-red" href="/partner" style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px", textAlign: "center" }}>Become a partner</Link>
<a href="mailto:partnership@aura.ng" style={{ textAlign: "center", fontSize: "17px", fontWeight: "700", color: "#991B1B", padding: "10px 0" }}>partnership@aura.ng</a>
</div>
</div>
</section>


<section style={{ position: "relative", background: "#991B1B", color: "#FFFFFF", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "500px", height: "500px", margin: "-250px 0 0 -250px", borderRadius: "50%", background: "#7A1515" }} />
<div style={{ position: "relative", maxWidth: "960px", margin: "0 auto", padding: "144px 32px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "26px" }}>
<p style={{ margin: "0", fontSize: "20px", lineHeight: "1.6", color: "#F5D6CC", maxWidth: "560px" }}>Whoever you are and whatever season you're in, there's a seat for you at Her Era.</p>
<h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "clamp(52px, 7vw, 104px)", lineHeight: "0.92", letterSpacing: "-0.04em" }}>This isn't a moment. <span style={{ color: "#F5D6CC" }}>It's a movement.</span></h2>
<p style={{ margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "24px", color: "#F5D6CC" }}>And it's only just beginning.</p>
<Link className="btn-light" href="/join" style={{ marginTop: "10px", background: "#FFFFFF", color: "#991B1B", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 32px", borderRadius: "999px" }}>Join the community</Link>
</div>
</section>


    </>
  );
}
