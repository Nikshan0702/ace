import './globals.css';
import { SiteHeader, SiteFooter } from '@/components/site';
import WhatsAppButton from '@/components/whatsapp-button';
import MetaPixel from '@/components/meta-pixel';
import MobileCallBar from '@/components/mobile-call-bar';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, businessId, serviceRegions, JsonLd } from '@/lib/seo';
import { services } from '@/lib/site-data';
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ACE Power Shutter | Roller Shutters Melbourne',
    template: '%s | ACE Power Shutter',
  },
  description:
    'Roller shutter sales, installation, servicing, repairs and motor replacement for homes and businesses across Melbourne.',
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: SITE_NAME,
    title: 'ACE Power Shutter | Roller Shutters Melbourne',
    description: 'Secure. Reliable. Built for You.',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to verify the site in Google Search Console.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};
// Business details for Google. Street address, opening hours, ABN and review profiles (sameAs)
// are left out until the client confirms them; see the SEO report.
const business = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': businessId,
  name: SITE_NAME,
  slogan: 'Secure. Reliable. Built for You.',
  description:
    'Roller shutter sales, installation, repairs, servicing and motor replacement for homes and businesses across Melbourne, Victoria.',
  url: `${SITE_URL}/`,
  telephone: '+61 1300 025 111',
  email: 'info@acepowershutter.com.au',
  image: `${SITE_URL}/images/og-image.jpg`,
  logo: `${SITE_URL}/images/logo.png`,
  currenciesAccepted: 'AUD',
  address: { '@type': 'PostalAddress', addressLocality: 'Melbourne', addressRegion: 'VIC', addressCountry: 'AU' },
  areaServed: [
    { '@type': 'City', name: 'Melbourne', containedInPlace: { '@type': 'State', name: 'Victoria' } },
    ...serviceRegions.map((name) => ({ '@type': 'Place', name })),
  ],
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+61 1300 025 111', contactType: 'customer service', areaServed: 'AU', availableLanguage: 'en-AU' },
    { '@type': 'ContactPoint', telephone: '+61 421 700 034', contactType: 'sales', areaServed: 'AU', availableLanguage: 'en-AU' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Roller shutter services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.short, url: `${SITE_URL}/services/${s.slug}/` },
    })),
  },
};
const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: 'ACE Power Shutters',
  url: `${SITE_URL}/`,
  inLanguage: 'en-AU',
  publisher: { '@id': businessId },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <body>
        <JsonLd data={business} />
        <JsonLd data={website} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        <MobileCallBar />
        <MetaPixel />
      </body>
    </html>
  );
}
