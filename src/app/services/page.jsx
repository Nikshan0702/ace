import { ServiceGallery, CTASection, Breadcrumb } from '@/components/site';
import { pageMetadata, breadcrumbSchema, JsonLd } from '@/lib/seo';
export const metadata = pageMetadata({
  title: 'Roller Shutter Services Melbourne',
  description:
    'Roller shutter services across Melbourne: sales, installation, repairs, servicing, motor replacement and commercial shutters for homes and businesses. Free quotes.',
  path: '/services/',
});
export default function Services() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: 'Services', path: '/services/' }])} />
      <section className="pageHero">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'Services' }]} />
          <div className="eyebrow">Residential & commercial · Melbourne</div>
          <h1 className="title">Everything for your roller shutters.</h1>
          <p className="lead">
            Sales, installation, repairs, servicing and motor replacement for homes and businesses
            across Melbourne.
          </p>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <ServiceGallery priorityCount={2} />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Where we work</div>
            <h2>Melbourne and surrounds.</h2>
            <p className="lead">
              Melbourne CBD, Northern suburbs, Western suburbs, Eastern suburbs, South-eastern
              suburbs, Bayside and Mornington Peninsula.
            </p>
          </div>
          <p className="lead">
            Whether you’re looking for a new shutter or need support with an existing one, start
            with a call or a quote request. The team can discuss the opening, measure and advise,
            then provide a clear quote.
          </p>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
