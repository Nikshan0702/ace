import Link from 'next/link';
import { Phone } from 'lucide-react';
import LeadTracker from '@/components/lead-tracker';

export const metadata = {
  title: 'Thanks for your enquiry',
  description: 'Your roller shutter quote request has been received.',
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <main>
      <LeadTracker />
      <section className="pageHero">
        <div className="wrap">
          <div className="eyebrow">Enquiry received</div>
          <h1 className="title">Thanks, we’ve got your request.</h1>
          <p className="lead">
            The ACE Power Shutter team will be in touch shortly to talk about your shutters. If it’s
            urgent, give us a call.
          </p>
          <div className="actions">
            <a className="pill blue" href="tel:1300025111">
              <Phone size={15} /> Call 1300 025 111
            </a>
            <Link className="pill" href="/services/">
              Browse our services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
