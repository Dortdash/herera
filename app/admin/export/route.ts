import { getSessionUser } from '@/lib/auth';
import { isType, listSubmissions } from '@/lib/submissions';

const cell = (v: string) => {
  const s = v.replace(/\r?\n/g, ' ');
  // Guard against spreadsheet formula injection.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'super_admin') return new Response('Not allowed', { status: 403 });
  const type = new URL(req.url).searchParams.get('type');
  if (!isType(type)) return new Response('Unknown type', { status: 400 });
  const subs = await listSubmissions(type);
  const labels = Array.from(new Set(subs.flatMap((s) => s.fields.map((f) => f.label))));
  const head = ['Received', 'Status', 'Name', 'Email', ...labels, 'Notes'];
  const rows = subs.map((s) => [
    s.createdAt, s.status, s.name, s.email,
    ...labels.map((l) => s.fields.find((f) => f.label === l)?.value ?? ''),
    s.notes ?? '',
  ]);
  const csv = [head, ...rows].map((r) => r.map((v) => cell(String(v))).join(',')).join('\r\n');
  return new Response('﻿' + csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="herera-${type}-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
