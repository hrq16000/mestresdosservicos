// Estrutura "macro x subcategorias" usada no Header (barra superior + sub-bar).
import type { LucideIcon } from "lucide-react";
import {
  Wrench, Zap, Droplets, Hammer, PaintBucket, Layers, Settings2,
  Sofa, Wind, KeyRound, PhoneCall, ShieldCheck, Camera, Bell, Lock, Cable,
  Cpu, Laptop, Tv, Sparkles, Thermometer,
  MapPin, Building2, Map,
  Newspaper, FileText, DollarSign, Mail, Users,
  Briefcase, Home,
} from "lucide-react";

export interface SubItem {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

export interface MacroCategory {
  key: string;
  label: string;
  href?: string; // rota da macro (opcional)
  items: SubItem[];
  icon?: LucideIcon;
}

export const MACRO_NAV: MacroCategory[] = [
  {
    key: "facilities",
    label: "Facilities (B2B)",
    href: "/facilities",
    icon: Briefcase,
    items: [
      { label: "Visão geral Facilities", href: "/facilities", description: "Manutenção predial e gestão de serviços", icon: Briefcase },
      { label: "O que é Facilities", href: "/facilities/o-que-e-facilities", description: "Guia 2026: hard, soft, contrato e garantias", icon: FileText },
      { label: "Manutenção predial Curitiba", href: "/facilities/manutencao-predial-curitiba", description: "Corretiva, preventiva e preditiva", icon: Wrench },
      { label: "Zeladoria predial Curitiba", href: "/facilities/zeladoria-predial-curitiba", description: "Rotina e pequenos reparos", icon: Sparkles },
      { label: "Condomínios", href: "/facilities/condominios", description: "PMOC, plantão 24h, laudos e SLA", icon: Building2 },
      { label: "Imobiliárias", href: "/facilities/imobiliarias", description: "Vistoria, reparos e chave em mãos", icon: Briefcase },
      { label: "Alto padrão", href: "/facilities/alto-padrao", description: "Sigilo, NDA e garantia estendida", icon: Home },
      { label: "Garantias 1–30 anos", href: "/garantias", description: "Tabela conforme CDC e NBR 15575", icon: ShieldCheck },
    ],
  },
  {
    key: "reparos",
    label: "Reparos",
    href: "/servicos",
    icon: Wrench,
    items: [
      { label: "Elétrica", href: "/eletrica", description: "Tomadas, disjuntores, fiação, quadros", icon: Zap },
      { label: "Hidráulica", href: "/hidraulica", description: "Vazamentos, desentupimento, louças", icon: Droplets },
      { label: "Marido de Aluguel", href: "/marido-de-aluguel", description: "Pequenos reparos sob demanda", icon: Hammer },
      { label: "Pintura", href: "/pintura", description: "Residencial, comercial, retoques", icon: PaintBucket },
      { label: "Drywall", href: "/drywall", description: "Reparos, sancas, divisórias, forros", icon: Layers },
      { label: "Assistência Técnica", href: "/assistencia-tecnica", description: "Eletrodomésticos e linha branca", icon: Settings2 },
    ],
  },
  {
    key: "instalacoes",
    label: "Instalações",
    icon: Hammer,
    items: [
      { label: "Montagem de Móveis", href: "/montagem-moveis", description: "Tok&Stok, Mobly, planejados", icon: Sofa },
      { label: "Ar-condicionado", href: "/ar-condicionado", description: "Split, instalação, higienização", icon: Wind },
      { label: "Fechaduras", href: "/fechaduras", description: "Mecânicas, digitais, biométricas", icon: KeyRound },
      { label: "Interfones", href: "/interfones", description: "Convencional, vídeo, IP, condomínio", icon: PhoneCall },
      { label: "Drywall", href: "/drywall", description: "Divisórias, forros, sancas", icon: Layers },
    ],
  },
  {
    key: "seguranca",
    label: "Segurança",
    href: "/alarmes-pilar",
    icon: ShieldCheck,
    items: [
      { label: "CFTV / Câmeras", href: "/cftv", description: "Intelbras, Hikvision, Dahua, IP", icon: Camera },
      { label: "Alarmes", href: "/alarmes-pilar", description: "Monitoramento, sensores, sirenes", icon: Bell },
      { label: "Fechaduras", href: "/fechaduras", description: "Eletrônicas e biométricas", icon: Lock },
      { label: "Interfones", href: "/interfones", description: "Videoporteiro, IP com app", icon: PhoneCall },
      { label: "Cerca elétrica", href: "/alarmes-pilar", description: "Integração com central de alarme", icon: Cable },
    ],
  },
  {
    key: "eletronicos",
    label: "Eletrônicos & TI",
    href: "/eletronicos",
    icon: Cpu,
    items: [
      { label: "TI & Informática", href: "/informatica", description: "Notebooks, redes, formatação", icon: Laptop },
      { label: "Eletrônicos", href: "/eletronicos", description: "TV, áudio, vídeo, consoles", icon: Tv },
      { label: "Assistência Premium", href: "/assistencia-premium", description: "MacBook, iPhone, GPU", icon: Sparkles },
      { label: "Pasta térmica", href: "/pasta-termica", description: "Notebooks e desktops", icon: Thermometer },
    ],
  },
  {
    key: "regioes",
    label: "Regiões",
    href: "/locais",
    icon: MapPin,
    items: [
      { label: "Curitiba", href: "/curitiba", icon: Building2 },
      { label: "São José dos Pinhais", href: "/sao-jose-dos-pinhais", icon: Building2 },
      { label: "Pinhais", href: "/pinhais", icon: Building2 },
      { label: "Colombo", href: "/colombo", icon: Building2 },
      { label: "Araucária", href: "/araucaria", icon: Building2 },
      { label: "Campo Largo", href: "/campo-largo", icon: Building2 },
      { label: "Piraquara", href: "/piraquara", icon: Building2 },
      { label: "Hub Nacional", href: "/hub-prestadores", icon: Map },
    ],
  },
  {
    key: "empresa",
    label: "Mais",
    icon: Sparkles,
    items: [
      { label: "Blog", href: "/blog", icon: Newspaper },
      { label: "Orçamento", href: "/orcamento-quiz", icon: FileText },
      { label: "Preços", href: "/precos", icon: DollarSign },
      { label: "Contato", href: "/contato", icon: Mail },
      { label: "Para prestadores", href: "/cadastro-prestador", icon: Users },
    ],
  },
];
