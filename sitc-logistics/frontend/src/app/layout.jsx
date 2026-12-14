import { Plus_Jakarta_Sans, Inter, Unbounded } from 'next/font/google';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SRTCPreloader from '../components/common/SRTCPreloader';
import FloatingWhatsApp from '../components/common/FloatingWhatsApp';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-primary',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-secondary',
  weight: ['400', '500', '600', '700'],
});

const unbounded = Unbounded({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['900'],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://srtclogistics.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SRTC – Logistics & Transportation | Fastest, Secured, Trustable',
    template: '%s | SRTC Logistics',
  },
  description:
    'SRTC Supply Chain Pvt. Ltd. delivers premier FTL & PTL transportation, port-to-plant container haulage, warehousing, and dedicated freight supply chain solutions across India since 2003.',
  keywords: [
    'SRTC logistics',
    'SRTC Supply Chain',
    'Shree Ram Transportation Corporation',
    'freight forwarding India',
    'commercial transportation Gujarat',
    'container haulage',
    'FTL transport',
    'PTL transport',
    'intermodal logistics',
    'supply chain management',
    'warehousing Gujarat',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'SRTC Logistics',
    title: 'SRTC – Logistics & Transportation | Fastest, Secured, Trustable',
    description:
      'Enterprise FTL & PTL transportation, container haulage, warehousing, and supply chain solutions across India since 2003.',
    images: [
      {
        url: '/images/about/srtc-blue-container-truck.jpg',
        width: 1200,
        height: 630,
        alt: 'SRTC Logistics Heavy Commercial Fleet',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SRTC – Logistics & Transportation | Fastest, Secured, Trustable',
    description:
      'Enterprise FTL & PTL transportation, container haulage, warehousing, and supply chain solutions across India since 2003.',
    images: ['/images/about/srtc-blue-container-truck.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  manifest: '/manifest.json',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable} ${unbounded.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${SITE_URL}/#organization`,
                  name: 'SRTC Supply Chain Pvt. Ltd.',
                  alternateName: 'Shree Ram Transportation Corporation (SRTC Logistics)',
                  url: SITE_URL,
                  foundingDate: '2003',
                  telephone: '+91-94266-46095',
                  email: 'srtcpvtltd09@gmail.com',
                  address: {
                    '@type': 'PostalAddress',
                    addressRegion: 'Gujarat',
                    addressCountry: 'IN',
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: 'SRTC Logistics',
                  publisher: { '@id': `${SITE_URL}/#organization` },
                },
              ],
            }),
          }}
        />
        {/* Service Worker Cleanup Script: Guarantees 0 lingering SW on localhost */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(registrations) {
                  for (var i = 0; i < registrations.length; i++) {
                    registrations[i].unregister();
                  }
                }).catch(function(e) {});
              }
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <SRTCPreloader />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
