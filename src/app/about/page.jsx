import { Breadcrumb, CTASection } from '@/components/site';
import { pageMetadata, breadcrumbSchema, JsonLd } from '@/lib/seo';
export const metadata = pageMetadata({
  absoluteTitle: 'About ACE Power Shutter | Melbourne Roller Shutter Specialists',
  description:
    'Meet ACE Power Shutter, Melbourne roller shutter specialists for sales, installation, repairs, servicing and motor replacement. Quality work, on time, every time.',
  path: '/about/',
});
import Image from 'next/image';
export default function About() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: 'About', path: '/about/' }])} />
      <section className="pageHero">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'About' }]} />
          <div className="eyebrow">ACE Power Shutter · Melbourne</div>
          <h1 className="title">Melbourne roller shutter specialists.</h1>
          <p className="lead">Quality work, on time, every time.</p>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap split">
          <div>
            <div className="eyebrow">About ACE</div>
            <h2>More than just roller shutters.</h2>
          </div>
          <div>
            <p className="lead">
              ACE Power Shutter helps Melbourne homes and businesses with roller shutter sales,
              installation, servicing, repairs and motor replacement.
            </p>
            <p className="lead">
              Our promise is simple: quality work, on time, every time. We give clear advice, honest
              quotes and tidy workmanship, and stand behind our work.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split aboutImage">
          <Image
            src="/images/sales.jpg"
            width={800}
            height={550}
            alt="External roller shutters fitted to a Melbourne home"
            sizes="(max-width:760px) 100vw, 50vw"
          />
          <div>
            <div className="eyebrow">Melbourne, Victoria</div>
            <h2>Built around your property and the way you use it.</h2>
            <p className="lead">
              From the first conversation to a measure, clear quote, installation or repair, the
              focus is on understanding what your property needs.
            </p>
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
