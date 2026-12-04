import { FaWhatsapp } from 'react-icons/fa';

const whatsappMessage =
  'Hi ACE Power Shutter! I would like to enquire about your roller shutter services. Could you please assist me?';
const whatsappUrl = `https://wa.me/61421700034?text=${encodeURIComponent(whatsappMessage)}`;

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
