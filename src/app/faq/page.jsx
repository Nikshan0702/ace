import { faqs } from '@/lib/site-data';
import { Breadcrumb, CTASection, FAQList } from '@/components/site';
import { pageMetadata, breadcrumbSchema, JsonLd } from '@/lib/seo';
export const metadata = pageMetadata({
  title: 'Roller Shutter FAQs | Repairs, Motors & Costs',
  description:
    'Answers to common roller shutter questions: stuck shutters, motor faults, manual-to-electric upgrades, servicing, costs and the Melbourne areas ACE Power Shutter covers.',
  path: '/faq/',
});
export default function FAQ() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: 'FAQ', path: '/faq/' }])} />
      <section className="pageHero">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'FAQ' }]} />
          <div className="eyebrow">A little more information</div>
          <h1 className="title">Frequently asked questions.</h1>
          <p className="lead">
            Useful details about roller shutters, our services and getting started.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <FAQList items={faqs} />
        </div>
      </section>
      <CTASection />
    </main>
  );
}
