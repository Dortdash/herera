'use server';

import { timingSafeEqual } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  checkPassword, endSession, getSessionUser, getUsers, hashPassword, normEmail, passwordProblem,
  requireUser, saveUsers, startSession, type AdminUser, type Role,
} from '@/lib/auth';
import { saveContent } from '@/lib/content';
import { deleteSubmission, isType, STATUSES, updateSubmission, type Status } from '@/lib/submissions';
import { hasStore } from '@/lib/store';

export type FormState = { error?: string; ok?: string } | undefined;

const str = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

// ---------- Sign in ----------

export async function setupAction(_: FormState, fd: FormData): Promise<FormState> {
  if (!hasStore()) return { error: 'Storage is not connected yet.' };
  if ((await getUsers()).length) return { error: 'Setup is already complete. Please log in.' };
  const owner = normEmail(process.env.SUPERADMIN_EMAIL ?? '');
  const code = process.env.SETUP_CODE ?? '';
  const email = normEmail(str(fd, 'email'));
  if (!owner || !code) return { error: 'Setup is not configured on the server.' };
  if (email !== owner || !same(str(fd, 'code'), code)) {
    await sleep(800);
    return { error: 'That email or setup code is not right.' };
  }
  const password = str(fd, 'password');
  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  if (password !== str(fd, 'confirm')) return { error: 'The passwords do not match.' };
  const user: AdminUser = {
    email, name: str(fd, 'name') || 'Super admin', role: 'super_admin',
    ...(await hashPassword(password)), createdAt: new Date().toISOString(), sessionVersion: 1,
  };
  await saveUsers([user]);
  await startSession(user);
  redirect('/admin');
}

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = normEmail(str(fd, 'email'));
  const user = (await getUsers()).find((u) => u.email === email);
  if (!user || !(await checkPassword(user, str(fd, 'password')))) {
    await sleep(800);
    return { error: 'Wrong email or password.' };
  }
  await startSession(user);
  redirect('/admin');
}

export async function logoutAction() {
  await endSession();
  redirect('/admin/login');
}

// ---------- Content ----------

export async function saveContentAction(json: string): Promise<FormState> {
  await requireUser();
  try {
    await saveContent(JSON.parse(json));
  } catch (e) {
    return { error: (e as Error).message || 'Could not save.' };
  }
  revalidatePath('/', 'layout');
  return { ok: 'Saved. The website is updated.' };
}

// ---------- Submissions ----------

export async function updateSubmissionAction(fd: FormData) {
  await requireUser();
  const type = str(fd, 'type');
  const status = str(fd, 'status') as Status;
  if (!isType(type) || !STATUSES.includes(status)) return;
  await updateSubmission(type, str(fd, 'id'), { status, notes: str(fd, 'notes').slice(0, 2000) });
  revalidatePath('/admin', 'layout');
}

export async function deleteSubmissionAction(fd: FormData) {
  await requireUser('super_admin');
  const type = str(fd, 'type');
  if (!isType(type)) return;
  await deleteSubmission(type, str(fd, 'id'));
  revalidatePath('/admin', 'layout');
}

// ---------- Users (super admin only) ----------

export async function addUserAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser('super_admin');
  const email = normEmail(str(fd, 'email'));
  const role = (str(fd, 'role') === 'super_admin' ? 'super_admin' : 'admin') as Role;
  const password = str(fd, 'password');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' };
  const problem = passwordProblem(password);
  if (problem) return { error: `Temporary password: ${problem}` };
  const users = await getUsers();
  if (users.some((u) => u.email === email)) return { error: 'That person already has an account.' };
  users.push({
    email, name: str(fd, 'name') || email, role, ...(await hashPassword(password)),
    createdAt: new Date().toISOString(), sessionVersion: 1,
  });
  await saveUsers(users);
  revalidatePath('/admin/users');
  return { ok: `${email} can now log in. Share the temporary password with them privately.` };
}

export async function updateUserAction(fd: FormData) {
  const me = await requireUser('super_admin');
  const email = normEmail(str(fd, 'email'));
  const action = str(fd, 'action');
  const users = await getUsers();
  const i = users.findIndex((u) => u.email === email);
  if (i < 0 || email === me.email) return; // you can't change or remove your own account here
  if (action === 'remove') users.splice(i, 1);
  else if (action === 'make_admin') users[i] = { ...users[i], role: 'admin', sessionVersion: users[i].sessionVersion + 1 };
  else if (action === 'make_super') users[i] = { ...users[i], role: 'super_admin', sessionVersion: users[i].sessionVersion + 1 };
  else return;
  await saveUsers(users);
  revalidatePath('/admin/users');
}

export async function resetPasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser('super_admin');
  const email = normEmail(str(fd, 'email'));
  const password = str(fd, 'password');
  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  const users = await getUsers();
  const i = users.findIndex((u) => u.email === email);
  if (i < 0) return { error: 'User not found.' };
  users[i] = { ...users[i], ...(await hashPassword(password)), sessionVersion: users[i].sessionVersion + 1 };
  await saveUsers(users);
  return { ok: `Password reset for ${email}.` };
}

export async function changePasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const me = await getSessionUser();
  if (!me) redirect('/admin/login');
  const users = await getUsers();
  const i = users.findIndex((u) => u.email === me.email);
  if (i < 0 || !(await checkPassword(users[i], str(fd, 'current')))) return { error: 'Your current password is not right.' };
  const password = str(fd, 'password');
  const problem = passwordProblem(password);
  if (problem) return { error: problem };
  if (password !== str(fd, 'confirm')) return { error: 'The new passwords do not match.' };
  users[i] = { ...users[i], ...(await hashPassword(password)), sessionVersion: users[i].sessionVersion + 1 };
  await saveUsers(users);
  await startSession(users[i]);
  return { ok: 'Password changed.' };
}
