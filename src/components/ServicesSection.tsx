import { Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Settings, Armchair, Laptop } from "lucide-react";
import ServiceCard from "./ServiceCard";

import eletricaImg from "@/assets/services/eletrica.jpg";
import hidraulicaImg from "@/assets/services/hidraulica.jpg";
import pinturaImg from "@/assets/services/pintura.jpg";
import maridoAluguelImg from "@/assets/services/marido-aluguel.jpg";
import informaticaImg from "@/assets/services/informatica.jpg";
import cftvImg from "@/assets/services/cftv.jpg";
import assistenciaTecnicaImg from "@/assets/services/assistencia-tecnica.jpg";
import montagemMoveisImg from "@/assets/services/montagem-moveis.jpg";
import assistenciaPremiumImg from "@/assets/services/assistencia-premium.jpg";

const ServicesSection = () => {
  const services = [
    {
      title: "Elétrica Profissional",
      description: "Instalações completas, troca de disjuntores, iluminação, quadros elétricos e laudos.",
      icon: Zap,
      href: "/eletrica",
      image: eletricaImg,
      items: ["Instalações completas", "Troca de disjuntores", "Iluminação interna e externa", "Quadros elétricos"],
    },
    {
      title: "Hidráulica & Reparos",
      description: "Vazamentos, instalação de louças e metais, chuveiros, pias e reparos emergenciais.",
      icon: Droplets,
      href: "/hidraulica",
      image: hidraulicaImg,
      items: ["Vazamentos", "Instalação de louças", "Chuveiros e torneiras", "Reparos emergenciais"],
    },
    {
      title: "Pintura Residencial",
      description: "Acabamento de alto padrão, pintura decorativa, pós-obra e ambientes internos/externos.",
      icon: PaintBucket,
      href: "/pintura",
      image: pinturaImg,
      items: ["Acabamento premium", "Pintura decorativa", "Pintura pós-obra", "Ambientes internos e externos"],
    },
    {
      title: "Marido de Aluguel",
      description: "Montagem de móveis, fixação de TVs e prateleiras, pequenos consertos e soluções rápidas.",
      icon: Wrench,
      href: "/marido-de-aluguel",
      image: maridoAluguelImg,
      items: ["Montagem de móveis", "Fixação de TVs e quadros", "Pequenos consertos", "Soluções rápidas"],
    },
    {
      title: "TI & Informática",
      description: "Formatação, upgrades, manutenção de computadores, redes Wi-Fi e suporte técnico.",
      icon: Monitor,
      href: "/informatica",
      image: informaticaImg,
      items: ["Formatação e otimização", "Upgrades (RAM, SSD)", "Redes Wi-Fi", "Suporte remoto e presencial"],
    },
    {
      title: "CFTV & Segurança",
      description: "Instalação de câmeras, DVR/NVR, monitoramento via smartphone e projetos completos.",
      icon: Camera,
      href: "/cftv",
      image: cftvImg,
      items: ["Câmeras de segurança", "DVR/NVR e acesso remoto", "Alarmes", "Fechaduras digitais"],
    },
    {
      title: "Assistência Técnica",
      description: "Conserto de eletrodomésticos, eletrônicos, linha branca, linha marrom e ferramentas.",
      icon: Settings,
      href: "/assistencia-tecnica",
      image: assistenciaTecnicaImg,
      items: ["Linha branca (geladeira, máquina de lavar)", "Linha marrom (TV, som)", "Eletrônicos", "Ferramentas"],
    },
    {
      title: "Montagem de Móveis",
      description: "Montagem e desmontagem de móveis de todas as lojas. Guarda-roupas, camas, estantes e planejados.",
      icon: Armchair,
      href: "/montagem-moveis",
      image: montagemMoveisImg,
      items: ["Guarda-roupas e armários", "Camas e beliches", "Móveis planejados", "Desmontagem para mudança"],
    },
    {
      title: "🔥 Assistência Premium",
      description: "Reparo avançado em placa para MacBook, iPhone e placas de vídeo. Microsolda profissional.",
      icon: Laptop,
      href: "/assistencia-premium",
      image: assistenciaPremiumImg,
      items: ["MacBook (placa lógica)", "iPhone (microsolda)", "Placa de vídeo (reballing)", "Coleta em domicílio"],
    },
  ];

  return (
    <section id="servicos" className="py-10 md:py-16 bg-muted/50 scroll-mt-20">
      <div className="container">
        <div className="text-center mb-6 md:mb-10">
          <span className="inline-block bg-secondary/20 text-primary px-3 py-1 rounded-full text-xs md:text-sm font-semibold mb-2">
            Nossos Serviços
          </span>
          <h2 className="font-display text-xl md:text-3xl font-bold text-foreground mb-2">
            Tudo em Um Só Lugar
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            Residencial, comercial e corporativo — equipes qualificadas em diversas áreas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {services.map((service) => (
            <ServiceCard key={service.href} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
