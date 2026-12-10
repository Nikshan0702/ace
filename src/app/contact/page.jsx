import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Breadcrumb } from '@/components/site';
import { whatsappUrl } from '@/lib/contact';

export const metadata = {
  title: 'Contact ACE Power Shutter',
  description:
    'Contact ACE Power Shutter for roller shutter sales, installation, repairs and servicing in Melbourne.',
  alternates: { canonical: '/contact/' },
};

const contactMethods = [
  {
    label: 'Call our team',
    value: '1300 025 111',
    href: 'tel:1300025111',
    icon: Phone,
  },
  {
    label: 'Mobile',
    value: '0421 700 034',
    href: 'tel:0421700034',
    icon: Phone,
  },
  {
    label: 'Email',
    value: 'info@acepowershutter.com.au',
    href: 'mailto:info@acepowershutter.com.au',
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <main className="contactPage">
      <section className="contactLanding">
        <div className="wrap">
          <Breadcrumb items={[{ name: 'Contact' }]} />
          <div className="contactLayout">
            <div className="contactIntro">
              <div className="eyebrow">Contact · Melbourne</div>
              <h1>
                Let’s talk <span>shutters.</span>
              </h1>
              <p>Call, message or send an enquiry. We’re ready to help with your shutters.</p>
              <div className="contactIntroRule">
                <span>ACE / 01</span>
                <span>Here when you need us</span>
              </div>
            </div>
            <div className="contactDetails">
              {contactMethods.map(({ label, value, href, icon: Icon }) => (
                <a className="contactRow" href={href} key={label}>
                  <Icon aria-hidden="true" size={19} />
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                  <ArrowUpRight className="contactRowArrow" size={17} aria-hidden="true" />
                </a>
              ))}
              <a
                className="contactRow"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" size={20} />
                <span>
                  <small>WhatsApp</small>
                  <strong>Message ACE Power Shutter</strong>
                </span>
                <ArrowUpRight className="contactRowArrow" size={17} aria-hidden="true" />
              </a>
              <div className="contactRow contactLocation">
                <MapPin aria-hidden="true" size={19} />
                <span>
                  <small>Service location</small>
                  <strong>Melbourne, Victoria</strong>
                  <em>Serving homes and businesses across greater Melbourne.</em>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
