import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, Hn as CircleCheck, In as ClipboardList, P as ShieldCheck, Yt as House, ar as Building2, sr as Briefcase, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
import { t as buildB2BWhatsAppLink } from "./whatsappB2B-w_TG_OsH.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DYyqgM_l.mjs";
import { a as literalType, i as enumType, n as coerce, o as objectType, s as stringType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/B2BIntake-23chScYV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/abrir-chamado";
var POLICY_VERSION = "2026-06-20";
/**
* Mapeia o segmento do CTA -> valor permitido pelo CHECK da tabela b2b_leads
* (condominio | imobiliaria | empresa | alto_padrao | outro).
*/
var SEGMENT_TO_DB = {
	condominio: "condominio",
	imobiliaria: "imobiliaria",
	empresa: "empresa",
	alto_padrao: "alto_padrao",
	garantia: "outro",
	lead_magnet_pmoc: "condominio"
};
var SEGMENT_LABEL = {
	condominio: "Condomínio",
	imobiliaria: "Imobiliária",
	empresa: "Empresa / Clínica",
	alto_padrao: "Alto padrão",
	garantia: "Garantia estendida",
	lead_magnet_pmoc: "Checklist PMOC"
};
var ESCOPOS = [
	"Elétrica",
	"Hidráulica",
	"Impermeabilização",
	"Pintura",
	"Gesso / Drywall",
	"Pedreiro / Reformas",
	"Montagem de móveis",
	"Ar-condicionado / PMOC",
	"CFTV / Câmeras",
	"Interfone / Portaria",
	"Fechaduras / Controle de acesso",
	"Informática / Redes",
	"Laudo técnico / ART",
	"Plantão 24h emergencial"
];
var URGENCIAS = [
	{
		value: "emergencia",
		label: "Emergência (24h)",
		sla: "Resposta em até 30 min · visita em até 24h"
	},
	{
		value: "esta_semana",
		label: "Esta semana",
		sla: "Resposta em até 2h · visita em 48–72h"
	},
	{
		value: "ate_30_dias",
		label: "Até 30 dias",
		sla: "Resposta no mesmo dia útil · agenda no calendário"
	},
	{
		value: "planejamento",
		label: "Planejamento / contrato",
		sla: "Resposta em até 1 dia útil · reunião com gestor"
	}
];
var FUNNEL_STEPS = [
	{
		n: 1,
		t: "Análise do escopo",
		d: "Engenheiro de plantão revisa categorias e urgência."
	},
	{
		n: 2,
		t: "Visita / Orçamento",
		d: "Visita técnica ou orçamento remoto com fotos."
	},
	{
		n: 3,
		t: "Agendamento",
		d: "Plano de execução + janela e responsável técnico."
	}
];
var Schema = objectType({
	segmento: enumType([
		"condominio",
		"imobiliaria",
		"empresa",
		"alto_padrao",
		"garantia",
		"lead_magnet_pmoc"
	]),
	nome: stringType().trim().min(2, "Informe seu nome").max(120),
	cargo: stringType().trim().max(80).optional().or(literalType("")),
	organizacao: stringType().trim().max(160).optional().or(literalType("")),
	email: stringType().trim().email("E-mail inválido").max(160),
	telefone: stringType().trim().min(10, "Telefone inválido").max(20),
	cidade: stringType().trim().max(80).optional().or(literalType("")),
	unidades: coerce.number().int().min(1).max(5e3).optional(),
	urgencia: enumType([
		"emergencia",
		"esta_semana",
		"ate_30_dias",
		"planejamento"
	]),
	escopos: arrayType(stringType()).min(1, "Selecione pelo menos uma categoria"),
	mensagem: stringType().trim().min(10, "Descreva o escopo (mínimo 10 caracteres)").max(2e3),
	has_preventive_contract: enumType([
		"sim",
		"nao",
		"nao_sei"
	]),
	lgpd_consent: literalType(true, { errorMap: () => ({ message: "É necessário aceitar a LGPD" }) })
});
var SEG_ICON = {
	condominio: Building2,
	imobiliaria: Briefcase,
	empresa: Briefcase,
	alto_padrao: House,
	garantia: ShieldCheck,
	lead_magnet_pmoc: ClipboardList
};
/** Gera um número de protocolo curto baseado em timestamp + hash do email. */
var buildProtocol = (email) => {
	const ts = Date.now().toString(36).toUpperCase().slice(-6);
	let hash = 0;
	for (let i = 0; i < email.length; i++) hash = hash * 31 + email.charCodeAt(i) >>> 0;
	return `B2B-${ts}-${hash.toString(36).toUpperCase().slice(0, 3)}`;
};
var BREADCRUMB = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: SITE
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Facilities",
			item: `${SITE}/facilities`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Abrir chamado B2B",
			item: `${SITE}${PATH}`
		}
	]
};
var B2BIntake = () => {
	const { toast } = useToast();
	const [params] = useSearchParams();
	const initialSegment = params.get("segment") || "condominio";
	const initialCity = params.get("city") || "";
	const initialOrg = params.get("org") || "";
	const initialService = params.get("service") || "";
	const initialCaseSlug = params.get("fromCase") || "";
	const initialMessage = initialService ? `Olá! Vi o case ${initialCaseSlug || "publicado"} e preciso de um escopo parecido de ${initialService}${initialCity ? ` em ${initialCity}` : ""}. Podem avaliar?` : "";
	const [segmento, setSegmento] = (0, import_react.useState)([
		"condominio",
		"imobiliaria",
		"empresa",
		"alto_padrao",
		"garantia",
		"lead_magnet_pmoc"
	].includes(initialSegment) ? initialSegment : "condominio");
	const [urgencia, setUrgencia] = (0, import_react.useState)("esta_semana");
	const [escopos, setEscopos] = (0, import_react.useState)([]);
	const [preventivo, setPreventivo] = (0, import_react.useState)("nao_sei");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [submitted, setSubmitted] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (typeof window !== "undefined" && params.get("scroll") === "1") window.scrollTo({
			top: 320,
			behavior: "smooth"
		});
	}, [params]);
	const SegIcon = SEG_ICON[segmento];
	const toggleEscopo = (e) => setEscopos((prev) => prev.includes(e) ? prev.filter((x) => x !== e) : [...prev, e]);
	const onSubmit = async (ev) => {
		ev.preventDefault();
		const fd = new FormData(ev.currentTarget);
		const raw = {
			segmento,
			nome: String(fd.get("nome") || ""),
			cargo: String(fd.get("cargo") || ""),
			organizacao: String(fd.get("organizacao") || ""),
			email: String(fd.get("email") || ""),
			telefone: String(fd.get("telefone") || ""),
			cidade: String(fd.get("cidade") || ""),
			unidades: fd.get("unidades") ? Number(fd.get("unidades")) : void 0,
			urgencia,
			escopos,
			mensagem: String(fd.get("mensagem") || ""),
			has_preventive_contract: preventivo,
			lgpd_consent: fd.get("lgpd_consent") === "on"
		};
		const parsed = Schema.safeParse(raw);
		if (!parsed.success) {
			const fieldErrors = {};
			for (const [k, v] of Object.entries(parsed.error.flatten().fieldErrors)) if (v && v[0]) fieldErrors[k] = v[0];
			setErrors(fieldErrors);
			toast({
				title: "Revise os campos",
				description: "Alguns dados precisam de atenção.",
				variant: "destructive"
			});
			return;
		}
		setErrors({});
		setLoading(true);
		const protocol = buildProtocol(parsed.data.email);
		const urgenciaObj = URGENCIAS.find((u) => u.value === parsed.data.urgencia);
		const urgenciaLabel = urgenciaObj?.label ?? parsed.data.urgencia;
		const slaLabel = urgenciaObj?.sla ?? "";
		const hasPreventiveBool = parsed.data.has_preventive_contract === "sim";
		const showWarrantyRecommendation = parsed.data.has_preventive_contract !== "sim";
		const escoposLine = parsed.data.escopos.join(", ");
		const mensagemCompleta = [
			`Protocolo: ${protocol}`,
			`Segmento: ${SEGMENT_LABEL[segmento]}`,
			`Urgência: ${urgenciaLabel}`,
			slaLabel ? `SLA estimado: ${slaLabel}` : null,
			`Categorias: ${escoposLine}`,
			parsed.data.unidades ? `Unidades/itens: ${parsed.data.unidades}` : null,
			`Contrato preventivo ativo: ${parsed.data.has_preventive_contract === "sim" ? "Sim" : parsed.data.has_preventive_contract === "nao" ? "Não" : "Não sei"}`,
			"",
			"Descrição:",
			parsed.data.mensagem
		].filter(Boolean).join("\n");
		try {
			const { error } = await supabase.from("b2b_leads").insert({
				segmento: SEGMENT_TO_DB[segmento],
				nome: parsed.data.nome,
				cargo: parsed.data.cargo || null,
				organizacao: parsed.data.organizacao || null,
				email: parsed.data.email,
				telefone: parsed.data.telefone,
				cidade: parsed.data.cidade || null,
				unidades: parsed.data.unidades ?? null,
				mensagem: mensagemCompleta,
				origem: `intake:${segmento}`,
				lead_magnet: null,
				protocol,
				urgencia: parsed.data.urgencia,
				sla_label: slaLabel,
				escopos: parsed.data.escopos,
				has_preventive_contract: parsed.data.has_preventive_contract === "nao_sei" ? null : hasPreventiveBool,
				lgpd_consent: true,
				lgpd_consent_at: (/* @__PURE__ */ new Date()).toISOString(),
				lgpd_policy_version: POLICY_VERSION,
				user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 400) : null
			});
			if (error) throw error;
			const whatsappUrl = buildB2BWhatsAppLink({
				segment: segmento,
				city: parsed.data.cidade,
				organization: parsed.data.organizacao,
				extra: `Protocolo ${protocol} — ${urgenciaLabel}. Categorias: ${escoposLine}.\n\n${parsed.data.mensagem}`
			});
			trackB2B({
				event: "b2b_intake_submit",
				segment: SEGMENT_TO_DB[segmento],
				protocol,
				metadata: {
					urgencia: parsed.data.urgencia,
					escopos: parsed.data.escopos,
					unidades: parsed.data.unidades ?? null,
					has_preventive_contract: parsed.data.has_preventive_contract,
					fromCase: params.get("fromCase") ?? null
				}
			});
			invokeFunction("notify-b2b-lead", { body: {
				protocol,
				segmento: SEGMENT_TO_DB[segmento],
				nome: parsed.data.nome,
				email: parsed.data.email,
				telefone: parsed.data.telefone,
				organizacao: parsed.data.organizacao || null,
				cidade: parsed.data.cidade || null,
				unidades: parsed.data.unidades ?? null,
				urgencia: urgenciaLabel,
				sla_label: slaLabel,
				escopos: parsed.data.escopos,
				mensagem: parsed.data.mensagem,
				has_preventive_contract: parsed.data.has_preventive_contract === "nao_sei" ? null : hasPreventiveBool,
				origem: `intake:${segmento}`
			} });
			setSubmitted({
				protocol,
				whatsappUrl,
				urgenciaLabel,
				slaLabel,
				showWarrantyRecommendation,
				email: parsed.data.email
			});
			toast({
				title: `Chamado ${protocol} aberto`,
				description: "Continue no WhatsApp para falar com um especialista B2B agora."
			});
		} catch (err) {
			console.error("[b2b-intake] insert failed", err);
			toast({
				title: "Não foi possível abrir o chamado",
				description: "Tente novamente em alguns instantes.",
				variant: "destructive"
			});
		} finally {
			setLoading(false);
		}
	};
	const headerCopy = (0, import_react.useMemo)(() => {
		switch (segmento) {
			case "condominio": return "Abertura de chamado para síndicos e administradoras";
			case "imobiliaria": return "Abertura de chamado para imobiliárias";
			case "alto_padrao": return "Abertura de chamado de alto padrão (sigilo e premium)";
			case "empresa": return "Abertura de chamado para empresas e clínicas";
			case "garantia": return "Abertura de chamado de garantia estendida";
			case "lead_magnet_pmoc": return "Pré-cadastro: checklist PMOC + diagnóstico";
			default: return "Abertura de chamado B2B";
		}
	}, [segmento]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
		path: PATH,
		title: "Abrir Chamado B2B (Condomínio, Imobiliária, Empresa) | Mestre dos Serviços Curitiba",
		description: "Abra um chamado B2B detalhado para manutenção predial, PMOC, garantia estendida ou serviços recorrentes em Curitiba e RMC. Funil rápido com escopo, urgência e protocolo único.",
		keywords: "abrir chamado, manutenção predial curitiba, b2b facilities, condomínio, imobiliária, garantia estendida",
		schemas: [BREADCRUMB],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-12 md:py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 mx-auto mb-3 bg-secondary/20 rounded-2xl flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SegIcon, { className: "h-7 w-7 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2",
						children: headerCopy
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-base md:text-lg",
						children: [
							"Funil B2B dedicado, igual ao fluxo de abertura de ticket: nos conte",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " escopo" }),
							", ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "urgência" }),
							" e",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " contato" }),
							" — geramos um ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "protocolo único" }),
							" e seguimos no WhatsApp B2B."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-3xl mx-auto",
						children: FUNNEL_STEPS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-lg bg-primary-foreground/5 border border-primary-foreground/15 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-secondary font-semibold text-sm mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs",
									children: s.n
								}), s.t]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-primary-foreground/70 leading-snug",
								children: s.d
							})]
						}, s.n))
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-10 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container max-w-3xl",
				children: submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-secondary/40 bg-secondary/10 p-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-10 w-10 text-secondary mx-auto mb-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl font-bold mb-1",
							children: [
								"Chamado ",
								submitted.protocol,
								" registrado"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-foreground/80 mb-3",
							children: [
								submitted.urgenciaLabel,
								submitted.slaLabel ? ` — ${submitted.slaLabel}` : "",
								". Continue no WhatsApp B2B com o protocolo já preenchido."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-foreground/60 mb-5",
							children: [
								"Guarde seu protocolo ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: submitted.protocol }),
								". Você pode acompanhar o status em",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: `/chamado/consulta?protocol=${submitted.protocol}`,
									className: "underline text-primary",
									children: "/chamado/consulta"
								}),
								" ",
								"informando o protocolo + o e-mail cadastrado."
							]
						}),
						submitted.showWarrantyRecommendation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left rounded-lg border border-primary/30 bg-primary/5 p-4 mb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-1 text-primary font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Recomendação de garantia"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-foreground/80 leading-snug",
								children: [
									"Como você ainda não tem contrato de manutenção preventiva, a garantia estendida de 15 ou 30 anos não se aplica. Para este escopo recomendamos as garantias padrão de",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1, 3 ou 5 anos" }),
									" conforme o serviço.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/garantias",
										className: "underline text-primary",
										children: "Veja a matriz de garantias."
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "whatsapp",
							size: "xl",
							className: "gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: submitted.whatsappUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Continuar no WhatsApp B2B"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 text-sm text-foreground/65",
							children: [
								"Ou explore outras opções:\xA0",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities",
									className: "underline text-primary",
									children: "Facilities"
								}),
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/cases",
									className: "underline text-primary",
									children: "Cases"
								}),
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/garantias",
									className: "underline text-primary",
									children: "Garantias"
								}),
								" ·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/chamado/consulta",
									className: "underline text-primary",
									children: "Consultar status"
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					className: "space-y-6 rounded-xl border border-border bg-card p-6 shadow-card",
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-base font-semibold",
							children: "1. Qual é o seu perfil?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 md:grid-cols-3 gap-2 mt-2",
							children: Object.keys(SEGMENT_LABEL).filter((s) => s !== "lead_magnet_pmoc").map((s) => {
								const Icon = SEG_ICON[s];
								const active = segmento === s;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSegmento(s),
									className: `rounded-lg border p-3 text-left transition flex items-start gap-2 ${active ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-4 w-4 mt-0.5 ${active ? "text-primary" : "text-foreground/60"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium",
										children: SEGMENT_LABEL[s]
									})]
								}, s);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-base font-semibold",
								children: "2. Categorias do escopo *"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-foreground/65 mb-2",
								children: "Selecione tudo que se aplica."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-3 gap-2",
								children: ESCOPOS.map((e) => {
									const active = escopos.includes(e);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => toggleEscopo(e),
										className: `rounded-md border text-xs px-3 py-2 text-left transition ${active ? "border-secondary bg-secondary/15 text-secondary-foreground font-medium" : "border-border hover:border-secondary/50"}`,
										children: e
									}, e);
								})
							}),
							errors.escopos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive mt-1",
								children: errors.escopos
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-base font-semibold",
								children: "3. Urgência / SLA *"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: urgencia,
								onValueChange: setUrgencia,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Selecione a urgência" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: URGENCIAS.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: u.value,
									children: u.label
								}, u.value)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 text-xs text-foreground/70 rounded-md border border-border/60 bg-muted/30 p-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SLA estimado:" }),
									" ",
									URGENCIAS.find((u) => u.value === urgencia)?.sla
								]
							}),
							urgencia === "emergencia" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-2 text-xs text-destructive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), "Atendimento emergencial: confirmaremos disponibilidade imediata por WhatsApp."]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								className: "text-base font-semibold",
								children: "4. Já tem contrato de manutenção preventiva ativo?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-foreground/65 mb-2",
								children: "Garantias estendidas de 15 e 30 anos exigem contrato preventivo. Sem ele, recomendamos garantias de 1, 3 ou 5 anos."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									{
										v: "sim",
										l: "Sim, tenho"
									},
									{
										v: "nao",
										l: "Não tenho"
									},
									{
										v: "nao_sei",
										l: "Não sei ainda"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPreventivo(opt.v),
									className: `rounded-md border text-xs px-3 py-2 transition ${preventivo === opt.v ? "border-primary bg-primary/10 text-primary font-semibold" : "border-border hover:border-primary/40"}`,
									children: opt.l
								}, opt.v))
							}),
							preventivo === "nao" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 text-xs text-foreground/75 rounded-md border border-primary/30 bg-primary/5 p-2",
								children: [
									"Sem contrato preventivo, vamos recomendar garantia de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1, 3 ou 5 anos" }),
									" ",
									"para este escopo (conforme NBR 15575 e o tipo de serviço). Você poderá contratar a manutenção preventiva depois para estender a garantia."
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "mensagem",
								className: "text-base font-semibold",
								children: "5. Descreva o escopo *"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "mensagem",
								name: "mensagem",
								rows: 5,
								maxLength: 2e3,
								placeholder: "Ex: Condomínio residencial com 14 splits, vazamento na garagem, troca de 2 quadros elétricos e plantão 24h aos finais de semana.",
								defaultValue: initialMessage,
								className: "mt-2",
								"aria-invalid": !!errors.mensagem
							}),
							errors.mensagem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-destructive mt-1",
								children: errors.mensagem
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-base font-semibold",
							children: "6. Seus dados"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid sm:grid-cols-2 gap-3 mt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "nome",
										className: "text-xs",
										children: "Nome completo *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "nome",
										name: "nome",
										required: true,
										maxLength: 120,
										"aria-invalid": !!errors.nome
									}),
									errors.nome && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive mt-1",
										children: errors.nome
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cargo",
									className: "text-xs",
									children: "Cargo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cargo",
									name: "cargo",
									placeholder: "Síndico, gestora, diretor…",
									maxLength: 80
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "organizacao",
									className: "text-xs",
									children: "Organização"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "organizacao",
									name: "organizacao",
									maxLength: 160,
									defaultValue: initialOrg
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cidade",
									className: "text-xs",
									children: "Cidade / bairro"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cidade",
									name: "cidade",
									maxLength: 80,
									defaultValue: initialCity,
									placeholder: "Curitiba — Batel"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "email",
										className: "text-xs",
										children: "E-mail *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "email",
										name: "email",
										type: "email",
										required: true,
										maxLength: 160,
										"aria-invalid": !!errors.email
									}),
									errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive mt-1",
										children: errors.email
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "telefone",
										className: "text-xs",
										children: "WhatsApp *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "telefone",
										name: "telefone",
										required: true,
										maxLength: 20,
										placeholder: "(41) 9 9999-9999",
										"aria-invalid": !!errors.telefone
									}),
									errors.telefone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive mt-1",
										children: errors.telefone
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "unidades",
									className: "text-xs",
									children: "Nº de unidades / itens"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "unidades",
									name: "unidades",
									type: "number",
									min: 1,
									max: 5e3,
									placeholder: "Ex: 48"
								})] })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg border border-border/60 bg-muted/30 p-3 flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "lgpd_consent",
								name: "lgpd_consent",
								required: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "lgpd_consent",
								className: "text-xs font-normal leading-snug",
								children: [
									"Li e aceito os",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-orcamento-pre-aprovado",
										className: "underline text-primary",
										children: "Termos e a Política de Privacidade (LGPD)"
									}),
									", autorizando o contato pelo WhatsApp/e-mail para tratativa deste chamado."
								]
							})]
						}),
						errors.lgpd_consent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							children: errors.lgpd_consent
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							variant: "hero",
							size: "xl",
							disabled: loading,
							className: "w-full gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), loading ? "Abrindo chamado…" : "Abrir chamado e seguir no WhatsApp B2B"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-foreground/60 text-center",
							children: [
								"Valor mínimo: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99 por até 30 minutos" }),
								". Garantias estendidas (15–30 anos) sujeitas a contrato de manutenção preventiva."
							]
						})
					]
				})
			})
		})]
	});
};
//#endregion
export { B2BIntake as default };
