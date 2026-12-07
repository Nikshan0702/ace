import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Phone } from 'lucide-react';
import { photos, services } from '@/lib/site-data';
import MobileNav from './mobile-nav';

export function SiteHeader() {
  return (
    <header className="header">
      <Link href="/" className="brand" aria-label="ACE Power Shutter home">
        <Image className="brandLogo" src="/images/logo.png" alt="" width={52} height={52} priority />
        <span className="brandText">
          ACE POWER SHUTTER
          <span>SECURE. RELIABLE. BUILT FOR YOU.</span>
        </span>
      </Link>
      <nav className="nav" aria-label="Main navigation">
        <Link href="/services/">Services</Link>
        <Link href="/about/">About</Link>
        <Link href="/faq/">FAQ</Link>
        <Link href="/contact/">Contact</Link>
      </nav>
      <div className="headerActions">
        <a className="headerPhone" href="tel:1300025111">
          <Phone size={16} aria-hidden="true" />
          <span>1300 025 111</span>
        </a>
        <Link className="pill blue headerQuote" href="/contact/">
          Free quote <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <MobileNav />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footerCols">
          <div className="footerBrand">
            <Link href="/" className="brand" aria-label="ACE Power Shutter home">
              <Image className="brandLogo" src="/images/logo.png" alt="" width={52} height={52} />
              <span className="brandText">
                ACE POWER SHUTTER
                <span>SECURE. RELIABLE. BUILT FOR YOU.</span>
              </span>
            </Link>
            <p>Quality work, on time, every time.</p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`}>{service.short}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              <li>
                <Link href="/about/">About ACE</Link>
              </li>
              <li>
                <Link href="/faq/">FAQs</Link>
              </li>
              <li>
                <Link href="/contact/">Contact</Link>
              </li>
            </ul>
            <h2 className="footerContactTitle">Get in touch</h2>
            <ul>
              <li>
                <a href="tel:1300025111">1300 025 111</a>
              </li>
              <li>
                <a href="tel:0421700034">0421 700 034</a>
              </li>
              <li>
                <a href="mailto:info@acepowershutter.com.au">info@acepowershutter.com.au</a>
              </li>
              <li>Melbourne, Victoria</li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} ACE Power Shutter · Melbourne, Victoria
        </div>
      </div>
    </footer>
  );
}

export function ServiceCard({ service, index = 0, priority = false }) {
  return (
    <Link className={`serviceCard card-${index + 1}`} href={`/services/${service.slug}/`}>
      <Image
        src={photos[service.image]}
        alt={`${service.short} for Melbourne homes and businesses`}
        fill
        sizes="(max-width: 760px) 100vw, 58vw"
        priority={priority}
      />
      <div className="serviceCardContent">
        <span className="serviceCategory">ACE / {String(index + 1).padStart(2, '0')}</span>
        <h3>{service.short}</h3>
        <span className="serviceArrow" aria-label={`Explore ${service.short}`}>
          <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

// priorityCount preloads the first cards; use it only where the gallery is above the fold.
export function ServiceGallery({ items = services, priorityCount = 0 }) {
  return (
    <div className="serviceGrid">
      {items.map((service, index) => (
        <ServiceCard
          key={service.slug}
          service={service}
          index={index}
          priority={index < priorityCount}
        />
      ))}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="banner">
      <div className="wrap bannerInner">
        <div>
          <div className="eyebrow">Start a conversation</div>
          <h2>Let’s talk shutters.</h2>
          <p>Call or request a quote for your Melbourne property.</p>
        </div>
        <div className="actions">
          <Link className="pill blue" href="/contact/">
            Request a free quote <ArrowUpRight size={15} />
          </Link>
          <a className="pill" href="tel:1300025111">
            <Phone size={15} /> 1300 025 111
          </a>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumb({ items = [] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((item, index) => (
        <span key={`${item.name}-${index}`}>
          <span aria-hidden="true"> / </span>
          {item.href ? <Link href={item.href}>{item.name}</Link> : item.name}
        </span>
      ))}
    </nav>
  );
}

export function FAQList({ items, limit }) {
  const visibleItems = limit ? items.slice(0, limit) : items;
  return (
    <div className="faqList">
      {visibleItems.map(([question, answer]) => (
        <details className="faqItem" key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
