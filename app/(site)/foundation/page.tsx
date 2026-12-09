import Link from 'next/link';
import type { Metadata } from 'next';
import { getContent, donationDisplay } from '@/lib/content';

export const metadata: Metadata = {
  title: "The Her Era Foundation",
  description: "The Her Era Foundation empowers young girls and women with mentorship, skills and access to opportunity. Donate, volunteer or partner with us.",
  alternates: { canonical: "/foundation" },
  openGraph: { url: "/foundation", title: "The Her Era Foundation", description: "The Her Era Foundation empowers young girls and women with mentorship, skills and access to opportunity. Donate, volunteer or partner with us." },
};

export default async function FoundationPage() {
  const c = await getContent();
  const donation = donationDisplay(c.foundation);
  return (
    <>


<section style={{ position: "relative", background: "#991B1B", color: "#FFFFFF", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-380px", top: "50%", width: "820px", height: "820px", marginTop: "-410px", borderRadius: "50%", border: "2px solid rgba(245,214,204,0.4)" }} />
<div aria-hidden="true" style={{ position: "absolute", right: "-160px", top: "50%", width: "500px", height: "500px", marginTop: "-250px", borderRadius: "50%", background: "#7A1515" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "96px 32px 112px", display: "flex", flexDirection: "column", gap: "26px" }}>
<div className="up" style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#F5D6CC" }}><span aria-hidden="true" style={{ width: "40px", height: "2px", background: "#F5D6CC" }} />The Her Era Foundation</div>
<h1 className="up d1" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(42px, 9vw, 124px)", lineHeight: "0.92", textTransform: "uppercase", maxWidth: "780px" }}>Empowering girls <span style={{ color: "#F5D6CC" }}>and women.</span></h1>
<p className="up d2" style={{ margin: "0", fontSize: "21px", lineHeight: "1.6", color: "#F5D6CC", maxWidth: "580px" }}>The Her Era Foundation gives young girls and women the mentorship, skills and opportunities to step fully into their era.</p>
<div className="up d3" style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "6px" }}>
<a className="btn-light" href={c.general.donationLink} style={{ background: "#FFFFFF", color: "#991B1B", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px" }}>Donate</a>
<a className="btn-line" href="#involved" style={{ background: "transparent", color: "#FFFFFF", border: "2px solid #FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 28px", borderRadius: "999px" }}>Get involved</a>
</div>
</div>
</section>

<div aria-hidden="true" style={{ background: "#991B1B", color: "#FFFFFF", overflow: "hidden", padding: "22px 0", transform: "rotate(-1deg)", margin: "8px -20px 0" }}>
<div className="he-track" style={{ display: "flex", width: "max-content", gap: "40px", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "44px", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}><span>Mentorship</span><span style={{ color: "#F5D6CC" }}>●</span><span>Skills</span><span style={{ color: "#F5D6CC" }}>●</span><span>Opportunity</span><span style={{ color: "#F5D6CC" }}>●</span><span>Her future</span><span style={{ color: "#F5D6CC" }}>●</span><span>Mentorship</span><span style={{ color: "#F5D6CC" }}>●</span><span>Skills</span><span style={{ color: "#F5D6CC" }}>●</span><span>Opportunity</span><span style={{ color: "#F5D6CC" }}>●</span><span>Her future</span><span style={{ color: "#F5D6CC" }}>●</span></div>
</div>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px 96px", display: "flex", flexWrap: "wrap", gap: "32px 64px" }}>
<div style={{ flex: "0 1 220px", minWidth: "0" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(01) Why we exist</span></div>
<p className="rv" style={{ flex: "1 1 760px", minWidth: "0", margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "clamp(30px, 3.6vw, 52px)", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Every girl deserves to see what's possible. <span style={{ color: "#991B1B" }}>Every woman deserves the support to get there.</span> <span style={{ color: "#A89A93" }}>The Foundation works all year, so neither has to do it alone.</span></p>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
<div className="rv" style={{ background: "#991B1B", color: "#FFFFFF", borderRadius: "20px", padding: "32px" }}><div style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "60px", lineHeight: "1", letterSpacing: "-0.03em", color: "#FFFFFF" }}>{c.foundation.statGirls}</div><div style={{ marginTop: "12px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F5D6CC" }}>Girls and young women reached</div></div>
<div className="rv" style={{ background: "#0A0F0A", color: "#FFFFFF", borderRadius: "20px", padding: "32px" }}><div style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "60px", lineHeight: "1", letterSpacing: "-0.03em", color: "#FFFFFF" }}>{c.foundation.statMentors}</div><div style={{ marginTop: "12px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F5D6CC" }}>Mentors in our network</div></div>
<div className="rv" style={{ background: "#F5D6CC", color: "#0A0F0A", borderRadius: "20px", padding: "32px" }}><div style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "60px", lineHeight: "1", letterSpacing: "-0.03em", color: "#991B1B" }}>{c.foundation.statBusinesses}</div><div style={{ marginTop: "12px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0A0F0A" }}>Women-led businesses supported</div></div>
</div>
</section>


<section id="donations" style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div className="rv" style={{ position: "relative", overflow: "hidden", background: "#0A0F0A", color: "#FFFFFF", borderRadius: "32px", padding: "56px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 72px" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-170px", top: "-170px", width: "340px", height: "340px", borderRadius: "50%", border: "2px solid rgba(245,214,204,0.35)" }} />
<div style={{ position: "relative", zIndex: "1", flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#F5D6CC" }}>Donations · Raised so far</span>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "8px 18px" }}>
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "clamp(48px, 6vw, 88px)", lineHeight: "1", letterSpacing: "-0.03em" }}>{donation.raisedText}</span>
<span style={{ fontSize: "18px", color: "#C9C2BD" }}>raised of {donation.goalText} goal</span>
</div>
<div role="progressbar" aria-label="Donations raised toward the goal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={donation.pct} style={{ height: "18px", borderRadius: "999px", background: "#2A2F2A", overflow: "hidden" }}>
<div className="grow" style={{ width: donation.width, height: "100%", borderRadius: "999px", background: "#991B1B" }} />
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#F5D6CC" }}>
<span>{donation.pctText} of goal</span><span>{donation.donorsText} donors</span><span>Updated {c.foundation.updated}</span>
</div>
</div>
<div style={{ position: "relative", zIndex: "1", flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "30px", lineHeight: "1.1", textTransform: "uppercase" }}>Your donation funds mentorship, workshops and opportunities for girls and women.</p>
<a className="btn-red" href={c.general.donationLink} style={{ alignSelf: "flex-start", background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 32px", borderRadius: "999px" }}>Donate now</a>
</div>
</div>
</section>


<section style={{ background: "#FFFFFF", borderTop: "1px solid #EADDD5", borderBottom: "1px solid #EADDD5" }}>
<div style={{ maxWidth: "1320px", margin: "0 auto", padding: "128px 32px", display: "flex", flexWrap: "wrap", gap: "48px 80px" }}>
<div style={{ flex: "1 1 440px", minWidth: "0" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(02) Who we serve</span><h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(40px, 4.6vw, 64px)", lineHeight: "1", textTransform: "uppercase" }}>Two generations, one era.</h2></div>
<div style={{ flex: "1 1 640px", minWidth: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
<div className="lift rv" style={{ background: "#FBF5F0", borderRadius: "24px", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}>
<div aria-hidden="true" style={{ position: "relative", width: "72px", height: "72px" }}><div style={{ position: "absolute", inset: "0", borderRadius: "50%", border: "2px solid #991B1B" }} /><div style={{ position: "absolute", inset: "20px", borderRadius: "50%", background: "#991B1B" }} /></div>
<h3 style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "34px", textTransform: "uppercase" }}>Young girls</h3>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A" }}>Mentorship, confidence and learning that help girls dream bigger and plan for it.</p>
</div>
<div className="lift rv" style={{ background: "#FBF5F0", borderRadius: "24px", padding: "36px", display: "flex", flexDirection: "column", gap: "14px" }}>
<div aria-hidden="true" style={{ position: "relative", width: "72px", height: "72px" }}><div style={{ position: "absolute", inset: "0", borderRadius: "50%", background: "#0A0F0A" }} /><div style={{ position: "absolute", left: "36px", top: "0", width: "72px", height: "72px", borderRadius: "50%", border: "2px solid #991B1B" }} /></div>
<h3 style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "34px", textTransform: "uppercase" }}>Women</h3>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A" }}>Skills, networks and access to funding to grow careers and businesses.</p>
</div>
</div>
</div>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ marginBottom: "28px" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(03) Our programmes</span><h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>How we create change.</h2></div>
<div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", background: "#991B1B", color: "#FFFFFF", borderRadius: "28px", padding: "48px", position: "relative", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-150px", top: "-150px", width: "260px", height: "260px", borderRadius: "50%", border: "2px solid #F5D6CC", opacity: "0.6" }} />
<div style={{ flex: "1 1 380px", minWidth: "0", position: "relative" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "80px", lineHeight: "1", color: "#F5D6CC" }}>01</span><h3 style={{ margin: "16px 0 12px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: "1", textTransform: "uppercase" }}>Mentorship</h3><p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#F5D6CC" }}>Girls and young women matched with women who have walked the path.</p></div>
<ul style={{ flex: "1 1 380px", minWidth: "0", position: "relative", listStyle: "none", margin: "0", padding: "0", fontSize: "17px", lineHeight: "1.5", color: "#FFFFFF", alignSelf: "flex-end" }}><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #F5D6CC33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F5D6CC", flex: "0 0 10px" }} />One-to-one and group mentoring</li><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #F5D6CC33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F5D6CC", flex: "0 0 10px" }} />Role models from every industry</li><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #F5D6CC33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F5D6CC", flex: "0 0 10px" }} />Safe spaces to ask anything</li></ul>
</div>
<div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", background: "#0A0F0A", color: "#FFFFFF", borderRadius: "28px", padding: "48px", position: "relative", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-150px", top: "-150px", width: "260px", height: "260px", borderRadius: "50%", border: "2px solid #991B1B", opacity: "0.6" }} />
<div style={{ flex: "1 1 380px", minWidth: "0", position: "relative" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "80px", lineHeight: "1", color: "#991B1B" }}>02</span><h3 style={{ margin: "16px 0 12px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: "1", textTransform: "uppercase" }}>Skills and learning</h3><p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#C9C2BD" }}>Practical workshops that build confidence and independence.</p></div>
<ul style={{ flex: "1 1 380px", minWidth: "0", position: "relative", listStyle: "none", margin: "0", padding: "0", fontSize: "17px", lineHeight: "1.5", color: "#FFFFFF", alignSelf: "flex-end" }}><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #C9C2BD33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#991B1B", flex: "0 0 10px" }} />Money and financial literacy</li><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #C9C2BD33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#991B1B", flex: "0 0 10px" }} />Digital and career skills</li><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #C9C2BD33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#991B1B", flex: "0 0 10px" }} />Leadership and self-confidence</li></ul>
</div>
<div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", background: "#F5D6CC", color: "#0A0F0A", borderRadius: "28px", padding: "48px", position: "relative", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-150px", top: "-150px", width: "260px", height: "260px", borderRadius: "50%", border: "2px solid #991B1B", opacity: "0.6" }} />
<div style={{ flex: "1 1 380px", minWidth: "0", position: "relative" }}><span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "80px", lineHeight: "1", color: "#991B1B" }}>03</span><h3 style={{ margin: "16px 0 12px", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: "1", textTransform: "uppercase" }}>Access to opportunity</h3><p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3A2E2A" }}>Open doors for women-led businesses and the next generation of founders.</p></div>
<ul style={{ flex: "1 1 380px", minWidth: "0", position: "relative", listStyle: "none", margin: "0", padding: "0", fontSize: "17px", lineHeight: "1.5", color: "#0A0F0A", alignSelf: "flex-end" }}><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #3A2E2A33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#991B1B", flex: "0 0 10px" }} />Visibility for women-led businesses on Aura</li><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #3A2E2A33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#991B1B", flex: "0 0 10px" }} />Introductions to funders and partners</li><li style={{ display: "flex", gap: "12px", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #3A2E2A33" }}><span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#991B1B", flex: "0 0 10px" }} />A place at the her era. market and business pitch</li></ul>
</div>
<p style={{ margin: "12px 0 0", fontSize: "14px", color: "#6A5F5A" }}>Programme details will be shared as each one opens.</p>
</section>


<section id="involved" style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div style={{ marginBottom: "48px" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(04) Get involved</span><h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Help a girl step into her era.</h2></div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
<a className="lift rv" href={c.general.donationLink} style={{ textDecoration: "none", background: "#991B1B", color: "#FFFFFF", borderRadius: "24px", padding: "36px", minHeight: "340px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #F5D6CC", opacity: "0.6" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "64px", lineHeight: "1", color: "#F5D6CC" }}>01</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Donate</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#F5D6CC", flexGrow: "1" }}>Fund mentorship, workshops and opportunities for girls and women.</span>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F5D6CC" }}>Give today →</span>
</a>
<Link className="lift rv" href="/join" style={{ textDecoration: "none", background: "#F5D6CC", color: "#0A0F0A", borderRadius: "24px", padding: "36px", minHeight: "340px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #991B1B", opacity: "0.6" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "64px", lineHeight: "1", color: "#991B1B" }}>02</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Volunteer or mentor</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A2E2A", flexGrow: "1" }}>Share your time and experience with the next generation.</span>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#991B1B" }}>Sign up →</span>
</Link>
<Link className="lift rv" href="/partner" style={{ textDecoration: "none", background: "#0A0F0A", color: "#FFFFFF", borderRadius: "24px", padding: "36px", minHeight: "340px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #F5D6CC", opacity: "0.6" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "64px", lineHeight: "1", color: "#F5D6CC" }}>03</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Partner with us</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#C9C2BD", flexGrow: "1" }}>Fund a programme or bring your organisation's resources to the table.</span>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F5D6CC" }}>Start a conversation →</span>
</Link>
</div>
</section>


<section style={{ position: "relative", background: "#0A0F0A", color: "#FFFFFF", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-420px", top: "50%", width: "640px", height: "640px", marginTop: "-320px", borderRadius: "50%", border: "2px solid rgba(245,214,204,0.3)" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "128px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 80px" }}>
<div style={{ flex: "1 1 620px", minWidth: "0" }}><h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Her future starts <span style={{ color: "#F5D6CC" }}>with us.</span></h2><p style={{ margin: "20px 0 0", fontSize: "19px", lineHeight: "1.7", color: "#C9C2BD", maxWidth: "560px" }}>Every donation, every hour of mentoring and every partnership helps a girl or woman take her next step.</p></div>
<div style={{ flex: "0 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
<a className="btn-red" href={c.general.donationLink} style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px", textAlign: "center" }}>Donate</a>
<Link className="btn-light" href="/partner" style={{ background: "transparent", color: "#FFFFFF", border: "2px solid #FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 28px", borderRadius: "999px", textAlign: "center" }}>Partner with the Foundation</Link>
</div>
</div>
</section>


    </>
  );
}
