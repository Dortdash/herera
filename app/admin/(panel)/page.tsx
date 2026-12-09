import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { hasStore } from '@/lib/store';
import { countSubmissions, SUBMISSION_TYPES, type SubmissionType } from '@/lib/submissions';

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const me = await requireUser();
  const { denied } = await searchParams;
  const counts = await countSubmissions();
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Welcome, {me.name.split(' ')[0]}</h1>
          <p>Everything sent through the website lands here, and you can change the site’s images, event details, numbers and stories without touching code.</p>
        </div>
        <Link className="adm-btn" href="/admin/content">Edit website content</Link>
      </div>
      {denied && <p className="adm-msg err" style={{ marginBottom: 20 }}>Only a super admin can open that page.</p>}
      {!hasStore() && <p className="adm-msg info" style={{ marginBottom: 20 }}>Storage isn’t connected, so nothing can be saved yet.</p>}
      <div className="adm-grid">
        {(Object.keys(SUBMISSION_TYPES) as SubmissionType[]).map((t) => (
          <Link key={t} href={`/admin/submissions?type=${t}`} className="adm-card adm-stat">
            <b>{counts[t]}</b>
            <span>{SUBMISSION_TYPES[t]}</span>
          </Link>
        ))}
      </div>
      <div className="adm-card" style={{ marginTop: 20 }}>
        <h2>What you can do</h2>
        <div className="adm-row" style={{ marginTop: 16, lineHeight: 1.5 }}>
          <div><b>Website content</b><br />Images, event date and venue, the order of the day, pitch prize and deadline, FAQs, stories, impact numbers and donations.</div>
          <div><b>Submissions</b><br />Read applications, sign-ups and enquiries, and mark them reviewed, shortlisted, accepted or declined.</div>
          {me.role === 'super_admin' && <div><b>Super admin only</b><br />Add or remove admins, change roles, reset passwords, export entries to a spreadsheet and delete entries.</div>}
        </div>
      </div>
    </>
  );
}
