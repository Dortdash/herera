'use client';

import { useActionState } from 'react';
import { loginAction, setupAction, type FormState } from '@/app/admin/actions';

function Msg({ state }: { state: FormState }) {
  if (state?.error) return <p className="adm-msg err" role="alert">{state.error}</p>;
  if (state?.ok) return <p className="adm-msg ok" role="status">{state.ok}</p>;
  return null;
}

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="adm-form">
      <Msg state={state} />
      <div className="adm-field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required />
      </div>
      <div className="adm-field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <button className="adm-btn" type="submit" disabled={pending}>{pending ? 'Logging in…' : 'Log in'}</button>
    </form>
  );
}

export function SetupForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(setupAction, undefined);
  return (
    <form action={action} className="adm-form">
      <Msg state={state} />
      <div className="adm-field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" />
      </div>
      <div className="adm-field">
        <label htmlFor="email">Super admin email</label>
        <input id="email" name="email" type="email" defaultValue={email} autoComplete="username" required />
      </div>
      <div className="adm-field">
        <label htmlFor="code">Setup code</label>
        <input id="code" name="code" type="password" autoComplete="off" required />
        <small>Find it in Vercel: Project herera → Settings → Environment Variables → SETUP_CODE.</small>
      </div>
      <div className="adm-field">
        <label htmlFor="password">Choose a password</label>
        <input id="password" name="password" type="password" autoComplete="new-password" required />
        <small>At least 10 characters, with letters and a number.</small>
      </div>
      <div className="adm-field">
        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" required />
      </div>
      <button className="adm-btn" type="submit" disabled={pending}>{pending ? 'Setting up…' : 'Create super admin'}</button>
    </form>
  );
}
