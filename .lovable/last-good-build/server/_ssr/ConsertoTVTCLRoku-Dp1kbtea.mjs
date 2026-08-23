import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { A as trackWhatsApp, c as trackEstimator, l as trackLeadSubmit } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Ft as LoaderCircle, Hn as CircleCheck, Kn as ChevronRight, O as Star, Ot as MapPin, P as ShieldCheck, b as Truck, mt as Newspaper, nr as Calculator, ot as Phone, p as User, r as Wrench, v as Tv, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as NAP } from "./nap-CofUWAM9.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { n as markRateLimit, r as validateAttempt, t as honeypotStyle } from "./antiSpam-CvQCGK3I.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConsertoTVTCLRoku-Dp1kbtea.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SYMPTOMS = [
	{
		value: "nao-liga",
		label: "Não liga (LED apagado ou piscando)",
		range: [350, 950],
		tip: "Geralmente fonte / capacitores estufados."
	},
	{
		value: "tela-preta-som",
		label: "Tela preta, mas tem som",
		range: [550, 1800],
		tip: "Backlight ou T-CON queimados."
	},
	{
		value: "loop-reboot",
		label: "Reinicia em loop infinito",
		range: [800, 1800],
		tip: "Firmware corrompido — reflash via UART resolve."
	},
	{
		value: "atualizacao-bricou",
		label: "Travou após atualização (TCL/Roku/etc.)",
		range: [800, 2800],
		tip: "Reflash de firmware ou troca de eMMC."
	},
	{
		value: "tela-trincada",
		label: "Tela trincada / quebrada",
		range: [1200, 6500],
		tip: "Painel é 70% do custo de uma TV nova — orçamos honestamente."
	},
	{
		value: "som-ruim",
		label: "Sem som / som distorcido",
		range: [250, 650],
		tip: "Alto-falantes ou amplificador de áudio."
	},
	{
		value: "linhas-imagem",
		label: "Linhas verticais/horizontais na imagem",
		range: [600, 2200],
		tip: "T-CON ou flat cable do painel."
	}
];
var SIZE_MULT = {
	"ate-32": {
		mult: .8,
		label: "Até 32\""
	},
	"33-50": {
		mult: 1,
		label: "33\" a 50\""
	},
	"51-65": {
		mult: 1.25,
		label: "51\" a 65\""
	},
	"66-mais": {
		mult: 1.6,
		label: "66\" ou mais"
	}
};
var formatBRL = (n) => n.toLocaleString("pt-BR", {
	style: "currency",
	currency: "BRL",
	maximumFractionDigits: 0
});
var TVCostEstimator = ({ context = "TV", onResult }) => {
	const [symptom, setSymptom] = (0, import_react.useState)("");
	const [size, setSize] = (0, import_react.useState)("");
	const result = (0, import_react.useMemo)(() => {
		if (!symptom || !size) return null;
		const s = SYMPTOMS.find((x) => x.value === symptom);
		const m = SIZE_MULT[size].mult;
		return {
			min: Math.round(s.range[0] * m / 10) * 10,
			max: Math.round(s.range[1] * m / 10) * 10,
			tip: s.tip,
			label: s.label,
			sizeLabel: SIZE_MULT[size].label
		};
	}, [symptom, size]);
	(0, import_react.useMemo)(() => {
		if (!onResult) return;
		if (!result) return onResult(null);
		onResult({
			symptomLabel: result.label,
			sizeLabel: result.sizeLabel,
			min: result.min,
			max: result.max,
			contextLines: [
				`Aparelho: ${context}`,
				`Sintoma: ${result.label}`,
				`Tamanho: ${result.sizeLabel}`,
				`Faixa estimada: ${formatBRL(result.min)} – ${formatBRL(result.max)}`
			]
		});
		trackEstimator({
			service: context,
			label: result.label,
			city: result.sizeLabel,
			value: result.min
		});
	}, [
		result?.label,
		result?.sizeLabel,
		result?.min,
		result?.max
	]);
	const wpp = (0, import_react.useMemo)(() => {
		if (!result) return "https://wa.me/5541997452053";
		return `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Usei o estimador no site para minha ${context}.\n\n• Sintoma: ${result.label}\n• Tamanho: ${result.sizeLabel}\n• Faixa estimada: ${formatBRL(result.min)} a ${formatBRL(result.max)}\n\nPreciso de orçamento real (coleta + diagnóstico R$ 90).`)}`;
	}, [result, context]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-card border rounded-2xl p-5 md:p-6 shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "font-display text-xl md:text-2xl font-bold",
					children: ["Estimador de custo — ", context]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground mb-4",
				children: [
					"Selecione o sintoma e o tamanho da TV. Mostramos uma ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "faixa estimada" }),
					" e um atalho para WhatsApp com tudo já preenchido."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-3 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "text-xs uppercase tracking-wide text-muted-foreground",
					children: "Qual o sintoma?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: symptom,
					onValueChange: (v) => setSymptom(v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Escolha o sintoma" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SYMPTOMS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: s.value,
						children: s.label
					}, s.value)) })]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "text-xs uppercase tracking-wide text-muted-foreground",
					children: "Tamanho da TV"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: size,
					onValueChange: (v) => setSize(v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Escolha o tamanho" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(SIZE_MULT).map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: k,
						children: v.label
					}, k)) })]
				})] })]
			}),
			result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-secondary/10 border border-secondary/30 rounded-xl p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-wide text-muted-foreground mb-1",
						children: "Faixa estimada de reparo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-2xl md:text-3xl font-bold text-secondary mb-1",
						children: [
							formatBRL(result.min),
							" – ",
							formatBRL(result.max)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-foreground/80 mb-3",
						children: result.tip
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground mb-3 flex items-start gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5 shrink-0 mt-0.5" }), "Estimativa apenas. O valor final é fechado após diagnóstico em bancada (R$ 90 com coleta) e sempre aprovado por escrito por você antes da execução, conforme o CDC."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: wpp,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: () => trackWhatsApp({
							surface: "tv_estimator",
							service: context,
							label: result.label,
							value: result.min
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							className: "cta-shine gap-2 w-full md:w-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Pedir orçamento real no WhatsApp"]
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground italic",
				children: "Preencha os dois campos para ver a faixa estimada."
			})
		]
	});
};
var leadSchema = objectType({
	name: stringType().trim().min(2, "Informe seu nome.").max(120),
	phone: stringType().trim().regex(/^[0-9()+\-.\s]{8,20}$/, "Telefone inválido.").refine((v) => v.replace(/\D/g, "").length >= 8, "Telefone muito curto."),
	best_time: stringType().trim().min(1, "Escolha um horário.").max(60),
	message: stringType().trim().max(1e3).optional()
});
var TIMES = [
	"Agora (urgente)",
	"Hoje pela manhã",
	"Hoje à tarde",
	"Hoje à noite",
	"Amanhã pela manhã",
	"Amanhã à tarde"
];
var LeadCaptureForm = ({ source = "site", title = "Prefere que a gente te ligue?", description = "Deixe seu nome, telefone e o melhor horário. Retornamos rápido — sem custo.", defaultMessage = "", className = "", contextLines = [] }) => {
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [bestTime, setBestTime] = (0, import_react.useState)(TIMES[0]);
	const [message, setMessage] = (0, import_react.useState)(defaultMessage);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [done, setDone] = (0, import_react.useState)(false);
	const [hp, setHp] = (0, import_react.useState)("");
	const mountedAt = (0, import_react.useRef)(Date.now());
	const submit = async (e) => {
		e.preventDefault();
		setError(null);
		const v = validateAttempt({
			honeypot: hp,
			mountedAt: mountedAt.current,
			scope: `lead_${source}`,
			intervalMs: 15e3
		});
		if (!v.ok) {
			if (v.reason === "rate_limited") setError(`Aguarde ${Math.ceil((v.waitMs ?? 0) / 1e3)}s antes de reenviar.`);
			else setError("Não foi possível enviar agora. Tente novamente em instantes.");
			return;
		}
		const parsed = leadSchema.safeParse({
			name,
			phone,
			best_time: bestTime,
			message
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Dados inválidos.");
			return;
		}
		setLoading(true);
		const contextBlock = contextLines.length ? "\n\nContexto:\n• " + contextLines.join("\n• ") : "";
		const fullMessage = (parsed.data.message || "") + contextBlock;
		const { error: dbError } = await supabase.from("leads").insert({
			name: parsed.data.name,
			phone: parsed.data.phone,
			best_time: parsed.data.best_time,
			message: fullMessage.trim() || null,
			source,
			page_url: typeof window !== "undefined" ? window.location.href.slice(0, 500) : null,
			user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 500) : null
		});
		setLoading(false);
		if (dbError) {
			setError("Não foi possível enviar agora. Tente o WhatsApp.");
			return;
		}
		markRateLimit(`lead_${source}`);
		trackLeadSubmit({
			surface: "lead_form",
			service: source,
			label: bestTime
		});
		setDone(true);
	};
	if (done) {
		const ctx = contextLines.length ? `\n\nContexto:\n• ${contextLines.join("\n• ")}` : "";
		const waMsg = `Olá! Acabei de pedir retorno pelo site (${source}). Meu nome é ${name}.${defaultMessage ? `\n${defaultMessage}` : ""}${ctx}`;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: `p-6 text-center ${className}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-10 w-10 text-secondary mx-auto mb-2" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-bold text-primary mb-1",
					children: "Recebido!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-4",
					children: [
						"Vamos te ligar em ",
						bestTime.toLowerCase(),
						". Se preferir adiantar, fale agora pelo WhatsApp."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `https://wa.me/5541997452053?text=${encodeURIComponent(waMsg)}`,
					target: "_blank",
					rel: "noopener noreferrer",
					onClick: () => trackWhatsApp({
						surface: "lead_form_done",
						service: source
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "whatsapp",
						size: "lg",
						className: "gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Falar no WhatsApp"]
					})
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: `p-5 md:p-6 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
				step: "contato",
				className: "mb-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-bold text-primary mb-1",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground mb-4",
				children: description
			}),
			contextLines.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mb-4 text-xs text-muted-foreground bg-muted/40 rounded-lg p-3 space-y-1",
				children: contextLines.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c] }, c))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-3",
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						style: honeypotStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Não preencher", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							tabIndex: -1,
							autoComplete: "off",
							value: hp,
							onChange: (e) => setHp(e.target.value)
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "lead-name",
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Nome"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lead-name",
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "Seu nome",
							className: "pl-9",
							maxLength: 120,
							required: true
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "lead-phone",
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Telefone (com DDD)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lead-phone",
							type: "tel",
							inputMode: "tel",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							placeholder: "(41) 99999-9999",
							className: "pl-9",
							maxLength: 20,
							required: true
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "lead-time",
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Melhor horário"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "lead-time",
							value: bestTime,
							onChange: (e) => setBestTime(e.target.value),
							className: "w-full pl-9 h-10 rounded-md border border-input bg-background text-sm",
							children: TIMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: t,
								children: t
							}, t))
						})]
					})] }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-destructive",
						role: "alert",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						size: "lg",
						className: "cta-shine w-full gap-2",
						disabled: loading,
						children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), loading ? "Enviando..." : "Quero receber a ligação"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] text-muted-foreground text-center leading-tight",
						children: [
							"Ao enviar você aceita os",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/termos-orcamento-pre-aprovado",
								className: "underline",
								children: "Termos"
							}),
							". Não usamos seu telefone para spam."
						]
					})
				]
			})
		]
	});
};
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/conserto-tv-tcl-roku`;
var HERO_IMG = "https://images.unsplash.com/photo-1571415060716-baff5f717068?auto=format&fit=crop&w=1600&q=80";
var HERO_ALT = "Smart TV grande de sala desligada — possível defeito em TV TCL ou Roku após atualização";
var GALERIA = [
	{
		src: "https://images.unsplash.com/photo-1597424216843-2055a3e2b3c5?auto=format&fit=crop&w=1200&q=80",
		alt: "Placa principal de Smart TV exposta para reflash de firmware em bancada"
	},
	{
		src: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
		alt: "Microscópio de bancada usado para troca de chip eMMC em Smart TV"
	},
	{
		src: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=80",
		alt: "TV LED ligada em ambiente de teste após reparo eletrônico"
	}
];
var CIDADES = [
	{
		nome: "Curitiba",
		path: "/curitiba",
		bairros: "Batel, Bigorrilho, Centro, Água Verde, Boa Vista, Portão, Boqueirão, Santa Felicidade"
	},
	{
		nome: "São José dos Pinhais",
		path: "/sao-jose-dos-pinhais",
		bairros: "Centro, Afonso Pena, Cidade Jardim, Borda do Campo"
	},
	{
		nome: "Pinhais",
		path: "/pinhais",
		bairros: "Centro, Vargem Grande, Weissópolis, Maria Antonieta"
	},
	{
		nome: "Colombo",
		path: "/colombo",
		bairros: "Centro, Maracanã, Roça Grande, Atuba"
	},
	{
		nome: "Araucária",
		path: "/araucaria",
		bairros: "Centro, Cachoeira, Capela Velha"
	},
	{
		nome: "Campo Largo",
		path: "/campo-largo",
		bairros: "Centro, Rondinha, Cercadinho"
	}
];
var RELATED_POSTS = [
	{
		slug: "tv-loop-reboot-reinicia-sozinha-firmware-emmc",
		title: "TV em loop de reboot: firmware corrompido, eMMC e quando vale o reparo",
		cat: "Eletrônicos"
	},
	{
		slug: "tv-tela-preta-com-som-backlight-tcon-conserto",
		title: "Tela preta com som: backlight, T-CON e custo real do conserto",
		cat: "Eletrônicos"
	},
	{
		slug: "tv-nao-liga-led-vermelho-piscando-conserto-curitiba",
		title: "TV não liga (LED vermelho piscando): o que é e quanto custa",
		cat: "Eletrônicos"
	}
];
var RELATED_PAGES = [
	{
		to: "/eletronicos",
		label: "Conserto de Eletrônicos"
	},
	{
		to: "/conserto-tv-curitiba",
		label: "Conserto de TV em Curitiba"
	},
	{
		to: "/conserto-tv-sao-jose-dos-pinhais",
		label: "Conserto de TV em São José dos Pinhais"
	},
	{
		to: "/conserto-tv-pinhais",
		label: "Conserto de TV em Pinhais"
	},
	{
		to: "/conserto-tv-colombo",
		label: "Conserto de TV em Colombo"
	},
	{
		to: "/assistencia-tecnica",
		label: "Assistência Técnica geral"
	}
];
var PRECOS = [
	{
		servico: "Coleta + diagnóstico + orçamento",
		preco: "R$ 99,99",
		obs: "Sem compromisso. Abatido se aprovar o reparo."
	},
	{
		servico: "Reflash de firmware (loop infinito após atualização)",
		preco: "R$ 800 – R$ 1.800",
		obs: "Para TVs TCL, Roku, Philco, Multilaser e similares."
	},
	{
		servico: "Troca de chip eMMC com regravação",
		preco: "R$ 1.500 – R$ 2.800",
		obs: "Quando a memória de armazenamento queima de vez."
	},
	{
		servico: "Reparo de fonte + capacitores premium",
		preco: "R$ 350 – R$ 750",
		obs: "Capacitores Rubycon/Nichicon (longa vida)."
	},
	{
		servico: "Troca de placa principal",
		preco: "R$ 1.200 – R$ 3.500",
		obs: "Conforme modelo e disponibilidade."
	},
	{
		servico: "Backlight (LED) — substituição de barras",
		preco: "R$ 650 – R$ 1.900",
		obs: "Tela escura com som ok = backlight queimado."
	}
];
var FAQ = [
	{
		q: "Minha TV TCL/Roku ficou em loop infinito após atualização. Tem conserto?",
		a: "Tem. Fazemos o reflash do firmware via UART ou regravamos diretamente o chip eMMC. Resolve em 80% dos casos. Custo entre R$ 800 e R$ 1.800 conforme o modelo e o tamanho."
	},
	{
		q: "Vale a pena gastar R$ 1.500 no reparo se uma TV nova custa R$ 3.000?",
		a: "Na maioria dos casos vale. Você economiza de R$ 1.000 a R$ 2.700, mantém a TV que já conhece e evita descartar 12 kg de eletrônico. Só não vale para TVs muito pequenas ou com painel LCD trincado — e nesses casos avisamos honestamente antes."
	},
	{
		q: "Quais modelos vocês consertam?",
		a: "Todas as séries TCL (3, 4, 5, 6, P-Series, Q-Series), todas as Roku (Select, Plus, Pro), além de Philco, Multilaser, AOC, Britânia, Samsung, LG e Sony."
	},
	{
		q: "Quanto tempo leva o reparo?",
		a: "Reflash de firmware: 3 a 7 dias úteis. Troca de eMMC ou backlight: 7 a 20 dias úteis. Reparo de fonte: 3 a 5 dias úteis. Depende da disponibilidade da peça."
	},
	{
		q: "Vocês dão garantia?",
		a: "Sim. 90 dias de garantia em mão de obra (CDC) + garantia da peça do fornecedor."
	},
	{
		q: "Atendem em domicílio?",
		a: "A coleta é em domicílio em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo (R$ 90 com diagnóstico). O reparo eletrônico é feito em bancada com microscópio, estação BGA e fonte ajustável — equipamentos que não cabem na sua casa."
	},
	{
		q: "Posso processar a TCL ou Roku pela TV bricada?",
		a: "Sim. Pelo CDC (art. 26) você tem direito a reclamar de vício oculto até 90 dias após descobrir o defeito. Recomendamos abrir reclamação no Consumidor.gov.br e Procon-PR antes. Em paralelo nós fazemos o reparo para você não ficar sem a TV."
	}
];
var DEPOIMENTOS = [
	{
		nome: "Marcelo R.",
		bairro: "Bigorrilho — Curitiba",
		rating: 5,
		texto: "Minha TCL 55\" travou em loop depois de uma atualização. A loja queria me empurrar uma TV nova de R$ 3.500. O Mestre fez reflash e entregou em 5 dias por R$ 1.200. Voltou perfeita."
	},
	{
		nome: "Patrícia M.",
		bairro: "Centro — São José dos Pinhais",
		rating: 5,
		texto: "Roku Plus de 65\" tela preta com som. Achei que era painel (R$ 4 mil). Diagnosticaram backlight queimado, R$ 1.450 com garantia. Recomendo."
	},
	{
		nome: "Carlos H.",
		bairro: "Boa Vista — Curitiba",
		rating: 5,
		texto: "TCL P8M de 50\" não ligava. Capacitor da fonte estufado. R$ 480 e a TV voltou. Atendimento sério e orçamento por escrito antes."
	}
];
var breadcrumb = {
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
			name: "Eletrônicos",
			item: `${SITE}/eletronicos`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Conserto de TV",
			item: `${SITE}/conserto-tv`
		},
		{
			"@type": "ListItem",
			position: 4,
			name: "TV TCL e Roku",
			item: URL
		}
	]
};
var localBusiness = {
	"@context": "https://schema.org",
	"@type": "LocalBusiness",
	"@id": `${URL}#business`,
	name: "Mestre dos Serviços — Conserto de TV TCL e Roku",
	image: HERO_IMG,
	url: URL,
	telephone: "+5541997452053",
	priceRange: NAP.priceRange,
	address: {
		"@type": "PostalAddress",
		addressLocality: "Curitiba",
		addressRegion: "PR",
		addressCountry: "BR"
	},
	areaServed: [
		"Curitiba",
		"São José dos Pinhais",
		"Pinhais",
		"Colombo",
		"Araucária",
		"Campo Largo"
	],
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.9",
		reviewCount: "187"
	},
	review: DEPOIMENTOS.map((d) => ({
		"@type": "Review",
		reviewRating: {
			"@type": "Rating",
			ratingValue: d.rating,
			bestRating: 5
		},
		author: {
			"@type": "Person",
			name: d.nome
		},
		reviewBody: d.texto
	}))
};
var service = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Conserto de TV TCL e Roku (loop, tela preta, não liga)",
	serviceType: "Assistência técnica de Smart TV",
	provider: { "@id": `${URL}#business` },
	areaServed: [
		"Curitiba",
		"São José dos Pinhais",
		"Pinhais",
		"Colombo",
		"Araucária",
		"Campo Largo"
	],
	offers: {
		"@type": "Offer",
		priceCurrency: "BRL",
		price: "90.00",
		description: "Coleta + diagnóstico + orçamento. Reparo a partir de R$ 350."
	}
};
var faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: FAQ.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.a
		}
	}))
};
var articleSchema = {
	"@context": "https://schema.org",
	"@type": "Article",
	headline: "Conserto de TV TCL e Roku em Curitiba — reflash, troca de eMMC e reparo de fonte",
	description: "Tem conserto, sim. TVs TCL e Roku bricadas após atualização (loop, tela preta, não liga) são reparadas em bancada por R$ 350 a R$ 2.800. Coleta em Curitiba e região.",
	image: [HERO_IMG, ...GALERIA.map((g) => g.src)],
	datePublished: "2026-05-10T08:00:00-03:00",
	dateModified: "2026-05-10T08:00:00-03:00",
	author: {
		"@type": "Organization",
		name: "Mestre dos Serviços"
	},
	publisher: {
		"@type": "Organization",
		name: "Mestre dos Serviços",
		logo: {
			"@type": "ImageObject",
			url: `${SITE}/favicon.ico`
		}
	},
	mainEntityOfPage: {
		"@type": "WebPage",
		"@id": URL
	}
};
var wpp = `https://wa.me/5541997452053?text=${encodeURIComponent("Olá! Preciso de orçamento para conserto da minha TV TCL/Roku. Modelo, tamanho e defeito:")}`;
var ConsertoTVTCLRoku = () => {
	const [estimate, setEstimate] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de TV TCL e Roku Curitiba | Loop, tela preta, não liga" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Tem conserto, sim. TVs TCL e Roku bricadas após atualização (loop infinito, tela preta com som, não liga) são reparadas em bancada por R$ 350 a R$ 2.800. Coleta em Curitiba e região. Garantia 90 dias."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:type",
				content: "article"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:title",
				content: "Conserto de TV TCL e Roku — reflash, eMMC e fonte"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:description",
				content: "TV travou após atualização? Reflash de firmware, troca de chip eMMC e reparo de fonte com garantia escrita. Curitiba e região metropolitana."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:url",
				content: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:image",
				content: HERO_IMG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:image:width",
				content: "1600"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:image:height",
				content: "900"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "twitter:card",
				content: "summary_large_image"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "twitter:image",
				content: HERO_IMG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "index,follow,max-image-preview:large"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "preload",
				as: "image",
				href: HERO_IMG,
				fetchPriority: "high"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(breadcrumb)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(localBusiness)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(service)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(faqSchema)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(articleSchema)
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Breadcrumb",
					className: "container py-3 text-xs text-muted-foreground flex items-center gap-1 flex-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/",
							className: "hover:text-primary",
							children: "Início"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/eletronicos",
							className: "hover:text-primary",
							children: "Eletrônicos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground/80",
							children: "Conserto de TV TCL e Roku"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative bg-hero overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: HERO_IMG,
							alt: HERO_ALT,
							width: 1600,
							height: 900,
							loading: "eager",
							fetchPriority: "high",
							decoding: "async",
							className: "absolute inset-0 w-full h-full object-cover opacity-30"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl text-center relative py-16 md:py-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tv, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium",
										children: "Conserto de TV TCL e Roku"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: ["TV TCL ou Roku travou após atualização? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary",
										children: "Tem conserto."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto",
									children: [
										"Loop de reboot, tela preta com som, não liga: reparamos em bancada com reflash de firmware, troca de eMMC e fonte. Coleta em Curitiba e região. Reparo de",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-secondary",
											children: "R$ 350 a R$ 2.800"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col sm:flex-row gap-3 justify-center items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: wpp,
										target: "_blank",
										rel: "noopener noreferrer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "lg",
											className: "cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Orçamento no WhatsApp"]
										})
									})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-5xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Bancada profissional"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Estação BGA, microscópio e fonte ajustável para reflash e troca de eMMC."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Garantia 90 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Mão de obra (CDC) + garantia da peça do fornecedor."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Prazo realista"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Reflash em 3 a 7 dias. Troca de eMMC/backlight em até 20 dias."
										})
									]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-3xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVCostEstimator, {
							context: "TV TCL/Roku",
							onResult: setEstimate
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Defeitos clássicos que reparamos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6",
								children: "90% das TVs TCL e Roku que recebemos se enquadram em um destes sintomas:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: [
									"Loop infinito de boot (logo TCL → preto → logo TCL)",
									"Tela preta com som — backlight queimado",
									"Não liga — só LED vermelho aceso ou piscando",
									"Travou depois de atualização (firmware corrompido)",
									"Apps Netflix/YouTube derrubam o sistema",
									"Linhas verticais ou faixas coloridas na imagem",
									"Som distorcido ou TV sem áudio",
									"Reset de fábrica não conclui"
								].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2 p-3 bg-card border rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: d
									})]
								}, d))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-start gap-2 text-xs bg-secondary/10 border border-secondary/30 rounded-lg p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/80",
									children: [
										"Saiba mais no nosso artigo:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/blog/tcl-roku-tvs-bricadas-atualizacao-software-tem-conserto",
											className: "underline font-medium",
											children: "TVs TCL e Roku \"mortas\" por atualização — tem conserto sim"
										}),
										"."
									]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Bancada e ferramentas — fotos reais"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-3",
							children: GALERIA.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "rounded-xl overflow-hidden border bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: g.src,
									alt: g.alt,
									width: 1200,
									height: 900,
									loading: "lazy",
									decoding: "async",
									className: "w-full aspect-[4/3] object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
									className: "text-xs text-muted-foreground p-2",
									children: g.alt
								})]
							}, g.src))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Faixas de preço — TV TCL e Roku"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground mb-6",
								children: [
									"Valores de referência. O orçamento final é fechado após o diagnóstico em bancada e",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " sempre aprovado por escrito por você antes da execução" }),
									", conforme o CDC."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card rounded-xl border overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Serviço"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Faixa"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3 hidden md:table-cell",
												children: "Observação"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: PRECOS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-medium",
												children: p.servico
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-secondary font-semibold whitespace-nowrap",
												children: p.preco
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-muted-foreground hidden md:table-cell",
												children: p.obs
											})
										]
									}, p.servico)) })]
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Depoimentos de clientes em Curitiba e região"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-4",
							children: DEPOIMENTOS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card border rounded-xl p-5 card-lift",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-0.5 mb-2 text-secondary",
										children: Array.from({ length: d.rating }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-current" }, i))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-foreground/90 mb-3",
										children: [
											"\"",
											d.texto,
											"\""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground font-medium",
										children: [
											d.nome,
											" — ",
											d.bairro
										]
									})
								]
							}, d.nome))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Perguntas frequentes — TV TCL e Roku"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "border rounded-xl p-4 bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "font-semibold cursor-pointer",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-muted-foreground text-sm",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl grid md:grid-cols-2 gap-6 items-stretch",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-primary text-primary-foreground rounded-2xl p-6 md:p-8 flex flex-col",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 bg-secondary/30 text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold w-fit mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-3.5 w-3.5" }), " Coleta e entrega"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: [
										"Coleta e entrega com valor mínimo de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-secondary",
											children: "R$ 300"
										}),
										" pré-aprovado"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/85 text-sm md:text-base mb-4",
									children: [
										"Para reparos com coleta em domicílio em Curitiba e região, trabalhamos com um",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " valor mínimo de R$ 300 pré-aprovado por escrito" }),
										" antes da retirada. Inclui coleta, diagnóstico em bancada, reembalagem e devolução. Esse valor é abatido integralmente do orçamento final do reparo, conforme o CDC."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "text-sm text-primary-foreground/85 space-y-1.5 mb-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), " Coleta agendada por WhatsApp em até 24h úteis."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), " Embalagem profissional na ida e na volta."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), " Diagnóstico em bancada com microscópio e estação BGA."]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), " Orçamento por escrito antes de qualquer reparo."]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `https://wa.me/5541997452053?text=${encodeURIComponent("Olá! Quero agendar a coleta e entrega da minha TV TCL/Roku (mínimo R$ 300 pré-aprovado). Modelo, tamanho e endereço:")}`,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "mt-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										variant: "secondary",
										className: "cta-shine gap-2 w-full md:w-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-5 w-5" }), " Agendar coleta — R$ 300 pré-aprovado"]
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadCaptureForm, {
							source: "tv-tcl-roku",
							title: "Prefere que a gente te ligue?",
							description: estimate ? "Já anotamos o sintoma e o tamanho que você marcou no estimador acima. Confirme nome, telefone e horário." : "Deixe seu nome, telefone e o melhor horário. Confirmamos coleta e prazo sem compromisso.",
							defaultMessage: "Quero orçamento de TV TCL/Roku.",
							contextLines: estimate?.contextLines ?? []
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold",
									children: "Bairros e cidades atendidas"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6",
								children: "Coleta + reparo + devolução com cobertura em Curitiba e região metropolitana:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
								children: CIDADES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: c.path,
									className: "block bg-card border rounded-xl p-4 hover:border-secondary transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold text-primary flex items-center gap-1",
										children: [c.nome, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-1",
										children: c.bairros
									})]
								}, c.path))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold",
									children: "Problemas relacionados (leia antes de decidir)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6",
								children: "Guias técnicos com sintomas, causas e faixas de preço — escritos pela nossa bancada."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4",
								children: RELATED_POSTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/blog/${p.slug}`,
									className: "block bg-card border rounded-xl p-5 hover:border-secondary transition-colors group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-semibold text-secondary uppercase",
											children: p.cat
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-base font-bold text-primary mt-1 mb-2",
											children: p.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-secondary font-semibold group-hover:underline",
											children: "Ler artigo →"
										})
									]
								}, p.slug))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 p-5 rounded-xl border bg-muted/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold text-primary mb-3",
									children: "Outras páginas de TV e assistência"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: RELATED_PAGES.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: l.to,
										className: "inline-flex items-center gap-1 text-sm bg-background border px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors",
										children: [
											l.label,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" })
										]
									}, l.to))
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: "Sua TCL ou Roku parou? A gente busca, conserta e devolve."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-5",
								children: "Coleta em Curitiba e região por R$ 90 (com diagnóstico). Garantia de 90 dias por escrito."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: wpp,
								target: "_blank",
								rel: "noopener noreferrer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "default",
									size: "xl",
									className: "cta-shine gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Pedir orçamento agora"]
								})
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
//#endregion
export { ConsertoTVTCLRoku as t };
