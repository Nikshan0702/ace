import { services } from '@/lib/site-data';
import { SITE_URL } from '@/lib/seo';

// Google only trusts lastmod when it is accurate, so bump this date when page content really changes
// rather than stamping every build with today's date.
const CONTENT_UPDATED = '2026-12-07';

export default function sitemap() {
  return [
    '',
    'services/',
    ...services.map((s) => `services/${s.slug}/`),
    'about/',
    'faq/',
    'contact/',
  ].map((path) => ({
    url: `${SITE_URL}/${path}`,
    lastModified: CONTENT_UPDATED,
  }));
}
