import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappUrl } from '@/lib/contact';

// Fixed bottom bar on phones so calling or messaging is always one tap away.
export default function MobileCallBar() {
  return (
    <nav className="mobileCallBar" aria-label="Quick contact">
      <a className="mobileCallBar-call" href="tel:1300025111">
        <Phone size={18} aria-hidden="true" />
        Call now
      </a>
      <a
        className="mobileCallBar-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp size={20} aria-hidden="true" />
        WhatsApp
      </a>
    </nav>
  );
}
