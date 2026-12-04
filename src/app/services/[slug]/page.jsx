import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services, faqs, photos } from '@/lib/site-data';
import { Breadcrumb, CTASection, ServiceGallery, FAQList } from '@/components/site';
import QuoteForm from '@/components/quote-form';
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s
    ? {
        title: s.short + ' Melbourne',
        description: s.subtitle,
        alternates: { canonical: `/services/${s.slug}/` },
      }
    : { title: 'Service not found' };
}
export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return notFound();
  const related = services.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <main>
      <section className="pageHero">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'Services', href: '/services/' }, { name: s.short }]} />
          <div className="eyebrow">ACE Power Shutter · Melbourne</div>
          <h1 className="title">{s.title}</h1>
          <p className="lead">{s.subtitle}</p>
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
                'Contact ACE Power Shutter to discuss your requirements and arrange the next step. Call 1300 025 111 or use the quote form.',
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
              For {s.short.toLowerCase()} in Melbourne, share a few details and we’ll help you with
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
