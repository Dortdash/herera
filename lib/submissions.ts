import 'server-only';
import { randomUUID } from 'node:crypto';
import { listPaths, readJSON, removePath, writeJSON } from './store';

export const SUBMISSION_TYPES = {
  application: 'Pop-up and pitch applications',
  join: 'Community sign-ups',
  partner: 'Partner enquiries',
  newsletter: 'Newsletter emails',
} as const;

export type SubmissionType = keyof typeof SUBMISSION_TYPES;
export const STATUSES = ['new', 'reviewed', 'shortlisted', 'accepted', 'declined'] as const;
export type Status = (typeof STATUSES)[number];

export type Field = { label: string; value: string };
export type Submission = {
  id: string;
  type: SubmissionType;
  createdAt: string;
  status: Status;
  email: string;
  name: string;
  fields: Field[];
  notes?: string;
};

export const isType = (t: unknown): t is SubmissionType => typeof t === 'string' && t in SUBMISSION_TYPES;

const pathFor = (type: SubmissionType, id: string) => `submissions/${type}/${id}.json`;

export async function createSubmission(type: SubmissionType, fields: Field[]) {
  const email = fields.find((f) => /email/i.test(f.label))?.value ?? '';
  const first = fields.find((f) => /first name|your name|^name$/i.test(f.label))?.value ?? '';
  const last = fields.find((f) => /last name/i.test(f.label))?.value ?? '';
  const brand = fields.find((f) => /brand name|brand or organisation/i.test(f.label))?.value ?? '';
  const name = [first, last].filter(Boolean).join(' ') || brand;
  // Sortable id: newest first when sorted descending.
  const id = `${new Date().toISOString().replace(/[-:.TZ]/g, '')}-${randomUUID().slice(0, 8)}`;
  const sub: Submission = { id, type, createdAt: new Date().toISOString(), status: 'new', email, name, fields };
  await writeJSON(pathFor(type, id), sub);
  return sub;
}

export async function listSubmissions(type: SubmissionType): Promise<Submission[]> {
  const paths = await listPaths(`submissions/${type}/`);
  const subs = await Promise.all(paths.map((p) => readJSON<Submission | null>(p.pathname, null)));
  return subs.filter((s): s is Submission => !!s).sort((a, b) => (a.id < b.id ? 1 : -1));
}

export async function countSubmissions() {
  const entries = await Promise.all(
    (Object.keys(SUBMISSION_TYPES) as SubmissionType[]).map(async (t) => [t, (await listPaths(`submissions/${t}/`)).length] as const),
  );
  return Object.fromEntries(entries) as Record<SubmissionType, number>;
}

const safeId = (id: string) => /^[\w-]{6,80}$/.test(id);

export async function updateSubmission(type: SubmissionType, id: string, patch: Partial<Pick<Submission, 'status' | 'notes'>>) {
  if (!safeId(id)) throw new Error('Invalid id');
  const current = await readJSON<Submission | null>(pathFor(type, id), null);
  if (!current) throw new Error('Not found');
  await writeJSON(pathFor(type, id), { ...current, ...patch });
}

export async function deleteSubmission(type: SubmissionType, id: string) {
  if (!safeId(id)) throw new Error('Invalid id');
  await removePath(pathFor(type, id));
}

