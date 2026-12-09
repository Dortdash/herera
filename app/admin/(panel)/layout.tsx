import Link from 'next/link';
import { Suspense } from 'react';
import SideNav from '@/components/admin/SideNav';
import { logoutAction } from '@/app/admin/actions';
import { requireUser, ROLE_LABEL } from '@/lib/auth';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const me = await requireUser();
  const items = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/content', label: 'Website content' },
    { href: '/admin/submissions?type=application', label: 'Pop-up & pitch', sub: true },
    { href: '/admin/submissions?type=join', label: 'Community sign-ups', sub: true },
    { href: '/admin/submissions?type=partner', label: 'Partner enquiries', sub: true },
    { href: '/admin/submissions?type=newsletter', label: 'Newsletter', sub: true },
    ...(me.role === 'super_admin' ? [{ href: '/admin/users', label: 'Admins & roles' }] : []),
    { href: '/admin/account', label: 'My account' },
  ];
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <Link href="/admin" className="adm-logo">her <span>era.</span> <small style={{ fontSize: 13, fontWeight: 700, letterSpacing: 0 }}>admin</small></Link>
        <Suspense>
          <SideNav items={items} />
        </Suspense>
        <div className="adm-me">
          <div>
            <div style={{ color: '#FFFFFF', fontWeight: 700 }}>{me.name}</div>
            <div>{me.email}</div>
            <div className="adm-pill" style={{ marginTop: 8, background: me.role === 'super_admin' ? '#991B1B' : '#2A2F2A', color: '#FFFFFF' }}>{ROLE_LABEL[me.role]}</div>
          </div>
          <Link href="/" target="_blank" style={{ color: '#F5D6CC' }}>View website ↗</Link>
          <form action={logoutAction}>
            <button className="adm-btn small light" type="submit">Log out</button>
          </form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
