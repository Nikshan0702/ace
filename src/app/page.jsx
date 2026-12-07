import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Phone } from 'lucide-react';
import { ServiceGallery, CTASection, FAQList } from '@/components/site';
import { faqs, benefits, photos } from '@/lib/site-data';
import QuoteForm from '@/components/quote-form';
import { TrustStrip, RecentJobs } from '@/components/trust';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata({
  absoluteTitle: 'Roller Shutters Melbourne | ACE Power Shutter',
  description:
    'Roller shutter repairs, motor replacement, servicing and installation for Melbourne homes and businesses. Stuck or jammed shutter? Free quotes on 1300 025 111.',
  path: '/',
});
export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          className="heroImage"
          src={photos.hero}
          alt="ACE Power Shutter installation on a Melbourne home"
          fill
          priority
          sizes="100vw"
        />
        <div className="wrap heroContent">
          <div className="eyebrow">Secure. Reliable. Built for you.</div>
          <h1>
            Roller shutters
            <br />
            Melbourne.
          </h1>
          <p>
            Stuck shutter, failed motor or new install? We handle roller shutter repairs, motor
            replacement, servicing and installation for Melbourne homes and businesses. Free
            quotes.
          </p>
          <div className="actions">
            <Link className="pill blue" href="/contact/">
              Request a Free Quote <ArrowUpRight size={15} />
            </Link>
            <a className="pill" href="tel:1300025111">
              <Phone size={15} /> Call 1300 025 111
            </a>
          </div>
          <a className="scrollLink" href="#introduction">
            Scroll to explore ↓
          </a>
        </div>
        <div className="heroNote">
          <span>01 / 06</span>
          <br />
          Architectural comfort
          <br />
          for Melbourne properties
        </div>
      </section>
      <TrustStrip />
      <section className="section" id="introduction">
        <div className="wrap introGrid">
          <div className="introPhoto">
            <Image
              src={photos.home}
              width={1100}
              height={900}
              alt="Modern Australian home with external roller shutters"
              sizes="(max-width:760px) 100vw, 55vw"
            />
            <div className="glassNote">
              <span className="eyebrow">ACE Power Shutter</span>
              <p>
                Quality work,
                <br />
                on time, every time.
              </p>
            </div>
          </div>
          <div className="introCopy">
            <div className="eyebrow">A little more peace of mind</div>
            <h2>
              More than just
              <br />
              roller shutters.
            </h2>
            <p className="lead">
              Practical shutter solutions for comfort, privacy and security, designed around the way
              Melbourne homes and businesses live and work.
            </p>
            <Link className="textlink" href="/about/">
              Discover ACE Power Shutter ↗
            </Link>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <div className="serviceHeading">
            <div>
              <div className="eyebrow">Designed around your needs</div>
              <h2>
                Everything for your
                <br />
                roller shutters.
              </h2>
            </div>
            <p className="lead">
              From selecting and installing a new shutter to maintaining or repairing an existing
              one.
            </p>
          </div>
          <ServiceGallery />
        </div>
      </section>
      <RecentJobs />
      <section className="section benefitsSection">
        <div className="wrap">
          <div className="eyebrow">Made for everyday living</div>
          <h2>
            More comfort and security,
            <br />
            all year.
          </h2>
          <div className="benefits">
            {benefits.map((a, i) => (
              <article className="benefit" key={a}>
                <span>0{i + 1}</span>
                <h3>{a}</h3>
                <p>
                  {
                    [
                      'A considered layer of security for your property.',
                      'Help manage heat and light entering your space.',
                      'Reduce outside noise for a more comfortable interior.',
                      'A practical barrier during unsettled weather.',
                      'Create a darker, more private environment.',
                      'Convenient operation options for everyday use.',
                    ][i]
                  }
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section showcase">
        <div className="wrap">
          <div className="eyebrow">For every kind of property</div>
          <h2>At home. At work.</h2>
          <div className="showcaseGrid">
            <Link href="/services/roller-shutters-for-sale/" className="showcaseCard homeShow">
              <Image
                src={photos.home}
                alt="Modern home exterior and roller shutters"
                fill
                sizes="(max-width:760px) 100vw, 60vw"
              />
              <div>
                <span className="eyebrow">01 · Residential</span>
                <h3>Comfort starts at home.</h3>
                <span>Explore residential shutters ↗</span>
              </div>
            </Link>
            <Link
              href="/services/commercial-roller-shutters/"
              className="showcaseCard commercialShow"
            >
              <Image
                src={photos.commercial}
                alt="Commercial roller shutters at a Melbourne business"
                fill
                sizes="(max-width:760px) 100vw, 40vw"
              />
              <div>
                <span className="eyebrow">02 · Commercial</span>
                <h3>Secure your workplace.</h3>
                <span>Commercial shutters ↗</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <div className="eyebrow">A clear process</div>
          <h2>From first call to finished work.</h2>
          <div className="steps">
            {[
              'Call or request a quote',
              'Measure and advice',
              'Clear quote',
              'Install or repair',
            ].map((x, i) => (
              <article className="step" key={x}>
                <b>0{i + 1}</b>
                <h3>{x}</h3>
                <p>
                  {
                    [
                      'Tell us what you need and where you are.',
                      'We discuss your opening and suitable options.',
                      'Understand the proposed work before proceeding.',
                      'The agreed work is completed at your property.',
                    ][i]
                  }
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="brandStatement">
        <Image
          src={photos.install}
          alt="Roller shutter installation on a contemporary property"
          fill
          sizes="100vw"
        />
        <div className="wrap">
          <div className="eyebrow">The ACE standard</div>
          <h2>
            Quality work.
            <br />
            On time.
            <br />
            Every time.
          </h2>
        </div>
      </section>
      <section className="section">
        <div className="wrap faqPreview">
          <div>
            <div className="eyebrow">Good to know</div>
            <h2>Questions, answered.</h2>
            <Link className="textlink" href="/faq/">
              Read all FAQs ↗
            </Link>
          </div>
          <FAQList items={faqs} limit={3} />
        </div>
      </section>
      <section className="section contactHome">
        <div className="wrap contactGrid">
          <div>
            <div className="eyebrow">Talk to the team</div>
            <h2>
              Let’s talk about
              <br />
              your shutters.
            </h2>
            <p className="lead">
              Call <a href="tel:1300025111">1300 025 111</a> or email{' '}
              <a href="mailto:info@acepowershutter.com.au">info@acepowershutter.com.au</a>.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>
      <CTASection />
    </main>
  );
}
