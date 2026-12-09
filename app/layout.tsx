import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteBehavior from '@/components/SiteBehavior';
import { SITE, SITE_URL } from '@/lib/site';
import './globals.css';

const outfit = localFont({
  src: [
    { path: './fonts/outfit-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/outfit-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './fonts/outfit-latin-800-normal.woff2', weight: '800', style: 'normal' },
    { path: './fonts/outfit-latin-900-normal.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-outfit',
  display: 'swap',
});
const oswald = localFont({
  src: [
    { path: './fonts/oswald-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/oswald-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/oswald-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-oswald',
  display: 'swap',
});
const josefin = localFont({
  src: [
    { path: './fonts/josefin-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/josefin-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/josefin-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-josefin',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.name,
  authors: [{ name: 'Aura', url: 'https://aura.ng' }],
  creator: 'Aura',
  publisher: 'Aura',
  category: 'community',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: '/',
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#991B1B',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  alternateName: ['Her Era', 'her era.'],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  slogan: SITE.tagline,
  description: SITE.description,
  email: SITE.email,
  areaServed: 'Nigeria',
  parentOrganization: { '@type': 'Organization', name: 'Aura', url: 'https://aura.ng' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${oswald.variable} ${josefin.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div style={{ width: '100%', minHeight: '100vh', background: '#FBF5F0', color: '#0A0F0A', overflowX: 'clip' }}>
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
        <SiteBehavior />
      </body>
    </html>
  );
}
