import { FaWhatsapp } from 'react-icons/fa';

import { whatsappUrl } from '@/lib/contact';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ACE Power Shutter on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <FaWhatsapp className="whatsapp-icon" aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
