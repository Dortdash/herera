import { NextResponse } from 'next/server';
import { createSubmission, isType, type Field } from '@/lib/submissions';
import { hasStore } from '@/lib/store';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 20000) return NextResponse.json({ error: 'Too large' }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const { type, fields, website } = (body ?? {}) as { type?: unknown; fields?: unknown; website?: unknown };

  // Honeypot: real visitors never fill this hidden field.
  if (typeof website === 'string' && website.trim()) return NextResponse.json({ ok: true });
  if (!isType(type)) return NextResponse.json({ error: 'Unknown form' }, { status: 400 });
  if (!Array.isArray(fields) || fields.length === 0 || fields.length > 30) {
    return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });
  }

  const clean: Field[] = [];
  for (const f of fields as unknown[]) {
    const label = String((f as Field)?.label ?? '').trim().slice(0, 80);
    const value = String((f as Field)?.value ?? '').trim().slice(0, 4000);
    if (label && value) clean.push({ label, value });
  }
  const email = clean.find((f) => /email/i.test(f.label))?.value ?? '';
  if (!EMAIL.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });

  if (!hasStore()) return NextResponse.json({ error: 'Submissions are not set up yet.' }, { status: 503 });
  await createSubmission(type, clean);
  return NextResponse.json({ ok: true });
}
