import { faqs } from '@/lib/site-data';
import { Breadcrumb, CTASection, FAQList } from '@/components/site';
import Image from 'next/image';
export const metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about ACE Power Shutter services and Melbourne service areas.',
  alternates: { canonical: '/faq/' },
};
export default function FAQ() {
  return (
    <main>
      <section className="pageHero faqHero">
        <Image
          className="faqHeroImage"
          src="/images/ace-header.png"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="wrap faqHeroContent">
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
