import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { A as trackWhatsApp, C as trackQuizStep, T as trackQuizSubmit, b as trackQuizFastPath, w as trackQuizStepSkipped, x as trackQuizInvalidParams } from "./track-BM69EJCD.mjs";
import { n as whatsappPriceLine } from "./serviceStartingCopy-DPk3IH51.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, G as RotateCw, Hn as CircleCheck, Jn as ChevronDown, Ot as MapPin, Qn as Camera, n as X, vr as ArrowRight, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as getUserLocation, r as detectByIP, s as setUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as isHojeAvailableBrasilia } from "./urgencyWindow-kRi43TdX.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as BAIRROS_TOP } from "./bairroServicos-C8VwjGf5.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { t as CAPITAIS_POR_REGIAO } from "./capitaisBrasil-Nrr5mipR.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-Ce3SBk7X.mjs";
import { t as uploadQuizMedia } from "./quizUpload-YrdR95Wr.mjs";
import { n as locationLine, t as introForService } from "./whatsappTemplates-DNM8ex5g.mjs";
import { t as detectRouteContext } from "./routeContext-CthDla9N.mjs";
import { n as logLocationConsent } from "./locationConsent-ByA58PoS.mjs";
import { t as QuizPhotoThumb } from "./QuizPhotoThumb-BvjVvH9z.mjs";
import { t as findCanonicalBairro } from "./bairroMatch-rxIsStPw.mjs";
import { i as saveAddressEntry, o as suggestComplementFor, r as getNeighborhoodHistory, t as getAddressLineHistory } from "./addressHistory-BhfQCez5.mjs";
import { t as INFORMATICA_PACKAGES } from "./informaticaPackages-CvPbvFuU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WhatsAppQuizDialog-CBl0BuGP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Subserviços de Informática compatíveis com a tabela de pacotes (Avulso /
* Pacote 2h / Diagnóstico com coleta). Para os demais (Recuperação de arquivos,
* Manutenção de notebook, Limpeza de vírus, Outro etc.) os valores variam
* caso a caso — então o bloco de modalidade fica oculto e a solicitação segue
* automaticamente como "Orçamento via WhatsApp sem compromisso".
*/
var INFORMATICA_PACK_COMPATIBLE_SUBS = /* @__PURE__ */ new Set([
	"Formatação e otimização",
	"Upgrade (RAM / SSD)",
	"Configuração de rede Wi-Fi",
	"Instalação de programas",
	"Suporte técnico (presencial / remoto)"
]);
/**
* Subserviços elegíveis ao bloco de Garantia & Condições (orçamento sem
* compromisso vs. conserto a partir de R$ 300, com 90 dias de garantia).
* Restrito a placas (vídeo/eletrônicas), TVs e equipamentos de som.
*/
var WARRANTY_ELIGIBLE_SUBS = /* @__PURE__ */ new Set([
	"Placa de vídeo (artefatos, reballing)",
	"TV",
	"Som / Home theater"
]);
var isWarrantyEligible = (service, sub) => {
	if (WARRANTY_ELIGIBLE_SUBS.has(sub)) return true;
	const s = (service || "").toLowerCase();
	const p = (sub || "").toLowerCase();
	return p.includes("placa") || p === "tv" && !s.includes("ti ") || p.includes("som") || p.includes("home theater");
};
/**
* Placeholder contextual para o textarea "Descreva o que precisa".
* Primeiro tenta casar pelo subserviço escolhido; depois pelo serviço/categoria;
* por fim cai no genérico.
*/
var PROBLEM_PLACEHOLDERS_BY_SUB = {
	"Formatação e otimização": "Ex: PC travando, quero formatar mantendo arquivos, instalar Windows + Office...",
	"Limpeza / Remoção de vírus": "Ex: notebook com pop-ups, lentidão, navegador abrindo sites estranhos...",
	"Upgrade (RAM / SSD)": "Ex: notebook Dell i5, quero trocar HD por SSD 480GB e ir para 16GB de RAM...",
	"Manutenção de notebook": "Ex: notebook esquentando, ventoinha barulhenta, quero limpeza e troca de pasta térmica...",
	"Configuração de rede Wi-Fi": "Ex: Wi-Fi cai no quarto, quero repetidor / mesh, configurar roteador novo...",
	"Recuperação de arquivos / dados": "Ex: HD externo parou de ser reconhecido, preciso recuperar fotos / documentos...",
	"Instalação de programas": "Ex: instalar pacote Office, antivírus, sistema de gestão, impressora em rede...",
	"Suporte técnico (presencial / remoto)": "Ex: e-mail não envia, impressora não imprime, configurar backup na nuvem...",
	"Tomada / Interruptor": "Ex: tomada da cozinha não funciona, quero trocar interruptor simples por paralelo...",
	"Disjuntor / Quadro de luz": "Ex: disjuntor desarma toda hora, quero revisar o quadro e identificar o circuito...",
	"Iluminação / Lustre": "Ex: instalar lustre na sala (pé-direito 3m), trocar plafons por LED...",
	"Curto-circuito / Sobrecarga": "Ex: cheiro de queimado na tomada, disjuntor cai ao ligar o chuveiro, faísca no quadro...",
	"Aterramento / DPS": "Ex: choque leve na geladeira, quero aterrar a casa e instalar DPS no quadro principal...",
	"Instalação de chuveiro / forno": "Ex: chuveiro 220V 7500W, forno elétrico 4200W — preciso de circuito dedicado e disjuntor correto...",
	"Vazamento": "Ex: vazamento embaixo da pia, mancha úmida na parede do banheiro...",
	"Desentupimento (pia / ralo / vaso)": "Ex: pia da cozinha entupida, ralo do box devolvendo água...",
	"Caixa d'água / Bóia": "Ex: caixa d'água transbordando, bóia travada, água barrenta após limpeza...",
	"Troca de torneira / registro": "Ex: trocar torneira monocomando da pia, registro da ducha com vazamento...",
	"Vaso sanitário": "Ex: vaso com base solta vazando, caixa acoplada não para de encher, trocar assento...",
	"Aquecedor / Boiler": "Ex: aquecedor a gás Rinnai não acende, boiler elétrico parou de aquecer, falta pressão na ducha...",
	"Parede interna": "Ex: pintar 2 quartos (~30m²) cor clara, com massa corrida e acabamento acetinado...",
	"Fachada externa": "Ex: pintar fachada de sobrado (~120m²), cor branca, massa acrílica e tinta premium...",
	"Textura / Grafiato": "Ex: aplicar grafiato na sala (parede TV), tom areia, com selador antes...",
	"Reparos e massa corrida": "Ex: tapar furos, corrigir rachaduras, lixar e nivelar antes de pintar 1 quarto...",
	"Forro / Teto": "Ex: pintar teto de gesso (~25m²) tinta branca antimofo, sem manchar parede...",
	"Portões e grades": "Ex: portão social + portão de garagem, lixar, tratar ferrugem e aplicar esmalte...",
	"Pequenos reparos gerais": "Ex: porta desalinhada, dobradiça caindo, vazamento no sifão, vidro do box solto...",
	"Furação e fixação na parede": "Ex: 6 furos na parede de concreto, fixar suporte de TV 65', prateleiras de gesso...",
	"Instalação de prateleiras": "Ex: 3 prateleiras flutuantes (80cm) em parede de drywall, alinhar e fixar com bucha...",
	"Cortinas / Persianas": "Ex: instalar trilho de cortina sala (3m), persiana rolô blackout no quarto...",
	"Quadros e suportes (TV, ar)": "Ex: suporte fixo TV 55' parede de tijolo, suporte do split 12.000 BTUs com nivelamento...",
	"Guarda-roupa": "Ex: guarda-roupa Madesa 6 portas (3 gavetas), nivelar, prender na parede para crianças...",
	"Cozinha planejada": "Ex: cozinha modulada Itatiaia 8 módulos, cuba inox e cooktop já comprados...",
	"Estante / Rack": "Ex: rack TV até 65', painel suspenso 1,80m, estante de canto com 5 prateleiras...",
	"Cama / Berço": "Ex: cama box queen com baú, berço 3 em 1 conversível, beliche infantil com escada...",
	"Mesa / Cadeira": "Ex: mesa de jantar 6 lugares, escrivaninha em L, cadeira gamer com pistão a gás...",
	"Móveis de escritório": "Ex: 4 estações de trabalho, gaveteiros volantes e armário alto com chave...",
	"Instalação de câmera nova": "Ex: 4 câmeras na fachada da casa, gravação 30 dias, acesso pelo celular...",
	"Manutenção de sistema existente": "Ex: 1 câmera sem imagem, DVR reiniciando sozinho, gravação parou há 1 semana...",
	"Acesso remoto / celular": "Ex: configurar app no celular, P2P caiu após troca de roteador, acesso pelo computador...",
	"Troca de DVR / HD": "Ex: trocar HD do DVR (2TB), upgrade para NVR IP, manter as câmeras antigas...",
	"Cabeamento e infraestrutura": "Ex: passar cabos novos pelo forro, organizar rack, instalar conduítes externos...",
	"Projeto novo": "Ex: residência 3 pavimentos, 8 câmeras + alarme + interfonia, acesso remoto, NF...",
	"Geladeira": "Ex: Brastemp Frost Free não gela embaixo, congelador funcionando normal...",
	"Máquina de lavar": "Ex: Electrolux 11kg não centrifuga, faz barulho na agitação...",
	"Fogão / Cooktop": "Ex: fogão Atlas 5 bocas, 2 queimadores fracos, forno não acende...",
	"Microondas": "Ex: Panasonic 32L liga mas não esquenta, prato girando normalmente...",
	"Ar-condicionado": "Ex: split LG 9.000 BTUs piscando, não gela, precisa de higienização e gás...",
	"TV": "Ex: Samsung 50' liga mas tela escura, som normal — barras coloridas...",
	"Som / Home theater": "Ex: home theater LG sem som no subwoofer, soundbar não pareia, queimou após raio...",
	"MacBook (não liga, tela, bateria)": "Ex: MacBook Pro 2019 não liga após líquido, tela trincada, bateria estufando...",
	"iPhone (tela, bateria, placa)": "Ex: iPhone 12 sem imagem após queda, bateria 70%, não carrega — possível dano em placa...",
	"Placa de vídeo (artefatos, reballing)": "Ex: RTX 3060 com artefatos, BSoD em jogos, suspeita de chip de memória — orçar reballing...",
	"Console (PS / Xbox)": "Ex: PS5 com fan barulhenta + travando, Xbox Series X com erro de disco, troca de pasta térmica..."
};
var PROBLEM_PLACEHOLDERS_BY_SERVICE = {
	"TI / Informática": "Ex: notebook lento, Wi-Fi caindo, formatar PC, recuperar arquivos...",
	"Elétrica": "Ex: disjuntor desarma, tomada sem energia, instalar chuveiro 220V...",
	"Hidráulica": "Ex: vazamento na pia, vaso entupido, trocar registro do banheiro...",
	"Pintura": "Ex: pintar 2 quartos (≈30m²) cor clara, com massa corrida e textura...",
	"Marido de Aluguel": "Ex: instalar suporte de TV, montar prateleira, trocar puxadores...",
	"Montagem de Móveis": "Ex: guarda-roupa 6 portas Madesa, cama box queen, rack de TV...",
	"CFTV / Câmeras": "Ex: 4 câmeras na fachada, gravação 30 dias, acesso pelo celular...",
	"Assistência Técnica (eletrodomésticos)": "Ex: geladeira não gela, máquina de lavar não centrifuga, microondas sem aquecer...",
	"Reparo MacBook / iPhone / Placa de Vídeo": "Ex: MacBook Pro 2019 não liga, iPhone 12 com tela trincada, RTX 3060 com artefatos..."
};
var getProblemPlaceholder = (service, sub) => PROBLEM_PLACEHOLDERS_BY_SUB[sub] || PROBLEM_PLACEHOLDERS_BY_SERVICE[service] || "Ex: tomada da cozinha não funciona, pia entupida, montar guarda-roupa de 6 portas...";
var isInformaticaService = (service) => {
	const s = (service || "").toLowerCase();
	return s.includes("ti ") || s.startsWith("ti") || s.includes("informática") || s.includes("informatica") || s.includes("computador") || s.includes("rede");
};
var getTermsCopy = (service, pkg) => {
	const s = (service || "").toLowerCase();
	if (s.includes("reparo") || s.includes("macbook") || s.includes("iphone") || s.includes("placa de vídeo") || s.includes("placa de video") || s.includes("gpu")) return {
		title: "Antes de prosseguir",
		body: "Reparo eletrônico avançado (MacBook, iPhone, GPU): diagnóstico em bancada por R$ 99,99 sem compromisso. Cliente decide em até 24h após a coleta. Depois de 24h o valor mínimo passa a R$ 299,99 (diagnóstico + coleta + tentativa de reparo compatível + entrega; peças à parte). Nossa rede é nacional, o equipamento pode ir a qualquer parceiro no Brasil."
	};
	if (s.includes("assistência") || s.includes("assistencia") || s.includes("eletrodom") || s.includes("tv") || s.includes("som")) return {
		title: "Antes de prosseguir",
		body: "Para assistência técnica de TV, som e eletrodomésticos: visita técnica/diagnóstico a partir de R$ 99,99, abatido do total se o serviço for aprovado. Em caso de desistência após orçamento, é cobrada apenas a visita."
	};
	if (isInformaticaService(service)) {
		const chosen = INFORMATICA_PACKAGES.find((p) => p.id === pkg);
		if (chosen) return {
			title: `Pacote escolhido: ${chosen.label}`,
			body: chosen.body + " Você confirma esta opção com o técnico antes do início — sem alterações sem seu aceite."
		};
		return {
			title: "Como funciona o atendimento de Informática",
			body: "Você pode pedir orçamento via WhatsApp sem compromisso, ou escolher um pacote: avulso (R$ 100,00 a cada 30 min), pacote fechado até 2 horas por R$ 299,00 ou diagnóstico com coleta a partir de R$ 360,00. O técnico confirma tudo com você antes de iniciar."
		};
	}
	if (s.includes("cftv") || s.includes("câmera") || s.includes("camera")) return {
		title: "Antes de prosseguir",
		body: "CFTV/câmeras: visita técnica para levantamento e orçamento a partir de R$ 99,99, abatida do total se o projeto for aprovado."
	};
	if (s.includes("elétric") || s.includes("eletric")) return {
		title: "Como funciona o atendimento de Elétrica",
		body: "Serviço rápido (até 30 min) a partir de R$ 149,99. Visita técnica eletrônica com diagnóstico completo (até 2h) a partir de R$ 299. Emergência 24h (sem luz, curto, cheiro de queimado) a partir de R$ 400. Tudo combinado no WhatsApp antes do deslocamento — você só aprova o que for fechado."
	};
	if (s.includes("pintura") || s.includes("pintor")) return {
		title: "Como funciona o orçamento de Pintura",
		body: "Pintura lisa simples a partir de R$ 19,99/m² por demão (paredes em bom estado, látex econômico). Pintura interna premium e fachadas com orçamento por m² após medição. Visita e orçamento detalhado grátis em Curitiba e RM — você só aprova o que for fechado."
	};
	return {
		title: "Antes de prosseguir",
		body: "Serviços a partir de R$ 99,99 por até 30 minutos. Visita técnica/orçamento conforme combinado por WhatsApp antes do deslocamento. Sem surpresas: você só aprova o que for fechado."
	};
};
var SERVICES = [
	"Elétrica",
	"Hidráulica",
	"Marido de Aluguel",
	"Montagem de Móveis",
	"Pintura",
	"TI / Informática",
	"Assistência Técnica (eletrodomésticos)",
	"Reparo MacBook / iPhone / Placa de Vídeo",
	"CFTV / Câmeras",
	"Outro"
];
/**
* Subserviços específicos por categoria — usados quando o usuário está numa
* página de serviço/categoria (não na home). Sempre inclui "Outro" para
* liberar o campo livre de descrição.
*/
var SUBSERVICES_BY_SERVICE = {
	"TI / Informática": [
		"Formatação e otimização",
		"Limpeza / Remoção de vírus",
		"Upgrade (RAM / SSD)",
		"Manutenção de notebook",
		"Configuração de rede Wi-Fi",
		"Recuperação de arquivos / dados",
		"Instalação de programas",
		"Suporte técnico (presencial / remoto)",
		"Outro"
	],
	"Elétrica": [
		"Tomada / Interruptor",
		"Disjuntor / Quadro de luz",
		"Iluminação / Lustre",
		"Curto-circuito / Sobrecarga",
		"Aterramento / DPS",
		"Instalação de chuveiro / forno",
		"Outro"
	],
	"Hidráulica": [
		"Vazamento",
		"Desentupimento (pia / ralo / vaso)",
		"Caixa d'água / Bóia",
		"Troca de torneira / registro",
		"Vaso sanitário",
		"Aquecedor / Boiler",
		"Outro"
	],
	"Pintura": [
		"Parede interna",
		"Fachada externa",
		"Textura / Grafiato",
		"Reparos e massa corrida",
		"Forro / Teto",
		"Portões e grades",
		"Outro"
	],
	"Marido de Aluguel": [
		"Pequenos reparos gerais",
		"Furação e fixação na parede",
		"Instalação de prateleiras",
		"Cortinas / Persianas",
		"Quadros e suportes (TV, ar)",
		"Outro"
	],
	"Montagem de Móveis": [
		"Guarda-roupa",
		"Cozinha planejada",
		"Estante / Rack",
		"Cama / Berço",
		"Mesa / Cadeira",
		"Móveis de escritório",
		"Outro"
	],
	"CFTV / Câmeras": [
		"Instalação de câmera nova",
		"Manutenção de sistema existente",
		"Acesso remoto / celular",
		"Troca de DVR / HD",
		"Cabeamento e infraestrutura",
		"Projeto novo",
		"Outro"
	],
	"Assistência Técnica (eletrodomésticos)": [
		"Geladeira",
		"Máquina de lavar",
		"Fogão / Cooktop",
		"Microondas",
		"Ar-condicionado",
		"TV",
		"Som / Home theater",
		"Outro"
	],
	"Reparo MacBook / iPhone / Placa de Vídeo": [
		"MacBook (não liga, tela, bateria)",
		"iPhone (tela, bateria, placa)",
		"Placa de vídeo (artefatos, reballing)",
		"Console (PS / Xbox)",
		"Outro"
	]
};
/**
* Normaliza rótulos de serviço vindos das páginas (ex.: "TI & Informática",
* "CFTV & Segurança Eletrônica", "Hidráulica & Reparos", "Assistência Técnica",
* "Pintura Residencial e Comercial", "Elétrica Profissional") para a chave
* canônica usada em SUBSERVICES_BY_SERVICE / SERVICE_BY_PATH.
* Sem isso, o radio de subserviços some em modo contextual quando o título
* da página difere da chave do mapa.
*/
function resolveServiceKey(label) {
	if (!label) return "";
	const s = label.toLowerCase();
	if (s.includes("ti ") || s.startsWith("ti") || s.includes("informát") || s.includes("informat")) return "TI / Informática";
	if (s.includes("cftv") || s.includes("câmera") || s.includes("camera") || s.includes("segurança eletr")) return "CFTV / Câmeras";
	if (s.includes("reparo") && (s.includes("macbook") || s.includes("iphone") || s.includes("placa"))) return "Reparo MacBook / iPhone / Placa de Vídeo";
	if (s.includes("assistência") || s.includes("assistencia") || s.includes("eletrodom")) return "Assistência Técnica (eletrodomésticos)";
	if (s.includes("hidráulic") || s.includes("hidraulic") || s.includes("encanador")) return "Hidráulica";
	if (s.includes("elétric") || s.includes("eletric") || s.includes("eletricista")) return "Elétrica";
	if (s.includes("pintura") || s.includes("pintor")) return "Pintura";
	if (s.includes("montagem")) return "Montagem de Móveis";
	if (s.includes("marido")) return "Marido de Aluguel";
	return label;
}
var URGENCIES_FULL = [
	"Hoje (emergência)",
	"Nas próximas 24h",
	"Esta semana",
	"Sem pressa, só orçamento"
];
var getUrgencies = (now) => isHojeAvailableBrasilia(now) ? URGENCIES_FULL : URGENCIES_FULL.filter((u) => u !== "Hoje (emergência)");
var PROPERTY_TYPES = [
	"Casa",
	"Apartamento",
	"Comércio",
	"Condomínio",
	"Outro"
];
var CIDADES_PROPRIAS = [
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo"
];
var CAPITAIS_BR = CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais.map((c) => `${c.nome} (${c.uf})`)).filter((label) => !label.startsWith("Curitiba"));
var CITIES = [
	...CIDADES_PROPRIAS,
	...CAPITAIS_BR,
	"Outra"
];
var BAIRROS_POR_CIDADE = BAIRROS_TOP.reduce((acc, b) => {
	if (!acc[b.cidade]) acc[b.cidade] = [];
	if (!acc[b.cidade].includes(b.bairro)) acc[b.cidade].push(b.bairro);
	return acc;
}, {});
var BAIRRO_HINT_BY_SERVICE = {
	"TI / Informática": "Ex: Batel, Centro, Água Verde…",
	"Elétrica": "Ex: Centro, Boqueirão, Cajuru…",
	"Hidráulica": "Ex: Portão, Sítio Cercado, Pinheirinho…",
	"Pintura": "Ex: Bigorrilho, Mercês, Cabral…",
	"Marido de Aluguel": "Ex: Batel, Juvevê, Champagnat…",
	"Montagem de Móveis": "Ex: Centro, Água Verde, Rebouças…",
	"CFTV / Câmeras": "Ex: Boqueirão, Pinheirinho, CIC…",
	"Assistência Técnica (eletrodomésticos)": "Ex: Centro, Cajuru, Bairro Alto…",
	"Reparo MacBook / iPhone / Placa de Vídeo": "Ex: Batel, Centro, Água Verde…"
};
var STORAGE_KEY = "mds_quiz_progress_v1";
var formatPhoneBR = (raw) => {
	const d = raw.replace(/\D/g, "").slice(0, 11);
	if (d.length === 0) return "";
	if (d.length <= 2) return `(${d}`;
	if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
	if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
	return `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
};
var WhatsAppQuizDialog = ({ open, onOpenChange, defaultService, defaultCity, defaultNeighborhood }) => {
	const routeCtx = typeof window !== "undefined" ? detectRouteContext() : {};
	const inferredService = resolveServiceKey(defaultService || routeCtx.service);
	const inferredCity = defaultCity || routeCtx.city;
	const inferredNeighborhood = defaultNeighborhood || routeCtx.neighborhood;
	const inferredSubService = routeCtx.subService;
	const isContextual = !!inferredService;
	const isFastPath = !!inferredService && !!inferredCity && (!!inferredNeighborhood || !!inferredSubService);
	const [step, setStep] = (0, import_react.useState)(1);
	const [step2Sub, setStep2Sub] = (0, import_react.useState)(0);
	const [introSeen, setIntroSeen] = (0, import_react.useState)(false);
	const [service, setService] = (0, import_react.useState)(inferredService || "");
	const [problem, setProblem] = (0, import_react.useState)("");
	const [subService, setSubService] = (0, import_react.useState)("");
	const [urgency, setUrgency] = (0, import_react.useState)(isFastPath ? "Nas próximas 24h" : "");
	const [propertyType, setPropertyType] = (0, import_react.useState)(isFastPath ? "Casa" : "");
	const [city, setCity] = (0, import_react.useState)(inferredCity || "");
	const [neighborhood, setNeighborhood] = (0, import_react.useState)(inferredNeighborhood || "");
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [accepted, setAccepted] = (0, import_react.useState)(false);
	const [detectedHint, setDetectedHint] = (0, import_react.useState)(null);
	const [photos, setPhotos] = (0, import_react.useState)([]);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [failedUploads, setFailedUploads] = (0, import_react.useState)([]);
	const UPLOAD_LOG_KEY = "mds_quiz_upload_log_v1";
	const [uploadLog, setUploadLog] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(UPLOAD_LOG_KEY);
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});
	const [showLog, setShowLog] = (0, import_react.useState)(false);
	const pushLog = (entry) => {
		setUploadLog((prev) => {
			const next = [entry, ...prev].slice(0, 100);
			try {
				localStorage.setItem(UPLOAD_LOG_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const [attempted, setAttempted] = (0, import_react.useState)({});
	const [customCity, setCustomCity] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [geoLoading, setGeoLoading] = (0, import_react.useState)(false);
	const [addressConfirmed, setAddressConfirmed] = (0, import_react.useState)(false);
	const [gpsStreet, setGpsStreet] = (0, import_react.useState)("");
	const [houseNumber, setHouseNumber] = (0, import_react.useState)("");
	const [needsHouseNumber, setNeedsHouseNumber] = (0, import_react.useState)(false);
	const [complemento, setComplemento] = (0, import_react.useState)("");
	const [bairroSuggestions, setBairroSuggestions] = (0, import_react.useState)([]);
	const [historyBairros, setHistoryBairros] = (0, import_react.useState)([]);
	const [historyAddresses, setHistoryAddresses] = (0, import_react.useState)([]);
	const [informaticaPkg, setInformaticaPkg] = (0, import_react.useState)("orcamento-wpp");
	const [warrantyMode, setWarrantyMode] = (0, import_react.useState)("orcamento");
	const [locationSource, setLocationSource] = (0, import_react.useState)(null);
	const [addressSuggestions, setAddressSuggestions] = (0, import_react.useState)([]);
	const [showFastPathReview, setShowFastPathReview] = (0, import_react.useState)(false);
	const [draftRestored, setDraftRestored] = (0, import_react.useState)(false);
	const geoBtnRef = (0, import_react.useRef)(null);
	const autoGeoTriedRef = (0, import_react.useRef)(false);
	/**
	* Precedência de localização na triagem:
	*   1) contexto ativo da página/rota ou props (defaultCity/defaultNeighborhood)
	*   2) captura silenciosa de Geo/IP feita AGORA (prevalece sobre histórico)
	*   3) perfil histórico salvo no localStorage (apenas como preenchimento inicial)
	*   4) digitação manual do usuário (sempre soberana depois de editar)
	*/
	const manualLocationRef = (0, import_react.useRef)(false);
	const historicalCityRef = (0, import_react.useRef)(false);
	/** Cidade vinda do perfil histórico (para saber se a captura atual difere). */
	const savedCityRef = (0, import_react.useRef)("");
	/** true quando a captura silenciosa falhou (API bloqueada/offline). */
	const [geoFallback, setGeoFallback] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const ctx = detectRouteContext();
		const normalizedCtx = resolveServiceKey(ctx.service);
		if (!defaultService && normalizedCtx) setService((s) => s || normalizedCtx);
		setService((s) => s ? resolveServiceKey(s) : s);
		if (!defaultCity && ctx.city) setCity((c) => c || ctx.city);
		if (!defaultNeighborhood && ctx.neighborhood) {
			const cityForMatch = ctx.city || defaultCity || "";
			const canonical = findCanonicalBairro(ctx.neighborhood, BAIRROS_POR_CIDADE[cityForMatch]) || ctx.neighborhood;
			setNeighborhood((n) => n || canonical);
		}
		if (ctx.subService) setProblem((cur) => cur || `Atendimento para ${ctx.subService}: `);
		const saved = getUserLocation();
		if (saved) {
			if (!defaultCity && !ctx.city && saved.city) historicalCityRef.current = true;
			savedCityRef.current = saved.city || "";
			if (!defaultCity && saved.city) setCity((c) => c || saved.city);
			if (!defaultNeighborhood && saved.neighborhood) {
				const cityForMatch = saved.city || defaultCity || "";
				const canonical = findCanonicalBairro(saved.neighborhood, BAIRROS_POR_CIDADE[cityForMatch]) || saved.neighborhood;
				setNeighborhood((n) => n || canonical || "");
			}
			if (saved.city && (saved.source === "ip" || saved.source === "gps")) {
				setDetectedHint({
					city: saved.city,
					source: saved.source,
					dismissed: false
				});
				setLocationSource((s) => s || saved.source);
			}
		}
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
					duration: 4e3
				});
			}
		} catch {}
		const hasActiveContext = !!(defaultCity || defaultNeighborhood || ctx.city);
		manualLocationRef.current = false;
		setGeoFallback(false);
		if (hasActiveContext) setLocationSource((s) => s || "page");
		else detectByIP().then((r) => {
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
			setDetectedHint({
				city: r.city,
				source: "ip",
				dismissed: false
			});
			setLocationSource("ip");
		}).catch(() => setGeoFallback(true));
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify({
				service,
				problem,
				urgency,
				propertyType,
				city,
				neighborhood,
				address,
				name,
				phone,
				step
			}));
		} catch {}
	}, [
		open,
		service,
		problem,
		urgency,
		propertyType,
		city,
		neighborhood,
		address,
		name,
		phone,
		step
	]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const handler = () => {
			try {
				const raw = localStorage.getItem(STORAGE_KEY);
				const cur = raw ? JSON.parse(raw) : {};
				localStorage.setItem(STORAGE_KEY, JSON.stringify({
					...cur,
					problem,
					name,
					phone,
					savedAt: Date.now()
				}));
			} catch {}
		};
		window.addEventListener("beforeunload", handler);
		window.addEventListener("pagehide", handler);
		return () => {
			window.removeEventListener("beforeunload", handler);
			window.removeEventListener("pagehide", handler);
		};
	}, [
		problem,
		name,
		phone
	]);
	(0, import_react.useEffect)(() => {
		if (!open || typeof window === "undefined") return;
		try {
			const sp = new URLSearchParams(window.location.search);
			const qService = sp.get("service") || sp.get("servico");
			const qCity = sp.get("city") || sp.get("cidade");
			const qBairro = sp.get("bairro") || sp.get("neighborhood");
			const issues = [];
			if (qService && !SERVICES.includes(resolveServiceKey(qService))) issues.push(`servico inválido: ${qService}`);
			if (qCity && !CITIES.includes(qCity)) issues.push(`cidade inválida: ${qCity}`);
			const effCity = qCity && CITIES.includes(qCity) ? qCity : city === "Outra" ? customCity : city;
			if (qBairro && effCity && BAIRROS_POR_CIDADE[effCity] && !BAIRROS_POR_CIDADE[effCity].includes(qBairro)) issues.push(`bairro fora de ${effCity}: ${qBairro}`);
			if (issues.length > 0) {
				const reason = issues.join(" | ");
				trackQuizInvalidParams(reason, {
					service: qService || void 0,
					city: qCity || void 0,
					neighborhood: qBairro || void 0
				});
				toast.warning("Link incompleto", {
					description: "Alguns dados do link não foram reconhecidos. Confira e complete manualmente.",
					duration: 5e3
				});
			}
		} catch {}
		if (isFastPath) trackQuizFastPath({
			service: inferredService,
			city: inferredCity,
			neighborhood: inferredNeighborhood,
			label: `fast_${(inferredService || "geral").toLowerCase().replace(/\s+/g, "_")}`
		});
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const effectiveCity = city === "Outra" ? customCity : city;
		if (!effectiveCity || !neighborhood) return;
		const list = BAIRROS_POR_CIDADE[effectiveCity];
		if (!list) return;
		if (list.includes(neighborhood)) return;
		const canonical = findCanonicalBairro(neighborhood, list);
		if (canonical) setNeighborhood(canonical);
		else setNeighborhood("");
	}, [
		city,
		customCity,
		open
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const eff = city === "Outra" ? customCity : city;
		setHistoryBairros(getNeighborhoodHistory(eff));
		setHistoryAddresses(getAddressLineHistory(eff));
	}, [
		open,
		city,
		customCity
	]);
	(0, import_react.useEffect)(() => {
		if (!open || !address.trim() || complemento.trim()) return;
		const sug = suggestComplementFor(address, city === "Outra" ? customCity : city);
		if (sug) setComplemento(sug);
	}, [address, open]);
	(0, import_react.useEffect)(() => {
		if (!open) {
			autoGeoTriedRef.current = false;
			return;
		}
		if (autoGeoTriedRef.current) return;
		if (neighborhood && address) return;
		autoGeoTriedRef.current = true;
		const t = setTimeout(() => {
			try {
				geoBtnRef.current?.click();
			} catch {}
		}, 250);
		return () => clearTimeout(t);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (urgency === "Hoje (emergência)" && !isHojeAvailableBrasilia()) setUrgency("Nas próximas 24h");
	}, [open, urgency]);
	const refs = {
		service: (0, import_react.useRef)(null),
		problem: (0, import_react.useRef)(null),
		urgency: (0, import_react.useRef)(null),
		propertyType: (0, import_react.useRef)(null),
		city: (0, import_react.useRef)(null),
		neighborhood: (0, import_react.useRef)(null),
		name: (0, import_react.useRef)(null),
		phone: (0, import_react.useRef)(null),
		accepted: (0, import_react.useRef)(null)
	};
	const valid = {
		service: !!service,
		problem: isContextual ? subService && subService !== "Outro" || problem.trim().length >= 5 : problem.trim().length >= 5,
		urgency: !!urgency,
		propertyType: !!propertyType,
		city: !!city && (city !== "Outra" || customCity.trim().length >= 2),
		neighborhood: neighborhood.trim().length >= 2,
		name: name.trim().length >= 2,
		phone: phone.trim().length >= 8,
		accepted,
		addressConfirmed: address.trim().length >= 5 && addressConfirmed,
		photosOk: failedUploads.length === 0 && !uploading
	};
	const fieldClass = (k, base = "") => {
		if (!attempted[step]) return base;
		return `${base} ${valid[k] ? "border-green-500 ring-1 ring-green-500/30" : "border-red-500 ring-1 ring-red-500/30"}`.trim();
	};
	const focusFirstInvalid = (fields) => {
		for (const f of fields) if (!valid[f]) {
			const el = refs[f].current;
			if (el) {
				el.scrollIntoView({
					behavior: "smooth",
					block: "center"
				});
				el.focus?.();
			}
			toast.error(`Preencha: ${labelMap[f]}`);
			return true;
		}
		return false;
	};
	const labelMap = {
		service: "Qual serviço você precisa",
		problem: "Descrição do problema (mín. 5 caracteres)",
		urgency: "Urgência",
		propertyType: "Tipo de imóvel",
		city: "Cidade (se \"Outra\", informe o nome)",
		neighborhood: "Bairro",
		name: "Seu nome",
		phone: "Telefone / WhatsApp",
		accepted: "Aceitar os Termos e Condições"
	};
	const handleNext = () => {
		setAttempted((a) => ({
			...a,
			[step]: true
		}));
		const emitStep = (to) => trackQuizStep(to, {
			service,
			city: city === "Outra" ? customCity : city,
			neighborhood
		});
		if (step === 1) {
			if (focusFirstInvalid(["service", "problem"])) return;
			if (isFastPath) {
				trackQuizStepSkipped(1, 3, {
					service,
					city: city === "Outra" ? customCity : city,
					neighborhood,
					label: "fast_path_skip_step2"
				});
				setStep(3);
				emitStep(3);
				return;
			}
		} else if (step === 2) {
			if (step2Sub === 0) {
				if (focusFirstInvalid(["urgency"])) return;
				setStep2Sub(1);
				emitStep("2.1");
				return;
			}
			if (step2Sub === 1) {
				if (focusFirstInvalid([
					"propertyType",
					"city",
					"neighborhood"
				])) return;
				setStep2Sub(2);
				emitStep("2.2");
				return;
			}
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
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch {}
	};
	const uploadOne = async (file) => {
		const doAttempt = async () => {
			const { url } = await uploadQuizMedia(file);
			return url;
		};
		try {
			const url = await doAttempt();
			pushLog({
				file: file.name,
				size: file.size,
				attempt: 1,
				status: "ok",
				at: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				ok: true,
				url
			};
		} catch (e1) {
			pushLog({
				file: file.name,
				size: file.size,
				attempt: 1,
				status: "fail",
				error: e1?.message || "erro",
				at: (/* @__PURE__ */ new Date()).toISOString()
			});
			try {
				await new Promise((r) => setTimeout(r, 600));
				const url = await doAttempt();
				pushLog({
					file: file.name,
					size: file.size,
					attempt: 2,
					status: "ok",
					at: (/* @__PURE__ */ new Date()).toISOString()
				});
				return {
					ok: true,
					url
				};
			} catch (e2) {
				const msg = e2?.message || e1?.message || "Erro desconhecido";
				pushLog({
					file: file.name,
					size: file.size,
					attempt: 2,
					status: "fail",
					error: msg,
					at: (/* @__PURE__ */ new Date()).toISOString()
				});
				return {
					ok: false,
					error: msg
				};
			}
		}
	};
	const handlePhotos = async (files) => {
		if (!files || files.length === 0) return;
		setUploading(true);
		try {
			const list = Array.from(files).slice(0, 5 - photos.length);
			const uploaded = [];
			const failed = [];
			for (const file of list) {
				if (file.size > 10485760) {
					failed.push({
						file,
						error: "Arquivo maior que 10MB"
					});
					toast.error(`${file.name}: arquivo maior que 10MB`);
					continue;
				}
				const r = await uploadOne(file);
				if (r.ok === true) uploaded.push({
					url: r.url,
					name: file.name
				});
				else {
					failed.push({
						file,
						error: r.error
					});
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
		const stillFailed = [];
		const ok = [];
		for (const item of failedUploads) {
			const r = await uploadOne(item.file);
			if (r.ok === true) ok.push({
				url: r.url,
				name: item.file.name
			});
			else {
				stillFailed.push({
					file: item.file,
					error: r.error
				});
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
		const pkgChosen = isInformaticaService(service) && INFORMATICA_PACK_COMPATIBLE_SUBS.has(subService) ? INFORMATICA_PACKAGES.find((p) => p.id === informaticaPkg) : void 0;
		const isWppOnly = pkgChosen?.id === "orcamento-wpp";
		const showWarranty = isWarrantyEligible(service, subService);
		const warrantyLine = showWarranty ? warrantyMode === "conserto" ? "*Modalidade:* Conserto autorizado a partir de R$ 299,99 — com garantia de 90 dias no serviço executado e garantia do fabricante nas peças trocadas." : "*Modalidade:* Orçamento sem compromisso — avaliação técnica primeiro; conserto só com seu aceite (a partir de R$ 299,99, garantia de 90 dias)." : "";
		const fallbackModality = !pkgChosen && !showWarranty ? "*Modalidade:* Orçamento sem compromisso — alinhamos tudo pelo WhatsApp antes de qualquer execução.\n*Política:* Orçamento por WhatsApp é *100% grátis*. Visita técnica presencial = *R$ 99,99* (até 30 min), *abatidos integralmente* do orçamento final se o serviço for aprovado." : "";
		const warrantyConditions = showWarranty ? "*Condições:* Atendimento seg-sáb 8h-18h. Diagnóstico em ~24-48h após chegada à bancada. Garantia de 90 dias no serviço executado. Caso desistência ou orçamento não aprovado, é cobrada apenas a taxa de diagnóstico de R$ 99,99 (já inclui eventual coleta/devolução); aprovado, é abatida do total a partir de R$ 299,99." : "";
		const lines = [
			"*Nova solicitação via site — Mestre dos Serviços*",
			"",
			introForService(service),
			"",
			`*Serviço:* ${service}`,
			subInfo ? `*Tipo / Equipamento:* ${subInfo}` : "",
			pkgChosen ? `*Modalidade:* ${pkgChosen.label}${isWppOnly ? " (sem valor pré-fixado — alinhar pelo WhatsApp)" : ""}` : "",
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
			`*Telefone:* ${phone}`
		].filter(Boolean);
		if (photos.length > 0) {
			lines.push("", `*Fotos anexadas (${photos.length}):*`);
			photos.forEach((p, i) => lines.push(`${i + 1}. ${p.url}`));
		}
		lines.push("", `_Cliente leu e aceitou os Termos de Orçamento Pré-Aprovado — condições do serviço (${service}${pkgChosen ? " · " + pkgChosen.label : ""}${showWarranty ? " · " + (warrantyMode === "conserto" ? "Conserto a partir de R$ 300 (garantia 90 dias)" : "Orçamento sem compromisso") : ""}): ${getTermsCopy(service, pkgChosen?.id || "").body}_`, `_Aceite registrado em: ${(/* @__PURE__ */ new Date()).toLocaleString("pt-BR")}_`);
		return lines.join("\n");
	};
	const handleSubmit = async () => {
		setAttempted((a) => ({
			...a,
			4: true
		}));
		if (!valid.photosOk) {
			toast.error("Resolva os uploads de foto antes de enviar (tente novamente ou remova).");
			return;
		}
		if (!valid.city || !valid.neighborhood) {
			toast.error("Informe cidade e bairro antes de enviar.");
			return;
		}
		if (address.trim().length < 5) {
			toast.error("Informe o endereço (rua e número) antes de enviar.");
			const el = document.getElementById("endereco");
			el?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
			el?.focus();
			return;
		}
		if (!addressConfirmed) {
			toast.error("Confirme que o endereço está correto antes de enviar.");
			document.getElementById("addr-confirm")?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
			return;
		}
		if (focusFirstInvalid([
			"name",
			"phone",
			"accepted"
		])) return;
		const finalCity = city === "Outra" ? customCity.trim() : city;
		trackWhatsApp({
			surface: "quiz_submit",
			service,
			city: finalCity,
			neighborhood,
			label: `quiz_${(service || "geral").toLowerCase().replace(/\s+/g, "_")}`
		});
		trackQuizSubmit({
			surface: "quiz_submit",
			service,
			city: finalCity,
			neighborhood,
			address,
			label: `quiz_${(service || "geral").toLowerCase().replace(/\s+/g, "_")}`
		});
		try {
			await supabase.from("terms_acceptance").insert({
				nome: name,
				telefone: phone,
				servico: service
			});
		} catch (e) {}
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
				photos,
				user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 300) : null,
				status: "novo",
				detected_source: "modal"
			});
			invokeFunction("notify-admin", { body: {
				type: "quiz",
				data: {
					nome: name,
					telefone: phone,
					servico: service,
					urgencia: urgency,
					descricao: problem,
					cidade: finalCity,
					bairro: neighborhood
				}
			} }).catch(() => {});
		} catch (e) {}
		try {
			saveAddressEntry({
				city: finalCity,
				neighborhood,
				address,
				complement: complemento
			});
		} catch {}
		const path = typeof window !== "undefined" ? window.location.pathname : "";
		const utm = new URLSearchParams({
			utm_source: "site",
			utm_medium: "whatsapp_cta",
			utm_campaign: (defaultService || service || "geral").toLowerCase().replace(/\s+/g, "-"),
			utm_content: (defaultNeighborhood || neighborhood || defaultCity || finalCity || "").toLowerCase().replace(/\s+/g, "-"),
			utm_term: path
		}).toString();
		try {
			window.dataLayer && window.dataLayer.push({
				event: "whatsapp_click",
				service,
				city,
				neighborhood,
				page: path
			});
		} catch {}
		const text = encodeURIComponent(buildMessage());
		window.open(`https://wa.me/5541997452053?text=${text}&${utm}`, "_blank", "noopener,noreferrer");
		onOpenChange(false);
		setTimeout(reset, 400);
	};
	const allValid1 = valid.service && valid.problem;
	const allValid2 = valid.urgency && valid.propertyType && valid.city && valid.neighborhood;
	const allValid3 = valid.name && valid.phone && valid.accepted && valid.addressConfirmed && valid.photosOk;
	const TOTAL_STEPS = isFastPath ? 3 : 4;
	const stepIndex = isFastPath && step > 1 ? step - 1 : step;
	const stepCompletion = step === 1 ? allValid1 ? 1 : 0 : step === 2 ? allValid2 ? 1 : 0 : step === 3 ? 1 : allValid3 ? 1 : 0;
	const progressPct = Math.round((stepIndex - 1 + stepCompletion) / TOTAL_STEPS * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-lg max-h-[90vh] grid grid-rows-[auto_1fr_auto] gap-2 overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display text-lg",
							children: introSeen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Atendimento via WhatsApp — ",
								stepIndex,
								step === 2 ? `.${step2Sub + 1}` : "",
								"/",
								TOTAL_STEPS
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "Como funciona o atendimento" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "text-xs",
							children: introSeen ? "Responda 30s para o técnico já chegar com o contexto certo." : "Leia em 10 segundos antes de começar."
						}),
						introSeen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
							step: "quiz",
							className: "mt-1"
						}),
						introSeen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 inline-flex items-center gap-1.5 self-start text-[11px] font-medium bg-primary/10 text-primary border border-primary/20 rounded-full px-2.5 py-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), "Orçamento via WhatsApp = já é seu agendamento"]
						}),
						step === 1 && (inferredService || inferredCity || inferredNeighborhood) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "quiz-context-summary",
							className: "mt-2 flex items-start gap-2 text-xs bg-secondary/15 border border-secondary/30 rounded-lg p-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-foreground/80",
								children: [
									inferredService ? "Detectamos que você está vendo" : "Atendimento",
									inferredService ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inferredService })] }) : null,
									inferredNeighborhood ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inferredNeighborhood })] }) : inferredCity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inferredCity })] }) : null,
									inferredNeighborhood && inferredCity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [", ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inferredCity })] }) : null,
									". Já preenchemos para você — confira e siga."
								]
							})]
						}),
						introSeen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 w-full bg-muted rounded-full overflow-hidden",
								role: "progressbar",
								"aria-valuenow": progressPct,
								"aria-valuemin": 0,
								"aria-valuemax": 100,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-primary transition-all duration-300",
									style: { width: `${progressPct}%` }
								})
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-0 overflow-y-auto pr-1 -mr-1 space-y-3",
					children: [!introSeen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border border-primary/30 bg-primary/5 p-4 space-y-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-primary mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold text-foreground text-sm",
										children: [
											"O orçamento pelo WhatsApp ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary",
												children: "já é o seu agendamento"
											}),
											"."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-foreground/80 mt-1",
										children: [
											"Você manda fotos/vídeo, o técnico responde com a faixa de preço e ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "combina dia e horário no mesmo chat" }),
											". Sem retorno por e-mail, sem fila, sem ligação."
										]
									})] })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "text-sm text-foreground/85 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary font-bold",
											children: "✓"
										}), " Resposta humana em minutos — técnico responsável pela rota."]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary font-bold",
												children: "✓"
											}),
											" Orçamento por WhatsApp: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "100% grátis" }),
											" e sem compromisso."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary font-bold",
												children: "✓"
											}),
											" Visita técnica presencial: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
											" (até 30 min) — ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "abatida 100%" }),
											" se fechar o serviço."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary font-bold",
												children: "✓"
											}),
											" Curitiba é uma cidade ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "cara" }),
											": entregamos qualidade com garantia, não preço de marketplace."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: "Próximas etapas: serviço → fotos → contato. Você pode voltar nesta tela a qualquer momento."
							})
						]
					}), introSeen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						detectedHint && !detectedHint.dismissed && step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "flex items-start gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 mt-0.5 text-primary shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [
										"Detectamos que você está em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: detectedHint.city }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-muted-foreground",
											children: [
												" ",
												"(",
												detectedHint.source === "gps" ? "GPS" : "IP, aproximado",
												")."
											]
										}),
										" ",
										"Atender aqui mesmo?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-primary font-semibold hover:underline",
											onClick: () => {
												if (detectedHint.city) {
													setCity(detectedHint.city);
													setUserLocation({
														city: detectedHint.city,
														neighborhood,
														source: detectedHint.source
													});
													logLocationConsent({
														source: detectedHint.source,
														city: detectedHint.city,
														consent: true
													});
												}
												setDetectedHint({
													...detectedHint,
													dismissed: true
												});
											},
											children: "Sim"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-muted-foreground hover:text-foreground hover:underline",
											onClick: () => {
												logLocationConsent({
													source: "manual",
													city: detectedHint.city,
													consent: false
												});
												setDetectedHint({
													...detectedHint,
													dismissed: true
												});
											},
											children: "Escolher outra"
										})
									]
								})
							]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								!isContextual && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: refs.service,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "mb-1.5 block text-xs",
											children: "Qual serviço você precisa?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
											value: service,
											onValueChange: setService,
											className: fieldClass("service", "grid grid-cols-2 gap-1.5 rounded-lg p-0.5"),
											children: SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												className: "flex items-center gap-2 border border-border rounded-md px-2 py-1.5 cursor-pointer hover:bg-muted text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: s }), s]
											}, s))
										}),
										attempted[1] && !valid.service && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-red-600 mt-1",
											children: "Selecione um serviço."
										})
									]
								}),
								isContextual && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-primary/30 bg-primary/5 px-2.5 py-1.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Serviço:"
										}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: service
										}),
										inferredSubService && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: " · "
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: inferredSubService
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] text-muted-foreground",
											children: "Detectado pela página. Atendimento direto com o técnico."
										})
									]
								}), SUBSERVICES_BY_SERVICE[service] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										className: "mb-1.5 block text-xs",
										children: [
											"O que você precisa em ",
											service,
											"?"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
										value: subService,
										onValueChange: setSubService,
										className: "grid grid-cols-2 gap-1.5",
										children: SUBSERVICES_BY_SERVICE[service].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											className: "flex items-center gap-2 border border-border rounded-md px-2 py-1.5 cursor-pointer hover:bg-muted text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: s }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })]
										}, s))
									}),
									attempted[1] && !valid.problem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-red-600 mt-1",
										children: "Escolha uma opção (ou marque \"Outro\" e descreva abaixo)."
									})
								] })] }),
								(!isContextual || subService === "Outro") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "problem",
										className: "text-xs",
										children: subService === "Outro" ? "Descreva o que você precisa" : "Descreva o problema ou o que precisa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "problem",
										ref: refs.problem,
										value: problem,
										onChange: (e) => setProblem(e.target.value),
										placeholder: getProblemPlaceholder(service, subService),
										rows: 2,
										className: fieldClass("problem")
									}),
									attempted[1] && !valid.problem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-red-600 mt-1",
										children: "Descreva com pelo menos 5 caracteres."
									})
								] }),
								isFastPath && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border bg-muted/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowFastPathReview((v) => !v),
										className: "w-full flex items-center justify-between px-2.5 py-1.5 text-xs font-medium text-foreground",
										"aria-expanded": showFastPathReview,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-secondary" }),
												"Pré-preenchido: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: urgency || "—" }),
												" · ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: propertyType || "—" }),
												" · ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: city === "Outra" ? customCity : city || "—" }),
												neighborhood ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" / ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: neighborhood })] }) : null
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 transition-transform ${showFastPathReview ? "rotate-180" : ""}` })]
									}), showFastPathReview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-2.5 pb-2.5 pt-1 space-y-2 border-t border-border/60",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "mb-1 block text-[11px]",
												children: "Urgência"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
												value: urgency,
												onValueChange: setUrgency,
												className: "grid grid-cols-2 gap-1.5",
												children: getUrgencies().map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
													className: "flex items-center gap-1.5 border border-border rounded-md px-2 py-1 cursor-pointer hover:bg-muted text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: u }), u]
												}, u))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "mb-1 block text-[11px]",
												children: "Tipo de imóvel"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
												value: propertyType,
												onValueChange: setPropertyType,
												className: "flex flex-wrap gap-1.5",
												children: PROPERTY_TYPES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
													className: "flex items-center gap-1.5 border border-border rounded-md px-2 py-1 cursor-pointer hover:bg-muted text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: p }), p]
												}, p))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "mb-1 block text-[11px]",
														children: "Cidade"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														list: "mds-cidades-sugestoes-fp",
														value: city === "Outra" ? customCity : city,
														onChange: (e) => {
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
														},
														className: "h-8 text-xs"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
														id: "mds-cidades-sugestoes-fp",
														children: CITIES.filter((c) => c !== "Outra").map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c }, c))
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														className: "mb-1 block text-[11px]",
														children: "Bairro"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														list: "mds-bairros-sugestoes-fp",
														value: neighborhood,
														onChange: (e) => {
															setNeighborhood(e.target.value);
															setAddressConfirmed(false);
														},
														className: "h-8 text-xs"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("datalist", {
														id: "mds-bairros-sugestoes-fp",
														children: [(BAIRROS_POR_CIDADE[city === "Outra" ? customCity : city] || []).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: b }, b)), historyBairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: b }, `h-${b}`))]
													})
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-muted-foreground",
												children: "Ajuste o que estiver diferente. Mudanças aqui pulam direto para o contato."
											})
										]
									})]
								})
							]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								step2Sub === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: refs.urgency,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "mb-1.5 block text-xs",
											children: "Qual a urgência?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
											value: urgency,
											onValueChange: setUrgency,
											className: fieldClass("urgency", "grid grid-cols-2 gap-1.5 rounded-lg p-0.5"),
											children: getUrgencies().map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												className: "flex items-center gap-2 border border-border rounded-md px-2 py-1.5 cursor-pointer hover:bg-muted text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: u }), u]
											}, u))
										}),
										attempted[2] && !valid.urgency && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-red-600 mt-1",
											children: "Selecione a urgência."
										})
									]
								}),
								step2Sub === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: refs.propertyType,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "mb-1.5 block text-xs",
											children: "Tipo de imóvel"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
											value: propertyType,
											onValueChange: setPropertyType,
											className: fieldClass("propertyType", "flex flex-wrap gap-1.5 rounded-lg p-0.5"),
											children: PROPERTY_TYPES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												className: "flex items-center gap-1.5 border border-border rounded-md px-2 py-1 cursor-pointer hover:bg-muted text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, { value: p }), p]
											}, p))
										}),
										attempted[2] && !valid.propertyType && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-red-600 mt-1",
											children: "Escolha o tipo de imóvel."
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [
										geoFallback && !city && !customCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": "quiz-location-fallback",
											className: "col-span-2 rounded-md border border-secondary/40 bg-secondary/10 px-2.5 py-2 text-[11px] leading-snug text-foreground/90",
											role: "status",
											children: [
												"Não conseguimos identificar sua região automaticamente.",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Informe cidade e bairro abaixo" }),
												" — a mensagem do WhatsApp já sai pronta com esses dados."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												className: "mb-1 block text-xs flex items-center justify-between gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cidade" }), locationSource && locationSource !== "manual" && (city || customCity) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "text-[10px] text-muted-foreground hover:text-foreground underline",
													onClick: () => {
														setLocationSource("manual");
														manualLocationRef.current = true;
														setCity("");
														setCustomCity("");
														setNeighborhood("");
														setAddressConfirmed(false);
													},
													title: "Desfazer sugestão e digitar manualmente",
													children: [
														"desfazer (",
														locationSource === "gps" ? "GPS" : locationSource === "ip" ? "IP" : "página",
														")"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												list: "mds-cidades-sugestoes",
												value: city === "Outra" ? customCity : city,
												onChange: (e) => {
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
												},
												placeholder: detectedHint?.city ? `Ex: ${detectedHint.city}` : "Ex: Curitiba, São José dos Pinhais…",
												className: fieldClass("city", "h-9")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("datalist", {
												id: "mds-cidades-sugestoes",
												children: [detectedHint?.city && !CITIES.includes(detectedHint.city) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: detectedHint.city }), CITIES.filter((c) => c !== "Outra").map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c }, c))]
											}),
											attempted[2] && !valid.city && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-red-600 mt-1",
												children: "Selecione a cidade."
											}),
											city === "Outra" && customCity.trim().length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-muted-foreground mt-0.5",
												children: "Fora de Curitiba/RM atendemos via parceiros locais."
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "bairro",
												className: "text-xs",
												children: "Bairro *"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "bairro",
												ref: refs.neighborhood,
												list: "mds-bairros-sugestoes",
												value: neighborhood,
												onChange: (e) => {
													setNeighborhood(e.target.value);
													manualLocationRef.current = true;
													setGeoFallback(false);
													setAddressConfirmed(false);
												},
												placeholder: BAIRRO_HINT_BY_SERVICE[service] || "Ex: Batel, Centro…",
												className: fieldClass("neighborhood", "h-9")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("datalist", {
												id: "mds-bairros-sugestoes",
												children: [(BAIRROS_POR_CIDADE[city === "Outra" ? customCity : city] || []).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: b }, b)), historyBairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: b }, `h-${b}`))]
											}),
											bairroSuggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1.5 flex flex-wrap gap-1",
												role: "group",
												"aria-label": "Sugestões de bairro",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-muted-foreground self-center mr-0.5",
													children: "Não é esse? →"
												}), bairroSuggestions.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setNeighborhood(b);
														setBairroSuggestions([]);
														setAddressConfirmed(false);
													},
													className: "text-[10px] px-2 py-0.5 rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-colors",
													children: b
												}, b))]
											}),
											attempted[2] && !valid.neighborhood && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-red-600 mt-1",
												children: "Informe seu bairro."
											})
										] })
									]
								})] }),
								step2Sub === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "endereco",
											className: "text-xs",
											children: "Endereço (rua, número)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											size: "sm",
											className: "h-7 gap-1 text-[11px] px-2",
											disabled: geoLoading,
											ref: geoBtnRef,
											onClick: async () => {
												setGeoLoading(true);
												const ipFallback = async () => {
													const { detectByIP } = await import("./userLocation-9S0vb1V_.mjs").then((n) => n.c).then((n) => n.c);
													const { logLocationConsent } = await import("./locationConsent-ByA58PoS.mjs").then((n) => n.t);
													const r = await detectByIP();
													if (!r?.city) {
														logLocationConsent({
															source: "error",
															provider: "ip-cascade",
															consent: false
														});
														return false;
													}
													if (CITIES.includes(r.city)) setCity(r.city);
													else {
														setCity("Outra");
														setCustomCity(r.city);
													}
													setLocationSource("ip");
													logLocationConsent({
														source: "ip",
														provider: r.provider,
														city: r.city,
														region: r.region,
														country: r.country,
														consent: true
													});
													toast.message(`Cidade aproximada por IP: ${r.city}. Confirme o endereço exato abaixo.`);
													return true;
												};
												if (!navigator.geolocation) {
													if (!await ipFallback()) toast.error("Sem GPS e sem IP — preencha manualmente.");
													setGeoLoading(false);
													return;
												}
												try {
													const pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, {
														enableHighAccuracy: true,
														timeout: 1e4,
														maximumAge: 6e4
													}));
													const { latitude, longitude } = pos.coords;
													const accuracy = pos.coords.accuracy || 0;
													const data = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=18`, { headers: { Accept: "application/json" } })).json();
													const a = data?.address || {};
													const detectedCity = a.city || a.town || a.village || a.municipality || a.county || "";
													const detectedNeighborhood = a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
													const street = a.road || a.pedestrian || a.cycleway || "";
													const detectedNumber = a.house_number || "";
													const fullAddr = [street, detectedNumber].filter(Boolean).join(", ");
													setGpsStreet(street);
													setHouseNumber(detectedNumber);
													setNeedsHouseNumber(!!street && !detectedNumber);
													if (detectedCity) if (CITIES.includes(detectedCity)) setCity(detectedCity);
													else {
														setCity("Outra");
														setCustomCity(detectedCity);
													}
													if (detectedNeighborhood) setNeighborhood(detectedNeighborhood);
													if (fullAddr) setAddress(fullAddr);
													const suggested = (BAIRROS_POR_CIDADE[CITIES.includes(detectedCity) ? detectedCity : city === "Outra" ? customCity : city] || []).filter((b) => b !== detectedNeighborhood).slice(0, 6);
													setBairroSuggestions(suggested);
													const suggestions = [
														fullAddr,
														street,
														data?.display_name?.split(",").slice(0, 2).join(",").trim()
													].filter(Boolean);
													setAddressSuggestions(Array.from(new Set(suggestions)));
													setLocationSource("gps");
													setAddressConfirmed(false);
													setUserLocation({
														city: detectedCity || city,
														neighborhood: detectedNeighborhood || neighborhood,
														source: "gps"
													});
													const { logLocationConsent } = await import("./locationConsent-ByA58PoS.mjs").then((n) => n.t);
													logLocationConsent({
														source: "gps",
														provider: "nominatim",
														city: detectedCity || city,
														neighborhood: detectedNeighborhood || neighborhood,
														consent: true
													});
													if (accuracy > 200) toast.warning(`Precisão baixa (~${Math.round(accuracy)}m). Escolha o endereço exato abaixo.`);
													else toast.success("Endereço detectado — confira e confirme abaixo.");
												} catch {
													const { logLocationConsent } = await import("./locationConsent-ByA58PoS.mjs").then((n) => n.t);
													logLocationConsent({
														source: "denied",
														provider: "gps",
														consent: false
													});
													if (!await ipFallback()) toast.error("GPS e IP falharam — preencha manualmente.");
												} finally {
													setGeoLoading(false);
												}
											},
											children: [geoLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), "Usar minha localização"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "endereco",
										list: "mds-enderecos-sugestoes",
										value: address,
										onChange: (e) => {
											setAddress(e.target.value);
											setAddressConfirmed(false);
											if (/\d/.test(e.target.value)) setNeedsHouseNumber(false);
										},
										placeholder: "Ex: Rua das Flores, 123 — apto 402",
										className: "h-9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("datalist", {
										id: "mds-enderecos-sugestoes",
										children: [addressSuggestions.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: a }, a)), historyAddresses.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: a }, `h-${a}`))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground mt-0.5",
										children: locationSource === "gps" ? "Sugerido por GPS — confira ou edite." : locationSource === "ip" ? "Cidade aproximada por IP — confirme o endereço exato." : "Toque em \"Usar localização\" para preencher automaticamente."
									}),
									needsHouseNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 rounded-md border border-amber-500 bg-amber-50 dark:bg-amber-950/30 p-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "house-number",
												className: "text-xs font-semibold text-amber-900 dark:text-amber-100",
												children: "Qual o número da residência? *"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-amber-800/80 dark:text-amber-200/80 mb-1.5 leading-snug",
												children: [
													"O GPS encontrou apenas ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: gpsStreet || "a rua" }),
													neighborhood ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: neighborhood })] }) : null,
													". Informe o nº (e complemento, se houver) para finalizar."
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "house-number",
													inputMode: "numeric",
													autoFocus: true,
													value: houseNumber,
													onChange: (e) => {
														const v = e.target.value;
														setHouseNumber(v);
														const next = [gpsStreet, v].filter(Boolean).join(", ");
														if (next) {
															setAddress(next);
															setAddressConfirmed(false);
														}
													},
													placeholder: "Ex: 123 (apto 402)",
													className: "h-8 text-xs flex-1"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "sm",
													className: "h-8 text-xs",
													disabled: !houseNumber.trim(),
													onClick: () => setNeedsHouseNumber(false),
													children: "Confirmar nº"
												})]
											})
										]
									}),
									address.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "addr-confirm",
										className: `mt-2 rounded-md border px-3 py-2.5 flex items-center gap-3 text-xs cursor-pointer select-none transition-colors ${addressConfirmed ? "border-green-600 bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-100" : needsHouseNumber ? "border-muted bg-muted/40 text-muted-foreground opacity-70 cursor-not-allowed" : "border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											id: "addr-confirm",
											checked: addressConfirmed,
											disabled: needsHouseNumber,
											onCheckedChange: (v) => setAddressConfirmed(!!v),
											className: "h-5 w-5 border-2 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 data-[state=checked]:text-white"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1 leading-snug font-medium",
											children: needsHouseNumber ? "Informe o número da residência acima para confirmar." : "Confirmo que o endereço está correto (rua + número)."
										})]
									}),
									(address.trim().length > 0 || houseNumber.trim().length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "complemento",
											className: "text-xs text-muted-foreground",
											children: "Complemento / referência (opcional)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "complemento",
											value: complemento,
											onChange: (e) => setComplemento(e.target.value),
											placeholder: "Ex: apto 402 bl B, sala 12, próx. à padaria…",
											className: "h-9 mt-1",
											maxLength: 120
										})]
									}),
									isWarrantyEligible(service, subService) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 rounded-md border border-border bg-muted/30 p-2.5 text-[11px] text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: "Coleta/Entrega:"
											}),
											" sem custo extra — está incluída na taxa de diagnóstico de ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
											", cobrada apenas em caso de desistência ou orçamento não aprovado. Aprovando o reparo (a partir de ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 299,99" }),
											"), a taxa é abatida do total. Detalhes finalizados pelo WhatsApp."
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										className: "mb-2 block flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" }), " Fotos do problema (opcional, até 5)"]
									}),
									(() => {
										const s = `${service} ${subService}`.toLowerCase();
										if (!/(tv|som|placa|gpu|eletr[oô]nic|macbook|iphone|notebook|console|playstation|xbox|videogame)/.test(s)) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-2 rounded-md border border-secondary/40 bg-secondary/10 p-2 text-[11px] text-foreground leading-snug",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Dica:" }), " para esse tipo de equipamento, 1–3 fotos (placa/parte traseira, etiqueta com modelo e área do defeito) ajudam a antecipar o diagnóstico no WhatsApp."]
										});
									})(),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2 mb-2",
										children: [photos.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-16 h-16 rounded-lg overflow-hidden border border-border bg-muted",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuizPhotoThumb, {
												url: p.url,
												alt: p.name,
												className: "w-full h-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setPhotos((arr) => arr.filter((_, idx) => idx !== i)),
												className: "absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-0.5",
												"aria-label": "Remover",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
											})]
										}, i)), photos.length < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "w-16 h-16 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary text-muted-foreground hover:text-primary",
											children: [uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: "image/jpeg,image/png,image/webp,image/heic",
												multiple: true,
												hidden: true,
												onChange: (e) => handlePhotos(e.target.files),
												disabled: uploading
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Acelera o orçamento. As fotos viram links na mensagem do WhatsApp."
									}),
									failedUploads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 rounded-lg border border-red-500/50 bg-red-500/5 p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-red-600 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-semibold text-red-700",
														children: [failedUploads.length, " foto(s) falharam no upload"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
														className: "text-red-700/80 list-disc pl-4 mt-1 space-y-0.5",
														children: failedUploads.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
															className: "break-all",
															children: [
																f.file.name,
																": ",
																f.error
															]
														}, i))
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "button",
													size: "sm",
													variant: "outline",
													onClick: retryFailed,
													disabled: uploading,
													className: "gap-1.5 h-8",
													children: [uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "h-3.5 w-3.5" }), "Tentar novamente"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "sm",
													variant: "ghost",
													onClick: () => setFailedUploads([]),
													className: "h-8",
													children: "Descartar"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-red-700/80",
												children: "O envio fica bloqueado enquanto houver falhas — assim a prévia das fotos permanece consistente."
											})
										]
									}),
									uploadLog.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 rounded-lg border border-border bg-muted/30 p-2 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowLog((v) => !v),
											className: "w-full text-left flex items-center justify-between font-medium text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Log de uploads (",
												uploadLog.length,
												") — ",
												uploadLog.filter((l) => l.status === "ok").length,
												" ok / ",
												uploadLog.filter((l) => l.status === "fail").length,
												" falhas"
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: showLog ? "ocultar" : "ver"
											})]
										}), showLog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 max-h-40 overflow-auto space-y-1 font-mono",
											children: [uploadLog.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex flex-wrap gap-x-2 ${l.status === "fail" ? "text-red-700" : "text-emerald-700"}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(l.at).toLocaleTimeString("pt-BR") }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["#", l.attempt] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "uppercase",
														children: l.status
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "break-all",
														children: l.file
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-muted-foreground",
														children: [Math.round(l.size / 1024), "kb"]
													}),
													l.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "break-all",
														children: ["— ", l.error]
													})
												]
											}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "pt-1 flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setUploadLog([]);
														try {
															localStorage.removeItem(UPLOAD_LOG_KEY);
														} catch {}
													},
													className: "text-muted-foreground underline",
													children: "limpar log"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														const csv = "timestamp,attempt,status,file,size_bytes,error\n" + uploadLog.map((l) => [
															l.at,
															l.attempt,
															l.status,
															l.file,
															l.size,
															l.error || ""
														].map((v) => `"${String(v).replace(/"/g, "\"\"")}"`).join(",")).join("\n");
														const blob = new Blob([csv], { type: "text/csv" });
														const url = URL.createObjectURL(blob);
														const a = document.createElement("a");
														a.href = url;
														a.download = `mds-upload-log-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
														a.click();
														URL.revokeObjectURL(url);
													},
													className: "text-primary underline",
													children: "exportar CSV"
												})]
											})]
										})]
									})
								] })] })
							]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-emerald-500/40 bg-emerald-500/5 p-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
											className: "h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-foreground",
											children: "Orçamento via WhatsApp: 100% grátis"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground leading-relaxed mt-0.5",
											children: "Conversa, fotos, vídeos e estimativa por mensagem não têm custo. Você só decide o próximo passo depois de receber a proposta."
										})] })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-amber-500/40 bg-amber-500/5 p-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
											className: "h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-foreground",
												children: "Visita técnica presencial: R$ 99,99 (até 30 min)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-muted-foreground leading-relaxed",
												children: [
													"Cobre deslocamento, tempo do técnico e o laudo de diagnóstico no local. Esse valor é",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-foreground",
														children: "100% abatido do orçamento final"
													}),
													" ",
													"se você aprovar a execução do serviço — ou seja, fechando com a gente a visita sai de graça."
												]
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground leading-relaxed",
									children: "Na próxima etapa você confirma seu contato e nós retornamos pelo WhatsApp para combinar o melhor caminho — orçamento por mensagem ou agendamento da visita."
								})
							]
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								isWarrantyEligible(service, subService) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-secondary/40 bg-secondary/10 p-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "mb-1 block font-semibold text-foreground text-xs",
											children: "Garantia & condições do conserto"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-muted-foreground leading-tight mb-1.5",
											children: [
												"Conserto realizado tem ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "90 dias de garantia" }),
												" no serviço; peças trocadas seguem garantia do fabricante. Diagnóstico em bancada e orçamento sem custo se você não autorizar o conserto."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
											value: warrantyMode,
											onValueChange: (v) => setWarrantyMode(v),
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												className: "flex items-start gap-2 cursor-pointer rounded-md border border-border bg-background px-2 py-1.5 hover:border-primary",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
													value: "orcamento",
													className: "mt-0.5"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-medium text-foreground text-xs leading-tight",
														children: "Orçamento sem compromisso"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-muted-foreground leading-tight",
														children: "Avaliação técnica primeiro. Você só paga se autorizar o conserto."
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
												className: "flex items-start gap-2 cursor-pointer rounded-md border border-border bg-background px-2 py-1.5 hover:border-primary",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
													value: "conserto",
													className: "mt-0.5"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-medium text-foreground text-xs leading-tight",
														children: "Quero o conserto (a partir de R$ 299,99)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-muted-foreground leading-tight",
														children: "Já autorizo o reparo após orçamento. Garantia de 90 dias no serviço executado."
													})]
												})]
											})]
										})
									]
								}),
								isInformaticaService(service) && INFORMATICA_PACK_COMPATIBLE_SUBS.has(subService) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-primary/30 bg-primary/5 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "mb-1 block font-semibold text-foreground text-xs",
										children: "Como prefere prosseguir?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
										value: informaticaPkg,
										onValueChange: (v) => setInformaticaPkg(v),
										className: "space-y-1",
										children: INFORMATICA_PACKAGES.filter((p) => p.id !== "coleta").map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											className: "flex items-start gap-2 cursor-pointer rounded-md border border-border bg-background px-2 py-1.5 hover:border-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
												value: p.id,
												className: "mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-medium text-foreground text-xs leading-tight",
													children: p.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-muted-foreground leading-tight",
													children: p.body
												})]
											})]
										}, p.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "nome",
											className: "text-xs",
											children: "Nome"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "nome",
											ref: refs.name,
											value: name,
											onChange: (e) => setName(e.target.value),
											className: fieldClass("name", "h-9")
										}),
										attempted[4] && !valid.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-red-600",
											children: "Mín. 2 caracteres."
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "tel",
											className: "text-xs",
											children: "WhatsApp"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "tel",
											ref: refs.phone,
											type: "tel",
											inputMode: "tel",
											autoComplete: "tel",
											maxLength: 16,
											value: phone,
											onChange: (e) => setPhone(formatPhoneBR(e.target.value)),
											placeholder: "(41) 9 9999-9999",
											className: fieldClass("phone", "h-9")
										}),
										attempted[4] && !valid.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-red-600",
											children: "Telefone inválido."
										})
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: refs.accepted,
									className: `bg-muted/40 border rounded-lg px-2.5 py-2 ${attempted[4] ? valid.accepted ? "border-green-500" : "border-red-500" : "border-border"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										className: "flex items-start gap-2 cursor-pointer text-[11px] leading-snug",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: accepted,
											onCheckedChange: (v) => setAccepted(v === true),
											className: "mt-0.5"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Li e aceito os",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/termos-orcamento-pre-aprovado",
												target: "_blank",
												className: "text-primary underline font-medium",
												children: "Termos de Orçamento Pré-Aprovado"
											}),
											" ",
											"— ",
											getTermsCopy(service, informaticaPkg).title.toLowerCase(),
											"."
										] })]
									}), attempted[4] && !valid.accepted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-red-600 mt-1",
										children: "Você precisa aceitar os termos."
									})]
								})
							]
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, {
					className: "flex-col sm:flex-row gap-2 border-t pt-3 bg-background",
					children: !introSeen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => setIntroSeen(true),
						className: "gap-2 w-full sm:w-auto",
						children: ["Entendi, começar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						(step > 1 || step === 2 && step2Sub > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => {
								if (step === 2 && step2Sub > 0) {
									setStep2Sub(step2Sub - 1);
									return;
								}
								if (isFastPath && step === 3) {
									setStep(1);
									return;
								}
								if (step === 3) {
									setStep(2);
									setStep2Sub(2);
									return;
								}
								setStep(step - 1);
							},
							className: "gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar"]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							onClick: () => setIntroSeen(false),
							className: "gap-2 text-xs text-muted-foreground",
							size: "sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3 w-3" }), " Ver como funciona"]
						}),
						step < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: handleNext,
							className: "gap-2",
							children: [
								isFastPath && step === 1 ? "Ver custos e continuar" : step === 3 ? "Ir para contato" : "Continuar",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
							]
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: handleSubmit,
							className: "gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " Enviar pelo WhatsApp"]
						})
					] })
				})
			]
		})
	});
};
//#endregion
export { INFORMATICA_PACKAGES, INFORMATICA_PACK_COMPATIBLE_SUBS, SUBSERVICES_BY_SERVICE, WARRANTY_ELIGIBLE_SUBS, WhatsAppQuizDialog as default, resolveServiceKey };
