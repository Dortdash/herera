'use client';

import { useActionState } from 'react';
import { addUserAction, changePasswordAction, resetPasswordAction, type FormState } from '@/app/admin/actions';

function Msg({ state }: { state: FormState }) {
  if (state?.error) return <p className="adm-msg err" role="alert">{state.error}</p>;
  if (state?.ok) return <p className="adm-msg ok" role="status">{state.ok}</p>;
  return null;
}

export function AddUserForm() {
  const [state, action, pending] = useActionState(addUserAction, undefined);
  return (
    <form action={action} className="adm-form">
      <Msg state={state} />
      <div className="adm-row">
        <div className="adm-field"><label htmlFor="nu-name">Name</label><input id="nu-name" name="name" type="text" /></div>
        <div className="adm-field"><label htmlFor="nu-email">Email</label><input id="nu-email" name="email" type="email" required /></div>
      </div>
      <div className="adm-row">
        <div className="adm-field">
          <label htmlFor="nu-role">Role</label>
          <select id="nu-role" name="role" defaultValue="admin">
            <option value="admin">Admin: edit content and manage entries</option>
            <option value="super_admin">Super admin: full access</option>
          </select>
        </div>
        <div className="adm-field">
          <label htmlFor="nu-pw">Temporary password</label>
          <input id="nu-pw" name="password" type="text" autoComplete="off" required />
          <small>At least 10 characters with a number. They can change it under My account.</small>
        </div>
      </div>
      <div><button className="adm-btn" type="submit" disabled={pending}>{pending ? 'Adding…' : 'Add admin'}</button></div>
    </form>
  );
}

export function ResetPasswordForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(resetPasswordAction, undefined);
  return (
    <form action={action} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <input type="hidden" name="email" value={email} />
      <label className="sr-only" htmlFor={`rp-${email}`}>New password for {email}</label>
      <input id={`rp-${email}`} name="password" type="text" placeholder="New password" autoComplete="off" required style={{ maxWidth: 200, minHeight: 36 }} />
      <button className="adm-btn small light" type="submit" disabled={pending}>Reset password</button>
      {state?.error && <small role="alert" style={{ color: '#991B1B', width: '100%' }}>{state.error}</small>}
      {state?.ok && <small role="status" style={{ color: '#1F5130', width: '100%' }}>{state.ok}</small>}
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changePasswordAction, undefined);
  return (
    <form action={action} className="adm-form" style={{ maxWidth: 460 }}>
      <Msg state={state} />
      <div className="adm-field"><label htmlFor="cp-cur">Current password</label><input id="cp-cur" name="current" type="password" autoComplete="current-password" required /></div>
      <div className="adm-field"><label htmlFor="cp-new">New password</label><input id="cp-new" name="password" type="password" autoComplete="new-password" required /><small>At least 10 characters, with letters and a number.</small></div>
      <div className="adm-field"><label htmlFor="cp-conf">Confirm new password</label><input id="cp-conf" name="confirm" type="password" autoComplete="new-password" required /></div>
      <div><button className="adm-btn" type="submit" disabled={pending}>{pending ? 'Saving…' : 'Change password'}</button></div>
    </form>
  );
}
