'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="mobileNav">
      <Link className="pill blue mobileQuote" href="/contact/" onClick={() => setOpen(false)}>
        Free quote
      </Link>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      {open && (
        <nav className="mobilePanel" id="mobile-navigation" aria-label="Mobile navigation">
          <Link onClick={() => setOpen(false)} href="/services/">
            Services
          </Link>
          <Link onClick={() => setOpen(false)} href="/about/">
            About
          </Link>
          <Link onClick={() => setOpen(false)} href="/faq/">
            FAQ
          </Link>
          <Link onClick={() => setOpen(false)} href="/contact/">
            Contact
          </Link>
          <a href="tel:1300025111">Call 1300 025 111</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </nav>
      )}
    </div>
  );
}
