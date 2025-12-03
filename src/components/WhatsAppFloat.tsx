import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => {
  return (
    <a
      href="https://wa.me/5541997452053?text=Olá! Gostaria de um orçamento."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-primary-foreground px-5 py-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all hover:scale-110 animate-pulse-glow"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden sm:inline font-semibold">WhatsApp</span>
    </a>
  );
};

export default WhatsAppFloat;
