import { useEffect, useState } from "react";
import { Zap, Wrench, Shield, BadgeDollarSign, Clock, Star } from "lucide-react";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import HeroLocationConfirm from "./HeroLocationConfirm";
import { isHojeAvailableBrasilia } from "@/lib/urgencyWindow";
const Hero = () => {
  const [hojeOn, setHojeOn] = useState(false);
  useEffect(() => {
    setHojeOn(isHojeAvailableBrasilia());
    const t = setInterval(() => setHojeOn(isHojeAvailableBrasilia()), 60_000);
    return () => clearInterval(t);
  }, []);
  return <section className="relative bg-hero overflow-hidden hero-reveal">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container relative py-5 md:py-20 lg:py-28">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-3 py-1 md:px-4 md:py-2 mb-2 md:mb-6 animate-fade-in">
            {hojeOn ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                </span>
                <span className="text-xs md:text-sm font-medium text-primary-foreground">
                  Atendendo agora • Resposta em ~3 min
                </span>
              </>
            ) : (
              <>
                <Zap className="h-3.5 w-3.5 md:h-4 md:w-4 text-secondary" />
                <span className="text-xs md:text-sm font-medium text-primary-foreground">
                  Atendimento rápido • Profissionais verificados
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display text-[26px] md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-2 md:mb-6 animate-fade-in leading-tight" style={{
          animationDelay: "0.1s"
        }}>
            Mestre dos Serviços
            <span className="block text-secondary mt-0.5 md:mt-2 text-xl md:text-5xl lg:text-6xl">Solução Completa para Você</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[13px] md:text-xl text-primary-foreground/80 mb-3 md:mb-8 max-w-2xl mx-auto animate-fade-in leading-snug" style={{
          animationDelay: "0.2s"
        }}>
            Do <strong className="text-secondary">reparo rápido</strong> ao <strong className="text-secondary">projeto completo</strong>.{" "}
            <span className="hidden md:inline">
              Elétrica, hidráulica, pintura, TI, CFTV e assistência técnica.{" "}
            </span>
            <strong className="text-secondary">Residências, empresas e condomínios</strong>.
          </p>

          {/* Features — no mobile ficam abaixo do CTA para manter o botão na 1ª dobra */}
          <div className="hidden md:flex flex-wrap justify-center gap-2 md:gap-4 mb-5 md:mb-10 animate-fade-in" style={{
          animationDelay: "0.3s"
        }}>
            <div className="flex items-center gap-1.5 md:gap-2 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5 md:px-4 md:py-2">
              <Wrench className="h-3.5 w-3.5 md:h-5 md:w-5 text-secondary" />
              <span className="text-[11px] md:text-sm text-primary-foreground">Profissionais Qualificados</span>
            </div>
            <div className="flex items-center gap-1.5 md:gap-2 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5 md:px-4 md:py-2">
              <Shield className="h-3.5 w-3.5 md:h-5 md:w-5 text-secondary" />
              <span className="text-[11px] md:text-sm text-primary-foreground">Garantia no Serviço</span>
            </div>
            <div className="flex items-center gap-1.5 md:gap-2 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5 md:px-4 md:py-2">
              <Zap className="h-3.5 w-3.5 md:h-5 md:w-5 text-secondary" />
              <span className="text-[11px] md:text-sm text-primary-foreground">Atendimento Rápido</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center animate-fade-in" style={{
          animationDelay: "0.4s"
        }}>
            <WhatsAppCTAButton
              label="Agendar via WhatsApp"
              variant="hero"
              size="xl"
              className="w-full sm:w-auto"
              noticeClassName="text-primary-foreground/70"
            />
          </div>

          {/* Features (mobile) — abaixo do CTA principal */}
          <div className="flex md:hidden flex-wrap justify-center gap-2 mt-4">
            <div className="flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5">
              <Wrench className="h-3.5 w-3.5 text-secondary" />
              <span className="text-[11px] text-primary-foreground">Profissionais Qualificados</span>
            </div>
            <div className="flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5">
              <Shield className="h-3.5 w-3.5 text-secondary" />
              <span className="text-[11px] text-primary-foreground">Garantia no Serviço</span>
            </div>
            <div className="flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5">
              <Zap className="h-3.5 w-3.5 text-secondary" />
              <span className="text-[11px] text-primary-foreground">Atendimento Rápido</span>
            </div>
          </div>

          {/* Confirmação inline da localização (GPS aceito ou aproximada por IP) */}
          <div className="mt-1 flex justify-center animate-fade-in" style={{ animationDelay: "0.41s" }}>
            <HeroLocationConfirm />
          </div>

          {/* Prova social — micro-linha logo abaixo do botão */}
          <div
            className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs md:text-sm text-primary-foreground/80 animate-fade-in"
            style={{ animationDelay: "0.42s" }}
            aria-label="Prova social"
          >
            <span className="inline-flex items-center gap-1 font-semibold">
              <span className="text-secondary">+500</span> atendimentos
            </span>
            <span className="opacity-50">•</span>
            <span className="inline-flex items-center gap-1 font-semibold">
              <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
              <span className="text-secondary">4.9</span>
              <span className="text-primary-foreground/70">/5 avaliações</span>
            </span>
            <span className="opacity-50 hidden sm:inline">•</span>
            <span className="hidden sm:inline">Profissionais verificados</span>
          </div>

          {/* Destaque de preço — substitui o segundo botão */}
          <div
            className="mt-4 md:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 animate-fade-in"
            style={{ animationDelay: "0.45s" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 text-sm md:text-base font-semibold text-secondary">
              <BadgeDollarSign className="h-4 w-4 md:h-5 md:w-5" />
              Serviços a partir de R$ 99,99
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs md:text-sm text-primary-foreground/70">
              <Clock className="h-3.5 w-3.5 md:h-4 md:w-4" />
              até 30 minutos de serviço
            </span>
          </div>

          {/* Trust Indicators */}
          <div
            className="mt-6 md:mt-12 pt-5 md:pt-8 border-t border-primary-foreground/10 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <p className="text-primary-foreground/70 text-sm md:text-base font-medium mb-1">
              Atendimento presencial em <strong className="text-secondary">todo o Brasil</strong> 🇧🇷
            </p>
            <p className="text-primary-foreground/50 text-xs md:text-sm mb-4">
              <span className="md:hidden">
                Sede em Curitiba • técnicos parceiros de norte a sul, com suporte remoto de TI.
              </span>
              <span className="hidden md:inline">
                Sede em Curitiba e Região Metropolitana, com rede de técnicos parceiros
                em todos os estados e suporte remoto de TI, informática e consultoria
                técnica para qualquer cidade do país.
              </span>
            </p>

            {/* Cidades — grade compacta e alinhada */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 max-w-2xl mx-auto">
              {[
                "Curitiba",
                "São José dos Pinhais",
                "Pinhais",
                "Colombo",
                "Araucária",
                "Campo Largo",
              ].map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center justify-center gap-1 bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors rounded-lg px-2 py-1.5 text-[11px] md:text-xs text-primary-foreground/85 text-center leading-tight"
                >
                  📍 {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;