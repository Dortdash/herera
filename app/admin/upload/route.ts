import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { putFile } from '@/lib/store';

const TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
};
const MAX = 4 * 1024 * 1024;

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: 'Use a JPG, PNG, WebP, AVIF or GIF image.' }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: 'Images must be 4 MB or smaller.' }, { status: 400 });
  const base = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'image';
  try {
    const blob = await putFile(`media/${base}.${ext}`, file, file.type);
    return NextResponse.json({ url: `/${blob.pathname}` });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message || 'Upload failed.' }, { status: 500 });
  }
}
