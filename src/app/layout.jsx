import './globals.css';
import { SiteHeader, SiteFooter } from '@/components/site';
import WhatsAppButton from '@/components/whatsapp-button';
export const metadata = {
  metadataBase: new URL('https://www.acepowershutter.com.au'),
  title: {
    default: 'ACE Power Shutter | Roller Shutters Melbourne',
    template: '%s | ACE Power Shutter',
  },
  description:
    'Roller shutter sales, installation, servicing, repairs and motor replacement for homes and businesses across Melbourne.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'ACE Power Shutter',
    title: 'ACE Power Shutter | Roller Shutters Melbourne',
    description: 'Secure. Reliable. Built for You.',
    url: 'https://www.acepowershutter.com.au',
    images: [{ url: '/images/hero.png', alt: 'Melbourne home fitted with roller shutters' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/hero.png'] },
};
const business = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ACE Power Shutter',
  url: 'https://www.acepowershutter.com.au',
  telephone: '+61 1300 025 111',
  email: 'info@acepowershutter.com.au',
  areaServed: [
    'Melbourne CBD',
    'Northern suburbs',
    'Western suburbs',
    'Eastern suburbs',
    'South-eastern suburbs',
    'Bayside',
    'Mornington Peninsula',
  ],
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
