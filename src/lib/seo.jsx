// Shared SEO settings and helpers. Change SITE_URL here if the live domain changes.
export const SITE_URL = 'https://www.acepowershutter.com.au';
export const SITE_NAME = 'ACE Power Shutter';
export const DEFAULT_OG_IMAGE = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'ACE Power Shutter, roller shutters Melbourne',
};

// Build per-page metadata so each page has its own canonical, Open Graph and Twitter tags.
// Without this, pages inherit the homepage's og:title and og:url from the root layout.
export function pageMetadata({ title, absoluteTitle, description, path, image }) {
  const ogImage = image ? { url: image, alt: title || absoluteTitle } : DEFAULT_OG_IMAGE;
  const fullTitle = absoluteTitle || `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

// Regions the business says it services. Suburb examples are the best-known suburbs in each region,
// used only for structured data and the service-area copy. Confirm with the client before adding suburb pages.
export const serviceRegions = [
  'Melbourne CBD',
  "Melbourne's northern suburbs",
  "Melbourne's western suburbs",
  "Melbourne's eastern suburbs",
  "Melbourne's south-eastern suburbs",
  'Bayside',
  'Mornington Peninsula',
];

export const businessId = `${SITE_URL}/#business`;

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
