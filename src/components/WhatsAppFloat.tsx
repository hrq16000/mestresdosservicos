import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppQuizDialog from "./WhatsAppQuizDialog";

const WhatsAppFloat = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-primary-foreground px-5 py-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all hover:scale-110 animate-pulse-glow"
        aria-label="Abrir atendimento WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden sm:inline font-semibold">WhatsApp</span>
      </button>
      <WhatsAppQuizDialog open={open} onOpenChange={setOpen} />
    </>
  );
};

export default WhatsAppFloat;
