import { invokeFunction } from "@/lib/invokeFunction";
import { whatsappPriceLine, startingCopyFor } from "@/config/serviceStartingCopy";
import { useState, useRef, useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { MessageCircle, ArrowRight, ArrowLeft, Camera, X, Loader2, MapPin, AlertTriangle, RotateCw, CheckCircle2, ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";
import { uploadQuizMedia } from "@/lib/quizUpload";
import { toast } from "sonner";
import { getUserLocation, setUserLocation, detectByIP } from "@/lib/userLocation";
import { introForService, locationLine } from "@/lib/whatsappTemplates";
import { trackWhatsApp, trackQuizSubmit, trackQuizFastPath, trackQuizStepSkipped, trackQuizInvalidParams, trackQuizStep } from "@/lib/track";
import { detectRouteContext } from "@/lib/routeContext";
import { logLocationConsent } from "@/lib/locationConsent";
import QuizPhotoThumb from "./QuizPhotoThumb";
import MediaRequiredNotice from "./MediaRequiredNotice";
import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";
import { BAIRROS_TOP } from "@/data/bairroServicos";
import { findCanonicalBairro } from "@/lib/bairroMatch";
import {
  getNeighborhoodHistory,
  getAddressLineHistory,
  suggestComplementFor,
  saveAddressEntry,
} from "@/lib/addressHistory";
import { INFORMATICA_PACKAGES, type InformaticaPackageId } from "@/data/informaticaPackages";

// Re-export para compatibilidade com imports legados.
export { INFORMATICA_PACKAGES };
export type { InformaticaPackageId };

// Texto de termos/valores conforme o serviço selecionado.
// Apenas Reparo Eletrônico Avançado (TVs, MacBook, GPU, etc.) usa
// a autorização de R$ 300 para diagnóstico técnico + R$ 90 desistência.
// Demais serviços têm regras próprias (visita técnica, pacote fechado, coleta).

/**
 * Subserviços de Informática compatíveis com a tabela de pacotes (Avulso /
 * Pacote 2h / Diagnóstico com coleta). Para os demais (Recuperação de arquivos,
 * Manutenção de notebook, Limpeza de vírus, Outro etc.) os valores variam
 * caso a caso — então o bloco de modalidade fica oculto e a solicitação segue
 * automaticamente como "Orçamento via WhatsApp sem compromisso".
 */
export const INFORMATICA_PACK_COMPATIBLE_SUBS = new Set<string>([
  "Formatação e otimização",
  "Upgrade (RAM / SSD)",
  "Configuração de rede Wi-Fi",
  "Instalação de programas",
  "Suporte técnico (presencial / remoto)",
]);

/**
 * Subserviços elegíveis ao bloco de Garantia & Condições (orçamento sem
 * compromisso vs. conserto a partir de R$ 300, com 90 dias de garantia).
 * Restrito a placas (vídeo/eletrônicas), TVs e equipamentos de som.
 */
export const WARRANTY_ELIGIBLE_SUBS = new Set<string>([
  "Placa de vídeo (artefatos, reballing)",
  "TV",
  "Som / Home theater",
]);

const isWarrantyEligible = (service: string, sub: string) => {
  if (WARRANTY_ELIGIBLE_SUBS.has(sub)) return true;
  const s = (service || "").toLowerCase();
  const p = (sub || "").toLowerCase();
  return (
    p.includes("placa") ||
    (p === "tv" && !s.includes("ti ")) ||
    p.includes("som") ||
    p.includes("home theater")
  );
};

/**
 * Placeholder contextual para o textarea "Descreva o que precisa".
 * Primeiro tenta casar pelo subserviço escolhido; depois pelo serviço/categoria;
 * por fim cai no genérico.
 */
const PROBLEM_PLACEHOLDERS_BY_SUB: Record<string, string> = {
  "Formatação e otimização": "Ex: PC travando, quero formatar mantendo arquivos, instalar Windows + Office...",
  "Limpeza / Remoção de vírus": "Ex: notebook com pop-ups, lentidão, navegador abrindo sites estranhos...",
  "Upgrade (RAM / SSD)": "Ex: notebook Dell i5, quero trocar HD por SSD 480GB e ir para 16GB de RAM...",
  "Manutenção de notebook": "Ex: notebook esquentando, ventoinha barulhenta, quero limpeza e troca de pasta térmica...",
  "Configuração de rede Wi-Fi": "Ex: Wi-Fi cai no quarto, quero repetidor / mesh, configurar roteador novo...",
  "Recuperação de arquivos / dados": "Ex: HD externo parou de ser reconhecido, preciso recuperar fotos / documentos...",
  "Instalação de programas": "Ex: instalar pacote Office, antivírus, sistema de gestão, impressora em rede...",
  "Suporte técnico (presencial / remoto)": "Ex: e-mail não envia, impressora não imprime, configurar backup na nuvem...",
  // Elétrica
  "Tomada / Interruptor": "Ex: tomada da cozinha não funciona, quero trocar interruptor simples por paralelo...",
  "Disjuntor / Quadro de luz": "Ex: disjuntor desarma toda hora, quero revisar o quadro e identificar o circuito...",
  "Iluminação / Lustre": "Ex: instalar lustre na sala (pé-direito 3m), trocar plafons por LED...",
  "Curto-circuito / Sobrecarga": "Ex: cheiro de queimado na tomada, disjuntor cai ao ligar o chuveiro, faísca no quadro...",
  "Aterramento / DPS": "Ex: choque leve na geladeira, quero aterrar a casa e instalar DPS no quadro principal...",
  "Instalação de chuveiro / forno": "Ex: chuveiro 220V 7500W, forno elétrico 4200W — preciso de circuito dedicado e disjuntor correto...",
  // Hidráulica
  "Vazamento": "Ex: vazamento embaixo da pia, mancha úmida na parede do banheiro...",
  "Desentupimento (pia / ralo / vaso)": "Ex: pia da cozinha entupida, ralo do box devolvendo água...",
  "Caixa d'água / Bóia": "Ex: caixa d'água transbordando, bóia travada, água barrenta após limpeza...",
  "Troca de torneira / registro": "Ex: trocar torneira monocomando da pia, registro da ducha com vazamento...",
  "Vaso sanitário": "Ex: vaso com base solta vazando, caixa acoplada não para de encher, trocar assento...",
  "Aquecedor / Boiler": "Ex: aquecedor a gás Rinnai não acende, boiler elétrico parou de aquecer, falta pressão na ducha...",
  // Pintura
  "Parede interna": "Ex: pintar 2 quartos (~30m²) cor clara, com massa corrida e acabamento acetinado...",
  "Fachada externa": "Ex: pintar fachada de sobrado (~120m²), cor branca, massa acrílica e tinta premium...",
  "Textura / Grafiato": "Ex: aplicar grafiato na sala (parede TV), tom areia, com selador antes...",
  "Reparos e massa corrida": "Ex: tapar furos, corrigir rachaduras, lixar e nivelar antes de pintar 1 quarto...",
  "Forro / Teto": "Ex: pintar teto de gesso (~25m²) tinta branca antimofo, sem manchar parede...",
  "Portões e grades": "Ex: portão social + portão de garagem, lixar, tratar ferrugem e aplicar esmalte...",
  // Marido de Aluguel
  "Pequenos reparos gerais": "Ex: porta desalinhada, dobradiça caindo, vazamento no sifão, vidro do box solto...",
  "Furação e fixação na parede": "Ex: 6 furos na parede de concreto, fixar suporte de TV 65', prateleiras de gesso...",
  "Instalação de prateleiras": "Ex: 3 prateleiras flutuantes (80cm) em parede de drywall, alinhar e fixar com bucha...",
  "Cortinas / Persianas": "Ex: instalar trilho de cortina sala (3m), persiana rolô blackout no quarto...",
  "Quadros e suportes (TV, ar)": "Ex: suporte fixo TV 55' parede de tijolo, suporte do split 12.000 BTUs com nivelamento...",
  // Montagem de Móveis
  "Guarda-roupa": "Ex: guarda-roupa Madesa 6 portas (3 gavetas), nivelar, prender na parede para crianças...",
  "Cozinha planejada": "Ex: cozinha modulada Itatiaia 8 módulos, cuba inox e cooktop já comprados...",
  "Estante / Rack": "Ex: rack TV até 65', painel suspenso 1,80m, estante de canto com 5 prateleiras...",
  "Cama / Berço": "Ex: cama box queen com baú, berço 3 em 1 conversível, beliche infantil com escada...",
  "Mesa / Cadeira": "Ex: mesa de jantar 6 lugares, escrivaninha em L, cadeira gamer com pistão a gás...",
  "Móveis de escritório": "Ex: 4 estações de trabalho, gaveteiros volantes e armário alto com chave...",
  // CFTV
  "Instalação de câmera nova": "Ex: 4 câmeras na fachada da casa, gravação 30 dias, acesso pelo celular...",
  "Manutenção de sistema existente": "Ex: 1 câmera sem imagem, DVR reiniciando sozinho, gravação parou há 1 semana...",
  "Acesso remoto / celular": "Ex: configurar app no celular, P2P caiu após troca de roteador, acesso pelo computador...",
  "Troca de DVR / HD": "Ex: trocar HD do DVR (2TB), upgrade para NVR IP, manter as câmeras antigas...",
  "Cabeamento e infraestrutura": "Ex: passar cabos novos pelo forro, organizar rack, instalar conduítes externos...",
  "Projeto novo": "Ex: residência 3 pavimentos, 8 câmeras + alarme + interfonia, acesso remoto, NF...",
  // Assistência
  "Geladeira": "Ex: Brastemp Frost Free não gela embaixo, congelador funcionando normal...",
  "Máquina de lavar": "Ex: Electrolux 11kg não centrifuga, faz barulho na agitação...",
  "Fogão / Cooktop": "Ex: fogão Atlas 5 bocas, 2 queimadores fracos, forno não acende...",
  "Microondas": "Ex: Panasonic 32L liga mas não esquenta, prato girando normalmente...",
  "Ar-condicionado": "Ex: split LG 9.000 BTUs piscando, não gela, precisa de higienização e gás...",
  "TV": "Ex: Samsung 50' liga mas tela escura, som normal — barras coloridas...",
  "Som / Home theater": "Ex: home theater LG sem som no subwoofer, soundbar não pareia, queimou após raio...",
  // Reparo Eletrônico Avançado
  "MacBook (não liga, tela, bateria)": "Ex: MacBook Pro 2019 não liga após líquido, tela trincada, bateria estufando...",
  "iPhone (tela, bateria, placa)": "Ex: iPhone 12 sem imagem após queda, bateria 70%, não carrega — possível dano em placa...",
  "Placa de vídeo (artefatos, reballing)": "Ex: RTX 3060 com artefatos, BSoD em jogos, suspeita de chip de memória — orçar reballing...",
  "Console (PS / Xbox)": "Ex: PS5 com fan barulhenta + travando, Xbox Series X com erro de disco, troca de pasta térmica...",
};
const PROBLEM_PLACEHOLDERS_BY_SERVICE: Record<string, string> = {
  "TI / Informática": "Ex: notebook lento, Wi-Fi caindo, formatar PC, recuperar arquivos...",
  "Elétrica": "Ex: disjuntor desarma, tomada sem energia, instalar chuveiro 220V...",
  "Hidráulica": "Ex: vazamento na pia, vaso entupido, trocar registro do banheiro...",
  "Pintura": "Ex: pintar 2 quartos (≈30m²) cor clara, com massa corrida e textura...",
  "Marido de Aluguel": "Ex: instalar suporte de TV, montar prateleira, trocar puxadores...",
  "Montagem de Móveis": "Ex: guarda-roupa 6 portas Madesa, cama box queen, rack de TV...",
  "CFTV / Câmeras": "Ex: 4 câmeras na fachada, gravação 30 dias, acesso pelo celular...",
  "Assistência Técnica (eletrodomésticos)": "Ex: geladeira não gela, máquina de lavar não centrifuga, microondas sem aquecer...",
  "Reparo MacBook / iPhone / Placa de Vídeo": "Ex: MacBook Pro 2019 não liga, iPhone 12 com tela trincada, RTX 3060 com artefatos...",
};
const getProblemPlaceholder = (service: string, sub: string) =>
  PROBLEM_PLACEHOLDERS_BY_SUB[sub] ||
  PROBLEM_PLACEHOLDERS_BY_SERVICE[service] ||
  "Ex: tomada da cozinha não funciona, pia entupida, montar guarda-roupa de 6 portas...";

const isInformaticaService = (service: string) => {
  const s = (service || "").toLowerCase();
  return s.includes("ti ") || s.startsWith("ti") || s.includes("informática") || s.includes("informatica") || s.includes("computador") || s.includes("rede");
};

const getTermsCopy = (
  service: string,
  pkg?: InformaticaPackageId | "",
): { title: string; body: string } => {
  const s = (service || "").toLowerCase();
  if (s.includes("reparo") || s.includes("macbook") || s.includes("iphone") || s.includes("placa de vídeo") || s.includes("placa de video") || s.includes("gpu")) {
    return {
      title: "Antes de prosseguir",
      body:
        "Reparo eletrônico avançado (MacBook, iPhone, GPU): diagnóstico em bancada por R$ 99,99 sem compromisso. Cliente decide em até 24h após a coleta. Depois de 24h o valor mínimo passa a R$ 299,99 (diagnóstico + coleta + tentativa de reparo compatível + entrega; peças à parte). Nossa rede é nacional, o equipamento pode ir a qualquer parceiro no Brasil.",
    };
  }
  if (s.includes("assistência") || s.includes("assistencia") || s.includes("eletrodom") || s.includes("tv") || s.includes("som")) {
    return {
      title: "Antes de prosseguir",
      body:
        "Para assistência técnica de TV, som e eletrodomésticos: visita técnica/diagnóstico a partir de R$ 99,99, abatido do total se o serviço for aprovado. Em caso de desistência após orçamento, é cobrada apenas a visita.",
    };
  }
  if (isInformaticaService(service)) {
    const chosen = INFORMATICA_PACKAGES.find((p) => p.id === pkg);
    if (chosen) {
      return {
        title: `Pacote escolhido: ${chosen.label}`,
        body: chosen.body + " Você confirma esta opção com o técnico antes do início — sem alterações sem seu aceite.",
      };
    }
    return {
      title: "Como funciona o atendimento de Informática",
      body:
        "Você pode pedir orçamento via WhatsApp sem compromisso, ou escolher um pacote: avulso (R$ 100,00 a cada 30 min), pacote fechado até 2 horas por R$ 299,00 ou diagnóstico com coleta a partir de R$ 360,00. O técnico confirma tudo com você antes de iniciar.",
    };
  }
  if (s.includes("cftv") || s.includes("câmera") || s.includes("camera")) {
    return {
      title: "Antes de prosseguir",
      body:
        "CFTV/câmeras: visita técnica para levantamento e orçamento a partir de R$ 99,99, abatida do total se o projeto for aprovado.",
    };
  }
  if (s.includes("elétric") || s.includes("eletric")) {
    return {
      title: "Como funciona o atendimento de Elétrica",
      body:
        "Serviço rápido (até 30 min) a partir de R$ 149,99. Visita técnica eletrônica com diagnóstico completo (até 2h) a partir de R$ 299. Emergência 24h (sem luz, curto, cheiro de queimado) a partir de R$ 400. Tudo combinado no WhatsApp antes do deslocamento — você só aprova o que for fechado.",
    };
  }
  if (s.includes("pintura") || s.includes("pintor")) {
    return {
      title: "Como funciona o orçamento de Pintura",
      body:
        "Pintura lisa simples a partir de R$ 19,99/m² por demão (paredes em bom estado, látex econômico). Pintura interna premium e fachadas com orçamento por m² após medição. Visita e orçamento detalhado grátis em Curitiba e RM — você só aprova o que for fechado.",
    };
  }
  // Hidráulica, Marido de Aluguel, Montagem etc.
  return {
    title: "Antes de prosseguir",
    body:
      "Serviços a partir de R$ 99,99 por até 30 minutos. Visita técnica/orçamento conforme combinado por WhatsApp antes do deslocamento. Sem surpresas: você só aprova o que for fechado.",
  };
};

interface WhatsAppQuizDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
  defaultCity?: string;
  defaultNeighborhood?: string;
}

const SERVICES = [
  "Elétrica",
  "Hidráulica",
  "Marido de Aluguel",
  "Montagem de Móveis",
  "Pintura",
  "TI / Informática",
  "Assistência Técnica (eletrodomésticos)",
  "Reparo MacBook / iPhone / Placa de Vídeo",
  "CFTV / Câmeras",
  "Outro",
];

/**
 * Subserviços específicos por categoria — usados quando o usuário está numa
 * página de serviço/categoria (não na home). Sempre inclui "Outro" para
 * liberar o campo livre de descrição.
 */
export const SUBSERVICES_BY_SERVICE: Record<string, string[]> = {
  "TI / Informática": [
    "Formatação e otimização",
    "Limpeza / Remoção de vírus",
    "Upgrade (RAM / SSD)",
    "Manutenção de notebook",
    "Configuração de rede Wi-Fi",
    "Recuperação de arquivos / dados",
    "Instalação de programas",
    "Suporte técnico (presencial / remoto)",
    "Outro",
  ],
  "Elétrica": [
    "Tomada / Interruptor",
    "Disjuntor / Quadro de luz",
    "Iluminação / Lustre",
    "Curto-circuito / Sobrecarga",
    "Aterramento / DPS",
    "Instalação de chuveiro / forno",
    "Outro",
  ],
  "Hidráulica": [
    "Vazamento",
    "Desentupimento (pia / ralo / vaso)",
    "Caixa d'água / Bóia",
    "Troca de torneira / registro",
    "Vaso sanitário",
    "Aquecedor / Boiler",
    "Outro",
  ],
  "Pintura": [
    "Parede interna",
    "Fachada externa",
    "Textura / Grafiato",
    "Reparos e massa corrida",
    "Forro / Teto",
    "Portões e grades",
    "Outro",
  ],
  "Marido de Aluguel": [
    "Pequenos reparos gerais",
    "Furação e fixação na parede",
    "Instalação de prateleiras",
    "Cortinas / Persianas",
    "Quadros e suportes (TV, ar)",
    "Outro",
  ],
  "Montagem de Móveis": [
    "Guarda-roupa",
    "Cozinha planejada",
    "Estante / Rack",
    "Cama / Berço",
    "Mesa / Cadeira",
    "Móveis de escritório",
    "Outro",
  ],
  "CFTV / Câmeras": [
    "Instalação de câmera nova",
    "Manutenção de sistema existente",
    "Acesso remoto / celular",
    "Troca de DVR / HD",
    "Cabeamento e infraestrutura",
    "Projeto novo",
    "Outro",
  ],
  "Assistência Técnica (eletrodomésticos)": [
    "Geladeira",
    "Máquina de lavar",
    "Fogão / Cooktop",
    "Microondas",
    "Ar-condicionado",
    "TV",
    "Som / Home theater",
    "Outro",
  ],
  "Reparo MacBook / iPhone / Placa de Vídeo": [
    "MacBook (não liga, tela, bateria)",
    "iPhone (tela, bateria, placa)",
    "Placa de vídeo (artefatos, reballing)",
    "Console (PS / Xbox)",
    "Outro",
  ],
};

/**
 * Normaliza rótulos de serviço vindos das páginas (ex.: "TI & Informática",
 * "CFTV & Segurança Eletrônica", "Hidráulica & Reparos", "Assistência Técnica",
 * "Pintura Residencial e Comercial", "Elétrica Profissional") para a chave
 * canônica usada em SUBSERVICES_BY_SERVICE / SERVICE_BY_PATH.
 * Sem isso, o radio de subserviços some em modo contextual quando o título
 * da página difere da chave do mapa.
 */
export function resolveServiceKey(label: string | undefined | null): string {
  if (!label) return "";
  const s = label.toLowerCase();
  if (s.includes("ti ") || s.startsWith("ti") || s.includes("informát") || s.includes("informat"))
    return "TI / Informática";
  if (s.includes("cftv") || s.includes("câmera") || s.includes("camera") || s.includes("segurança eletr"))
    return "CFTV / Câmeras";
  if (s.includes("reparo") && (s.includes("macbook") || s.includes("iphone") || s.includes("placa")))
    return "Reparo MacBook / iPhone / Placa de Vídeo";
  if (s.includes("assistência") || s.includes("assistencia") || s.includes("eletrodom"))
    return "Assistência Técnica (eletrodomésticos)";
  if (s.includes("hidráulic") || s.includes("hidraulic") || s.includes("encanador"))
    return "Hidráulica";
  if (s.includes("elétric") || s.includes("eletric") || s.includes("eletricista"))
    return "Elétrica";
  if (s.includes("pintura") || s.includes("pintor")) return "Pintura";
  if (s.includes("montagem")) return "Montagem de Móveis";
  if (s.includes("marido")) return "Marido de Aluguel";
  return label;
}

import { isHojeAvailableBrasilia } from "@/lib/urgencyWindow";

const URGENCIES_FULL = [
  "Hoje (emergência)",
  "Nas próximas 24h",
  "Esta semana",
  "Sem pressa, só orçamento",
];
const getUrgencies = (now?: Date) =>
  isHojeAvailableBrasilia(now) ? URGENCIES_FULL : URGENCIES_FULL.filter((u) => u !== "Hoje (emergência)");

const PROPERTY_TYPES = ["Casa", "Apartamento", "Comércio", "Condomínio", "Outro"];

// Cidades de atendimento próprio (Curitiba e RM) + 27 capitais via parceiros.
const CIDADES_PROPRIAS = [
  "Curitiba",
  "São José dos Pinhais",
  "Pinhais",
  "Colombo",
  "Araucária",
  "Campo Largo",
];
const CAPITAIS_BR = CAPITAIS_POR_REGIAO
  .flatMap((r) => r.capitais.map((c) => `${c.nome} (${c.uf})`))
  .filter((label) => !label.startsWith("Curitiba"));
const CITIES = [
  ...CIDADES_PROPRIAS,
  ...CAPITAIS_BR,
  "Outra",
];

// Bairros sugeridos por cidade (datalist) — usado quando o usuário digita o bairro.
const BAIRROS_POR_CIDADE: Record<string, string[]> = BAIRROS_TOP.reduce((acc, b) => {
  if (!acc[b.cidade]) acc[b.cidade] = [];
  if (!acc[b.cidade].includes(b.bairro)) acc[b.cidade].push(b.bairro);
  return acc;
}, {} as Record<string, string[]>);

// Placeholder/dica de bairro contextual por categoria de serviço.
const BAIRRO_HINT_BY_SERVICE: Record<string, string> = {
  "TI / Informática": "Ex: Batel, Centro, Água Verde…",
  "Elétrica": "Ex: Centro, Boqueirão, Cajuru…",
  "Hidráulica": "Ex: Portão, Sítio Cercado, Pinheirinho…",
  "Pintura": "Ex: Bigorrilho, Mercês, Cabral…",
  "Marido de Aluguel": "Ex: Batel, Juvevê, Champagnat…",
  "Montagem de Móveis": "Ex: Centro, Água Verde, Rebouças…",
  "CFTV / Câmeras": "Ex: Boqueirão, Pinheirinho, CIC…",
  "Assistência Técnica (eletrodomésticos)": "Ex: Centro, Cajuru, Bairro Alto…",
  "Reparo MacBook / iPhone / Placa de Vídeo": "Ex: Batel, Centro, Água Verde…",
};

const STORAGE_KEY = "mds_quiz_progress_v1";

// Máscara BR: (41) 9 9999-9999 / (41) 9999-9999
const formatPhoneBR = (raw: string) => {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};

const WhatsAppQuizDialog = ({
  open,
  onOpenChange,
  defaultService,
  defaultCity,
  defaultNeighborhood,
}: WhatsAppQuizDialogProps) => {
  // Contexto inferido da rota atual (fallback quando o CTA não passa props).
  const routeCtx = typeof window !== "undefined" ? detectRouteContext() : {};
  const inferredService = resolveServiceKey(defaultService || routeCtx.service);
  const inferredCity = defaultCity || routeCtx.city;
  const inferredNeighborhood = defaultNeighborhood || routeCtx.neighborhood;
  const inferredSubService = routeCtx.subService;
  // Modo contextual: ativo sempre que tivermos um serviço detectado/forçado.
  // Apenas a Home (/) fica em modo universal com seleção livre.
  const isContextual = !!inferredService;
  // Fast-path para deep links completos (/local/svc-bairro-cidade ou
  // /conserto-equipamento-cidade): vamos direto para Descrição +
  // Nome/Telefone/Aceite, com urgência e tipo de imóvel auto-preenchidos
  // (revisáveis em um expander).
  const isFastPath =
    !!inferredService &&
    !!inferredCity &&
    (!!inferredNeighborhood || !!inferredSubService);

  const [step, setStep] = useState(1);
  // Microetapas dentro de cada macroetapa para o padrão "1 pergunta por tela".
  // step2Sub: 0 = urgência, 1 = tipo de imóvel + cidade/bairro, 2 = endereço + complemento + fotos.
  const [step2Sub, setStep2Sub] = useState(0);
  // Etapa 0: card explicando que o orçamento WhatsApp já é o agendamento.
  // Mostrado uma vez por abertura — voltar leva de volta a esta tela.
  const [introSeen, setIntroSeen] = useState(false);
  const [service, setService] = useState(inferredService || "");
  const [problem, setProblem] = useState("");
  const [subService, setSubService] = useState<string>("");
  const [urgency, setUrgency] = useState(isFastPath ? "Nas próximas 24h" : "");
  const [propertyType, setPropertyType] = useState(isFastPath ? "Casa" : "");
  const [city, setCity] = useState(inferredCity || "");
  const [neighborhood, setNeighborhood] = useState(inferredNeighborhood || "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);
  // Banner discreto: mostra cidade detectada por IP/GPS para o usuário confirmar.
  const [detectedHint, setDetectedHint] = useState<{
    city: string;
    source: "ip" | "gps" | "manual";
    dismissed: boolean;
  } | null>(null);
  const [photos, setPhotos] = useState<{ url: string; name: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [failedUploads, setFailedUploads] = useState<{ file: File; error: string }[]>([]);
  type UploadLogEntry = {
    file: string;
    size: number;
    attempt: number;
    status: "ok" | "fail";
    error?: string;
    at: string;
  };
  const UPLOAD_LOG_KEY = "mds_quiz_upload_log_v1";
  const [uploadLog, setUploadLog] = useState<UploadLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(UPLOAD_LOG_KEY);
      return raw ? (JSON.parse(raw) as UploadLogEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [showLog, setShowLog] = useState(false);
  const pushLog = (entry: UploadLogEntry) => {
    setUploadLog((prev) => {
      const next = [entry, ...prev].slice(0, 100);
      try {
        localStorage.setItem(UPLOAD_LOG_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };
  const [attempted, setAttempted] = useState<{ [k: number]: boolean }>({});
  const [customCity, setCustomCity] = useState("");
  const [address, setAddress] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  // Quando o GPS retorna apenas rua + bairro (sem número), pedimos o nº ao usuário.
  const [gpsStreet, setGpsStreet] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [needsHouseNumber, setNeedsHouseNumber] = useState(false);
  // Complemento opcional do endereço (apto, bloco, sala, ponto de referência).
  // Aparece quando há nº/endereço preenchido. Vai para a mensagem do WhatsApp.
  const [complemento, setComplemento] = useState("");
  // Coleta/entrega para categorias com bancada (TV, Som, Placa).
  // "" = não escolheu · "levar" = cliente leva à oficina · "coletar" = pedir coleta agendada
  // Sugestões de bairro pós-GPS para correção rápida (3-6 vizinhos da cidade).
  const [bairroSuggestions, setBairroSuggestions] = useState<string[]>([]);
  // Histórico local de endereços (rua/número, complemento) por cidade — alimenta datalists.
  const [historyBairros, setHistoryBairros] = useState<string[]>([]);
  const [historyAddresses, setHistoryAddresses] = useState<string[]>([]);
  // Pacote pré-selecionado para serviços de Informática.
  // Padrão: "Orçamento via WhatsApp sem compromisso" (foco em confiabilidade,
  // sem pressão de preço).
  const [informaticaPkg, setInformaticaPkg] = useState<InformaticaPackageId | "">("orcamento-wpp");
  // Modalidade de Garantia & Condições para placa/TV/som.
  // "orcamento" = avaliação sem compromisso · "conserto" = aceite do conserto a partir de R$ 300
  const [warrantyMode, setWarrantyMode] = useState<"orcamento" | "conserto">("orcamento");
  // Origem da sugestão de cidade/bairro (para badge informativo + ação "desfazer")
  const [locationSource, setLocationSource] = useState<"ip" | "gps" | "manual" | "page" | null>(null);
  // Sugestões de endereço vindas do reverse geocoding (datalist)
  const [addressSuggestions, setAddressSuggestions] = useState<string[]>([]);
  // Expander para revisar campos pré-preenchidos (urgência, imóvel, cidade, bairro)
  // quando o quiz entra em fast-path. Começa fechado para não poluir a etapa 1.
  const [showFastPathReview, setShowFastPathReview] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  // Ref para o botão "Usar minha localização" — usado para disparo automático ao abrir o quiz.
  const geoBtnRef = useRef<HTMLButtonElement>(null);
  // Garante que tentamos auto-detectar apenas uma vez por abertura
  const autoGeoTriedRef = useRef(false);
  /**
   * Precedência de localização na triagem:
   *   1) contexto ativo da página/rota ou props (defaultCity/defaultNeighborhood)
   *   2) captura silenciosa de Geo/IP feita AGORA (prevalece sobre histórico)
   *   3) perfil histórico salvo no localStorage (apenas como preenchimento inicial)
   *   4) digitação manual do usuário (sempre soberana depois de editar)
   */
  const manualLocationRef = useRef(false);
  const historicalCityRef = useRef(false);
  /** Cidade vinda do perfil histórico (para saber se a captura atual difere). */
  const savedCityRef = useRef<string>("");
  /** true quando a captura silenciosa falhou (API bloqueada/offline). */
  const [geoFallback, setGeoFallback] = useState(false);

  // Carrega progresso salvo do localStorage ao abrir
  useEffect(() => {
    if (!open) return;
    // 0) Reaplica contexto da rota a cada abertura (caso o usuário tenha navegado)
    const ctx = detectRouteContext();
    const normalizedCtx = resolveServiceKey(ctx.service);
    if (!defaultService && normalizedCtx) setService((s) => s || normalizedCtx);
    // Se já há serviço (de defaultService ou localStorage), garante que
    // esteja na forma canônica para casar com SUBSERVICES_BY_SERVICE.
    setService((s) => (s ? resolveServiceKey(s) : s));
    if (!defaultCity && ctx.city) setCity((c) => c || ctx.city!);
    if (!defaultNeighborhood && ctx.neighborhood) {
      const cityForMatch = ctx.city || defaultCity || "";
      const canonical =
        findCanonicalBairro(ctx.neighborhood, BAIRROS_POR_CIDADE[cityForMatch]) ||
        ctx.neighborhood;
      setNeighborhood((n) => n || canonical);
    }
    // Pré-preenche descrição com equipamento detectado, se houver e ainda vazio.
    if (ctx.subService) {
      setProblem((cur) => cur || `Atendimento para ${ctx.subService}: `);
    }
    // 1) Carrega localização global salva (selector / GPS / IP) como fallback
    const saved = getUserLocation();
    if (saved) {
      // Dado histórico: entra só como preenchimento inicial e pode ser
      // sobrescrito pela captura silenciosa desta triagem.
      if (!defaultCity && !ctx.city && saved.city) historicalCityRef.current = true;
      savedCityRef.current = saved.city || "";
      if (!defaultCity && saved.city) setCity((c) => c || saved.city);
      if (!defaultNeighborhood && saved.neighborhood) {
        const cityForMatch = saved.city || defaultCity || "";
        const canonical =
          findCanonicalBairro(saved.neighborhood, BAIRROS_POR_CIDADE[cityForMatch]) ||
          saved.neighborhood;
        setNeighborhood((n) => n || canonical || "");
      }
      if (saved.city && (saved.source === "ip" || saved.source === "gps")) {
        setDetectedHint({ city: saved.city, source: saved.source, dismissed: false });
        setLocationSource((s) => s || saved.source);
      }
    }
    // 2) Restaura progresso anterior do quiz (sobrepõe se houver)
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      const hasDraft = !!(s.problem || s.name || s.phone);
      if (s.service && !defaultService) setService(s.service);
      if (s.problem) setProblem(s.problem);
      if (s.urgency) setUrgency(s.urgency);
      if (s.propertyType) setPropertyType(s.propertyType);
      if (s.city && !defaultCity) setCity(s.city);
      if (s.neighborhood && !defaultNeighborhood) setNeighborhood(s.neighborhood);
      if (s.name) setName(s.name);
      if (s.phone) setPhone(s.phone);
      if (s.address) setAddress(s.address);
      if (typeof s.step === "number") setStep(s.step);
      if (hasDraft && !draftRestored) {
        setDraftRestored(true);
        toast.message("Rascunho restaurado", {
          description: "Continuamos de onde você parou. Use 'Recomeçar' para limpar.",
          duration: 4000,
        });
      }
    } catch {}
    // 3) Tenta IP em background sempre que ainda não houver cidade resolvida
    //    (não trava o quiz se falhar — usuário pode digitar manualmente)
    const hasActiveContext = !!(defaultCity || defaultNeighborhood || ctx.city);
    manualLocationRef.current = false;
    setGeoFallback(false);
    if (hasActiveContext) {
      setLocationSource((s) => s || "page");
    } else {
      // Captura silenciosa (Geo/IP + provedor) — invisível para o usuário.
      // O que for detectado agora prevalece sobre o perfil histórico salvo.
      void detectByIP()
        .then((r) => {
          if (manualLocationRef.current) return;
          if (!r?.city) {
            setGeoFallback(true);
            return;
          }
          const cityChanged = savedCityRef.current && savedCityRef.current !== r.city;
          if (CITIES.includes(r.city)) {
            setCity(r.city);
            setCustomCity("");
          } else {
            setCity("Outra");
            setCustomCity(r.city);
          }
          if (r.neighborhood) setNeighborhood(r.neighborhood);
          else if (historicalCityRef.current && cityChanged) setNeighborhood("");
          historicalCityRef.current = false;
          setDetectedHint({ city: r.city, source: "ip", dismissed: false });
          setLocationSource("ip");
        })
        .catch(() => setGeoFallback(true));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Salva progresso a cada mudança relevante
  useEffect(() => {
    if (!open) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ service, problem, urgency, propertyType, city, neighborhood, address, name, phone, step })
      );
    } catch {}
  }, [open, service, problem, urgency, propertyType, city, neighborhood, address, name, phone, step]);

  // Auto-save extra: persistir contato/descrição mesmo sem o dialog estar aberto,
  // para o usuário não perder dados ao trocar de aba/fechar a página acidentalmente.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const cur = raw ? JSON.parse(raw) : {};
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ ...cur, problem, name, phone, savedAt: Date.now() })
        );
      } catch {}
    };
    window.addEventListener("beforeunload", handler);
    window.addEventListener("pagehide", handler);
    return () => {
      window.removeEventListener("beforeunload", handler);
      window.removeEventListener("pagehide", handler);
    };
  }, [problem, name, phone]);

  // Validação de parâmetros vindos da URL/deep link + analytics de fast-path.
  // Se a query trouxer service/city/bairro inválidos, avisa e cai no fluxo normal.
  useEffect(() => {
    if (!open || typeof window === "undefined") return;
    try {
      const sp = new URLSearchParams(window.location.search);
      const qService = sp.get("service") || sp.get("servico");
      const qCity = sp.get("city") || sp.get("cidade");
      const qBairro = sp.get("bairro") || sp.get("neighborhood");
      const issues: string[] = [];
      if (qService && !SERVICES.includes(resolveServiceKey(qService))) {
        issues.push(`servico inválido: ${qService}`);
      }
      if (qCity && !CITIES.includes(qCity)) {
        issues.push(`cidade inválida: ${qCity}`);
      }
      const effCity = (qCity && CITIES.includes(qCity)) ? qCity : (city === "Outra" ? customCity : city);
      if (qBairro && effCity && BAIRROS_POR_CIDADE[effCity] && !BAIRROS_POR_CIDADE[effCity].includes(qBairro)) {
        issues.push(`bairro fora de ${effCity}: ${qBairro}`);
      }
      if (issues.length > 0) {
        const reason = issues.join(" | ");
        trackQuizInvalidParams(reason, { service: qService || undefined, city: qCity || undefined, neighborhood: qBairro || undefined });
        toast.warning("Link incompleto", {
          description: "Alguns dados do link não foram reconhecidos. Confira e complete manualmente.",
          duration: 5000,
        });
      }
    } catch {}
    if (isFastPath) {
      trackQuizFastPath({
        service: inferredService,
        city: inferredCity,
        neighborhood: inferredNeighborhood,
        label: `fast_${(inferredService || "geral").toLowerCase().replace(/\s+/g, "_")}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Quando a cidade muda, recalcula compatibilidade do bairro:
  // - tenta resolver via matcher fuzzy (ex.: "Centro/Sede" → "Centro",
  //   "S. Felicidade" → "Santa Felicidade") antes de limpar.
  // - só limpa se realmente não houver match plausível.
  useEffect(() => {
    if (!open) return;
    const effectiveCity = city === "Outra" ? customCity : city;
    if (!effectiveCity || !neighborhood) return;
    const list = BAIRROS_POR_CIDADE[effectiveCity];
    if (!list) return; // cidade sem mapeamento — mantém o que o usuário digitou
    if (list.includes(neighborhood)) return;
    const canonical = findCanonicalBairro(neighborhood, list);
    if (canonical) {
      setNeighborhood(canonical);
    } else {
      setNeighborhood("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, customCity, open]);

  // Recarrega sugestões do histórico local de endereço quando cidade muda ou o quiz abre.
  useEffect(() => {
    if (!open) return;
    const eff = city === "Outra" ? customCity : city;
    setHistoryBairros(getNeighborhoodHistory(eff));
    setHistoryAddresses(getAddressLineHistory(eff));
  }, [open, city, customCity]);

  // Auto-preenche complemento quando a rua bate com uma já usada antes (e o campo está vazio).
  useEffect(() => {
    if (!open || !address.trim() || complemento.trim()) return;
    const eff = city === "Outra" ? customCity : city;
    const sug = suggestComplementFor(address, eff);
    if (sug) setComplemento(sug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address, open]);

  // Auto-sugere bairro + endereço via GPS assim que o quiz abre.
  // Dispara apenas se ainda não houver bairro OU endereço preenchidos
  // e respeita "uma vez por abertura" via autoGeoTriedRef.
  useEffect(() => {
    if (!open) {
      autoGeoTriedRef.current = false;
      return;
    }
    if (autoGeoTriedRef.current) return;
    if (neighborhood && address) return;
    autoGeoTriedRef.current = true;
    // Pequeno delay para o dialog montar o botão antes do clique programático.
    const t = setTimeout(() => {
      try {
        geoBtnRef.current?.click();
      } catch {}
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Se "Hoje (emergência)" estiver selecionado fora da janela 06h-16h (BR), reseta.
  useEffect(() => {
    if (!open) return;
    if (urgency === "Hoje (emergência)" && !isHojeAvailableBrasilia()) {
      setUrgency("Nas próximas 24h");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, urgency]);

  // Campo destacado após uma tentativa inválida (scroll + foco + realce).
  const [highlightField, setHighlightField] = useState<string | null>(null);

  // refs para focar no primeiro campo pendente

  const refs = {
    service: useRef<HTMLDivElement>(null),
    problem: useRef<HTMLTextAreaElement>(null),
    urgency: useRef<HTMLDivElement>(null),
    propertyType: useRef<HTMLDivElement>(null),
    city: useRef<HTMLInputElement>(null),
    neighborhood: useRef<HTMLInputElement>(null),
    name: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    accepted: useRef<HTMLDivElement>(null),
  };

  // helpers de validação por campo
  const valid = {
    service: !!service,
    // Em modo contextual basta escolher um subserviço (ou "Outro" + descrever).
    // Na home (universal) mantém regra antiga.
    problem: isContextual
      ? (subService && subService !== "Outro") || problem.trim().length >= 5
      : problem.trim().length >= 5,
    urgency: !!urgency,
    propertyType: !!propertyType,
    city: !!city && (city !== "Outra" || customCity.trim().length >= 2),
    neighborhood: neighborhood.trim().length >= 2,
    name: name.trim().length >= 2,
    phone: phone.trim().length >= 8,
    accepted: accepted,
    addressConfirmed: address.trim().length >= 5 && addressConfirmed,
    photosOk: failedUploads.length === 0 && !uploading,
  };

  // classe de borda baseada no estado (só mostra após tentar avançar)
  const fieldClass = (k: keyof typeof valid, base = "") => {
    const showState = attempted[step];
    const highlighted = highlightField === k;
    if (!showState && !highlighted) return base;
    const state = valid[k]
      ? "border-green-500 ring-1 ring-green-500/30"
      : `border-destructive ring-2 ring-destructive/40 ${highlighted ? "animate-pulse" : ""}`;
    return `${base} ${state}`.trim();
  };

  /**
   * Rola até o primeiro campo inválido e aplica foco real.
   * Divs (grupos de opções) não são focáveis: buscamos o primeiro
   * controle interno; se não houver, usamos tabIndex temporário.
   */
  const focusFirstInvalid = (fields: (keyof typeof refs)[]) => {
    for (const f of fields) {
      if (!valid[f as keyof typeof valid]) {
        setHighlightField(f);
        const el = refs[f].current as HTMLElement | null;
        if (el) {
          requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            const focusable =
              typeof (el as HTMLInputElement).focus === "function" &&
              /^(input|textarea|select|button)$/i.test(el.tagName)
                ? el
                : el.querySelector<HTMLElement>(
                    "input,textarea,select,button,[tabindex]:not([tabindex='-1'])",
                  );
            if (focusable) {
              focusable.focus({ preventScroll: true });
            } else {
              el.setAttribute("tabindex", "-1");
              el.focus({ preventScroll: true });
            }
          });
        }
        toast.error(`Preencha: ${labelMap[f]}`);
        window.setTimeout(() => setHighlightField((c) => (c === f ? null : c)), 2600);
        return true;
      }
    }
    setHighlightField(null);
    return false;
  };


  const labelMap: Record<keyof typeof refs, string> = {
    service: "Qual serviço você precisa",
    problem: "Descrição do problema (mín. 5 caracteres)",
    urgency: "Urgência",
    propertyType: "Tipo de imóvel",
    city: 'Cidade (se "Outra", informe o nome)',
    neighborhood: "Bairro",
    name: "Seu nome",
    phone: "Telefone / WhatsApp",
    accepted: "Aceitar os Termos e Condições",
  };

  const handleNext = () => {
    setAttempted((a) => ({ ...a, [step]: true }));
    const emitStep = (to: number | string) =>
      trackQuizStep(to, {
        service,
        city: city === "Outra" ? customCity : city,
        neighborhood,
      });
    if (step === 1) {
      if (focusFirstInvalid(["service", "problem"])) return;
      if (isFastPath) {
        // pula etapa 2 (urgência/cidade/bairro) — já temos pelo contexto;
        // vai direto para a etapa de conscientização (3) e depois contato (4).
        trackQuizStepSkipped(1, 3, {
          service,
          city: city === "Outra" ? customCity : city,
          neighborhood,
          label: "fast_path_skip_step2",
        });
        setStep(3);
        emitStep(3);
        return;
      }
    } else if (step === 2) {
      // Microetapas: 0 urgência → 1 imóvel+cidade+bairro → 2 endereço+fotos → step 3
      if (step2Sub === 0) {
        if (focusFirstInvalid(["urgency"])) return;
        setStep2Sub(1);
        emitStep("2.1");
        return;
      }
      if (step2Sub === 1) {
        if (focusFirstInvalid(["propertyType", "city", "neighborhood"])) return;
        setStep2Sub(2);
        emitStep("2.2");
        return;
      }
      // step2Sub === 2: endereço/fotos são opcionais — segue para step 3
      setStep2Sub(0);
    }
    setStep(step + 1);
    emitStep(step + 1);
  };

  const reset = () => {
    setStep(1);
    setStep2Sub(0);
    setIntroSeen(false);
    setService(defaultService || "");
    setProblem("");
    setUrgency("");
    setPropertyType("");
    setCity(defaultCity || "");
    setNeighborhood(defaultNeighborhood || "");
    setName("");
    setPhone("");
    setAccepted(false);
    setPhotos([]);
    setFailedUploads([]);
    setAttempted({});
    setCustomCity("");
    setAddress("");
    setAddressConfirmed(false);
    setInformaticaPkg("orcamento-wpp");
    setWarrantyMode("orcamento");
    setComplemento("");
    
    setBairroSuggestions([]);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  // Upload de UMA foto, com 1 retry automático.
  type UploadResult = { ok: true; url: string } | { ok: false; error: string };
  const uploadOne = async (file: File): Promise<UploadResult> => {
    const doAttempt = async () => {
      const { url } = await uploadQuizMedia(file);
      return url;
    };
    try {
      const url = await doAttempt();
      pushLog({ file: file.name, size: file.size, attempt: 1, status: "ok", at: new Date().toISOString() });
      const r: UploadResult = { ok: true, url };
      return r;
    } catch (e1: any) {
      pushLog({ file: file.name, size: file.size, attempt: 1, status: "fail", error: e1?.message || "erro", at: new Date().toISOString() });
      // retry 1x
      try {
        await new Promise((r) => setTimeout(r, 600));
        const url = await doAttempt();
        pushLog({ file: file.name, size: file.size, attempt: 2, status: "ok", at: new Date().toISOString() });
        const r: UploadResult = { ok: true, url };
        return r;
      } catch (e2: any) {
        const msg = e2?.message || e1?.message || "Erro desconhecido";
        pushLog({ file: file.name, size: file.size, attempt: 2, status: "fail", error: msg, at: new Date().toISOString() });
        const r: UploadResult = { ok: false, error: msg };
        return r;
      }
    }
  };

  const handlePhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const list = Array.from(files).slice(0, 5 - photos.length);
      const uploaded: { url: string; name: string }[] = [];
      const failed: { file: File; error: string }[] = [];
      for (const file of list) {
        if (file.size > 10 * 1024 * 1024) {
          failed.push({ file, error: "Arquivo maior que 10MB" });
          toast.error(`${file.name}: arquivo maior que 10MB`);
          continue;
        }
        const r = await uploadOne(file);
        if (r.ok === true) {
          uploaded.push({ url: r.url, name: file.name });
        } else {
          failed.push({ file, error: r.error });
          toast.error(`Falha no upload de ${file.name}: ${r.error}`);
        }
      }
      if (uploaded.length > 0) {
        setPhotos((p) => [...p, ...uploaded]);
        toast.success(`${uploaded.length} foto(s) anexadas`);
      }
      if (failed.length > 0) setFailedUploads((f) => [...f, ...failed]);
    } finally {
      setUploading(false);
    }
  };

  const retryFailed = async () => {
    if (failedUploads.length === 0) return;
    setUploading(true);
    const stillFailed: { file: File; error: string }[] = [];
    const ok: { url: string; name: string }[] = [];
    for (const item of failedUploads) {
      const r = await uploadOne(item.file);
      if (r.ok === true) {
        ok.push({ url: r.url, name: item.file.name });
      } else {
        stillFailed.push({ file: item.file, error: r.error });
        toast.error(`${item.file.name}: ${r.error}`);
      }
    }
    if (ok.length > 0) {
      setPhotos((p) => [...p, ...ok]);
      toast.success(`${ok.length} foto(s) reenviadas com sucesso`);
    }
    setFailedUploads(stillFailed);
    setUploading(false);
  };

  const buildMessage = () => {
    const finalCity = city === "Outra" ? customCity.trim() : city;
    const subInfo = subService && subService !== "Outro" ? subService : "";
    // Modalidade Informática só conta se o subserviço estiver realmente mapeado
    // para a tabela de pacotes (evita envio "silencioso" do default).
    const showInformaticaPkg =
      isInformaticaService(service) && INFORMATICA_PACK_COMPATIBLE_SUBS.has(subService);
    const pkgChosen = showInformaticaPkg
      ? INFORMATICA_PACKAGES.find((p) => p.id === informaticaPkg)
      : undefined;
    const isWppOnly = pkgChosen?.id === "orcamento-wpp";
    const showWarranty = isWarrantyEligible(service, subService);
    const warrantyLine = showWarranty
      ? warrantyMode === "conserto"
        ? "*Modalidade:* Conserto autorizado a partir de R$ 299,99 — com garantia de 90 dias no serviço executado e garantia do fabricante nas peças trocadas."
        : "*Modalidade:* Orçamento sem compromisso — avaliação técnica primeiro; conserto só com seu aceite (a partir de R$ 299,99, garantia de 90 dias)."
      : "";
    const fallbackModality =
      !pkgChosen && !showWarranty
        ? "*Modalidade:* Orçamento sem compromisso — alinhamos tudo pelo WhatsApp antes de qualquer execução.\n*Política:* Orçamento por WhatsApp é *100% grátis*. Visita técnica presencial = *R$ 99,99* (até 30 min), *abatidos integralmente* do orçamento final se o serviço for aprovado."
        : "";
    // Condições de atendimento detalhadas para placa/TV/som.
    const warrantyConditions = showWarranty
      ? "*Condições:* Atendimento seg-sáb 8h-18h. Diagnóstico em ~24-48h após chegada à bancada. Garantia de 90 dias no serviço executado. Caso desistência ou orçamento não aprovado, é cobrada apenas a taxa de diagnóstico de R$ 99,99 (já inclui eventual coleta/devolução); aprovado, é abatida do total a partir de R$ 299,99."
      : "";
    const lines = [
      "*Nova solicitação via site — Mestre dos Serviços*",
      "",
      introForService(service),
      "",
      `*Serviço:* ${service}`,
      subInfo ? `*Tipo / Equipamento:* ${subInfo}` : "",
      pkgChosen
        ? `*Modalidade:* ${pkgChosen.label}${isWppOnly ? " (sem valor pré-fixado — alinhar pelo WhatsApp)" : ""}`
        : "",
      warrantyLine,
      fallbackModality,
      warrantyConditions,
      `*Descrição do problema/necessidade:* ${problem}`,
      `*Urgência:* ${urgency}`,
      whatsappPriceLine(service, neighborhood) ? `*Valor inicial:* ${whatsappPriceLine(service, neighborhood)}` : "",
      `*Tipo de imóvel:* ${propertyType}`,
      locationLine(finalCity, neighborhood),
      address ? `*Endereço:* ${address}` : "",
      complemento.trim() ? `*Complemento/Referência:* ${complemento.trim()}` : "",
      "",
      `*Nome:* ${name}`,
      `*Telefone:* ${phone}`,
    ].filter(Boolean) as string[];
    if (photos.length > 0) {
      lines.push("", `*Fotos anexadas (${photos.length}):*`);
      photos.forEach((p, i) => lines.push(`${i + 1}. ${p.url}`));
    }
    lines.push(
      "",
      `_Cliente leu e aceitou os Termos de Orçamento Pré-Aprovado — condições do serviço (${service}${pkgChosen ? " · " + pkgChosen.label : ""}${showWarranty ? " · " + (warrantyMode === "conserto" ? "Conserto a partir de R$ 300 (garantia 90 dias)" : "Orçamento sem compromisso") : ""}): ${getTermsCopy(service, pkgChosen?.id || "").body}_`,
      `_Aceite registrado em: ${new Date().toLocaleString("pt-BR")}_`
    );
    return lines.join("\n");
  };

  const handleSubmit = async () => {
    setAttempted((a) => ({ ...a, 4: true }));
    if (!valid.photosOk) {
      toast.error("Resolva os uploads de foto antes de enviar (tente novamente ou remova).");
      return;
    }
    if (!valid.city || !valid.neighborhood) {
      toast.error("Informe cidade e bairro antes de enviar.");
      return;
    }
    // O endereço e a confirmação vivem na etapa 2.3. Se faltarem, voltamos até lá:
    // avisar sem levar o usuário ao campo deixava a tela travada, sem saída visível.
    const goToAddressStep = (focusId: string, message: string) => {
      toast.error(message);
      setStep(2);
      setStep2Sub(2);
      setTimeout(() => {
        const el = document.getElementById(focusId);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
        (el as HTMLElement | null)?.focus?.();
      }, 250);
    };
    if (address.trim().length < 5) {
      goToAddressStep("endereco", "Informe o endereço (rua e número) antes de enviar.");
      return;
    }
    if (!addressConfirmed) {
      goToAddressStep("addr-confirm", "Confirme que o endereço está correto antes de enviar.");
      return;
    }
    if (focusFirstInvalid(["name", "phone", "accepted"])) return;
    const finalCity = city === "Outra" ? customCity.trim() : city;
    trackWhatsApp({
      surface: "quiz_submit",
      service,
      city: finalCity,
      neighborhood,
      label: `quiz_${(service || "geral").toLowerCase().replace(/\s+/g, "_")}`,
    });
    trackQuizSubmit({
      surface: "quiz_submit",
      service,
      city: finalCity,
      neighborhood,
      address,
      label: `quiz_${(service || "geral").toLowerCase().replace(/\s+/g, "_")}`,
    });
    // IMPORTANTE: abrir o WhatsApp ainda dentro do gesto de clique.
    // Qualquer `await` antes disso consome o gesto do usuário e o navegador
    // bloqueia a nova aba silenciosamente (sintoma: "clico e não acontece nada").
    const path = typeof window !== "undefined" ? window.location.pathname : "";
    const utm = new URLSearchParams({
      utm_source: "site",
      utm_medium: "whatsapp_cta",
      utm_campaign: (defaultService || service || "geral").toLowerCase().replace(/\s+/g, "-"),
      utm_content: (defaultNeighborhood || neighborhood || defaultCity || finalCity || "").toLowerCase().replace(/\s+/g, "-"),
      utm_term: path,
    }).toString();
    const waUrl = `https://wa.me/5541997452053?text=${encodeURIComponent(buildMessage())}&${utm}`;
    let waWindow: Window | null = null;
    try {
      waWindow = window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      waWindow = null;
    }
    // Popup bloqueado: NÃO navegamos agora — a navegação na própria aba
    // descarrega a página e cancela os inserts abaixo (lead perdido).
    // Guardamos a intenção e só redirecionamos depois de salvar tudo.
    const needsSameTabNav = !waWindow;
    if (needsSameTabNav) {
      toast.info("Abrindo o WhatsApp…");
    }


    try {
      await supabase.from("terms_acceptance").insert({
        nome: name,
        telefone: phone,
        servico: service,
      });
    } catch (e) {
      // não bloqueia o envio
    }
    // Persiste a solicitação completa para o painel admin
    try {
      await supabase.from("quiz_submissions").insert({
        nome: name,
        telefone: phone,
        servico: service,
        urgencia: urgency,
        descricao: problem,
        cidade: finalCity,
        bairro: neighborhood,
        endereco: address,
        custom_city: city === "Outra" ? customCity.trim() : null,
        photos: photos as any,
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 300) : null,
        status: "novo",
        detected_source: "modal",
      } as any);
      // Alerta imediato no WhatsApp do admin (CallMeBot)
      invokeFunction("notify-admin", {
        body: {
          type: "quiz",
          data: {
            nome: name, telefone: phone, servico: service,
            urgencia: urgency, descricao: problem,
            cidade: finalCity, bairro: neighborhood,
          },
        },
      }).catch(() => {});
    } catch (e) {
      // não bloqueia o envio do WhatsApp
    }
    // Persiste no histórico local (rua/número, complemento, bairro, cidade)
    // para alimentar datalists e auto-sugestão de complemento nas próximas visitas.
    try {
      saveAddressEntry({
        city: finalCity,
        neighborhood,
        address,
        complement: complemento,
      });
    } catch { /* localStorage indisponível — ignora */ }
    try {
      // dispara evento p/ GA4/GTM se existir
      // @ts-ignore
      window.dataLayer && window.dataLayer.push({
        event: "whatsapp_click",
        service, city, neighborhood, page: path,
      });
    } catch {}
    if (needsSameTabNav) {
      // Agora que tudo foi salvo, podemos sair da página com segurança.
      try {
        window.location.href = waUrl;
      } catch {
        toast.error("Não foi possível abrir o WhatsApp. Tente novamente.");
      }
      return;
    }
    onOpenChange(false);
    setTimeout(reset, 400);

  };

  // botões ficam sempre clicáveis para acionar mensagens de validação
  const allValid1 = valid.service && valid.problem;
  const allValid2 = valid.urgency && valid.propertyType && valid.city && valid.neighborhood;
  const allValid3 = valid.name && valid.phone && valid.accepted && valid.addressConfirmed && valid.photosOk;

  // 4 etapas: 1) Serviço/problema, 2) Urgência/local, 3) Conscientização de custos, 4) Contato.
  // Fast path pula etapa 2 — fica com 3 etapas visíveis.
  const TOTAL_STEPS = isFastPath ? 3 : 4;
  const stepIndex = isFastPath && step > 1 ? step - 1 : step;
  const stepCompletion =
    step === 1
      ? allValid1
        ? 1
        : 0
      : step === 2
        ? allValid2
          ? 1
          : 0
        : step === 3
          ? 1
          : allValid3
            ? 1
            : 0;
  const progressPct = Math.round(((stepIndex - 1 + stepCompletion) / TOTAL_STEPS) * 100);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] grid grid-rows-[auto_1fr_auto] gap-2 overflow-hidden">
        <DialogHeader className="space-y-1">
          <DialogTitle className="font-display text-lg">
            {introSeen ? (
              <>Atendimento via WhatsApp — {stepIndex}{step === 2 ? `.${step2Sub + 1}` : ""}/{TOTAL_STEPS}</>
            ) : (
              <>Como funciona o atendimento</>
            )}
          </DialogTitle>
          <DialogDescription className="text-xs">
            {introSeen
              ? "Responda 30s para o técnico já chegar com o contexto certo."
              : "Leia em 10 segundos antes de começar."}
          </DialogDescription>
          {introSeen && <MediaRequiredNotice step="quiz" className="mt-1" />}
          {introSeen && (
            <div className="mt-1 inline-flex items-center gap-1.5 self-start text-[11px] font-medium bg-primary/10 text-primary border border-primary/20 rounded-full px-2.5 py-1">
              <CheckCircle2 className="h-3 w-3" />
              Orçamento via WhatsApp = já é seu agendamento
            </div>
          )}
          {step === 1 && (inferredService || inferredCity || inferredNeighborhood) && (
            <div
              data-testid="quiz-context-summary"
              className="mt-2 flex items-start gap-2 text-xs bg-secondary/15 border border-secondary/30 rounded-lg p-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-secondary shrink-0 mt-0.5" />
              <span className="text-foreground/80">
                {inferredService ? "Detectamos que você está vendo" : "Atendimento"}
                {inferredService ? <> <strong>{inferredService}</strong></> : null}
                {inferredNeighborhood ? <> em <strong>{inferredNeighborhood}</strong></> : inferredCity ? <> em <strong>{inferredCity}</strong></> : null}
                {inferredNeighborhood && inferredCity ? <>, <strong>{inferredCity}</strong></> : null}
                . Já preenchemos para você — confira e siga.
              </span>
            </div>
          )}
          {introSeen && (
            <div className="mt-1">
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto pr-1 -mr-1 space-y-3">
        {!introSeen && (
          <div className="space-y-3">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-2">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    O orçamento pelo WhatsApp <span className="text-primary">já é o seu agendamento</span>.
                  </p>
                  <p className="text-xs text-foreground/80 mt-1">
                    Você manda fotos/vídeo, o técnico responde com a faixa de preço e <strong>combina dia e horário no mesmo chat</strong>. Sem retorno por e-mail, sem fila, sem ligação.
                  </p>
                </div>
              </div>
            </div>
            <ul className="text-sm text-foreground/85 space-y-1.5">
              <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Resposta humana em minutos — técnico responsável pela rota.</li>
              <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Orçamento por WhatsApp: <strong>100% grátis</strong> e sem compromisso.</li>
              <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Visita técnica presencial: <strong>R$ 99,99</strong> (até 30 min) — <strong>abatida 100%</strong> se fechar o serviço.</li>
              <li className="flex gap-2"><span className="text-primary font-bold">✓</span> Curitiba é uma cidade <strong>cara</strong>: entregamos qualidade com garantia, não preço de marketplace.</li>
            </ul>
            <p className="text-[11px] text-muted-foreground">
              Próximas etapas: serviço → fotos → contato. Você pode voltar nesta tela a qualquer momento.
            </p>
          </div>
        )}
        {introSeen && (
          <>

        {detectedHint && !detectedHint.dismissed && step === 1 && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-xs"
          >
            <MapPin className="h-3.5 w-3.5 mt-0.5 text-primary shrink-0" />
            <div className="flex-1">
              Detectamos que você está em{" "}
              <strong>{detectedHint.city}</strong>
              <span className="text-muted-foreground">
                {" "}
                ({detectedHint.source === "gps" ? "GPS" : "IP, aproximado"}).
              </span>{" "}
              Atender aqui mesmo?
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                className="text-primary font-semibold hover:underline"
                onClick={() => {
                  if (detectedHint.city) {
                    setCity(detectedHint.city);
                    setUserLocation({
                      city: detectedHint.city,
                      neighborhood,
                      source: detectedHint.source,
                    });
                    logLocationConsent({
                      source: detectedHint.source,
                      city: detectedHint.city,
                      consent: true,
                    });
                  }
                  setDetectedHint({ ...detectedHint, dismissed: true });
                }}
              >
                Sim
              </button>
              <span className="text-muted-foreground">·</span>
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground hover:underline"
                onClick={() => {
                  logLocationConsent({
                    source: "manual",
                    city: detectedHint.city,
                    consent: false,
                  });
                  setDetectedHint({ ...detectedHint, dismissed: true });
                }}
              >
                Escolher outra
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-2.5">
            {/* Modo UNIVERSAL (apenas /): usuário escolhe categoria livremente */}
            {!isContextual && (
              <div ref={refs.service}>
                <Label className="mb-1.5 block text-xs">Qual serviço você precisa?</Label>
                <RadioGroup value={service} onValueChange={setService} className={fieldClass("service", "grid grid-cols-2 gap-1.5 rounded-lg p-0.5")}>
                  {SERVICES.map((s) => (
                    <Label
                      key={s}
                      className="flex items-center gap-2 border border-border rounded-md px-2 py-1.5 cursor-pointer hover:bg-muted text-xs"
                    >
                      <RadioGroupItem value={s} />
                      {s}
                    </Label>
                  ))}
                </RadioGroup>
                {attempted[1] && !valid.service && (
                  <p className="text-[11px] text-red-600 mt-1">Selecione um serviço.</p>
                )}
              </div>
            )}

            {/* Modo CONTEXTUAL: mostra serviço detectado + subserviços da página */}
            {isContextual && (
              <>
                <div className="rounded-lg border border-primary/30 bg-primary/5 px-2.5 py-1.5 text-xs">
                  <span className="text-muted-foreground">Serviço:</span>{" "}
                  <strong className="text-foreground">{service}</strong>
                  {inferredSubService && (
                    <>
                      <span className="text-muted-foreground"> · </span>
                      <strong className="text-foreground">{inferredSubService}</strong>
                    </>
                  )}
                  <span className="block text-[10px] text-muted-foreground">
                    Detectado pela página. Atendimento direto com o técnico.
                  </span>
                </div>
                {SUBSERVICES_BY_SERVICE[service] && (
                  <div>
                    <Label className="mb-1.5 block text-xs">O que você precisa em {service}?</Label>
                    <RadioGroup
                      value={subService}
                      onValueChange={setSubService}
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {SUBSERVICES_BY_SERVICE[service].map((s) => (
                        <Label
                          key={s}
                          className="flex items-center gap-2 border border-border rounded-md px-2 py-1.5 cursor-pointer hover:bg-muted text-xs"
                        >
                          <RadioGroupItem value={s} />
                          <span>{s}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                    {attempted[1] && !valid.problem && (
                      <p className="text-[11px] text-red-600 mt-1">
                        Escolha uma opção (ou marque "Outro" e descreva abaixo).
                      </p>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Descrição: sempre na home; em modo contextual aparece com "Outro"
                ou quando o serviço não tem lista de subserviços (evita beco sem saída). */}
            {(!isContextual || subService === "Outro" || !SUBSERVICES_BY_SERVICE[service]) && (
              <div>
                <Label htmlFor="problem" className="text-xs">
                  {subService === "Outro"
                    ? "Descreva o que você precisa"
                    : "Descreva o problema ou o que precisa"}
                </Label>
                <Textarea
                  id="problem"
                  ref={refs.problem}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder={getProblemPlaceholder(service, subService)}
                  rows={2}
                  aria-invalid={attempted[1] && !valid.problem ? true : undefined}
                  data-highlight={highlightField === "problem" ? "true" : undefined}
                  className={fieldClass("problem")}
                />

                {attempted[1] && !valid.problem && (
                  <p className="text-[11px] text-red-600 mt-1">Descreva com pelo menos 5 caracteres.</p>
                )}
              </div>
            )}

            {/* Expander para revisar/ajustar dados pré-preenchidos no fast-path */}
            {isFastPath && (
              <div className="rounded-lg border border-border bg-muted/30">
                <button
                  type="button"
                  onClick={() => setShowFastPathReview((v) => !v)}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs font-medium text-foreground"
                  aria-expanded={showFastPathReview}
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-secondary" />
                    Pré-preenchido: <strong>{urgency || "—"}</strong> · <strong>{propertyType || "—"}</strong> · <strong>{city === "Outra" ? customCity : city || "—"}</strong>
                    {neighborhood ? <> / <strong>{neighborhood}</strong></> : null}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${showFastPathReview ? "rotate-180" : ""}`}
                  />
                </button>
                {showFastPathReview && (
                  <div className="px-2.5 pb-2.5 pt-1 space-y-2 border-t border-border/60">
                    <div>
                      <Label className="mb-1 block text-[11px]">Urgência</Label>
                       <RadioGroup value={urgency} onValueChange={setUrgency} className="grid grid-cols-2 gap-1.5">
                        {getUrgencies().map((u) => (
                          <Label key={u} className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 cursor-pointer hover:bg-muted text-[11px]">
                            <RadioGroupItem value={u} />
                            {u}
                          </Label>
                        ))}
                      </RadioGroup>
                    </div>
                    <div>
                      <Label className="mb-1 block text-[11px]">Tipo de imóvel</Label>
                      <RadioGroup value={propertyType} onValueChange={setPropertyType} className="flex flex-wrap gap-1.5">
                        {PROPERTY_TYPES.map((p) => (
                          <Label key={p} className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 cursor-pointer hover:bg-muted text-[11px]">
                            <RadioGroupItem value={p} />
                            {p}
                          </Label>
                        ))}
                      </RadioGroup>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="mb-1 block text-[11px]">Cidade</Label>
                        <Input
                          list="mds-cidades-sugestoes-fp"
                          value={city === "Outra" ? customCity : city}
                          onChange={(e) => {
                            setLocationSource("manual");
                            setAddressConfirmed(false);
                            const v = e.target.value;
                            if (CITIES.includes(v) && v !== "Outra") {
                              setCity(v);
                              setCustomCity("");
                            } else {
                              setCity("Outra");
                              setCustomCity(v);
                            }
                          }}
                          className="h-8 text-xs"
                        />
                        <datalist id="mds-cidades-sugestoes-fp">
                          {CITIES.filter((c) => c !== "Outra").map((c) => (
                            <option key={c} value={c} />
                          ))}
                        </datalist>
                      </div>
                      <div>
                        <Label className="mb-1 block text-[11px]">Bairro</Label>
                        <Input
                          list="mds-bairros-sugestoes-fp"
                          value={neighborhood}
                          onChange={(e) => {
                            setNeighborhood(e.target.value);
                            setAddressConfirmed(false);
                          }}
                          className="h-8 text-xs"
                        />
                        <datalist id="mds-bairros-sugestoes-fp">
                          {(BAIRROS_POR_CIDADE[city === "Outra" ? customCity : city] || []).map((b) => (
                            <option key={b} value={b} />
                          ))}
                          {historyBairros.map((b) => (
                            <option key={`h-${b}`} value={b} />
                          ))}
                        </datalist>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                      Ajuste o que estiver diferente. Mudanças aqui pulam direto para o contato.
                    </p>
                  </div>
                )}
              </div>
            )}

          </div>
        )}

        {step === 2 && (
          <div className="space-y-2.5">
            {step2Sub === 0 && (
            <div ref={refs.urgency}>
              <Label className="mb-1.5 block text-xs">Qual a urgência?</Label>
              <RadioGroup value={urgency} onValueChange={setUrgency} className={fieldClass("urgency", "grid grid-cols-2 gap-1.5 rounded-lg p-0.5")}>
                {getUrgencies().map((u) => (
                  <Label key={u} className="flex items-center gap-2 border border-border rounded-md px-2 py-1.5 cursor-pointer hover:bg-muted text-xs">
                    <RadioGroupItem value={u} />
                    {u}
                  </Label>
                ))}
              </RadioGroup>
              {attempted[2] && !valid.urgency && (
                <p className="text-[11px] text-red-600 mt-1">Selecione a urgência.</p>
              )}
            </div>
            )}
            {step2Sub === 1 && (
            <>
            <div ref={refs.propertyType}>
              <Label className="mb-1.5 block text-xs">Tipo de imóvel</Label>
              <RadioGroup value={propertyType} onValueChange={setPropertyType} className={fieldClass("propertyType", "flex flex-wrap gap-1.5 rounded-lg p-0.5")}>
                {PROPERTY_TYPES.map((p) => (
                  <Label key={p} className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 cursor-pointer hover:bg-muted text-xs">
                    <RadioGroupItem value={p} />
                    {p}
                  </Label>
                ))}
              </RadioGroup>
              {attempted[2] && !valid.propertyType && (
                <p className="text-[11px] text-red-600 mt-1">Escolha o tipo de imóvel.</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {geoFallback && !city && !customCity && (
                <div
                  data-testid="quiz-location-fallback"
                  className="col-span-2 rounded-md border border-secondary/40 bg-secondary/10 px-2.5 py-2 text-[11px] leading-snug text-foreground/90"
                  role="status"
                >
                  Não conseguimos identificar sua região automaticamente.{" "}
                  <strong>Informe cidade e bairro abaixo</strong> — a mensagem do WhatsApp já sai pronta com esses dados.
                </div>
              )}
              <div>
                <Label className="mb-1 block text-xs flex items-center justify-between gap-1">
                  <span>Cidade</span>
                  {locationSource && locationSource !== "manual" && (city || customCity) && (
                    <button
                      type="button"
                      className="text-[10px] text-muted-foreground hover:text-foreground underline"
                      onClick={() => {
                        setLocationSource("manual");
                        manualLocationRef.current = true;
                        setCity("");
                        setCustomCity("");
                        setNeighborhood("");
                        setAddressConfirmed(false);
                      }}
                      title="Desfazer sugestão e digitar manualmente"
                    >
                      desfazer ({locationSource === "gps" ? "GPS" : locationSource === "ip" ? "IP" : "página"})
                    </button>
                  )}
                </Label>
                <Input
                  list="mds-cidades-sugestoes"
                  value={city === "Outra" ? customCity : city}
                  onChange={(e) => {
                    setLocationSource("manual");
                    manualLocationRef.current = true;
                    setGeoFallback(false);
                    setAddressConfirmed(false);
                    const v = e.target.value;
                    if (CITIES.includes(v) && v !== "Outra") {
                      setCity(v);
                      setCustomCity("");
                    } else {
                      setCity("Outra");
                      setCustomCity(v);
                    }
                  }}
                  placeholder={detectedHint?.city ? `Ex: ${detectedHint.city}` : "Ex: Curitiba, São José dos Pinhais…"}
                  className={fieldClass("city", "h-9")}
                />
                <datalist id="mds-cidades-sugestoes">
                  {detectedHint?.city && !CITIES.includes(detectedHint.city) && (
                    <option value={detectedHint.city} />
                  )}
                  {CITIES.filter((c) => c !== "Outra").map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {attempted[2] && !valid.city && (
                  <p className="text-[11px] text-red-600 mt-1">Selecione a cidade.</p>
                )}
                {city === "Outra" && customCity.trim().length >= 2 && (
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Fora de Curitiba/RM atendemos via parceiros locais.
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="bairro" className="text-xs">Bairro *</Label>
                <Input
                  id="bairro"
                  ref={refs.neighborhood}
                  list="mds-bairros-sugestoes"
                  value={neighborhood}
                  onChange={(e) => {
                    setNeighborhood(e.target.value);
                    manualLocationRef.current = true;
                    setGeoFallback(false);
                    setAddressConfirmed(false);
                  }}
                  placeholder={BAIRRO_HINT_BY_SERVICE[service] || "Ex: Batel, Centro…"}
                  className={fieldClass("neighborhood", "h-9")}
                />
                <datalist id="mds-bairros-sugestoes">
                  {(BAIRROS_POR_CIDADE[city === "Outra" ? customCity : city] || []).map((b) => (
                    <option key={b} value={b} />
                  ))}
                  {historyBairros.map((b) => (
                    <option key={`h-${b}`} value={b} />
                  ))}
                </datalist>
                {bairroSuggestions.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1" role="group" aria-label="Sugestões de bairro">
                    <span className="text-[10px] text-muted-foreground self-center mr-0.5">Não é esse? →</span>
                    {bairroSuggestions.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => {
                          setNeighborhood(b);
                          setBairroSuggestions([]);
                          setAddressConfirmed(false);
                        }}
                        className="text-[10px] px-2 py-0.5 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                )}
                {attempted[2] && !valid.neighborhood && (
                  <p className="text-[11px] text-red-600 mt-1">Informe seu bairro.</p>
                )}
              </div>
            </div>
            </>
            )}
            {step2Sub === 2 && (
            <>
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <Label htmlFor="endereco" className="text-xs">Endereço (rua, número)</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1 text-[11px] px-2"
                  disabled={geoLoading}
                  ref={geoBtnRef}
                  onClick={async () => {
                    setGeoLoading(true);
                    // Fallback IP/operadora — usado se GPS falhar ou indisponível.
                    const ipFallback = async () => {
                      const { detectByIP } = await import("@/lib/userLocation");
                      const { logLocationConsent } = await import("@/lib/locationConsent");
                      const r = await detectByIP();
                      if (!r?.city) {
                        logLocationConsent({ source: "error", provider: "ip-cascade", consent: false });
                        return false;
                      }
                      if (CITIES.includes(r.city)) setCity(r.city);
                      else { setCity("Outra"); setCustomCity(r.city); }
                      setLocationSource("ip");
                      logLocationConsent({
                        source: "ip",
                        provider: r.provider,
                        city: r.city,
                        region: r.region,
                        country: r.country,
                        consent: true,
                      });
                      toast.message(
                        `Cidade aproximada por IP: ${r.city}. Confirme o endereço exato abaixo.`
                      );
                      return true;
                    };
                    if (!navigator.geolocation) {
                      const ok = await ipFallback();
                      if (!ok) toast.error("Sem GPS e sem IP — preencha manualmente.");
                      setGeoLoading(false);
                      return;
                    }
                    try {
                      const pos = await new Promise<GeolocationPosition>((res, rej) =>
                        navigator.geolocation.getCurrentPosition(res, rej, {
                          enableHighAccuracy: true,
                          timeout: 10000,
                          maximumAge: 60000,
                        })
                      );
                      const { latitude, longitude } = pos.coords;
                      const accuracy = pos.coords.accuracy || 0;
                      const r = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=18`,
                        { headers: { Accept: "application/json" } }
                      );
                      const data = await r.json();
                      const a = data?.address || {};
                      const detectedCity =
                        a.city || a.town || a.village || a.municipality || a.county || "";
                      const detectedNeighborhood =
                        a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
                      const street = a.road || a.pedestrian || a.cycleway || "";
                      const detectedNumber = a.house_number || "";
                      const fullAddr = [street, detectedNumber].filter(Boolean).join(", ");
                      setGpsStreet(street);
                      setHouseNumber(detectedNumber);
                      setNeedsHouseNumber(!!street && !detectedNumber);
                      if (detectedCity) {
                        if (CITIES.includes(detectedCity)) {
                          setCity(detectedCity);
                        } else {
                          setCity("Outra");
                          setCustomCity(detectedCity);
                        }
                      }
                      if (detectedNeighborhood) setNeighborhood(detectedNeighborhood);
                      if (fullAddr) setAddress(fullAddr);
                      // Sugere até 6 bairros próximos da cidade detectada para
                      // o usuário corrigir rapidamente caso o bairro do GPS esteja errado.
                      const cityKey = CITIES.includes(detectedCity) ? detectedCity : (city === "Outra" ? customCity : city);
                      const list = BAIRROS_POR_CIDADE[cityKey] || [];
                      const suggested = list
                        .filter((b) => b !== detectedNeighborhood)
                        .slice(0, 6);
                      setBairroSuggestions(suggested);
                      const suggestions = [
                        fullAddr,
                        street,
                        data?.display_name?.split(",").slice(0, 2).join(",").trim(),
                      ].filter(Boolean) as string[];
                      setAddressSuggestions(Array.from(new Set(suggestions)));
                      setLocationSource("gps");
                      setAddressConfirmed(false);
                      setUserLocation({
                        city: detectedCity || city,
                        neighborhood: detectedNeighborhood || neighborhood,
                        source: "gps",
                      });
                      const { logLocationConsent } = await import("@/lib/locationConsent");
                      logLocationConsent({
                        source: "gps",
                        provider: "nominatim",
                        city: detectedCity || city,
                        neighborhood: detectedNeighborhood || neighborhood,
                        consent: true,
                      });
                      if (accuracy > 200) {
                        toast.warning(
                          `Precisão baixa (~${Math.round(accuracy)}m). Escolha o endereço exato abaixo.`
                        );
                      } else {
                        toast.success("Endereço detectado — confira e confirme abaixo.");
                      }
                    } catch {
                      const { logLocationConsent } = await import("@/lib/locationConsent");
                      logLocationConsent({ source: "denied", provider: "gps", consent: false });
                      const ok = await ipFallback();
                      if (!ok) toast.error("GPS e IP falharam — preencha manualmente.");
                    } finally {
                      setGeoLoading(false);
                    }
                  }}
                >
                  {geoLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <MapPin className="h-3.5 w-3.5" />
                  )}
                  Usar minha localização
                </Button>
              </div>
              <Input
                id="endereco"
                list="mds-enderecos-sugestoes"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setAddressConfirmed(false);
                  // Se o usuário editar manualmente e já tiver número, esconde o prompt.
                  if (/\d/.test(e.target.value)) setNeedsHouseNumber(false);
                }}
                placeholder="Ex: Rua das Flores, 123 — apto 402"
                className="h-9"
              />
              <datalist id="mds-enderecos-sugestoes">
                {addressSuggestions.map((a) => (
                  <option key={a} value={a} />
                ))}
                {historyAddresses.map((a) => (
                  <option key={`h-${a}`} value={a} />
                ))}
              </datalist>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {locationSource === "gps"
                  ? "Sugerido por GPS — confira ou edite."
                  : locationSource === "ip"
                  ? "Cidade aproximada por IP — confirme o endereço exato."
                  : "Toque em \"Usar localização\" para preencher automaticamente."}
              </p>
              {needsHouseNumber && (
                <div className="mt-2 rounded-md border border-amber-500 bg-amber-50 dark:bg-amber-950/30 p-2.5">
                  <Label htmlFor="house-number" className="text-xs font-semibold text-amber-900 dark:text-amber-100">
                    Qual o número da residência? *
                  </Label>
                  <p className="text-[10px] text-amber-800/80 dark:text-amber-200/80 mb-1.5 leading-snug">
                    O GPS encontrou apenas <strong>{gpsStreet || "a rua"}</strong>{neighborhood ? <> em <strong>{neighborhood}</strong></> : null}. Informe o nº (e complemento, se houver) para finalizar.
                  </p>
                  <div className="flex gap-1.5">
                    <Input
                      id="house-number"
                      inputMode="numeric"
                      autoFocus
                      value={houseNumber}
                      onChange={(e) => {
                        const v = e.target.value;
                        setHouseNumber(v);
                        const next = [gpsStreet, v].filter(Boolean).join(", ");
                        if (next) {
                          setAddress(next);
                          setAddressConfirmed(false);
                        }
                      }}
                      placeholder="Ex: 123 (apto 402)"
                      className="h-8 text-xs flex-1"
                    />
                    <Button
                      type="button"
                      size="sm"
                      className="h-8 text-xs"
                      disabled={!houseNumber.trim()}
                      onClick={() => setNeedsHouseNumber(false)}
                    >
                      Confirmar nº
                    </Button>
                  </div>
                </div>
              )}
              {address.trim().length > 0 && (
                <label
                  htmlFor="addr-confirm"
                  className={`mt-2 rounded-md border px-3 py-2.5 flex items-center gap-3 text-xs cursor-pointer select-none transition-colors ${
                    addressConfirmed
                      ? "border-green-600 bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-100"
                      : needsHouseNumber
                      ? "border-muted bg-muted/40 text-muted-foreground opacity-70 cursor-not-allowed"
                      : "border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100"
                  }`}
                >
                  <Checkbox
                    id="addr-confirm"
                    checked={addressConfirmed}
                    disabled={needsHouseNumber}
                    onCheckedChange={(v) => setAddressConfirmed(!!v)}
                    className="h-5 w-5 border-2 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 data-[state=checked]:text-white"
                  />
                  <span className="flex-1 leading-snug font-medium">
                    {needsHouseNumber
                      ? "Informe o número da residência acima para confirmar."
                      : "Confirmo que o endereço está correto (rua + número)."}
                  </span>
                </label>
              )}
              {(address.trim().length > 0 || houseNumber.trim().length > 0) && (
                <div className="mt-2">
                  <Label htmlFor="complemento" className="text-xs text-muted-foreground">
                    Complemento / referência (opcional)
                  </Label>
                  <Input
                    id="complemento"
                    value={complemento}
                    onChange={(e) => setComplemento(e.target.value)}
                    placeholder="Ex: apto 402 bl B, sala 12, próx. à padaria…"
                    className="h-9 mt-1"
                    maxLength={120}
                  />
                </div>
              )}
              {isWarrantyEligible(service, subService) && (
                <div className="mt-3 rounded-md border border-border bg-muted/30 p-2.5 text-[11px] text-muted-foreground">
                  <strong className="text-foreground">Coleta/Entrega:</strong> sem custo extra — está incluída na taxa de diagnóstico de <strong>R$ 99,99</strong>, cobrada apenas em caso de desistência ou orçamento não aprovado. Aprovando o reparo (a partir de <strong>R$ 299,99</strong>), a taxa é abatida do total. Detalhes finalizados pelo WhatsApp.
                </div>
              )}
            </div>
            <div>
              <Label className="mb-2 block flex items-center gap-2">
                <Camera className="h-4 w-4" /> Fotos do problema (opcional, até 5)
              </Label>
              {(() => {
                const s = `${service} ${subService}`.toLowerCase();
                const sugerir = /(tv|som|placa|gpu|eletr[oô]nic|macbook|iphone|notebook|console|playstation|xbox|videogame)/.test(s);
                if (!sugerir) return null;
                return (
                  <div className="mb-2 rounded-md border border-secondary/40 bg-secondary/10 p-2 text-[11px] text-foreground leading-snug">
                    <strong>Dica:</strong> para esse tipo de equipamento, 1–3 fotos
                    (placa/parte traseira, etiqueta com modelo e área do defeito)
                    ajudam a antecipar o diagnóstico no WhatsApp.
                  </div>
                );
              })()}
              <div className="flex flex-wrap gap-2 mb-2">
                {photos.map((p, i) => (
                  <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-border bg-muted">
                    <QuizPhotoThumb url={p.url} alt={p.name} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((arr) => arr.filter((_, idx) => idx !== i))}
                      className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5"
                      aria-label="Remover"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {photos.length < 5 && (
                  <label className="w-16 h-16 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary text-muted-foreground hover:text-primary">
                    {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Camera className="h-5 w-5" />}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/heic"
                      multiple
                      hidden
                      onChange={(e) => handlePhotos(e.target.files)}
                      disabled={uploading}
                    />
                  </label>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Acelera o orçamento. As fotos viram links na mensagem do WhatsApp.
              </p>
              {failedUploads.length > 0 && (
                <div className="mt-2 rounded-lg border border-red-500/50 bg-red-500/5 p-3 space-y-2">
                  <div className="flex items-start gap-2 text-xs">
                    <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="font-semibold text-red-700">
                        {failedUploads.length} foto(s) falharam no upload
                      </p>
                      <ul className="text-red-700/80 list-disc pl-4 mt-1 space-y-0.5">
                        {failedUploads.map((f, i) => (
                          <li key={i} className="break-all">
                            {f.file.name}: {f.error}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={retryFailed}
                      disabled={uploading}
                      className="gap-1.5 h-8"
                    >
                      {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RotateCw className="h-3.5 w-3.5" />}
                      Tentar novamente
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setFailedUploads([])}
                      className="h-8"
                    >
                      Descartar
                    </Button>
                  </div>
                  <p className="text-[11px] text-red-700/80">
                    O envio fica bloqueado enquanto houver falhas — assim a prévia das fotos
                    permanece consistente.
                  </p>
                </div>
              )}
              {uploadLog.length > 0 && (
                <div className="mt-2 rounded-lg border border-border bg-muted/30 p-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setShowLog((v) => !v)}
                    className="w-full text-left flex items-center justify-between font-medium text-foreground"
                  >
                    <span>
                      Log de uploads ({uploadLog.length}) — {uploadLog.filter((l) => l.status === "ok").length} ok / {uploadLog.filter((l) => l.status === "fail").length} falhas
                    </span>
                    <span className="text-muted-foreground">{showLog ? "ocultar" : "ver"}</span>
                  </button>
                  {showLog && (
                    <div className="mt-2 max-h-40 overflow-auto space-y-1 font-mono">
                      {uploadLog.map((l, i) => (
                        <div
                          key={i}
                          className={`flex flex-wrap gap-x-2 ${l.status === "fail" ? "text-red-700" : "text-emerald-700"}`}
                        >
                          <span>{new Date(l.at).toLocaleTimeString("pt-BR")}</span>
                          <span>#{l.attempt}</span>
                          <span className="uppercase">{l.status}</span>
                          <span className="break-all">{l.file}</span>
                          <span className="text-muted-foreground">{Math.round(l.size / 1024)}kb</span>
                          {l.error && <span className="break-all">— {l.error}</span>}
                        </div>
                      ))}
                      <div className="pt-1 flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setUploadLog([]);
                            try { localStorage.removeItem(UPLOAD_LOG_KEY); } catch {}
                          }}
                          className="text-muted-foreground underline"
                        >
                          limpar log
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const csv =
                              "timestamp,attempt,status,file,size_bytes,error\n" +
                              uploadLog
                                .map((l) =>
                                  [l.at, l.attempt, l.status, l.file, l.size, l.error || ""]
                                    .map((v) => `"${String(v).replace(/"/g, '""')}"`)
                                    .join(",")
                                )
                                .join("\n");
                            const blob = new Blob([csv], { type: "text/csv" });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `mds-upload-log-${new Date().toISOString().slice(0, 10)}.csv`;
                            a.click();
                            URL.revokeObjectURL(url);
                          }}
                          className="text-primary underline"
                        >
                          exportar CSV
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            </>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Orçamento via WhatsApp: 100% grátis
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-relaxed mt-0.5">
                    Conversa, fotos, vídeos e estimativa por mensagem não têm
                    custo. Você só decide o próximo passo depois de receber a
                    proposta.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    Visita técnica presencial: R$ 99,99 (até 30 min)
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Cobre deslocamento, tempo do técnico e o laudo de
                    diagnóstico no local. Esse valor é{" "}
                    <strong className="text-foreground">
                      100% abatido do orçamento final
                    </strong>{" "}
                    se você aprovar a execução do serviço — ou seja, fechando
                    com a gente a visita sai de graça.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Na próxima etapa você confirma seu contato e nós retornamos pelo
              WhatsApp para combinar o melhor caminho — orçamento por mensagem
              ou agendamento da visita.
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-2.5">
            {/* Garantia & Condições — somente para placa de vídeo, TV e som.
                Define a modalidade ("orçamento sem compromisso" vs "conserto
                a partir de R$ 300 com garantia de 90 dias") incluída no texto
                final enviado ao WhatsApp. */}
            {isWarrantyEligible(service, subService) && (
              <div className="rounded-lg border border-secondary/40 bg-secondary/10 p-2">
                <Label className="mb-1 block font-semibold text-foreground text-xs">
                  Garantia & condições do conserto
                </Label>
                <p className="text-[10px] text-muted-foreground leading-tight mb-1.5">
                  Conserto realizado tem <strong>90 dias de garantia</strong> no serviço; peças trocadas seguem garantia do fabricante. Diagnóstico em bancada e orçamento sem custo se você não autorizar o conserto.
                </p>
                <RadioGroup
                  value={warrantyMode}
                  onValueChange={(v) => setWarrantyMode(v as "orcamento" | "conserto")}
                  className="space-y-1"
                >
                  <Label className="flex items-start gap-2 cursor-pointer rounded-md border border-border bg-background px-2 py-1.5 hover:border-primary">
                    <RadioGroupItem value="orcamento" className="mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-foreground text-xs leading-tight">
                        Orçamento sem compromisso
                      </div>
                      <div className="text-[10px] text-muted-foreground leading-tight">
                        Avaliação técnica primeiro. Você só paga se autorizar o conserto.
                      </div>
                    </div>
                  </Label>
                  <Label className="flex items-start gap-2 cursor-pointer rounded-md border border-border bg-background px-2 py-1.5 hover:border-primary">
                    <RadioGroupItem value="conserto" className="mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-foreground text-xs leading-tight">
                        Quero o conserto (a partir de R$ 299,99)
                      </div>
                      <div className="text-[10px] text-muted-foreground leading-tight">
                        Já autorizo o reparo após orçamento. Garantia de 90 dias no serviço executado.
                      </div>
                    </div>
                  </Label>
                </RadioGroup>
              </div>
            )}
            {/* Modalidade — só aparece para subserviços de Informática
                compatíveis com a tabela de pacotes. Para os demais (e para
                outras categorias) o envio segue silenciosamente como
                "Orçamento via WhatsApp sem compromisso". */}
            {isInformaticaService(service) && INFORMATICA_PACK_COMPATIBLE_SUBS.has(subService) && (
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-2">
                <Label className="mb-1 block font-semibold text-foreground text-xs">
                  Como prefere prosseguir?
                </Label>
                <RadioGroup
                  value={informaticaPkg}
                  onValueChange={(v) => setInformaticaPkg(v as InformaticaPackageId)}
                  className="space-y-1"
                >
                  {INFORMATICA_PACKAGES.filter((p) => p.id !== "coleta").map((p) => (
                    <Label
                      key={p.id}
                      className="flex items-start gap-2 cursor-pointer rounded-md border border-border bg-background px-2 py-1.5 hover:border-primary"
                    >
                      <RadioGroupItem value={p.id} className="mt-0.5" />
                      <div className="flex-1">
                        <div className="font-medium text-foreground text-xs leading-tight">{p.label}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{p.body}</div>
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="nome" className="text-xs">Nome</Label>
                <Input id="nome" ref={refs.name} value={name} onChange={(e) => setName(e.target.value)} className={fieldClass("name", "h-9")} />
                {attempted[4] && !valid.name && (
                  <p className="text-[11px] text-red-600">Mín. 2 caracteres.</p>
                )}
              </div>
              <div>
                <Label htmlFor="tel" className="text-xs">WhatsApp</Label>
                <Input
                  id="tel"
                  ref={refs.phone}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={16}
                  value={phone}
                  onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                  placeholder="(41) 9 9999-9999"
                  className={fieldClass("phone", "h-9")}
                />
                {attempted[4] && !valid.phone && (
                  <p className="text-[11px] text-red-600">Telefone inválido.</p>
                )}
              </div>
            </div>

            <div ref={refs.accepted} className={`bg-muted/40 border rounded-lg px-2.5 py-2 ${attempted[4] ? (valid.accepted ? "border-green-500" : "border-red-500") : "border-border"}`}>
              <Label className="flex items-start gap-2 cursor-pointer text-[11px] leading-snug">
                <Checkbox checked={accepted} onCheckedChange={(v) => setAccepted(v === true)} className="mt-0.5" />
                <span>
                  Li e aceito os{" "}
                  <Link to="/termos-orcamento-pre-aprovado" target="_blank" className="text-primary underline font-medium">
                    Termos de Orçamento Pré-Aprovado
                  </Link>
                  {" "}— {getTermsCopy(service, informaticaPkg).title.toLowerCase()}.
                </span>
              </Label>
              {attempted[4] && !valid.accepted && (
                <p className="text-xs text-red-600 mt-1">Você precisa aceitar os termos.</p>
              )}
            </div>
          </div>
        )}

          </>
        )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2 border-t pt-3 bg-background">
          {!introSeen ? (
            <Button
              onClick={() => setIntroSeen(true)}
              className="gap-2 w-full sm:w-auto"
            >
              Entendi, começar <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <>
          {(step > 1 || (step === 2 && step2Sub > 0)) && (
            <Button
              variant="outline"
              onClick={() => {
                if (step === 2 && step2Sub > 0) {
                  setStep2Sub(step2Sub - 1);
                  return;
                }
                if (isFastPath && step === 3) {
                  setStep(1);
                  return;
                }
                if (step === 3) {
                  // voltar de step3 cai na última microetapa da step2
                  setStep(2);
                  setStep2Sub(2);
                  return;
                }
                setStep(step - 1);
              }}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" /> Voltar
            </Button>
          )}
          {step === 1 && (
            <Button
              variant="ghost"
              onClick={() => setIntroSeen(false)}
              className="gap-2 text-xs text-muted-foreground"
              size="sm"
            >
              <ArrowLeft className="h-3 w-3" /> Ver como funciona
            </Button>
          )}
          {step < 4 && (
            <Button
              onClick={handleNext}
              className="gap-2"
            >
              {isFastPath && step === 1
                ? "Ver custos e continuar"
                : step === 3
                  ? "Ir para contato"
                  : "Continuar"}{" "}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
          {step === 4 && (
            <Button
              onClick={handleSubmit}
              className="gap-2 bg-[#0d7a56] hover:bg-[#075E54] text-white"
            >
              <MessageCircle className="h-4 w-4" /> Enviar pelo WhatsApp
            </Button>
          )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsAppQuizDialog;