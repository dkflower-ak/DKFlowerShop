import type { Metadata, Viewport } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import { business } from '@/config/business';
import { services } from '@/data/services';
import { StoreProvider } from '@/components/store';
import { Header, Footer } from '@/components/layout';
import { QuickHelp } from '@/components/quick-help';
import { JsonLd, abs, BUSINESS_ID } from '@/components/seo';
import { MiniCart } from '@/components/mini-cart';
import { WhatsAppPrompt } from '@/components/wa-prompt';
import { RevealObserver, BackToTop } from '@/components/effects';

const serif = Playfair_Display({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-serif', display: 'swap' });
const sans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });

const TITLE = 'DK Flower Shop | Florist & Flower Delivery in Delhi Cantt';
const DESC = 'Flower shop in Sadar Bazaar, Delhi Cantt with same-day flower delivery. Rose bouquets, birthday & anniversary flowers, wedding, car, room & funeral decoration, and wholesale flowers. Open 24×7. Order on WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: TITLE, template: '%s | DK Flower Shop' },
  description: DESC,
  applicationName: business.name,
  keywords: ['florist in Delhi Cantt', 'flower shop Delhi Cantt', 'flower shop near me', 'flower delivery Delhi Cantt', 'flower delivery New Delhi', 'same day flower delivery Delhi', 'wholesale florist Delhi', 'flower designing', 'car decoration Delhi', 'wedding flower decoration', 'room decoration', 'funeral flowers Delhi', 'bridal bouquet', 'flower jewellery', 'rose bouquet', 'Sadar Bazaar Delhi Cantt florist', ...business.areas.map((a) => `flower delivery ${a}`)],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', locale: 'en_IN', siteName: business.name, url: '/', title: TITLE, description: DESC, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'DK Flower Shop | Florist in Delhi Cantt' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/og.jpg'] },
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/logo-mark.svg', type: 'image/svg+xml' }], apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: true, address: true },
  category: 'shopping',
  ...(business.googleVerification ? { verification: { google: business.googleVerification } } : {}),
};
export const viewport: Viewport = { themeColor: '#9B1B30', width: 'device-width', initialScale: 1 };

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Florist', 'LocalBusiness'], '@id': BUSINESS_ID, name: business.name, url: abs('/'), telephone: business.phone,
      image: [abs('/og.jpg'), abs('/images/shop/classic-red-rose-bouquet.webp')], logo: abs('/logo-mark.svg'),
      description: DESC, priceRange: '₹2,999 to ₹34,999', currenciesAccepted: 'INR',
      address: { '@type': 'PostalAddress', streetAddress: '2/55 near Jaggu Mal Agencies, Vinod Cookware Gallery, Sadar Bazaar, Delhi Cantonment', addressLocality: 'New Delhi', addressRegion: 'Delhi', postalCode: '110010', addressCountry: 'IN' },
      geo: { '@type': 'GeoCoordinates', ...business.coordinates }, hasMap: business.map, sameAs: [business.map],
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }],
      areaServed: business.areas.map((a) => ({ '@type': 'Place', name: `${a}, New Delhi` })),
      knowsAbout: business.categories,
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Flower Services', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text } })) },
    },
    {
      '@type': 'WebSite', '@id': `${business.siteUrl}/#website`, url: abs('/'), name: business.name, inLanguage: 'en-IN', publisher: { '@id': BUSINESS_ID },
      potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${business.siteUrl}/shop?q={search_term_string}` }, 'query-input': 'required name=search_term_string' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only rounded-full bg-brand px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]">Skip to content</a>
        <JsonLd data={schema} />
        <StoreProvider>
          <Header />
          <main id="main" className="min-h-[60vh]">{children}</main>
          <Footer />
          <QuickHelp />
          <BackToTop />
          <MiniCart />
          <WhatsAppPrompt />
          <RevealObserver />
        </StoreProvider>
      </body>
    </html>
  );
}
