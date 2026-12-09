import { ChangePasswordForm } from '@/components/admin/UserForms';
import { requireUser, ROLE_LABEL } from '@/lib/auth';

export default async function AccountPage() {
  const me = await requireUser();
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>My account</h1>
          <p>{me.name} · {me.email} · {ROLE_LABEL[me.role]}</p>
        </div>
      </div>
      <div className="adm-card">
        <h2 style={{ marginBottom: 16 }}>Change password</h2>
        <ChangePasswordForm />
      </div>
    </>
  );
}
