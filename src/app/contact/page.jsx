import { MapPin, Phone, Mail } from 'lucide-react';
import { Breadcrumb, CTASection } from '@/components/site';
import QuoteForm from '@/components/quote-form';
export const metadata = {
  title: 'Contact ACE Power Shutter',
  description:
    'Contact ACE Power Shutter for roller shutter sales, installation, repairs and servicing in Melbourne.',
  alternates: { canonical: '/contact/' },
};
export default function Contact() {
  return (
    <main>
      <section className="pageHero">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'Contact' }]} />
          <div className="eyebrow">Get in touch</div>
          <h1 className="title">Tell us what you need.</h1>
          <p className="lead">
            Call the team or leave your details to start a conversation about roller shutters.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contactGrid">
          <aside>
            <div className="eyebrow">Contact details</div>
            <h2>We’re here to help.</h2>
            <p className="lead">
              <Phone size={15} />　<a href="tel:1300025111">1300 025 111</a>
              <br />
              <Phone size={15} />　<a href="tel:0421700034">0421 700 034</a>
              <br />
              <Mail size={15} />　
              <a href="mailto:info@acepowershutter.com.au">info@acepowershutter.com.au</a>
              <br />
              <MapPin size={15} />
              　Melbourne, Victoria
            </p>
            <p className="notice">
              Service areas: Melbourne CBD, northern, western, eastern and south-eastern suburbs,
              Bayside and Mornington Peninsula.
            </p>
          </aside>
          <div>
            <h2>Request a quote</h2>
            <QuoteForm />
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
