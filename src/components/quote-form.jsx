'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LEAD_FLAG } from '@/components/lead-tracker';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { services } from '@/lib/site-data';
import { whatsappUrl } from '@/lib/contact';

const endpoint = process.env.NEXT_PUBLIC_QUOTE_API_ENDPOINT;

// Shown instead of the form until an online enquiry endpoint is configured.
function QuickQuote() {
  return (
    <div className="quickQuote">
      <p className="lead">
        Call or WhatsApp us for a free quote. Tell us your suburb and what you need, and we’ll take
        it from there.
      </p>
      <div className="actions">
        <a className="pill blue" href="tel:1300025111">
          <Phone size={15} aria-hidden="true" /> Call 1300 025 111
        </a>
        <a className="pill" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp aria-hidden="true" /> WhatsApp us
        </a>
      </div>
    </div>
  );
}

export default function QuoteForm() {
  if (!endpoint) return <QuickQuote />;
  return <OnlineQuoteForm />;
}

function OnlineQuoteForm() {
  const [status, setStatus] = useState('idle');
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('loading');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      setStatus('success');
      try {
        sessionStorage.setItem(LEAD_FLAG, '1');
      } catch {}
      router.push('/thank-you/');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name <span>*</span>
        <input required name="name" autoComplete="name" />
      </label>
      <label>
        Phone <span>*</span>
        <input required name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Email <span>*</span>
        <input required name="email" type="email" autoComplete="email" />
      </label>
      <label>
        Suburb
        <input name="suburb" autoComplete="address-level2" />
      </label>
      <label>
        Service
        <select name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.short}>
              {service.short}
            </option>
          ))}
        </select>
      </label>
      <label>
        Number of windows or doors
        <input name="openings" type="number" min="1" />
      </label>
      <label className="wide">
        Message
        <textarea name="message" />
      </label>
      <label className="wide check">
        <input required type="checkbox" name="consent" />
        <span>I agree to be contacted about my enquiry.</span>
      </label>
      <div className="wide formSubmit">
        <button className="pill blue" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Request a quote'}
        </button>
        <p className={`notice notice-${status}`} aria-live="polite">
          {status === 'success' && 'Thanks, your enquiry was sent successfully.'}
          {status === 'error' &&
            'We could not send your enquiry. Please try again or call 1300 025 111.'}
          {status === 'unavailable' &&
            'Enquiries cannot yet be submitted online. Please call 1300 025 111 or email info@acepowershutter.com.au.'}
          {status === 'loading' && 'Submitting your enquiry…'}
        </p>
      </div>
    </form>
  );
}
