import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const routes = ['', '/about', '/events', '/foundation', '/join', '/apply', '/partner'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    lastModified: now,
    changeFrequency: r === '/events' || r === '' ? 'weekly' : 'monthly',
    priority: r === '' ? 1 : 0.8,
  }));
}
