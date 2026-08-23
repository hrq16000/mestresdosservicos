import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { i as getGeoPermissionState, n as detectByGPSDetailed, o as getUserLocation, r as detectByIP, s as setUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { A as trackWhatsApp, S as trackQuizOpen, T as trackQuizSubmit, c as trackEstimator, l as trackLeadSubmit, u as trackLocation } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Kn as ChevronRight, Ot as MapPin, P as ShieldCheck, nr as Calculator, qn as ChevronLeft, tr as CalendarCheck } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as isHojeAvailableBrasilia } from "./urgencyWindow-kRi43TdX.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { t as BAIRROS_TOP } from "./bairroServicos-C8VwjGf5.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-Ce3SBk7X.mjs";
import { t as findCanonicalBairro } from "./bairroMatch-rxIsStPw.mjs";
import { a as setLastConfirmedAddress, i as saveAddressEntry, n as getLastConfirmedAddress, o as suggestComplementFor, r as getNeighborhoodHistory, t as getAddressLineHistory } from "./addressHistory-BhfQCez5.mjs";
import { t as Progress } from "./progress-B-5z8ek5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orcamento-quiz-VRJD8B1c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PHONE = "5541997452053";
var SERVICES = [
	{
		slug: "eletrica",
		label: "Elétrica",
		per30min: [99.9, 160],
		durations: defaultDurations()
	},
	{
		slug: "hidraulica",
		label: "Hidráulica",
		per30min: [99.9, 180],
		durations: defaultDurations()
	},
	{
		slug: "marido",
		label: "Marido de Aluguel",
		per30min: [99.9, 140],
		durations: defaultDurations()
	},
	{
		slug: "montagem",
		label: "Montagem de Móveis",
		per30min: [99.9, 150],
		durations: defaultDurations()
	},
	{
		slug: "informatica",
		label: "Informática / Redes",
		per30min: [99.9, 170],
		durations: defaultDurations()
	},
	{
		slug: "eletronicos",
		label: "Conserto de Eletrônicos",
		per30min: [120, 220],
		durations: defaultDurations()
	},
	{
		slug: "cftv",
		label: "CFTV (Câmeras)",
		per30min: [120, 200],
		durations: defaultDurations()
	},
	{
		slug: "ar",
		label: "Ar-condicionado",
		per30min: [180, 260],
		durations: defaultDurations()
	}
];
function defaultDurations() {
	return [
		{
			value: "30",
			label: "Pequeno reparo (até 30 min)",
			units: 1
		},
		{
			value: "60",
			label: "Serviço médio (até 1 h)",
			units: 2
		},
		{
			value: "120",
			label: "Mais complexo (até 2 h)",
			units: 4
		},
		{
			value: "240",
			label: "Meio período (4 h)",
			units: 8
		}
	];
}
var URGENCIES_ALL = [
	{
		value: "agora",
		label: "Hoje / agora",
		multiplier: 1.15
	},
	{
		value: "24h",
		label: "Nas próximas 24 h",
		multiplier: 1.05
	},
	{
		value: "semana",
		label: "Esta semana",
		multiplier: 1
	},
	{
		value: "agendar",
		label: "Quero apenas agendar",
		multiplier: 1
	}
];
var URGENCIES = isHojeAvailableBrasilia() ? URGENCIES_ALL : URGENCIES_ALL.filter((u) => u.value !== "agora");
var CITIES = [
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo"
];
var fmt = (n) => n.toLocaleString("pt-BR", {
	style: "currency",
	currency: "BRL",
	minimumFractionDigits: 2
});
var STEP_LABELS = [
	"Serviço",
	"Local",
	"Tamanho",
	"Urgência",
	"Contato"
];
var OrcamentoQuiz = () => {
	const [step, setStep] = (0, import_react.useState)(0);
	const [serviceSlug, setServiceSlug] = (0, import_react.useState)(SERVICES[0].slug);
	const [city, setCity] = (0, import_react.useState)("Curitiba");
	const [bairro, setBairro] = (0, import_react.useState)("");
	const [duration, setDuration] = (0, import_react.useState)("30");
	const [urgency, setUrgency] = (0, import_react.useState)("semana");
	const [nome, setNome] = (0, import_react.useState)("");
	const [telefone, setTelefone] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [endereco, setEndereco] = (0, import_react.useState)("");
	const [complemento, setComplemento] = (0, import_react.useState)("");
	const [addressConfirmed, setAddressConfirmed] = (0, import_react.useState)(false);
	const [geoLoading, setGeoLoading] = (0, import_react.useState)(false);
	const [bairroSuggestions, setBairroSuggestions] = (0, import_react.useState)([]);
	const [historyBairros, setHistoryBairros] = (0, import_react.useState)([]);
	const [historyAddresses, setHistoryAddresses] = (0, import_react.useState)([]);
	const [cityTouched, setCityTouched] = (0, import_react.useState)(false);
	const [bairroTouched, setBairroTouched] = (0, import_react.useState)(false);
	const [geoNotice, setGeoNotice] = (0, import_react.useState)("");
	const bairroInputRef = (0, import_react.useRef)(null);
	const ipAutoFiredRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		setHistoryBairros(getNeighborhoodHistory(city));
		setHistoryAddresses(getAddressLineHistory(city));
	}, [city]);
	(0, import_react.useEffect)(() => {
		if (!endereco.trim() || complemento.trim()) return;
		const sug = suggestComplementFor(endereco, city);
		if (sug) setComplemento(sug);
	}, [endereco]);
	const navigate = useNavigate$1();
	(0, import_react.useEffect)(() => {
		trackQuizOpen({ surface: "orcamento_page" });
	}, []);
	(0, import_react.useEffect)(() => {
		const last = getLastConfirmedAddress();
		const saved = getUserLocation();
		const cityCandidate = last?.city || saved?.city || "";
		const matched = CITIES.find((c) => c.toLowerCase() === cityCandidate.toLowerCase());
		if (matched) setCity(matched);
		const nb = last?.neighborhood || saved?.neighborhood;
		if (nb) setBairro((b) => b || nb);
		if (matched) setBairroSuggestions(BAIRROS_TOP.filter((b) => b.cidade === matched).slice(0, 6).map((b) => b.bairro));
	}, []);
	(0, import_react.useEffect)(() => {
		if (step !== 1 || ipAutoFiredRef.current) return;
		ipAutoFiredRef.current = true;
		let cancelled = false;
		(async () => {
			const perm = await getGeoPermissionState();
			if (cancelled) return;
			const applyLoc = (loc, src) => {
				if (!loc?.city) return;
				const matched = CITIES.find((c) => c.toLowerCase() === loc.city.toLowerCase());
				if (matched && !cityTouched) setCity(matched);
				if (loc.neighborhood && !bairroTouched) setBairro((prev) => prev || loc.neighborhood);
				if (matched) setBairroSuggestions(BAIRROS_TOP.filter((b) => b.cidade === matched).slice(0, 6).map((b) => b.bairro));
				trackLocation(src === "gps" ? "gps_accepted" : "ip_used", {
					surface: "orcamento_page",
					city: matched || loc.city,
					neighborhood: loc.neighborhood
				});
			};
			if (perm === "granted") {
				const { loc } = await detectByGPSDetailed();
				if (cancelled) return;
				if (loc) {
					applyLoc(loc, "gps");
					return;
				}
			}
			if (perm === "denied") {
				setGeoNotice("Permissão de localização bloqueada — usando localização aproximada por rede.");
				trackLocation("gps_denied", { surface: "orcamento_page" });
			}
			const ip = await detectByIP();
			if (cancelled) return;
			if (ip) applyLoc(ip, "ip");
		})();
		return () => {
			cancelled = true;
		};
	}, [
		step,
		cityTouched,
		bairroTouched
	]);
	const crossCitySuggestion = (0, import_react.useMemo)(() => {
		const value = bairro.trim();
		if (value.length < 3) return null;
		if (findCanonicalBairro(value, BAIRROS_TOP.filter((b) => b.cidade === city).map((b) => b.bairro))) return null;
		for (const c of CITIES) {
			if (c === city) continue;
			const list = BAIRROS_TOP.filter((b) => b.cidade === c).map((b) => b.bairro);
			const canon = findCanonicalBairro(value, list);
			if (canon) return {
				city: c,
				bairro: canon
			};
		}
		return null;
	}, [bairro, city]);
	(0, import_react.useEffect)(() => {
		if (!city) return;
		const trimmed = bairro.trim();
		setUserLocation({
			city,
			neighborhood: trimmed || void 0,
			source: "manual"
		});
	}, [city, bairro]);
	(0, import_react.useEffect)(() => {
		if (!addressConfirmed) return;
		setLastConfirmedAddress({
			city,
			neighborhood: bairro
		});
		trackLocation("manual_set", {
			surface: "orcamento_page",
			city,
			neighborhood: bairro,
			label: "address_confirmed"
		});
	}, [
		addressConfirmed,
		city,
		bairro
	]);
	const result = (0, import_react.useMemo)(() => {
		const svc = SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0];
		const dur = svc.durations.find((d) => d.value === duration) ?? svc.durations[0];
		const urg = URGENCIES.find((u) => u.value === urgency) ?? URGENCIES[0];
		return {
			svc,
			dur,
			urg,
			min: svc.per30min[0] * dur.units * urg.multiplier,
			max: svc.per30min[1] * dur.units * urg.multiplier
		};
	}, [
		serviceSlug,
		duration,
		urgency
	]);
	const next = () => setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
	const prev = () => setStep((s) => Math.max(s - 1, 0));
	const buildMessage = () => {
		return `Olá! Acabei de fazer um *orçamento rápido* no site.%0A%0A*Serviço:* ${result.svc.label}%0A*Cidade:* ${city}${bairro ? " — " + bairro : ""}%0A` + (endereco.trim() ? `*Endereço:* ${endereco.trim()}%0A` : "") + (complemento.trim() ? `*Complemento/Referência:* ${complemento.trim()}%0A` : "") + `*Tamanho estimado:* ${result.dur.label}%0A*Urgência:* ${result.urg.label}%0A*Faixa estimada no site:* ${fmt(result.min)} – ${fmt(result.max)}%0A%0A` + (nome ? `*Nome:* ${nome}%0A` : "") + (telefone ? `*WhatsApp:* ${telefone}%0A` : "") + "%0A*Política comercial:* Orçamento por WhatsApp é *100%25 grátis*. Visita técnica presencial = *R$ 99,99* (até 30 min), *abatidos integralmente* do orçamento final se o serviço for aprovado.%0AConfirmo a *política de diagnóstico R$ 99,99*: cobrado apenas se eu cancelar ou não aprovar o orçamento. Se aprovado, é abatido do total.";
	};
	const sendQuiz = async (cta) => {
		if (nome.trim().length < 2 || telefone.replace(/\D/g, "").length < 10) {
			toast.error("Preencha nome e WhatsApp para continuar.");
			return;
		}
		if (cta === "whatsapp") {
			if (!city) {
				toast.error("Selecione a cidade antes de enviar.");
				return;
			}
			if (bairro.trim().length < 2) {
				toast.error("Informe o bairro antes de enviar.");
				return;
			}
			if (endereco.trim().length < 5) {
				toast.error("Informe o endereço (rua e número) antes de enviar.");
				return;
			}
			if (!addressConfirmed) {
				toast.error("Confirme que o endereço está correto antes de enviar.");
				return;
			}
		}
		setLoading(true);
		const desc = `Quiz: ${result.svc.label} | ${city}${bairro ? " - " + bairro : ""} | ${result.dur.label} | Urgência: ${result.urg.label} | Faixa: ${fmt(result.min)}–${fmt(result.max)}`;
		const { error } = await supabase.from("quiz_submissions").insert({
			nome,
			telefone,
			servico: result.svc.label,
			urgencia: result.urg.value,
			cidade: city,
			bairro: bairro || null,
			endereco: [endereco.trim(), complemento.trim()].filter(Boolean).join(" — ") || null,
			descricao: desc,
			detected_source: "orcamento_quiz"
		});
		setLoading(false);
		if (error) {
			toast.error("Não foi possível enviar agora. Tente novamente.");
			return;
		}
		trackEstimator({
			category: result.svc.label,
			label: result.dur.label,
			value: Math.round(result.min)
		});
		trackLeadSubmit({
			surface: "orcamento_quiz",
			service: result.svc.label,
			city
		});
		trackQuizSubmit({
			surface: "orcamento_page",
			service: result.svc.label,
			city,
			neighborhood: bairro,
			address: endereco
		});
		saveAddressEntry({
			city,
			neighborhood: bairro,
			address: endereco,
			complement: complemento
		});
		if (cta === "whatsapp") {
			trackWhatsApp({
				surface: "orcamento_quiz",
				service: result.svc.label,
				city
			});
			window.open(`https://wa.me/${PHONE}?text=${buildMessage()}`, "_blank", "noopener");
			toast.success("Estimativa enviada! Continuamos no WhatsApp.");
		} else {
			toast.success("Estimativa salva! Vamos agendar seu diagnóstico.");
			navigate(`/agendar-diagnostico?servico=${encodeURIComponent(result.svc.label)}&cidade=${encodeURIComponent(city)}&bairro=${encodeURIComponent(bairro)}`);
		}
	};
	const canonical = `${SITE}/orcamento-quiz`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Orçamento rápido em 1 minuto | Mestre dos Serviços — Curitiba e SJP" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Responda 4 perguntas e receba uma estimativa imediata de elétrica, hidráulica, informática e mais em Curitiba e Região Metropolitana. Diagnóstico R$ 90 só se cancelar ou não aprovar."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: canonical
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Orçamento rápido em 1 minuto — Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Estimativa imediata por categoria, bairro e urgência. Curitiba e SJP."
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
						className: "max-w-2xl mx-auto text-center mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-3.5 w-3.5" }), " Orçamento em 1 minuto"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-4xl font-bold text-primary",
								children: "Quanto deve custar o seu serviço?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mt-2 text-sm md:text-base",
								children: "4 perguntas rápidas e você recebe uma faixa de preço com base em centenas de serviços já realizados em Curitiba e Região Metropolitana."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl mx-auto mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs text-muted-foreground mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Etapa ",
								step + 1,
								" de ",
								STEP_LABELS.length,
								" — ",
								STEP_LABELS[step]
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [Math.round((step + 1) / STEP_LABELS.length * 100), "%"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
							value: (step + 1) / STEP_LABELS.length * 100,
							className: "h-2"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "max-w-2xl mx-auto p-5 md:p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
								step: "orcamento",
								className: "mb-5"
							}),
							step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold mb-3",
								children: "Que tipo de serviço você precisa?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid sm:grid-cols-2 gap-2",
								children: SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setServiceSlug(s.slug);
										next();
									},
									className: `text-left rounded-lg border p-3 transition hover:border-primary hover:bg-primary/5 ${serviceSlug === s.slug ? "border-primary bg-primary/5" : "border-border"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-sm",
										children: s.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-muted-foreground",
										children: ["a partir de ", fmt(s.per30min[0])]
									})]
								}, s.slug))
							})] }),
							step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl font-bold",
										children: "Onde será o atendimento?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										disabled: geoLoading,
										"aria-busy": geoLoading,
										onClick: async () => {
											setGeoLoading(true);
											setGeoNotice("");
											trackLocation("gps_accepted", {
												surface: "orcamento_page",
												label: "attempt"
											});
											try {
												const { loc: gps, error } = await detectByGPSDetailed();
												if (!gps) {
													if (error === "denied") {
														trackLocation("gps_denied", { surface: "orcamento_page" });
														setGeoNotice("Permissão de localização bloqueada — usando rede.");
													} else if (error === "timeout" || error === "unavailable" || error === "unsupported") {
														trackLocation("gps_unavailable", {
															surface: "orcamento_page",
															label: error
														});
														setGeoNotice("GPS indisponível — usando localização aproximada por rede.");
													}
												}
												const loc = gps || await detectByIP();
												if (!loc?.city) {
													toast.error("Não consegui detectar sua localização. Selecione cidade e bairro abaixo.");
													return;
												}
												const matched = CITIES.find((c) => c.toLowerCase() === loc.city.toLowerCase());
												if (matched) setCity(matched);
												if (loc.neighborhood) setBairro(loc.neighborhood);
												const sugs = BAIRROS_TOP.filter((b) => b.cidade === (matched || city)).slice(0, 6).map((b) => b.bairro);
												setBairroSuggestions(sugs);
												if (gps) trackLocation("gps_accepted", {
													surface: "orcamento_page",
													city: matched || loc.city,
													neighborhood: loc.neighborhood
												});
												else trackLocation("ip_used", {
													surface: "orcamento_page",
													city: matched || loc.city
												});
												if (!loc.neighborhood) setTimeout(() => bairroInputRef.current?.focus(), 100);
												toast.success(`Localização: ${matched || loc.city}${loc.neighborhood ? " — " + loc.neighborhood : ""}`);
											} catch {
												toast.error("Falha ao detectar localização.");
											} finally {
												setGeoLoading(false);
											}
										},
										className: "gap-2",
										children: [geoLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), geoLoading ? "Detectando..." : "Usar minha localização"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground -mt-2",
										children: "Sem GPS? Sem problema — escolha a cidade e o bairro manualmente que o orçamento segue normal."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"aria-live": "polite",
										className: "sr-only",
										children: geoNotice
									}),
									geoNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground -mt-3",
										children: geoNotice
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Cidade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: city,
											onValueChange: (v) => {
												setCity(v);
												setCityTouched(true);
												setAddressConfirmed(false);
												setBairroSuggestions(BAIRROS_TOP.filter((b) => b.cidade === v).slice(0, 6).map((b) => b.bairro));
											},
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
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Bairro (opcional)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												ref: bairroInputRef,
												list: "orc-bairros-history",
												value: bairro,
												onChange: (e) => {
													setBairro(e.target.value);
													setBairroTouched(true);
													setAddressConfirmed(false);
												},
												maxLength: 80,
												placeholder: "Ex.: Batel, Afonso Pena, Centro…"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "orc-bairros-history",
												children: Array.from(/* @__PURE__ */ new Set([...historyBairros, ...bairroSuggestions])).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: b }, b))
											}),
											crossCitySuggestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setCity(crossCitySuggestion.city);
													setBairro(crossCitySuggestion.bairro);
													setCityTouched(true);
													setBairroTouched(true);
													setAddressConfirmed(false);
													trackLocation("manual_corrected", {
														surface: "orcamento_page",
														city: crossCitySuggestion.city,
														neighborhood: crossCitySuggestion.bairro,
														label: "cross_city_suggestion"
													});
												},
												className: "text-[11px] rounded-full px-2.5 py-1 border border-amber-500/60 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 hover:border-amber-600 mt-1.5",
												children: [
													"Esse bairro fica em ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: crossCitySuggestion.city }),
													" — trocar?"
												]
											}),
											bairroSuggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5 pt-1.5",
												children: bairroSuggestions.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setBairro(b);
														setBairroTouched(true);
														setAddressConfirmed(false);
													},
													className: `text-[11px] rounded-full px-2.5 py-1 border transition-colors ${bairro === b ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary"}`,
													children: b
												}, b))
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Endereço (opcional)" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												list: "orc-enderecos-history",
												value: endereco,
												onChange: (e) => {
													setEndereco(e.target.value);
													setAddressConfirmed(false);
												},
												maxLength: 200,
												placeholder: "Rua, número"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "orc-enderecos-history",
												children: historyAddresses.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: a }, a))
											})
										]
									}),
									endereco.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Complemento / Referência (opcional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: complemento,
											onChange: (e) => {
												setComplemento(e.target.value);
												setAddressConfirmed(false);
											},
											maxLength: 120,
											placeholder: "Apto, bloco, ponto de referência…"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "orc-addr-confirm",
										className: `mt-2 rounded-md border px-3 py-2.5 flex items-center gap-3 text-xs cursor-pointer select-none transition-colors ${addressConfirmed ? "border-green-600 bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-100" : "border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											id: "orc-addr-confirm",
											checked: addressConfirmed,
											onCheckedChange: (v) => setAddressConfirmed(!!v),
											className: "h-5 w-5 border-2 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 data-[state=checked]:text-white"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1 leading-snug font-medium",
											children: "Confirmo que cidade, bairro e endereço estão corretos."
										})]
									})] })
								]
							}),
							step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl font-bold",
										children: "Qual o tamanho do serviço?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Estimativa baseada na duração média de atendimento."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
										value: duration,
										onValueChange: setDuration,
										className: "space-y-2",
										children: result.svc.durations.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
											htmlFor: `dur-${d.value}`,
											className: "flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/40",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
												id: `dur-${d.value}`,
												value: d.value
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm",
												children: d.label
											})]
										}, d.value))
									})
								]
							}),
							step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: "Qual a urgência?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
									value: urgency,
									onValueChange: setUrgency,
									className: "space-y-2",
									children: URGENCIES.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: `urg-${u.value}`,
										className: "flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
											id: `urg-${u.value}`,
											value: u.value
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-medium",
											children: u.label
										}), u.multiplier > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-amber-700 dark:text-amber-300",
											children: [
												"+",
												Math.round((u.multiplier - 1) * 100),
												"% por urgência"
											]
										})] })]
									}, u.value))
								})]
							}),
							step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-primary/40 bg-primary/5 p-4 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-muted-foreground uppercase font-semibold tracking-wide",
												children: "Faixa estimada"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-display text-3xl font-bold text-primary tabular-nums mt-1",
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
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-muted-foreground mt-1.5",
												children: [
													result.svc.label,
													" · ",
													city,
													bairro ? " — " + bairro : "",
													" · ",
													result.dur.label,
													" · ",
													result.urg.label
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-[12px] text-amber-900 dark:text-amber-200 flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Diagnóstico R$ 99,99:" }), " cobrado apenas se você cancelar a visita ou não aprovar o orçamento. Aprovou? Abatido do total."] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Nome *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: nome,
												onChange: (e) => setNome(e.target.value),
												maxLength: 120,
												required: true
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "WhatsApp *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: telefone,
												onChange: (e) => setTelefone(e.target.value),
												placeholder: "(41) 99999-9999",
												inputMode: "tel",
												maxLength: 20,
												required: true
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "hero",
											size: "lg",
											disabled: loading,
											onClick: () => sendQuiz("whatsapp"),
											className: "flex-1",
											children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), "Falar no WhatsApp"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "lg",
											disabled: loading,
											onClick: () => sendQuiz("agendar"),
											className: "flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "h-4 w-4 mr-2" }), " Agendar diagnóstico"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-muted-foreground text-center",
										children: [
											"Ao continuar você concorda com a ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/termos-orcamento",
												className: "underline",
												children: "política de diagnóstico"
											}),
											"."
										]
									})
								]
							}),
							step < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mt-6 pt-4 border-t",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									onClick: prev,
									disabled: step === 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4 mr-1" }), " Voltar"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: next,
									variant: "default",
									children: ["Avançar ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 ml-1" })]
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = OrcamentoQuiz;
//#endregion
export { SplitComponent as component };
