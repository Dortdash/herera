import Link from 'next/link';
import type { Metadata } from 'next';
import { getContent, bg } from '@/lib/content';

export const metadata: Metadata = {
  title: "Partner with us",
  description: "Partner with Her Era by Aura to create experiences, opportunities and resources that serve women. Email partnership@aura.ng.",
  alternates: { canonical: "/partner" },
  openGraph: { url: "/partner", title: "Partner with us", description: "Partner with Her Era by Aura to create experiences, opportunities and resources that serve women. Email partnership@aura.ng." },
};

export default async function PartnerPage() {
  const c = await getContent();
  return (
    <>


<section style={{ position: "relative", overflow: "hidden", background: "#F5D6CC" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-420px", top: "-320px", width: "820px", height: "820px", borderRadius: "50%", border: "2px solid #991B1B" }} />
<div aria-hidden="true" style={{ position: "absolute", right: "-220px", top: "-160px", width: "560px", height: "560px", borderRadius: "50%", background: "#991B1B" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "96px 32px 112px", display: "flex", flexDirection: "column", gap: "26px" }}>
<div className="up" style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}><span aria-hidden="true" style={{ width: "40px", height: "2px", background: "#991B1B" }} />Partner with us</div>
<h1 className="up d1" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(42px, 9vw, 124px)", lineHeight: "0.92", textTransform: "uppercase", maxWidth: "740px" }}>Let's build something <span style={{ color: "#991B1B" }}>together.</span></h1>
<p className="up d2" style={{ margin: "0", fontSize: "21px", lineHeight: "1.6", color: "#3A2E2A", maxWidth: "560px" }}>We work with brands and organisations that share our values to create experiences, opportunities and resources that truly serve women.</p>
<div className="up d3" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
<a className="btn-red" href="mailto:partnership@aura.ng" style={{ background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px" }}>Email partnership@aura.ng</a>
<a href="#enquiry" style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A", textUnderlineOffset: "6px", padding: "12px 0" }}>Or send an enquiry</a>
</div>
</div>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "136px 32px 120px", display: "flex", flexWrap: "wrap", gap: "32px 64px" }}>
<div style={{ flex: "0 1 220px", minWidth: "0" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(01) Why Her Era</span></div>
<p className="rv" style={{ flex: "1 1 760px", minWidth: "0", margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "700", fontSize: "clamp(30px, 3.6vw, 52px)", lineHeight: "1.18", letterSpacing: "-0.02em" }}>Her Era lives under Aura, the lifestyle magazine for young Nigerian women. <span style={{ color: "#991B1B" }}>Partner with us to reach women who are building, buying and leading,</span> <span style={{ color: "#A89A93" }}>in the room and on the page.</span></p>
</section>


<section style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 136px" }}>
<div style={{ marginBottom: "48px" }}><span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#991B1B" }}>(02) Ways to partner</span><h2 className="rv" style={{ margin: "20px 0 0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1", textTransform: "uppercase" }}>Build what serves women.</h2></div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
<div className="lift rv" style={{ background: "#991B1B", color: "#FFFFFF", borderRadius: "24px", padding: "40px", minHeight: "340px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #F5D6CC", opacity: "0.6" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "64px", lineHeight: "1", color: "#F5D6CC" }}>01</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Experiences</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#F5D6CC" }}>Sponsor the pop-up or the SME business pitch, host a session or bring your brand to life at the market.</span>
</div>
<div className="lift rv" style={{ background: "#0A0F0A", color: "#FFFFFF", borderRadius: "24px", padding: "40px", minHeight: "340px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #991B1B", opacity: "0.6" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "64px", lineHeight: "1", color: "#991B1B" }}>02</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Opportunities</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#C9C2BD" }}>Back the Her Era Foundation and help us empower young girls and women.</span>
</div>
<div className="lift rv" style={{ background: "#FFFFFF", color: "#0A0F0A", borderRadius: "24px", padding: "40px", minHeight: "340px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", position: "relative", overflow: "hidden" }}>
<div aria-hidden="true" style={{ position: "absolute", right: "-100px", bottom: "-100px", width: "180px", height: "180px", borderRadius: "50%", border: "2px solid #991B1B", opacity: "0.6" }} />
<span style={{ fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "64px", lineHeight: "1", color: "#991B1B" }}>03</span>
<span style={{ fontFamily: "var(--font-oswald), sans-serif", fontWeight: "600", fontSize: "clamp(26px, 2.6vw, 34px)", textTransform: "uppercase", lineHeight: "1.05" }}>Resources</span>
<span style={{ fontSize: "17px", lineHeight: "1.6", color: "#4A4F4A" }}>Create content, tools and learning with Aura that women can use every day.</span>
</div>
</div>
<div className="rv" style={{ marginTop: "72px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px 40px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#4A4F4A" }}>Brands we've worked with</span>
<div style={{ flex: "1 1 600px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "12px" }}>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[0]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[0] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[1]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[1] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[2]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[2] ? null : '[Logo]'}</div>
<div style={{ height: "64px", border: "1.5px dashed #C9B8AF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", color: "#6A5F5A", backgroundImage: bg(c.partners.logos[3]), backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundOrigin: "content-box", padding: "10px 22px", boxSizing: "border-box" }}>{c.partners.logos[3] ? null : '[Logo]'}</div>
</div>
</div>
</section>


<section id="enquiry" style={{ background: "#0A0F0A", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", left: "-480px", top: "-480px", width: "760px", height: "760px", borderRadius: "50%", border: "1.5px solid rgba(245,214,204,0.2)" }} />
<div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", padding: "128px 32px", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "56px 80px" }}>
<div style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
<span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.24em", textTransform: "uppercase", color: "#F5D6CC" }}>(03) Get in touch</span>
<h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-oswald), sans-serif", fontWeight: "700", fontSize: "clamp(44px, 5vw, 72px)", lineHeight: "1", textTransform: "uppercase" }}>If that sounds like you, <span style={{ color: "#F5D6CC" }}>let's talk.</span></h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.7", color: "#C9C2BD" }}>Tell us about your brand and what you'd like to create together. Prefer email? Write to us directly.</p>
<a className="rv" href="mailto:partnership@aura.ng" style={{ alignSelf: "flex-start", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "800", fontSize: "clamp(26px, 2.6vw, 36px)", color: "#FFFFFF", textDecoration: "underline", textDecorationColor: "#991B1B", textDecorationThickness: "4px", textUnderlineOffset: "10px", padding: "8px 0" }}>partnership@aura.ng</a>
</div>
<div style={{ flex: "1 1 560px", minWidth: "0", color: "#0A0F0A" }}>
<div data-form-view>
<form className="rv" data-form-type="partner" style={{ background: "#FFFFFF", border: "1px solid #EADDD5", borderRadius: "28px", padding: "44px", display: "flex", flexDirection: "column", gap: "24px", boxShadow: "0 30px 60px rgba(10,15,10,0.06)" }}>
<input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: "0" }} />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}><div style={{ display: "flex", flexDirection: "column", gap: "8px" }}><label htmlFor="p-name" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A" }}>Your name</label><input className="field" id="p-name" name="p-name" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "56px", padding: "0 18px", border: "1.5px solid #D9C8BF", borderRadius: "12px", background: "#FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "16px", color: "#0A0F0A" }} /></div><div style={{ display: "flex", flexDirection: "column", gap: "8px" }}><label htmlFor="p-org" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A" }}>Brand or organisation</label><input className="field" id="p-org" name="p-org" type="text" placeholder="" style={{ width: "100%", boxSizing: "border-box", height: "56px", padding: "0 18px", border: "1.5px solid #D9C8BF", borderRadius: "12px", background: "#FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "16px", color: "#0A0F0A" }} /></div></div><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}><div style={{ display: "flex", flexDirection: "column", gap: "8px" }}><label htmlFor="p-email" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A" }}>Work email</label><input className="field" id="p-email" name="p-email" type="email" required placeholder="you@company.com" style={{ width: "100%", boxSizing: "border-box", height: "56px", padding: "0 18px", border: "1.5px solid #D9C8BF", borderRadius: "12px", background: "#FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "16px", color: "#0A0F0A" }} /></div><div style={{ display: "flex", flexDirection: "column", gap: "8px" }}><label htmlFor="p-phone" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A" }}>Phone</label><input className="field" id="p-phone" name="p-phone" type="tel" placeholder="+234" style={{ width: "100%", boxSizing: "border-box", height: "56px", padding: "0 18px", border: "1.5px solid #D9C8BF", borderRadius: "12px", background: "#FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "16px", color: "#0A0F0A" }} /></div></div><fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}><legend style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A", marginBottom: "12px" }}>Interested in</legend>
<div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
<button className="chip" type="button" aria-pressed="false" style={{ minHeight: "44px", padding: "10px 18px", borderRadius: "999px", border: "1.5px solid #D9C8BF", background: "#FFFFFF", color: "#0A0F0A", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.06em", cursor: "pointer" }}>Event sponsorship</button><button className="chip" type="button" aria-pressed="false" style={{ minHeight: "44px", padding: "10px 18px", borderRadius: "999px", border: "1.5px solid #D9C8BF", background: "#FFFFFF", color: "#0A0F0A", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.06em", cursor: "pointer" }}>Business pitch</button><button className="chip" type="button" aria-pressed="false" style={{ minHeight: "44px", padding: "10px 18px", borderRadius: "999px", border: "1.5px solid #D9C8BF", background: "#FFFFFF", color: "#0A0F0A", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.06em", cursor: "pointer" }}>Foundation programmes</button><button className="chip" type="button" aria-pressed="false" style={{ minHeight: "44px", padding: "10px 18px", borderRadius: "999px", border: "1.5px solid #D9C8BF", background: "#FFFFFF", color: "#0A0F0A", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.06em", cursor: "pointer" }}>Content with Aura</button><button className="chip" type="button" aria-pressed="false" style={{ minHeight: "44px", padding: "10px 18px", borderRadius: "999px", border: "1.5px solid #D9C8BF", background: "#FFFFFF", color: "#0A0F0A", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.06em", cursor: "pointer" }}>Something else</button>
</div></fieldset><div style={{ display: "flex", flexDirection: "column", gap: "8px" }}><label htmlFor="p-msg" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0F0A" }}>Tell us what you have in mind</label><textarea className="field" id="p-msg" name="p-msg" placeholder="Your goals, timing and anything we should know." style={{ width: "100%", boxSizing: "border-box", minHeight: "140px", padding: "16px 18px", border: "1.5px solid #D9C8BF", borderRadius: "12px", background: "#FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "16px", lineHeight: "1.5", color: "#0A0F0A", resize: "vertical" }} /></div>
<label style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "15px", lineHeight: "1.5", color: "#4A4F4A", cursor: "pointer" }}><input type="checkbox" name="consent" style={{ width: "20px", height: "20px", margin: "2px 0 0", accentColor: "#991B1B", flex: "0 0 20px" }} />Keep me updated on Her Era partnership opportunities.</label>
<button className="btn-red" type="submit" data-submit style={{ alignSelf: "flex-start", border: "0", cursor: "pointer", fontFamily: "var(--font-josefin), sans-serif", background: "#991B1B", color: "#FFFFFF", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "20px 30px", borderRadius: "999px" }}>Send enquiry</button>
</form>
</div>
<div data-success-view hidden>
<div className="up" style={{ background: "#991B1B", color: "#FFFFFF", borderRadius: "28px", padding: "56px 44px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "20px", position: "relative", overflow: "hidden" }}>
<div className="breathe" aria-hidden="true" style={{ position: "absolute", right: "-80px", top: "-80px", width: "280px", height: "280px", borderRadius: "50%", background: "#7A1515" }} />
<span style={{ position: "relative", width: "64px", height: "64px", borderRadius: "50%", background: "#FFFFFF", color: "#991B1B", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg></span>
<h2 style={{ position: "relative", margin: "0", fontFamily: "var(--font-outfit), sans-serif", fontWeight: "900", fontSize: "48px", lineHeight: "1", letterSpacing: "-0.03em" }}>Thank you.</h2>
<p style={{ position: "relative", margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#F5D6CC", maxWidth: "440px" }}>We've got your enquiry and will reply from partnership@aura.ng soon.</p>
<div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "12px" }}>
<Link className="btn-light" href="/about" style={{ background: "#FFFFFF", color: "#991B1B", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", padding: "18px 26px", borderRadius: "999px" }}>Read our story</Link>
<button type="button" data-reset style={{ background: "transparent", color: "#FFFFFF", border: "2px solid #FFFFFF", fontFamily: "var(--font-josefin), sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", padding: "16px 24px", borderRadius: "999px", cursor: "pointer" }}>Start again</button>
</div>
</div>
</div>
</div>
</div>
</section>


    </>
  );
}
