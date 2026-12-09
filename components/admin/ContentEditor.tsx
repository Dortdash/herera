'use client';

import { useMemo, useState, useTransition } from 'react';
import type { SiteContent } from '@/lib/content';
import { saveContentAction } from '@/app/admin/actions';

type Path = (string | number)[];
type Kind = 'text' | 'textarea' | 'number' | 'url' | 'image' | 'logo';
type F = { path: Path; label: string; kind?: Kind; hint?: string };

const getAt = (o: unknown, p: Path): unknown => p.reduce((a: any, k) => (a == null ? a : a[k]), o);
function setAt<T>(o: T, p: Path, v: unknown): T {
  const [k, ...rest] = p;
  const copy: any = Array.isArray(o) ? [...(o as unknown[])] : { ...(o as object) };
  copy[k] = rest.length ? setAt(copy[k], rest, v) : v;
  return copy;
}

function ImageInput({ value, onChange, label, logo }: { value: string; onChange: (v: string) => void; label: string; logo?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function upload(file: File) {
    setBusy(true); setErr('');
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await fetch('/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      onChange(data.url);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="adm-field">
      <span className="adm-label">{label}</span>
      <div className="adm-img">
        <div className={`adm-thumb${logo ? ' logo' : ''}`} style={value ? { backgroundImage: `url("${value}")` } : undefined}>{value ? '' : 'Empty'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label className="adm-btn small ink" style={{ cursor: 'pointer' }}>
            {busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" hidden disabled={busy}
              onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = ''; }} />
          </label>
          {value && <button type="button" className="adm-btn small danger" onClick={() => onChange('')}>Remove</button>}
        </div>
      </div>
      {err && <small style={{ color: '#991B1B' }}>{err}</small>}
      <small>JPG, PNG or WebP, up to 4 MB.{logo ? ' A transparent PNG works best for logos.' : ''}</small>
    </div>
  );
}

function Field({ f, data, set }: { f: F; data: SiteContent; set: (p: Path, v: unknown) => void }) {
  const id = f.path.join('-');
  const v = getAt(data, f.path);
  if (f.kind === 'image' || f.kind === 'logo') {
    return <ImageInput label={f.label} value={String(v ?? '')} logo={f.kind === 'logo'} onChange={(nv) => set(f.path, nv)} />;
  }
  return (
    <div className="adm-field">
      <label htmlFor={id}>{f.label}</label>
      {f.kind === 'textarea' ? (
        <textarea id={id} value={String(v ?? '')} onChange={(e) => set(f.path, e.target.value)} />
      ) : (
        <input id={id} type={f.kind === 'number' ? 'number' : f.kind === 'url' ? 'url' : 'text'} min={f.kind === 'number' ? 0 : undefined}
          value={f.kind === 'number' ? Number(v ?? 0) : String(v ?? '')}
          onChange={(e) => set(f.path, f.kind === 'number' ? Number(e.target.value || 0) : e.target.value)} />
      )}
      {f.hint && <small>{f.hint}</small>}
    </div>
  );
}

function Section({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section className="adm-card adm-section">
      <div className="adm-sec-head"><div><h2>{title}</h2>{intro && <p>{intro}</p>}</div></div>
      {children}
    </section>
  );
}

export default function ContentEditor({ initial }: { initial: SiteContent }) {
  const [data, setData] = useState(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>();
  const [pending, start] = useTransition();
  const dirty = useMemo(() => JSON.stringify(data) !== saved, [data, saved]);
  const set = (p: Path, v: unknown) => setData((d) => setAt(d, p, v));
  const row = (...fs: F[]) => <div className="adm-row">{fs.map((f) => <Field key={f.path.join('.')} f={f} data={data} set={set} />)}</div>;

  function save() {
    start(async () => {
      const json = JSON.stringify(data);
      const res = await saveContentAction(json);
      setMsg(res ?? {});
      if (res?.ok) setSaved(json);
    });
  }

  const schedule = data.event.schedule;
  const faqs = data.event.faqs;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Section title="Everywhere" intro="Shown on every page.">
          {row({ path: ['general', 'announcement'], label: 'Top bar announcement', hint: 'The thin black bar above the menu.' })}
          {row(
            { path: ['general', 'ticketLink'], label: 'Ticket link', kind: 'url' },
            { path: ['general', 'donationLink'], label: 'Donation link', kind: 'url', hint: 'Used by every Donate button.' },
            { path: ['general', 'instagram'], label: 'Instagram link', kind: 'url' },
          )}
        </Section>

        <Section title="Next pop-up" intro="Events page and the event section on the home page.">
          {row(
            { path: ['event', 'date'], label: 'Date', hint: 'e.g. Saturday 14 March 2027' },
            { path: ['event', 'time'], label: 'Time', hint: 'e.g. 12pm – 8pm' },
            { path: ['event', 'venue'], label: 'Venue', hint: 'e.g. The Hall, Victoria Island, Lagos' },
          )}
          {row({ path: ['event', 'summary'], label: 'Short line on the home page', hint: 'e.g. Saturday 14 March at The Hall, Victoria Island.' })}
          <span className="adm-label">Order of the day</span>
          {schedule.map((_, i) => (
            <div key={i} className="adm-item">
              {row({ path: ['event', 'schedule', i, 'time'], label: 'Time' }, { path: ['event', 'schedule', i, 'label'], label: 'What happens' })}
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="adm-btn small light" disabled={i === 0} onClick={() => set(['event', 'schedule'], swap(schedule, i, i - 1))}>Move up</button>
                <button type="button" className="adm-btn small danger" onClick={() => set(['event', 'schedule'], schedule.filter((__, j) => j !== i))}>Remove</button>
              </div>
            </div>
          ))}
          <div><button type="button" className="adm-btn small ink" onClick={() => set(['event', 'schedule'], [...schedule, { time: 'TBA', label: '' }])}>Add a time slot</button></div>
          <span className="adm-label">Past event photos</span>
          {row(...[0, 1, 2].map((i) => ({ path: ['event', 'recapPhotos', i], label: `Photo ${i + 1}`, kind: 'image' as Kind })))}
        </Section>

        <Section title="Business pitch" intro="The SME pitch section on the Events page.">
          {row(
            { path: ['event', 'pitchJudges'], label: 'Who they pitch to', hint: 'e.g. a panel of investors' },
            { path: ['event', 'pitchPrizeShort'], label: 'What they pitch for', hint: 'e.g. ₦5 million in funding' },
          )}
          {row(
            { path: ['event', 'pitchPrize'], label: 'Prize (short)', hint: 'e.g. ₦5m grant' },
            { path: ['event', 'pitchDeadline'], label: 'Application deadline' },
          )}
        </Section>

        <Section title="Questions (FAQ)" intro="The questions at the bottom of the Events page.">
          {faqs.map((_, i) => (
            <div key={i} className="adm-item">
              {row({ path: ['event', 'faqs', i, 'q'], label: 'Question' })}
              {row({ path: ['event', 'faqs', i, 'a'], label: 'Answer', kind: 'textarea' })}
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="adm-btn small light" disabled={i === 0} onClick={() => set(['event', 'faqs'], swap(faqs, i, i - 1))}>Move up</button>
                <button type="button" className="adm-btn small danger" onClick={() => set(['event', 'faqs'], faqs.filter((__, j) => j !== i))}>Remove</button>
              </div>
            </div>
          ))}
          <div><button type="button" className="adm-btn small ink" onClick={() => set(['event', 'faqs'], [...faqs, { q: '', a: '' }])}>Add a question</button></div>
        </Section>

        <Section title="Home page" intro="Numbers under the headline, and the three stories.">
          {row(
            { path: ['home', 'statWomen'], label: 'Women in the community' },
            { path: ['home', 'statEvents'], label: 'Events hosted' },
            { path: ['home', 'statBrands'], label: 'Women-owned brands showcased' },
          )}
          {[0, 1, 2].map((i) => (
            <div key={i} className="adm-item">
              <span className="adm-label">{i === 0 ? 'Feature story' : `Story ${i + 1}`}</span>
              {row(
                { path: ['home', 'stories', i, 'category'], label: 'Category' },
                { path: ['home', 'stories', i, 'title'], label: 'Title' },
                { path: ['home', 'stories', i, 'link'], label: 'Link', kind: 'url' },
              )}
              <Field f={{ path: ['home', 'stories', i, 'image'], label: 'Image', kind: 'image' }} data={data} set={set} />
            </div>
          ))}
        </Section>

        <Section title="Foundation and donations" intro="Impact numbers and the donation tracker on the Foundation page.">
          {row(
            { path: ['foundation', 'statGirls'], label: 'Girls and young women reached' },
            { path: ['foundation', 'statMentors'], label: 'Mentors in our network' },
            { path: ['foundation', 'statBusinesses'], label: 'Women-led businesses supported' },
          )}
          {row(
            { path: ['foundation', 'raised'], label: 'Amount raised (₦)', kind: 'number' },
            { path: ['foundation', 'goal'], label: 'Goal (₦)', kind: 'number', hint: '0 shows “[Goal]”.' },
            { path: ['foundation', 'donors'], label: 'Number of donors', kind: 'number' },
            { path: ['foundation', 'updated'], label: 'Last updated', hint: 'e.g. 9 Dec 2026' },
          )}
        </Section>

        <Section title="Join and apply pages">
          {row(
            { path: ['join', 'members'], label: 'Members count on Join page', hint: 'Shown as “Join ___ women already in their era.”' },
            { path: ['market', 'stallFee'], label: 'Stall fee' },
            { path: ['market', 'deadline'], label: 'Stall application deadline' },
          )}
        </Section>

        <Section title="Photos and logos" intro="About page photos and the partner logos on the Home and Partner pages.">
          {row(...[0, 1, 2].map((i) => ({ path: ['about', 'photos', i], label: `About photo ${i + 1}`, kind: 'image' as Kind })))}
          {row(...[0, 1, 2, 3, 4].map((i) => ({ path: ['partners', 'logos', i], label: `Partner logo ${i + 1}`, kind: 'logo' as Kind })))}
        </Section>
      </div>

      <div className="adm-savebar" role="region" aria-label="Save changes">
        {msg?.error && <span role="alert" style={{ color: '#F5D6CC' }}>{msg.error}</span>}
        {msg?.ok && !dirty && <span role="status">{msg.ok}</span>}
        {dirty && <span>You have unsaved changes.</span>}
        <button type="button" className="adm-btn light" disabled={!dirty || pending} onClick={() => { setData(JSON.parse(saved)); setMsg(undefined); }}>Undo changes</button>
        <button type="button" className="adm-btn" disabled={!dirty || pending} onClick={save}>{pending ? 'Saving…' : 'Save and publish'}</button>
      </div>
    </>
  );
}

function swap<T>(arr: T[], a: number, b: number) {
  const c = [...arr];
  [c[a], c[b]] = [c[b], c[a]];
  return c;
}
