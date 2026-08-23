import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as buttonVariants, t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { A as trackWhatsApp, c as trackEstimator, l as trackLeadSubmit } from "./track-BM69EJCD.mjs";
import { $n as Calendar, Ct as MessageCircle, Ft as LoaderCircle, Gt as Info, Kn as ChevronRight, P as ShieldCheck, Vn as CircleParking, nr as Calculator, qn as ChevronLeft } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as PopoverTrigger, o as Popover, r as Header, s as PopoverContent } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { a as literalType, i as enumType, o as objectType, r as dateType, s as stringType } from "../_libs/zod.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { l as format } from "../_libs/date-fns.mjs";
import { t as DayPicker } from "../_libs/react-day-picker.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agendar-diagnostico-C1mwkd74.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Calendar$1({ className, classNames, showOutsideDays = true, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn("p-3", className),
		classNames: {
			months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
			month: "space-y-4",
			caption: "flex justify-center pt-1 relative items-center",
			caption_label: "text-sm font-medium",
			nav: "space-x-1 flex items-center",
			nav_button: cn(buttonVariants({ variant: "outline" }), "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"),
			nav_button_previous: "absolute left-1",
			nav_button_next: "absolute right-1",
			table: "w-full border-collapse space-y-1",
			head_row: "flex",
			head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
			row: "flex w-full mt-2",
			cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
			day: cn(buttonVariants({ variant: "ghost" }), "h-9 w-9 p-0 font-normal aria-selected:opacity-100"),
			day_range_end: "day-range-end",
			day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
			day_today: "bg-accent text-accent-foreground",
			day_outside: "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
			day_disabled: "text-muted-foreground opacity-50",
			day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
			day_hidden: "invisible",
			...classNames
		},
		components: { Chevron: ({ orientation }) => orientation === "left" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" }) },
		...props
	});
}
Calendar$1.displayName = "Calendar";
var CATEGORIES = [
	{
		slug: "eletrica",
		label: "Elétrica",
		per30min: [99.9, 160],
		baseTrip: 0
	},
	{
		slug: "hidraulica",
		label: "Hidráulica",
		per30min: [99.9, 180],
		baseTrip: 0
	},
	{
		slug: "marido",
		label: "Marido de Aluguel",
		per30min: [99.9, 140],
		baseTrip: 0
	},
	{
		slug: "montagem",
		label: "Montagem de Móveis",
		per30min: [99.9, 150],
		baseTrip: 0
	},
	{
		slug: "informatica",
		label: "Informática / Redes",
		per30min: [99.9, 170],
		baseTrip: 0
	},
	{
		slug: "eletronicos",
		label: "Conserto de Eletrônicos",
		per30min: [120, 220],
		baseTrip: 0
	},
	{
		slug: "cftv",
		label: "CFTV (Câmeras)",
		per30min: [120, 200],
		baseTrip: 0
	},
	{
		slug: "pintura",
		label: "Pintura (pequenos reparos)",
		per30min: [99.9, 140],
		baseTrip: 0
	},
	{
		slug: "ar",
		label: "Ar-condicionado (manutenção)",
		per30min: [180, 260],
		baseTrip: 0
	}
];
var DURATIONS = [
	{
		value: "30",
		label: "Até 30 min",
		units: 1
	},
	{
		value: "60",
		label: "Até 1 hora",
		units: 2
	},
	{
		value: "120",
		label: "Até 2 horas",
		units: 4
	},
	{
		value: "240",
		label: "Meio período (4 h)",
		units: 8
	}
];
var fmt = (n) => n.toLocaleString("pt-BR", {
	style: "currency",
	currency: "BRL",
	minimumFractionDigits: 2
});
var PHONE$1 = "5541997452053";
var ServicePriceEstimator = ({ defaultCategory, defaultCity = "Curitiba", className = "" }) => {
	const [cat, setCat] = (0, import_react.useState)(defaultCategory || CATEGORIES[0].slug);
	const [dur, setDur] = (0, import_react.useState)("30");
	const [city, setCity] = (0, import_react.useState)(defaultCity);
	const result = (0, import_react.useMemo)(() => {
		const c = CATEGORIES.find((x) => x.slug === cat) ?? CATEGORIES[0];
		const d = DURATIONS.find((x) => x.value === dur) ?? DURATIONS[0];
		return {
			c,
			d,
			min: c.per30min[0] * d.units + c.baseTrip,
			max: c.per30min[1] * d.units + c.baseTrip
		};
	}, [cat, dur]);
	const wppUrl = `https://wa.me/${PHONE$1}?text=${`Olá! Quero um orçamento de *${result.c.label}* em *${city}*.%0A%0AEstimativa de tempo: *${result.d.label}*.%0AFaixa estimada no site: *${fmt(result.min)} – ${fmt(result.max)}*.%0A%0AConfirmo a política de diagnóstico: R$ 99,99 cobrado apenas se eu cancelar ou não aprovar o orçamento.`}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: `p-5 md:p-6 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg md:text-xl font-bold text-primary",
					children: "Estimador de preço"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "A partir de R$ 99,99 (até 30 min) — orçamento final só após diagnóstico."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid sm:grid-cols-3 gap-3 mb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Serviço"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: cat,
							onValueChange: setCat,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
								className: "bg-background z-50",
								children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: c.slug,
									children: c.label
								}, c.slug))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Tempo estimado"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: dur,
							onValueChange: setDur,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
								className: "bg-background z-50",
								children: DURATIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: d.value,
									children: d.label
								}, d.value))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs",
							children: "Cidade"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: city,
							onValueChange: setCity,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
								className: "bg-background z-50",
								children: [
									"Curitiba",
									"São José dos Pinhais",
									"Pinhais",
									"Colombo",
									"Araucária",
									"Campo Largo"
								].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: x,
									children: x
								}, x))
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-border/60 bg-muted/40 p-4 mb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground uppercase font-semibold tracking-wide",
						children: "Faixa estimada"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-display text-2xl md:text-3xl font-bold text-primary tabular-nums mt-1",
						children: [
							fmt(result.min),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground text-base font-normal",
								children: "a"
							}),
							" ",
							fmt(result.max)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-muted-foreground mt-2 flex items-start gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-3.5 w-3.5 mt-0.5 flex-shrink-0" }), "Valor de referência. Materiais, peças e deslocamentos especiais (acima de 4º andar sem elevador, distância acima de 30 km, fim de semana e feriados) podem alterar o preço final, sempre apresentado em orçamento escrito antes da execução."]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-[12px] text-amber-900 dark:text-amber-200 mb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Diagnóstico R$ 99,99:" }),
					" cobrado ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "apenas" }),
					" se o serviço for cancelado pelo cliente ou se o orçamento não for aprovado. Se aprovado, o valor é abatido do total."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "hero",
					size: "lg",
					onClick: () => {
						trackEstimator({
							category: result.c.label,
							label: `${result.d.label}`,
							value: Math.round(result.min)
						});
						trackWhatsApp({
							surface: "service_estimator",
							service: result.c.label,
							city
						});
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: wppUrl,
						target: "_blank",
						rel: "noopener",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Pedir orçamento no WhatsApp"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/agendar-diagnostico",
						children: "Agendar diagnóstico"
					})
				})]
			})
		]
	});
};
var SITE = "https://www.mestredosservicos.com.br";
var PHONE = "5541997452053";
var SERVICES = [
	"Elétrica",
	"Hidráulica",
	"Marido de Aluguel",
	"Montagem de Móveis",
	"Informática / Redes",
	"Conserto de Eletrônicos",
	"CFTV (Câmeras)",
	"Pintura",
	"Ar-condicionado",
	"Outro"
];
var CITIES = [
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo"
];
var PERIODS = [
	{
		value: "manha",
		label: "Manhã (08h–12h)"
	},
	{
		value: "tarde",
		label: "Tarde (13h–18h)"
	},
	{
		value: "noite",
		label: "Noite (18h–21h)"
	},
	{
		value: "flexivel",
		label: "Flexível"
	}
];
var Schema = objectType({
	nome: stringType().trim().min(2).max(120),
	telefone: stringType().trim().refine((v) => v.replace(/\D/g, "").length >= 10, "Telefone inválido"),
	servico: stringType().min(2),
	cidade: stringType().min(2),
	bairro: stringType().max(80).optional().or(literalType("")),
	endereco: stringType().max(200).optional().or(literalType("")),
	parking_info: stringType().max(200).optional().or(literalType("")),
	observacoes: stringType().max(1e3).optional().or(literalType("")),
	preferred_date: dateType(),
	preferred_period: enumType([
		"manha",
		"tarde",
		"noite",
		"flexivel"
	]),
	terms_accepted: literalType(true, { errorMap: () => ({ message: "Você precisa aceitar os termos." }) })
});
var AgendarDiagnostico = () => {
	const [date, setDate] = (0, import_react.useState)();
	const [period, setPeriod] = (0, import_react.useState)("flexivel");
	const [terms, setTerms] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const onSubmit = async (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const parsed = Schema.safeParse({
			nome: String(fd.get("nome") || ""),
			telefone: String(fd.get("telefone") || ""),
			servico: String(fd.get("servico") || ""),
			cidade: String(fd.get("cidade") || ""),
			bairro: String(fd.get("bairro") || ""),
			endereco: String(fd.get("endereco") || ""),
			parking_info: String(fd.get("parking_info") || ""),
			observacoes: String(fd.get("observacoes") || ""),
			preferred_date: date,
			preferred_period: period,
			terms_accepted: terms
		});
		if (!parsed.success) {
			const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0] || "Verifique os dados.";
			toast.error(first);
			return;
		}
		setLoading(true);
		const data = parsed.data;
		const { error } = await supabase.from("diagnostic_appointments").insert({
			nome: data.nome,
			telefone: data.telefone,
			servico: data.servico,
			cidade: data.cidade,
			bairro: data.bairro || null,
			endereco: data.endereco || null,
			parking_info: data.parking_info || null,
			observacoes: data.observacoes || null,
			preferred_date: format(data.preferred_date, "yyyy-MM-dd"),
			preferred_period: data.preferred_period,
			terms_accepted: true,
			source: "web_form",
			user_agent: navigator.userAgent.slice(0, 300)
		});
		setLoading(false);
		if (error) {
			toast.error("Não foi possível agendar agora. Tente pelo WhatsApp.");
			return;
		}
		trackLeadSubmit({
			surface: "diagnostic_scheduling",
			service: data.servico,
			city: data.cidade
		});
		toast.success("Agendamento enviado! Vamos confirmar pelo WhatsApp em breve.");
		const periodLabel = PERIODS.find((p) => p.value === data.preferred_period)?.label || data.preferred_period;
		const wpp = `https://wa.me/${PHONE}?text=${`Olá! Acabei de agendar um *diagnóstico* pelo site.%0A%0A*Nome:* ${data.nome}%0A*Serviço:* ${data.servico}%0A*Cidade/Bairro:* ${data.cidade}${data.bairro ? " — " + data.bairro : ""}%0A*Data preferida:* ${format(data.preferred_date, "dd/MM/yyyy")} (${periodLabel})%0A` + (data.endereco ? `*Endereço:* ${data.endereco}%0A` : "") + (data.parking_info ? `*Estacionamento:* ${data.parking_info}%0A` : "") + `%0AConfirmo a *política de diagnóstico R$ 99,99*: cobrado apenas se eu cancelar ou não aprovar o orçamento. Se aprovado, é abatido do total.`}`;
		trackWhatsApp({
			surface: "diagnostic_scheduling_confirm",
			service: data.servico,
			city: data.cidade
		});
		window.open(wpp, "_blank", "noopener");
	};
	const canonical = `${SITE}/agendar-diagnostico`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Agendar diagnóstico técnico em Curitiba e SJP — Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Agende a visita técnica de diagnóstico (R$ 90, cobrado apenas se cancelar ou não aprovar). Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: canonical
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Agendar diagnóstico técnico — Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Visita técnica de diagnóstico R$ 90, abatida se aprovar o orçamento. Curitiba e região metropolitana."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: canonical
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1 container py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "max-w-3xl mx-auto text-center mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl md:text-5xl font-bold text-primary mb-3",
							children: "Agendar diagnóstico técnico"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base md:text-lg text-muted-foreground",
							children: "Inspeção presencial com técnico especializado em Curitiba, São José dos Pinhais e região. Diagnóstico claro, fotos e orçamento escrito por etapas."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-3xl mx-auto mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, { step: "agendamento" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl mx-auto grid md:grid-cols-3 gap-3 mb-6 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3 flex items-start gap-2 border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-emerald-600 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 90 só se cancelar/não aprovar." }), " Aprovou? Abatido do total."] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Janela de chegada de até 60 min antes do horário confirmado." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-3 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleParking, { className: "h-4 w-4 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Em condomínios sem vaga de visita, informe ponto de estacionamento próximo." })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-3xl mx-auto mb-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePriceEstimator, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "max-w-3xl mx-auto p-5 md:p-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit,
							className: "grid md:grid-cols-2 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "nome",
										children: "Nome completo *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "nome",
										name: "nome",
										required: true,
										maxLength: 120
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "telefone",
										children: "WhatsApp *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "telefone",
										name: "telefone",
										required: true,
										placeholder: "(41) 99999-9999",
										maxLength: 20,
										inputMode: "tel"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Serviço *" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											name: "servico",
											defaultValue: "Elétrica",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
												className: "bg-background z-50",
												children: SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: s,
													children: s
												}, s))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "hidden",
											name: "_servico_helper"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Cidade *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										name: "cidade",
										defaultValue: "Curitiba",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											className: "bg-background z-50",
											children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: c,
												children: c
											}, c))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "bairro",
										children: "Bairro"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "bairro",
										name: "bairro",
										maxLength: 80
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "endereco",
										children: "Endereço (rua e número)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "endereco",
										name: "endereco",
										maxLength: 200
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Data preferida *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											className: cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4 mr-2" }), date ? format(date, "dd/MM/yyyy") : "Escolher data"]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
										className: "w-auto p-0 bg-background z-50",
										align: "start",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
											mode: "single",
											selected: date,
											onSelect: setDate,
											disabled: (d) => d < new Date((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0)),
											initialFocus: true,
											className: cn("p-3 pointer-events-auto")
										})
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Período preferido *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: period,
										onValueChange: (v) => setPeriod(v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											className: "bg-background z-50",
											children: PERIODS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: p.value,
												children: p.label
											}, p.value))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 md:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "parking_info",
										children: "Informações de estacionamento"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "parking_info",
										name: "parking_info",
										placeholder: "Vaga de visita, rua livre, zona azul, etc.",
										maxLength: 200
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 md:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "observacoes",
										children: "Descreva o problema"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "observacoes",
										name: "observacoes",
										rows: 4,
										maxLength: 1e3,
										placeholder: "Ex.: disjuntor desarma toda vez que ligo o chuveiro."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-2 rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-[12px] text-amber-900 dark:text-amber-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Política do diagnóstico (CDC):" }),
										" a visita técnica de R$ 99,99 é cobrada somente se você ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "cancelar a visita já agendada" }),
										" ou ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "não aprovar o orçamento" }),
										". Aprovando o serviço, esse valor é integralmente abatido do total. Materiais, peças e deslocamentos especiais entram em orçamento escrito antes da execução."
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2 flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										id: "terms",
										checked: terms,
										onCheckedChange: (v) => setTerms(Boolean(v))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "terms",
										className: "text-sm font-normal leading-snug cursor-pointer",
										children: "Li e aceito a política de diagnóstico (R$ 99,99 cobrado apenas em caso de cancelamento ou não-aprovação do orçamento) e autorizo o contato pelo WhatsApp informado."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										variant: "hero",
										size: "lg",
										disabled: loading,
										children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), "Confirmar agendamento e abrir WhatsApp"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "outline",
										size: "lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `https://wa.me/${PHONE}?text=Ol%C3%A1!%20Quero%20agendar%20um%20diagn%C3%B3stico.`,
											target: "_blank",
											rel: "noopener",
											children: "Falar agora no WhatsApp"
										})
									})]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = AgendarDiagnostico;
//#endregion
export { SplitComponent as component };
