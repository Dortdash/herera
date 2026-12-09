import { readFile } from '@/lib/store';

// Serves images uploaded in the admin. Only files under media/ are reachable here;
// form entries and admin accounts in the same private store are never served.
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  if (!path?.length || path.some((p) => p === '..' || p === '.' || p.includes('\\'))) {
    return new Response('Not found', { status: 404 });
  }
  const file = await readFile(`media/${path.join('/')}`);
  if (!file || !file.stream) return new Response('Not found', { status: 404 });
  const type = file.blob.contentType || 'application/octet-stream';
  if (!type.startsWith('image/')) return new Response('Not found', { status: 404 });
  return new Response(file.stream, {
    headers: {
      'Content-Type': type,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
