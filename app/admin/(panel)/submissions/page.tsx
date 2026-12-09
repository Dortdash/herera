import Link from 'next/link';
import { deleteSubmissionAction, updateSubmissionAction } from '@/app/admin/actions';
import { requireUser } from '@/lib/auth';
import { isType, listSubmissions, STATUSES, SUBMISSION_TYPES, type SubmissionType } from '@/lib/submissions';

const fmt = (iso: string) =>
  new Date(iso).toLocaleString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' });

export default async function SubmissionsPage({ searchParams }: { searchParams: Promise<{ type?: string; status?: string }> }) {
  const me = await requireUser();
  const sp = await searchParams;
  const type: SubmissionType = isType(sp.type) ? sp.type : 'application';
  const status = STATUSES.includes(sp.status as never) ? sp.status : undefined;
  const all = await listSubmissions(type);
  const subs = status ? all.filter((s) => s.status === status) : all;
  const isSuper = me.role === 'super_admin';

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>{SUBMISSION_TYPES[type]}</h1>
          <p>{all.length} {all.length === 1 ? 'entry' : 'entries'}, newest first. Open an entry to read it and update its status.</p>
        </div>
        {isSuper && all.length > 0 && <a className="adm-btn ink" href={`/admin/export?type=${type}`}>Download spreadsheet (CSV)</a>}
      </div>

      <div className="adm-tabs" style={{ marginBottom: 12 }}>
        {(Object.keys(SUBMISSION_TYPES) as SubmissionType[]).map((t) => (
          <Link key={t} href={`/admin/submissions?type=${t}`} aria-current={t === type ? 'page' : undefined}>{SUBMISSION_TYPES[t]}</Link>
        ))}
      </div>
      {type !== 'newsletter' && (
        <div className="adm-tabs" style={{ marginBottom: 20 }}>
          <Link href={`/admin/submissions?type=${type}`} aria-current={!status ? 'page' : undefined}>All</Link>
          {STATUSES.map((s) => (
            <Link key={s} href={`/admin/submissions?type=${type}&status=${s}`} aria-current={status === s ? 'page' : undefined}>
              {s[0].toUpperCase() + s.slice(1)} ({all.filter((x) => x.status === s).length})
            </Link>
          ))}
        </div>
      )}

      <div className="adm-card">
        {subs.length === 0 && <p style={{ margin: 0, color: '#6A625D' }}>Nothing here yet.</p>}
        {type === 'newsletter' && subs.length > 0 ? (
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Email</th><th>Signed up</th>{isSuper && <th><span className="sr-only">Actions</span></th>}</tr></thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s.id}>
                    <td><a href={`mailto:${s.email}`}>{s.email}</a></td>
                    <td>{fmt(s.createdAt)}</td>
                    {isSuper && (
                      <td style={{ textAlign: 'right' }}>
                        <form action={deleteSubmissionAction}>
                          <input type="hidden" name="type" value={type} /><input type="hidden" name="id" value={s.id} />
                          <button className="adm-btn small danger" type="submit">Delete</button>
                        </form>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          subs.map((s) => (
            <details key={s.id} className="adm-sub-item">
              <summary>
                <span className={`adm-pill ${s.status}`}>{s.status}</span>
                <b style={{ fontSize: 16 }}>{s.name || s.email}</b>
                <span style={{ color: '#6A625D' }}>{s.email}</span>
                {type === 'application' && <span className="adm-pill">{s.fields.find((f) => /applying for/i.test(f.label))?.value || 'Not chosen'}</span>}
                <span style={{ marginLeft: 'auto', color: '#6A625D', fontSize: 13 }}>{fmt(s.createdAt)}</span>
              </summary>
              <dl className="adm-dl">
                {s.fields.map((f, i) => (
                  <div key={i} style={{ display: 'contents' }}>
                    <dt>{f.label}</dt>
                    <dd>{/email/i.test(f.label) ? <a href={`mailto:${f.value}`}>{f.value}</a> : f.value}</dd>
                  </div>
                ))}
              </dl>
              <form action={updateSubmissionAction} className="adm-row" style={{ alignItems: 'end' }}>
                <input type="hidden" name="type" value={type} /><input type="hidden" name="id" value={s.id} />
                <div className="adm-field">
                  <label htmlFor={`st-${s.id}`}>Status</label>
                  <select id={`st-${s.id}`} name="status" defaultValue={s.status}>
                    {STATUSES.map((x) => <option key={x} value={x}>{x[0].toUpperCase() + x.slice(1)}</option>)}
                  </select>
                </div>
                <div className="adm-field">
                  <label htmlFor={`nt-${s.id}`}>Private notes</label>
                  <input id={`nt-${s.id}`} name="notes" type="text" defaultValue={s.notes ?? ''} placeholder="Only admins see this" />
                </div>
                <div><button className="adm-btn small ink" type="submit">Save</button></div>
              </form>
              {isSuper && (
                <form action={deleteSubmissionAction} style={{ marginTop: 12 }}>
                  <input type="hidden" name="type" value={type} /><input type="hidden" name="id" value={s.id} />
                  <button className="adm-btn small danger" type="submit">Delete entry</button>
                </form>
              )}
            </details>
          ))
        )}
      </div>
    </>
  );
}
