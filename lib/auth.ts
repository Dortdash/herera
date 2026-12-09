import 'server-only';
import { createHmac, randomBytes, scrypt as _scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { readJSON, writeJSON } from './store';

const scrypt = promisify(_scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export type Role = 'super_admin' | 'admin';
export const ROLE_LABEL: Record<Role, string> = { super_admin: 'Super admin', admin: 'Admin' };

export type AdminUser = {
  email: string;
  name: string;
  role: Role;
  hash: string; // base64 scrypt hash
  salt: string; // base64
  createdAt: string;
  sessionVersion: number; // bumped on password change or removal to sign out old sessions
};
export type SessionUser = Pick<AdminUser, 'email' | 'name' | 'role'>;

const USERS_PATH = 'admin/users.json';
const COOKIE = 'herera_admin';
const SESSION_DAYS = 7;

export const normEmail = (e: string) => e.trim().toLowerCase();

export async function getUsers(): Promise<AdminUser[]> {
  return readJSON<AdminUser[]>(USERS_PATH, []);
}
export async function saveUsers(users: AdminUser[]) {
  await writeJSON(USERS_PATH, users);
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return { hash: hash.toString('base64'), salt: salt.toString('base64') };
}

export async function checkPassword(user: AdminUser, password: string) {
  const hash = await scrypt(password, Buffer.from(user.salt, 'base64'), 64);
  const stored = Buffer.from(user.hash, 'base64');
  return stored.length === hash.length && timingSafeEqual(stored, hash);
}

export function passwordProblem(pw: string): string | null {
  if (pw.length < 10) return 'Use at least 10 characters.';
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return 'Use letters and at least one number.';
  return null;
}

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error('AUTH_SECRET is not set.');
  return s;
}

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url');

export async function startSession(user: AdminUser) {
  const payload = Buffer.from(
    JSON.stringify({ e: user.email, v: user.sessionVersion, x: Date.now() + SESSION_DAYS * 86400_000 }),
  ).toString('base64url');
  const jar = await cookies();
  jar.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !process.env.AUTH_SECRET) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  let data: { e: string; v: number; x: number };
  try {
    data = JSON.parse(Buffer.from(payload, 'base64url').toString());
  } catch {
    return null;
  }
  if (!data || Date.now() > data.x) return null;
  const user = (await getUsers()).find((u) => u.email === data.e);
  if (!user || user.sessionVersion !== data.v) return null;
  return { email: user.email, name: user.name, role: user.role };
}

export async function requireUser(role?: Role): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect('/admin/login');
  if (role === 'super_admin' && user.role !== 'super_admin') redirect('/admin?denied=1');
  return user;
}
