import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "919332323813"; // Replace with actual WhatsApp number
    const message = "Hi! I'd like to inquire about your automotive detailing services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover-lift transition-all duration-300 group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} className="transition-transform group-hover:scale-110" />
    </button>
  );
};

export default WhatsAppButton;