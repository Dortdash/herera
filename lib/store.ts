import 'server-only';
import { del, get, list, put } from '@vercel/blob';

// All data (page content, uploaded images, form entries, admin accounts) lives in one
// private Vercel Blob store. Without a store (local development) reads fall back to defaults.
export const hasStore = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

export async function readJSON<T>(pathname: string, fallback: T): Promise<T> {
  if (!hasStore()) return fallback;
  try {
    const res = await get(pathname, { access: 'private', useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return fallback;
    return JSON.parse(await new Response(res.stream).text()) as T;
  } catch {
    return fallback;
  }
}

export async function writeJSON(pathname: string, data: unknown) {
  if (!hasStore()) throw new Error('Storage is not connected.');
  await put(pathname, JSON.stringify(data, null, 2), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}

export async function putFile(pathname: string, body: Blob | ArrayBuffer | string, contentType?: string) {
  if (!hasStore()) throw new Error('Storage is not connected.');
  return put(pathname, body, { access: 'private', addRandomSuffix: true, contentType });
}

export async function listPaths(prefix: string): Promise<{ pathname: string; uploadedAt: Date }[]> {
  if (!hasStore()) return [];
  const out: { pathname: string; uploadedAt: Date }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    out.push(...page.blobs.map((b) => ({ pathname: b.pathname, uploadedAt: b.uploadedAt })));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return out;
}

export async function removePath(pathname: string) {
  if (!hasStore()) return;
  await del(pathname);
}

export async function readFile(pathname: string) {
  if (!hasStore()) return null;
  try {
    const res = await get(pathname, { access: 'private' });
    if (!res || res.statusCode !== 200 || !res.stream) return null;
    return res;
  } catch {
    return null;
  }
}
