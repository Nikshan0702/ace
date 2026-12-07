'use client';

import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';

const whatsappMessage =
  'Hi ACE Power Shutter! I would like to enquire about your roller shutter services. Could you please assist me?';
const whatsappUrl = `https://wa.me/61421700034?text=${encodeURIComponent(whatsappMessage)}`;

export default function ContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const contactRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handleOutsideClick(event) {
      if (!contactRef.current?.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleOutsideClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleOutsideClick);
    };
  }, []);

  return (
    <div className="contact-float" ref={contactRef}>
      {isOpen && (
        <div
          className="contact-options"
          id="contact-options"
          role="menu"
          aria-label="Contact ACE Power Shutter"
        >
          <a
            className="contact-option contact-option-whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setIsOpen(false)}
          >
            <MessageCircle aria-hidden="true" size={19} />
            <span>WhatsApp</span>
          </a>
          <a
            className="contact-option contact-option-call"
            href="tel:0421700034"
            role="menuitem"
            onClick={() => setIsOpen(false)}
          >
            <Phone aria-hidden="true" size={19} />
            <span>Call 0421 700 034</span>
          </a>
        </div>
      )}
      <button
        className="contact-trigger"
        type="button"
        aria-label={isOpen ? 'Close contact options' : 'Show contact options'}
        aria-expanded={isOpen}
        aria-controls="contact-options"
        aria-haspopup="menu"
        ref={triggerRef}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
        <span>Contact</span>
      </button>
    </div>
  );
}
