import Image from 'next/image';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { notFound } from 'next/navigation';
import { services, faqs, photos } from '@/lib/site-data';
import { Breadcrumb, CTASection, ServiceGallery, FAQList } from '@/components/site';
import QuoteForm from '@/components/quote-form';
import { SITE_URL, businessId, serviceRegions, pageMetadata, breadcrumbSchema, JsonLd } from '@/lib/seo';
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s
    ? pageMetadata({
        title: s.short + ' Melbourne',
        description: s.metaDescription || s.subtitle,
        path: `/services/${s.slug}/`,
        image: photos[s.image],
      })
    : { title: 'Service not found' };
}
export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return notFound();
  const related = services.filter((x) => x.slug !== slug).slice(0, 3);
  const path = `/services/${s.slug}/`;
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name: `${s.short} Melbourne`,
    serviceType: s.short,
    description: s.metaDescription || s.intro,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${photos[s.image]}`,
    provider: { '@id': businessId },
    areaServed: [
      { '@type': 'City', name: 'Melbourne' },
      ...serviceRegions.map((name) => ({ '@type': 'Place', name })),
    ],
  };
  return (
    <main>
      <JsonLd data={serviceSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Services', path: '/services/' },
          { name: s.short, path },
        ])}
      />
      <section className="pageHero">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'Services', href: '/services/' }, { name: s.short }]} />
          <div className="eyebrow">ACE Power Shutter · Melbourne</div>
          <h1 className="title">{s.title}</h1>
          <p className="lead">{s.subtitle}</p>
          <div className="actions">
            <a className="pill blue" href="tel:1300025111">
              <Phone size={15} aria-hidden="true" /> Call 1300 025 111
            </a>
            <Link className="pill" href="/contact/">
              Get a free quote
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap serviceDetail">
          <div>
            <div className="eyebrow">Service overview</div>
            <h2>{s.short}, with a clear process.</h2>
            <p className="lead">{s.intro}</p>
            <Link href="/contact/" className="pill blue">
              Request a free quote ↗
            </Link>
          </div>
          <Image
            src={photos[s.image]}
            alt={`${s.short} for Melbourne properties`}
            width={1000}
            height={700}
            sizes="(max-width:760px) 100vw, 50vw"
            priority
          />
        </div>
      </section>
      <section className="section paper">
        <div className="wrap split">
          <div>
            <div className="eyebrow">What to expect</div>
            <h2>Thoughtful support at every step.</h2>
          </div>
          <div>
            {s.included.map((item, i) => (
              <div className="faqItem" key={item}>
                <span className="eyebrow">0{i + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Service benefits</div>
            <h2>Support that fits the work.</h2>
          </div>
          <div>
            {s.benefits.map((item, i) => (
              <div className="faqItem" key={item}>
                <span className="eyebrow">0{i + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap split">
          <div>
            <div className="eyebrow">FAQs</div>
            <h2>Questions about {s.short.toLowerCase()}.</h2>
          </div>
          <FAQList
            items={s.questions.map((q) => [
              q,
              faqs.find((f) => f[0] === q)?.[1] ||
                'Contact ACE Power Shutter to discuss your requirements and arrange the next step. Call 1300 025 111 or message us on WhatsApp.',
            ])}
          />
        </div>
      </section>
      <section className="section">
        <div className="wrap contactGrid">
          <div>
            <div className="eyebrow">Get a clear quote</div>
            <h2>Tell us what you need.</h2>
            <p className="lead">
              For {s.short.toLowerCase()} in Melbourne, call or WhatsApp us and we’ll help you with the
              next steps.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <div className="eyebrow">Explore more</div>
          <h2>Related services</h2>
          <ServiceGallery items={related} />
        </div>
      </section>
      <CTASection />
    </main>
  );
}
