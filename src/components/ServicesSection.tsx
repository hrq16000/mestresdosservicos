import { Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Settings } from "lucide-react";
import ServiceCard from "./ServiceCard";

const ServicesSection = () => {
  const services = [
    {
      title: "Elétrica Profissional",
      description: "Instalações completas, troca de disjuntores, iluminação, quadros elétricos e laudos.",
      icon: Zap,
      href: "/eletrica",
      items: ["Instalações completas", "Troca de disjuntores", "Iluminação interna e externa", "Quadros elétricos"],
    },
    {
      title: "Hidráulica & Reparos",
      description: "Vazamentos, instalação de louças e metais, chuveiros, pias e reparos emergenciais.",
      icon: Droplets,
      href: "/hidraulica",
      items: ["Vazamentos", "Instalação de louças", "Chuveiros e torneiras", "Reparos emergenciais"],
    },
    {
      title: "Pintura Residencial",
      description: "Acabamento de alto padrão, pintura decorativa, pós-obra e ambientes internos/externos.",
      icon: PaintBucket,
      href: "/pintura",
      items: ["Acabamento premium", "Pintura decorativa", "Pintura pós-obra", "Ambientes internos e externos"],
    },
    {
      title: "Marido de Aluguel",
      description: "Montagem de móveis, fixação de TVs e prateleiras, pequenos consertos e soluções rápidas.",
      icon: Wrench,
      href: "/marido-de-aluguel",
      items: ["Montagem de móveis", "Fixação de TVs e quadros", "Pequenos consertos", "Soluções rápidas"],
    },
    {
      title: "TI & Informática",
      description: "Formatação, upgrades, manutenção de computadores, redes Wi-Fi e suporte técnico.",
      icon: Monitor,
      href: "/informatica",
      items: ["Formatação e otimização", "Upgrades (RAM, SSD)", "Redes Wi-Fi", "Suporte remoto e presencial"],
    },
    {
      title: "CFTV & Segurança",
      description: "Instalação de câmeras, DVR/NVR, monitoramento via smartphone e projetos completos.",
      icon: Camera,
      href: "/cftv",
      items: ["Câmeras de segurança", "DVR/NVR e acesso remoto", "Alarmes", "Fechaduras digitais"],
    },
    {
      title: "Assistência Técnica",
      description: "Conserto de eletrodomésticos, eletrônicos, linha branca, linha marrom e ferramentas.",
      icon: Settings,
      href: "/assistencia-tecnica",
      items: ["Linha branca (geladeira, máquina de lavar)", "Linha marrom (TV, som)", "Eletrônicos", "Ferramentas"],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="inline-block bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Nossos Serviços
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tudo em Um Só Lugar
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Especialistas em serviços residenciais, comerciais e corporativos, 
            com equipes qualificadas em diversas áreas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.href} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
