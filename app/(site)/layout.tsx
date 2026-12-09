import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteBehavior from '@/components/SiteBehavior';
import { getContent } from '@/lib/content';

// Content is edited in the admin, so pages are rendered on each request.
export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#FBF5F0', color: '#0A0F0A', overflowX: 'clip' }}>
      <Header announcement={c.general.announcement} />
      <main>{children}</main>
      <Footer c={c} />
      <SiteBehavior />
    </div>
  );
}
