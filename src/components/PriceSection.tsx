import { useState } from "react";
import { MessageCircle, Check, Clock } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import WhatsAppQuizDialog from "./LazyWhatsAppQuizDialog";

const PriceSection = () => {
  const [waOpen, setWaOpen] = useState(false);
  const benefits = [
    "Diagnóstico inicial incluso",
    "Profissional qualificado",
    "Ferramentas inclusas",
    "Garantia no serviço",
    "Atendimento imediato",
    "Sem taxa de deslocamento*",
  ];

  return (
    <section className="py-10 md:py-16 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-sm font-semibold text-secondary mb-6">
            <Clock className="h-4 w-4" />
            Atendimento Rápido
          </span>
          
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Serviços a partir de
          </h2>
          
          <div className="mb-6">
            <span className="font-display text-6xl md:text-8xl font-bold text-secondary">
              R$ 99<span className="text-3xl md:text-4xl">,99</span>
            </span>
            <p className="text-primary-foreground/80 text-lg mt-2">
              até 20 minutos de serviço
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="card-lift flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-3 py-2"
              >
                <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="text-sm text-primary-foreground">{benefit}</span>
              </div>
            ))}
          </div>

          <Button variant="hero" size="xl" className="cta-shine gap-2" onClick={() => setWaOpen(true)}>
            <MessageCircle className="h-5 w-5" />
            Agendar Serviço Agora
          </Button>
          <p className="text-primary-foreground/60 text-xs mt-3">
            Ao prosseguir você aceita os{" "}
            <Link to="/termos-orcamento-pre-aprovado" className="underline">
              Termos e Condições
            </Link>.
          </p>

          <p className="text-primary-foreground/50 text-xs mt-6">
            *Taxa de deslocamento pode variar conforme a região. Consulte condições.
          </p>
          <p className="text-primary-foreground/75 text-xs mt-2">
            <Link to="/termos-orcamento-pre-aprovado" className="underline hover:text-primary-foreground/60 transition-colors">
              *Consulte os termos de orçamento pré-aprovado
            </Link>
          </p>
        </div>
      </div>
      <WhatsAppQuizDialog open={waOpen} onOpenChange={setWaOpen} />
    </section>
  );
};

export default PriceSection;
