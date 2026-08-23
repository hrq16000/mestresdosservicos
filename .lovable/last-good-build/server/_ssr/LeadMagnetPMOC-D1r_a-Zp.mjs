import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { At as MailCheck, Ct as MessageCircle, In as ClipboardList, On as Download, P as ShieldCheck, dr as BellRing } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DYyqgM_l.mjs";
import { a as literalType, n as coerce, o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LeadMagnetPMOC-D1r_a-Zp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var _JsPDFCtor = null;
var loadJsPDF = async () => {
	if (!_JsPDFCtor) _JsPDFCtor = (await import("../_libs/jspdf.mjs").then((n) => n.t)).jsPDF;
	return _JsPDFCtor;
};
var COR_PRIMARIA = [
	15,
	52,
	96
];
var COR_SECUNDARIA = [
	233,
	69,
	96
];
var ITENS = [
	[
		"1.",
		"Cadastro técnico",
		"Marca, modelo, BTU/h, ano e localização de cada split / central."
	],
	[
		"2.",
		"Plano de manutenção",
		"Cronograma trimestral conforme Lei 13.589/2018 e Portaria 3.523/98."
	],
	[
		"3.",
		"Higienização anual",
		"Produto registrado na Anvisa; relatório fotográfico antes/depois."
	],
	[
		"4.",
		"Inspeção elétrica",
		"Disjuntores, DR/DPS, corrente, aterramento e termografia."
	],
	[
		"5.",
		"Pressão de gás",
		"Verificação anual; recarga somente com técnico habilitado."
	],
	[
		"6.",
		"Qualidade do ar (IAQ)",
		"Quando aplicável: salões, auditórios, ambientes coletivos."
	],
	[
		"7.",
		"Responsável técnico",
		"PMOC assinado por engenheiro/técnico habilitado e ART."
	],
	[
		"8.",
		"Entrega ao síndico",
		"Relatório mensal, alertas de pendência e plano corretivo."
	]
];
var generatePmocPreviewPdf = async (input) => {
	const doc = new (await (loadJsPDF()))({
		unit: "mm",
		format: "a4"
	});
	const pageW = doc.internal.pageSize.getWidth();
	doc.setFillColor(...COR_PRIMARIA);
	doc.rect(0, 0, pageW, 28, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(16);
	doc.text("Checklist PMOC para Condomínios", 14, 14);
	doc.setFontSize(10);
	doc.setFont("helvetica", "normal");
	doc.text("Prévia parcial — Mestre dos Serviços (Curitiba e RMC)", 14, 21);
	doc.setTextColor(40, 40, 40);
	doc.setFontSize(11);
	doc.setFont("helvetica", "bold");
	doc.text("Pré-cadastro confirmado", 14, 40);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(10);
	[
		`Responsável: ${input.nome || "—"}`,
		`Organização: ${input.organizacao || "—"}`,
		`Cidade: ${input.cidade || "Curitiba / RMC"}`,
		`Unidades estimadas: ${input.unidades ?? "—"}`,
		`Gerado em: ${(/* @__PURE__ */ new Date()).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`,
		`Versão da política LGPD: ${input.policyVersion}`
	].forEach((t, i) => doc.text(t, 14, 47 + i * 5));
	doc.setDrawColor(...COR_SECUNDARIA);
	doc.setLineWidth(.5);
	doc.line(14, 84, pageW - 14, 84);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.setTextColor(...COR_PRIMARIA);
	doc.text("Itens essenciais (prévia)", 14, 92);
	doc.setTextColor(40, 40, 40);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	let y = 100;
	ITENS.forEach(([n, titulo, desc]) => {
		doc.setFont("helvetica", "bold");
		doc.text(`${n} ${titulo}`, 14, y);
		doc.setFont("helvetica", "normal");
		const split = doc.splitTextToSize(desc, pageW - 28);
		doc.text(split, 14, y + 5);
		y += 5 + split.length * 4.5 + 3;
	});
	doc.setFontSize(8.5);
	doc.setTextColor(120, 120, 120);
	const aviso = doc.splitTextToSize("Esta é uma prévia parcial. O checklist completo (procedimentos detalhados, modelos de ata e relatório mensal) será enviado por e-mail no lançamento (Fase 3). Garantias estendidas 15/30 anos exigem contrato de manutenção preventiva.", pageW - 28);
	doc.text(aviso, 14, 270);
	doc.setFillColor(...COR_PRIMARIA);
	doc.rect(0, 285, pageW, 12, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFontSize(9);
	doc.text("Mestre dos Serviços • www.mestredosservicos.com.br • WhatsApp B2B", pageW / 2, 292, { align: "center" });
	return doc;
};
var downloadPmocPreviewPdf = async (input) => {
	const doc = await generatePmocPreviewPdf(input);
	const safeName = (input.organizacao || input.nome || "condominio").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();
	doc.save(`checklist-pmoc-previa-${safeName}.pdf`);
};
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/checklist-pmoc";
var POLICY_VERSION = "2026-06-20";
var LeadSchema = objectType({
	nome: stringType().trim().min(2, "Informe seu nome").max(120),
	cargo: stringType().trim().max(80).optional().or(literalType("")),
	organizacao: stringType().trim().max(160).optional().or(literalType("")),
	email: stringType().trim().email("E-mail inválido").max(160),
	telefone: stringType().trim().min(10, "Telefone inválido").max(20),
	cidade: stringType().trim().max(80).optional().or(literalType("")),
	unidades: coerce.number().int().min(1).max(5e3).optional(),
	mensagem: stringType().trim().max(800).optional().or(literalType("")),
	lgpd_consent: literalType(true, { errorMap: () => ({ message: "É necessário aceitar a LGPD" }) })
});
var CHECKLIST = [
	"Cadastro técnico de splits e centrais (marca, modelo, BTU/h, ano)",
	"Inspeções trimestrais com relatório fotográfico",
	"Higienização anual com produto registrado na Anvisa",
	"Verificações elétricas e de pressão de gás",
	"Análise de qualidade do ar interior (IAQ) — quando aplicável",
	"Plano mensal entregue ao síndico + responsável técnico designado"
];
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
			name: "Checklist PMOC",
			item: `${SITE}${PATH}`
		}
	]
};
var LeadMagnetPMOC = () => {
	const { toast } = useToast();
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [submitted, setSubmitted] = (0, import_react.useState)(null);
	const [errors, setErrors] = (0, import_react.useState)({});
	const generateToken = (0, import_react.useMemo)(() => () => {
		const bytes = /* @__PURE__ */ new Uint8Array(24);
		(globalThis.crypto ?? window.crypto).getRandomValues(bytes);
		return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
	}, []);
	const onSubmit = async (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const raw = {
			nome: String(fd.get("nome") || ""),
			cargo: String(fd.get("cargo") || ""),
			organizacao: String(fd.get("organizacao") || ""),
			email: String(fd.get("email") || ""),
			telefone: String(fd.get("telefone") || ""),
			cidade: String(fd.get("cidade") || ""),
			unidades: fd.get("unidades") ? Number(fd.get("unidades")) : void 0,
			mensagem: String(fd.get("mensagem") || ""),
			lgpd_consent: fd.get("lgpd_consent") === "on"
		};
		const parsed = LeadSchema.safeParse(raw);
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
		const optinToken = generateToken();
		try {
			const { error } = await supabase.from("b2b_leads").insert({
				segmento: "condominio",
				nome: parsed.data.nome,
				cargo: parsed.data.cargo || null,
				organizacao: parsed.data.organizacao || null,
				email: parsed.data.email,
				telefone: parsed.data.telefone,
				cidade: parsed.data.cidade || null,
				unidades: parsed.data.unidades ?? null,
				mensagem: parsed.data.mensagem || null,
				origem: "pre_cadastro_pmoc",
				lead_magnet: "checklist-pmoc-prelaunch",
				lgpd_consent: true,
				lgpd_consent_at: (/* @__PURE__ */ new Date()).toISOString(),
				lgpd_policy_version: POLICY_VERSION,
				user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 400) : null,
				pmoc_optin_token: optinToken
			});
			if (error) throw error;
			try {
				await invokeFunction("pmoc-send-confirmation", { body: {
					email: parsed.data.email,
					nome: parsed.data.nome,
					token: optinToken
				} });
			} catch (err) {
				console.warn("[pmoc-send-confirmation] noop:", err);
			}
			const payload = {
				nome: parsed.data.nome,
				organizacao: parsed.data.organizacao || null,
				cidade: parsed.data.cidade || null,
				unidades: parsed.data.unidades ?? null,
				email: parsed.data.email,
				optinToken
			};
			setSubmitted(payload);
			trackB2B({
				event: "pmoc_signup",
				segment: "condominio",
				metadata: {
					city: payload.cidade,
					units: payload.unidades,
					stage: "pending_confirmation"
				}
			});
			toast({
				title: "Pré-cadastro recebido!",
				description: "Verifique seu e-mail para confirmar o cadastro e liberar o checklist PMOC completo (double opt-in LGPD)."
			});
		} catch (err) {
			console.error("[lead-magnet-pmoc] insert failed", err);
			toast({
				title: "Não foi possível enviar",
				description: "Tente novamente em alguns instantes ou fale com a gente no WhatsApp.",
				variant: "destructive"
			});
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
		path: PATH,
		title: "Checklist PMOC para Condomínios — Pré-cadastro | Mestre dos Serviços",
		description: "Pré-cadastro para receber o checklist de PMOC (Lei 13.589/2018) para condomínios em Curitiba. Lançamento em breve — atendimento B2B dedicado com consentimento LGPD.",
		keywords: "checklist PMOC, pré-cadastro condomínio, PMOC curitiba, manutenção predial",
		schemas: [BREADCRUMB],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-hero py-14 md:py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-4xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-8 w-8 text-secondary" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
							children: "Checklist PMOC para condomínios — entre na lista de pré-cadastro"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-primary-foreground/85 text-lg",
							children: [
								"Estamos finalizando o nosso ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "checklist de PMOC" }),
								" (Lei 13.589/2018). Faça o ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "pré-cadastro" }),
								" e seja avisado(a) no lançamento. Precisa de orçamento agora? Abra um chamado B2B no nosso funil."
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10 bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-5xl grid lg:grid-cols-[1.1fr_1fr] gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-6 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-1",
								children: "Pré-cadastro"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/65 mb-5",
								children: "Sem download agora — avisamos por e-mail no lançamento. Sem spam."
							}),
							submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-secondary/40 bg-secondary/10 p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-2 text-secondary font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, { className: "h-5 w-5" }), " Confirme seu e-mail para liberar o PDF completo"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-foreground/85 mb-4",
										children: [
											"Enviamos um ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "link de confirmação" }),
											" para",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: submitted.email }),
											". Clique no link para validar o opt-in (LGPD) e baixar o ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "checklist PMOC completo" }),
											" (multi-página, personalizado). Enquanto isso, você já pode baixar a ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "prévia parcial" }),
											" abaixo."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-2 mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "hero",
											size: "lg",
											className: "gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: `/pmoc/verificar?token=${encodeURIComponent(submitted.optinToken)}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, { className: "h-5 w-5" }), " Confirmar e baixar completo"]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											size: "lg",
											className: "gap-2",
											onClick: () => {
												downloadPmocPreviewPdf({
													nome: submitted.nome,
													organizacao: submitted.organizacao,
													cidade: submitted.cidade,
													unidades: submitted.unidades,
													policyVersion: POLICY_VERSION
												}).catch((err) => console.error("PMOC preview PDF failed", err));
												trackB2B({
													event: "pmoc_pdf_download",
													segment: "condominio"
												});
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-5 w-5" }), " Baixar prévia (1 página)"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "ghost",
										size: "sm",
										className: "gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: "/facilities/abrir-chamado?segment=condominio&scroll=1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " Abrir chamado B2B agora"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-foreground/60 mt-3",
										children: [
											"Consentimento LGPD registrado (versão ",
											POLICY_VERSION,
											") em ",
											(/* @__PURE__ */ new Date()).toLocaleString("pt-BR"),
											"."
										]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit,
								className: "space-y-4",
								noValidate: true,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "nome",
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
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "cargo",
											children: "Cargo"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "cargo",
											name: "cargo",
											placeholder: "Síndico, gestora, etc.",
											maxLength: 80
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "organizacao",
										children: "Condomínio / Administradora"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "organizacao",
										name: "organizacao",
										maxLength: 160
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "email",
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
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "telefone",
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
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "cidade",
											children: "Cidade / bairro"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "cidade",
											name: "cidade",
											maxLength: 80,
											placeholder: "Curitiba — Batel"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "unidades",
											children: "Nº de unidades"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "unidades",
											name: "unidades",
											type: "number",
											min: 1,
											max: 5e3,
											placeholder: "Ex: 48"
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "mensagem",
										children: "Conte um pouco do escopo (opcional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "mensagem",
										name: "mensagem",
										maxLength: 800,
										rows: 3,
										placeholder: "Ex: 14 splits, salão de festas, infiltração na garagem…"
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
												"Aceito a ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: "/termos-orcamento-pre-aprovado",
													className: "underline text-primary",
													children: "Política de Privacidade (LGPD)"
												}),
												"e autorizo o uso dos meus dados para envio do checklist e contato comercial sobre manutenção predial. Posso revogar a qualquer momento."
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
										size: "lg",
										disabled: loading,
										className: "w-full gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4" }),
											" ",
											loading ? "Enviando…" : "Quero ser avisado(a) no lançamento"
										]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: "Prévia do que virá no checklist"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2 text-sm",
								children: CHECKLIST.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2 text-foreground/85",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex w-5 h-5 items-center justify-center rounded-full bg-secondary/15 text-primary text-xs font-bold flex-shrink-0",
										children: i + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c })]
								}, c))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-foreground/65 mt-4",
								children: "Versão final será enviada por e-mail no lançamento (próxima fase)."
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10 bg-muted/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-3xl text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-foreground/70 mb-4",
						children: "Precisa atender um caso urgente? Abra um chamado no funil B2B."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, { segment: "lead_magnet_pmoc" })
					})]
				})
			})
		]
	});
};
//#endregion
export { LeadMagnetPMOC as default };
