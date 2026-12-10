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
    >
      <FaWhatsapp aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
