import { MessageCircle, Phone, ArrowRight, Zap, Wrench, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
const Hero = () => {
  return <section className="relative bg-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container relative py-16 md:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <Zap className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-primary-foreground">
              Serviços a partir de R$ 99,99
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in" style={{
          animationDelay: "0.1s"
        }}>
            Mestre dos Serviços
            <span className="block text-secondary mt-2">Solução Completa para Você</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in" style={{
          animationDelay: "0.2s"
        }}>
            Do <strong className="text-secondary">reparo rápido</strong> ao <strong className="text-secondary">projeto completo</strong>. 
            Assistência técnica de linha branca, marrom, eletrônicos e ferramentas. 
            Elétrica, hidráulica, pintura, TI e segurança. <strong className="text-secondary">Para residências, empresas e condomínios</strong>.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in" style={{
          animationDelay: "0.3s"
        }}>
            <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-4 py-2">
              <Wrench className="h-5 w-5 text-secondary" />
              <span className="text-sm text-primary-foreground">Profissionais Qualificados</span>
            </div>
            <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-4 py-2">
              <Shield className="h-5 w-5 text-secondary" />
              <span className="text-sm text-primary-foreground">Garantia no Serviço</span>
            </div>
            <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-4 py-2">
              <Zap className="h-5 w-5 text-secondary" />
              <span className="text-sm text-primary-foreground">Atendimento Rápido</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{
          animationDelay: "0.4s"
        }}>
            <a href="https://wa.me/5541997452053?text=Olá! Gostaria de um orçamento." target="_blank" rel="noopener noreferrer">
              <Button variant="hero" size="xl" className="w-full sm:w-auto gap-2">
                <MessageCircle className="h-5 w-5" />
                Chamar no WhatsApp
                <ArrowRight className="h-5 w-5" />
              </Button>
            </a>
            <a href="tel:+5541997452053">
              <Button variant="outline" size="xl" className="w-full sm:w-auto gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Phone className="h-5 w-5" />
                (41) 9 9745-2053
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/10 animate-fade-in" style={{
          animationDelay: "0.5s"
        }}>
            <p className="text-primary-foreground/60 text-sm mb-4">Atendemos toda Curitiba e Região Metropolitana</p>
            <div className="flex flex-wrap justify-center gap-6 text-primary-foreground/70 text-sm">
              <span>📍 Curitiba</span>
              <span>📍 São José dos Pinhais</span>
              <span>📍 Pinhais</span>
              <span>📍 Colombo</span>
              <span>📍 Araucária</span>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;