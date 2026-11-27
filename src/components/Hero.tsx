import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Zap, Wrench, Shield, Clock, Star, MapPin } from "lucide-react";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import HeroLocationConfirm from "./HeroLocationConfirm";
import { isHojeAvailableBrasilia } from "@/lib/urgencyWindow";

const cities = ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"];
const Hero = () => {
  const [hojeOn, setHojeOn] = useState(false);
  useEffect(() => {
    setHojeOn(isHojeAvailableBrasilia());
    const t = setInterval(() => setHojeOn(isHojeAvailableBrasilia()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-hero text-primary-foreground" data-premium-home-hero>
      <div className="container relative py-7 md:py-12 lg:py-14">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-semibold md:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
              {hojeOn ? "Atendendo agora • Resposta em ~3 min" : "Atendimento rápido • Profissionais verificados"}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4.6vw,4.25rem)] font-bold leading-[1.08] tracking-tight">
              Mestre dos Serviços
              <span className="mt-1 block text-secondary text-[clamp(1.5rem,3.1vw,3rem)] leading-tight">Solução Completa para Você</span>
            </h1>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-primary-foreground/90 md:text-lg">
              Do <strong>reparo rápido</strong> ao <strong>projeto completo</strong>. Elétrica, hidráulica, pintura, TI, CFTV e assistência técnica. <strong>Residências, empresas e condomínios.</strong>
            </p>
            <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <WhatsAppCTAButton
                label="Agendar via WhatsApp"
                variant="hero"
                size="xl"
                className="w-full sm:w-auto"
                containerClassName="w-full sm:w-auto"
                noticeClassName="text-primary-foreground/80"
              />
              <a href="#home-servicos-rapidos" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
                Escolher um serviço <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="mt-6 grid gap-2 text-sm text-primary-foreground/90 sm:grid-cols-2">
              {[{ icon: Wrench, label: "Profissionais Qualificados" }, { icon: Shield, label: "Garantia no Serviço" }, { icon: Zap, label: "Atendimento Rápido" }].map(({icon: Icon,label}) => (
                <li key={label} className="flex items-center gap-2"><Icon className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />{label}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-primary-foreground/80" aria-label="Prova social">
              <span><strong className="text-secondary">+500</strong> atendimentos</span>
              <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-secondary text-secondary" aria-hidden="true" /> <strong className="text-secondary">4.9</strong>/5 avaliações</span>
              <span>Profissionais verificados</span>
            </div>
          </div>

          <aside className="min-w-0 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/[.06] p-5 md:p-7" aria-label="Preço e área de atendimento">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary-foreground/80">Atendimento e região</p>
            <div className="mt-4 border-y border-primary-foreground/15 py-4">
              <p className="text-sm font-medium text-primary-foreground/90">Serviços a partir de</p>
              <p className="mt-1 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-none text-secondary">R$ 99,99</p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-primary-foreground/90"><Clock className="h-4 w-4 text-secondary" aria-hidden="true" /> até 30 minutos de serviço</p>
            </div>
            <div className="mt-3 min-h-12">
              <HeroLocationConfirm />
            </div>
            <a href="#cidades" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">
              Ver cidades e bairros <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>
        </div>

        <div className="mt-7 border-t border-primary-foreground/15 pt-5 md:mt-9 md:flex md:items-start md:justify-between md:gap-8">
          <div className="max-w-[58ch]">
            <p className="font-semibold text-primary-foreground">Atendimento presencial em <strong className="text-secondary">todo o Brasil</strong></p>
            <p className="mt-1 text-sm leading-relaxed text-primary-foreground/80">Sede em Curitiba e Região Metropolitana, com rede de técnicos parceiros em todos os estados e suporte remoto de TI, informática e consultoria técnica para qualquer cidade do país.</p>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-primary-foreground/85 md:mt-0 md:grid-cols-3">
            {cities.map(city => <li key={city} className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" aria-hidden="true" />{city}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
