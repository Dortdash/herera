import Link from 'next/link';
import { redirect } from 'next/navigation';
import AuthShell from '@/components/admin/AuthShell';
import { LoginForm } from '@/components/admin/AuthForms';
import { getSessionUser, getUsers } from '@/lib/auth';
import { hasStore } from '@/lib/store';

export default async function LoginPage() {
  if (await getSessionUser()) redirect('/admin');
  const firstRun = hasStore() && (await getUsers()).length === 0;
  return (
    <AuthShell title="Log in" intro="Manage the website, images and everything people send through the forms.">
      {!hasStore() && <p className="adm-msg info" style={{ marginBottom: 16 }}>Storage isn’t connected yet, so logging in won’t work until it is.</p>}
      {firstRun ? (
        <p className="adm-msg info">
          No accounts yet. <Link href="/admin/setup">Set up the super admin</Link> first.
        </p>
      ) : (
        <LoginForm />
      )}
      <p style={{ marginTop: 20, fontSize: 13 }}><Link href="/">← Back to the website</Link></p>
    </AuthShell>
  );
}
