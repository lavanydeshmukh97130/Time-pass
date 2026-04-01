const WHATSAPP_NUMBER = "9713062673";
const DEFAULT_MESSAGE = "Hello, I want details about Shivay Residency and a site visit.";

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="One-click WhatsApp Inquiry"
    >
      WhatsApp Inquiry
    </a>
  );
}
