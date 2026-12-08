import { services } from '@/lib/site-data';
export default function sitemap() {
  const base = 'https://www.acepowershutter.com.au';
  return [
    '',
    'about/',
    'contact/',
    'faq/',
    'services/',
    ...services.map((s) => `services/${s.slug}/`),
  ].map((path) => ({
    url: `${base}/${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
