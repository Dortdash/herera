import { redirect } from 'next/navigation';
import AuthShell from '@/components/admin/AuthShell';
import { SetupForm } from '@/components/admin/AuthForms';
import { getUsers } from '@/lib/auth';
import { hasStore } from '@/lib/store';

export default async function SetupPage() {
  if (!hasStore()) redirect('/admin/login');
  if ((await getUsers()).length) redirect('/admin/login');
  return (
    <AuthShell title="Set up the super admin" intro="This runs once. The super admin can then add other admins.">
      <SetupForm email={process.env.SUPERADMIN_EMAIL ?? ''} />
    </AuthShell>
  );
}
