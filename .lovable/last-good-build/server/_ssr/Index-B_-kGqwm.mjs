import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-Dd0Cbi-g.mjs";
import { o as getUserLocation, r as detectByIP, s as setUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { A as trackWhatsApp, S as trackQuizOpen, o as trackClick, u as trackLocation } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, D as Stethoscope, Fn as Clock, Ft as LoaderCircle, Gt as Info, Hn as CircleCheck, Mn as Cpu, N as Shield, Nt as Lock, O as Star, Ot as MapPin, P as ShieldCheck, Qn as Camera, Tn as Droplets, Wn as CircleAlert, _t as Monitor, ct as Pencil, dt as PaintBucket, hr as Award, pr as BadgeDollarSign, r as Wrench, t as Zap, vr as ArrowRight, xr as Armchair } from "../_libs/lucide-react.mjs";
import { i as LocationSelector, r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as isHojeAvailableBrasilia } from "./urgencyWindow-kRi43TdX.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicesSection } from "./ServicesSection-3gR6Q20a.mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as InternalLinkHub } from "./InternalLinkHub-CuaExtEz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Index-B_-kGqwm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Linha inline no Hero (logo abaixo do CTA) confirmando a localização do usuário.
* - GPS aceito  -> "📍 Você está em Bairro, Cidade ✓"
* - IP/aprox.   -> "📍 Você está próximo a X? [Sim, é isso] [Corrigir]"
* - Sem dados   -> "[Informar minha região]"
*/
/** Garante um único evento de autofill por sessão, mesmo com re-render/StrictMode. */
var IP_AUTOFILL_FLAG = "mds_geo_city_autofill_ip";
var trackIpAutofillOnce = (loc) => {
	try {
		if (sessionStorage.getItem(IP_AUTOFILL_FLAG)) return;
		sessionStorage.setItem(IP_AUTOFILL_FLAG, "1");
	} catch {
		return;
	}
	trackClick({
		event: "geo_city_autofill_ip",
		category: "engagement",
		label: "ip_used",
		city: loc.city,
		neighborhood: loc.neighborhood,
		surface: "hero_confirm"
	});
};
var HeroLocationConfirm = () => {
	const [loc, setLoc] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [confirmed, setConfirmed] = (0, import_react.useState)(false);
	const trackedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const saved = getUserLocation();
		if (saved) {
			setLoc(saved);
			setConfirmed(saved.source === "gps" || saved.source === "manual");
			setLoading(false);
		} else detectByIP().then((r) => {
			if (r) {
				setLoc(r);
				if (!trackedRef.current) {
					trackedRef.current = true;
					trackIpAutofillOnce(r);
				}
			}
			setLoading(false);
		}).catch(() => setLoading(false));
		const onChange = (e) => {
			const d = e.detail;
			setLoc(d);
			setConfirmed(!!d && (d.source === "gps" || d.source === "manual"));
		};
		window.addEventListener("mds-location-change", onChange);
		return () => window.removeEventListener("mds-location-change", onChange);
	}, []);
	const handleConfirm = () => {
		if (!loc) return;
		setUserLocation({
			...loc,
			source: "manual",
			provider: loc.provider
		});
		setConfirmed(true);
		trackLocation("manual_corrected", {
			city: loc.city,
			neighborhood: loc.neighborhood,
			surface: "hero_confirm"
		});
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 inline-flex items-center gap-1.5 text-[11px] md:text-xs text-primary-foreground/70 animate-fade-in transition-opacity duration-300",
		"aria-label": "Detectando localização",
		"aria-live": "polite",
		"aria-busy": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Detectando sua região…" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "h-3 w-24 rounded bg-primary-foreground/15 animate-pulse",
				"aria-hidden": "true"
			})
		]
	});
	if (!loc) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 animate-fade-in",
		"aria-label": "Informar localização",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, {})
	});
	const where = `${loc.neighborhood ? loc.neighborhood + ", " : ""}${loc.city}`;
	if (confirmed || loc.source === "gps") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] md:text-xs text-primary-foreground/85 animate-fade-in transition-opacity duration-300",
		"aria-label": "Localização confirmada",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-green-400 shrink-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full border border-green-400/40 bg-green-400/15 px-1.5 py-0.5 font-medium text-green-300",
				children: "Confirmado"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Você está em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
				className: "text-primary-foreground",
				children: where
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, {})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] md:text-xs text-primary-foreground/85 animate-fade-in transition-opacity duration-300",
		"aria-label": "Confirmar localização",
		"aria-live": "polite",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 text-secondary shrink-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full border border-secondary/40 bg-secondary/15 px-1.5 py-0.5 font-medium text-secondary",
				children: "Detectado"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"Você está próximo a ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "text-primary-foreground",
					children: where
				}),
				"?"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: handleConfirm,
				className: "inline-flex items-center gap-1 rounded-full bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/40 px-2 py-0.5 font-medium transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), " Sim, é isso"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 text-primary-foreground/70",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, {})]
			})
		]
	});
};
var Hero = () => {
	const [hojeOn, setHojeOn] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setHojeOn(isHojeAvailableBrasilia());
		const t = setInterval(() => setHojeOn(isHojeAvailableBrasilia()), 6e4);
		return () => clearInterval(t);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative bg-hero overflow-hidden hero-reveal",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 opacity-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container relative py-5 md:py-20 lg:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-4xl mx-auto text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-3 py-1 md:px-4 md:py-2 mb-2 md:mb-6 animate-fade-in",
						children: hojeOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative flex h-2 w-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-secondary" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs md:text-sm font-medium text-primary-foreground",
							children: "Atendendo agora • Resposta em ~3 min"
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 md:h-4 md:w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs md:text-sm font-medium text-primary-foreground",
							children: "Atendimento rápido • Profissionais verificados"
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-[26px] md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-2 md:mb-6 animate-fade-in leading-tight",
						style: { animationDelay: "0.1s" },
						children: ["Mestre dos Serviços", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-secondary mt-0.5 md:mt-2 text-xl md:text-5xl lg:text-6xl",
							children: "Solução Completa para Você"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[13px] md:text-xl text-primary-foreground/80 mb-3 md:mb-8 max-w-2xl mx-auto animate-fade-in leading-snug",
						style: { animationDelay: "0.2s" },
						children: [
							"Do ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-secondary",
								children: "reparo rápido"
							}),
							" ao ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-secondary",
								children: "projeto completo"
							}),
							".",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden md:inline",
								children: ["Elétrica, hidráulica, pintura, TI, CFTV e assistência técnica.", " "]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-secondary",
								children: "Residências, empresas e condomínios"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:flex flex-wrap justify-center gap-2 md:gap-4 mb-5 md:mb-10 animate-fade-in",
						style: { animationDelay: "0.3s" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 md:gap-2 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5 md:px-4 md:py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-3.5 w-3.5 md:h-5 md:w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] md:text-sm text-primary-foreground",
									children: "Profissionais Qualificados"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 md:gap-2 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5 md:px-4 md:py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-3.5 w-3.5 md:h-5 md:w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] md:text-sm text-primary-foreground",
									children: "Garantia no Serviço"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 md:gap-2 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5 md:px-4 md:py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 md:h-5 md:w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] md:text-sm text-primary-foreground",
									children: "Atendimento Rápido"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col sm:flex-row gap-3 md:gap-4 justify-center animate-fade-in",
						style: { animationDelay: "0.4s" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							label: "Agendar via WhatsApp",
							variant: "hero",
							size: "xl",
							className: "w-full sm:w-auto",
							noticeClassName: "text-primary-foreground/70"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex md:hidden flex-wrap justify-center gap-2 mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-3.5 w-3.5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-primary-foreground",
									children: "Profissionais Qualificados"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-3.5 w-3.5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-primary-foreground",
									children: "Garantia no Serviço"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 bg-primary-foreground/10 rounded-lg px-2.5 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-primary-foreground",
									children: "Atendimento Rápido"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 flex justify-center animate-fade-in",
						style: { animationDelay: "0.41s" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroLocationConfirm, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs md:text-sm text-primary-foreground/80 animate-fade-in",
						style: { animationDelay: "0.42s" },
						"aria-label": "Prova social",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-secondary",
									children: "+500"
								}), " atendimentos"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-50",
								children: "•"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-secondary text-secondary" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary",
										children: "4.9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary-foreground/70",
										children: "/5 avaliações"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-50 hidden sm:inline",
								children: "•"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Profissionais verificados"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 md:mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 animate-fade-in",
						style: { animationDelay: "0.45s" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 text-sm md:text-base font-semibold text-secondary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeDollarSign, { className: "h-4 w-4 md:h-5 md:w-5" }), "Serviços a partir de R$ 99,99"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-xs md:text-sm text-primary-foreground/70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 md:h-4 md:w-4" }), "até 30 minutos de serviço"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 md:mt-12 pt-5 md:pt-8 border-t border-primary-foreground/10 animate-fade-in",
						style: { animationDelay: "0.5s" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-primary-foreground/70 text-sm md:text-base font-medium mb-1",
								children: [
									"Atendimento presencial em ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-secondary",
										children: "todo o Brasil"
									}),
									" 🇧🇷"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-primary-foreground/50 text-xs md:text-sm mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "md:hidden",
									children: "Sede em Curitiba • técnicos parceiros de norte a sul, com suporte remoto de TI."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden md:inline",
									children: "Sede em Curitiba e Região Metropolitana, com rede de técnicos parceiros em todos os estados e suporte remoto de TI, informática e consultoria técnica para qualquer cidade do país."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 sm:grid-cols-6 gap-2 max-w-2xl mx-auto",
								children: [
									"Curitiba",
									"São José dos Pinhais",
									"Pinhais",
									"Colombo",
									"Araucária",
									"Campo Largo"
								].map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center justify-center gap-1 bg-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors rounded-lg px-2 py-1.5 text-[11px] md:text-xs text-primary-foreground/85 text-center leading-tight",
									children: ["📍 ", city]
								}, city))
							})
						]
					})
				]
			})
		})]
	});
};
var ScarcityBanner = () => {
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const [messageIndex, setMessageIndex] = (0, import_react.useState)(0);
	const [isBusinessHours, setIsBusinessHours] = (0, import_react.useState)(true);
	const informativeMessages = [
		{
			icon: Clock,
			text: "A disponibilidade de profissionais pode variar conforme a região",
			subtext: "Consulte-nos para verificar horários disponíveis"
		},
		{
			icon: Info,
			text: "Em horários de pico, o tempo de resposta pode aumentar",
			subtext: "Recomendamos agendamento prévio para maior conveniência"
		},
		{
			icon: Clock,
			text: "Atendimento de segunda a sábado, das 8h às 18h",
			subtext: "Sábados até 12h • Plantão emergencial disponível"
		}
	];
	(0, import_react.useEffect)(() => {
		const checkBusinessHours = () => {
			const now = /* @__PURE__ */ new Date();
			const hour = now.getHours();
			const dayOfWeek = now.getDay();
			if (dayOfWeek === 0) {
				setIsBusinessHours(false);
				return false;
			}
			if (dayOfWeek === 6) {
				setIsBusinessHours(hour >= 8 && hour < 12);
				return hour >= 8 && hour < 12;
			}
			setIsBusinessHours(hour >= 8 && hour < 18);
			return hour >= 8 && hour < 18;
		};
		const checkVisitorStatus = () => {
			if (!sessionStorage.getItem("hasSeenInfoBanner")) {
				const timeout = setTimeout(() => {
					checkBusinessHours();
					setIsVisible(true);
					sessionStorage.setItem("hasSeenInfoBanner", "true");
				}, 25e3);
				return () => clearTimeout(timeout);
			} else {
				checkBusinessHours();
				setIsVisible(true);
			}
		};
		checkVisitorStatus();
		const interval = setInterval(() => {
			setMessageIndex((prev) => (prev + 1) % informativeMessages.length);
		}, 1e4);
		return () => clearInterval(interval);
	}, []);
	if (!isVisible) return null;
	const currentMessage = informativeMessages[messageIndex];
	const IconComponent = currentMessage.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-muted/50 border-y border-border/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container py-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComponent, { className: "h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-foreground",
							children: currentMessage.text
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline text-muted-foreground",
						children: "•"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: currentMessage.subtext
					})
				]
			})
		})
	});
};
var TrustBadges = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-8 bg-muted/30 border-y border-border/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 text-green-600" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold text-foreground",
							children: "Profissionais Verificados"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-0.5 mb-2",
								children: [...Array(5)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-5 w-5 fill-secondary text-secondary" }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg font-bold text-foreground",
								children: "4.9"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "+500 avaliações"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-6 w-6 text-primary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-foreground",
								children: "+20 Anos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "de experiência"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6 text-blue-600" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-foreground",
								children: "Garantia"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "até 5 anos"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-6 w-6 text-purple-600" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-foreground",
								children: "Ambiente Seguro"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "e monitorado"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center text-center p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-6 w-6 text-orange-500" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-foreground",
								children: "Atendimento"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "rápido e eficiente"
							})
						]
					})
				]
			})
		})
	});
};
var COVERED = [
	"curitiba",
	"são josé dos pinhais",
	"sao jose dos pinhais",
	"pinhais",
	"colombo",
	"araucária",
	"araucaria",
	"campo largo"
];
var isCovered = (city) => !!city && COVERED.includes(city.trim().toLowerCase());
var NearYouBanner = () => {
	const [loc, setLoc] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("loading");
	(0, import_react.useEffect)(() => {
		const saved = getUserLocation();
		if (saved) {
			setLoc(saved);
			setStatus("ok");
		} else detectByIP().then((r) => {
			if (r) {
				setLoc(r);
				setStatus("ok");
			} else setStatus("fail");
		}).catch(() => setStatus("fail"));
		const handler = (e) => {
			const detail = e.detail;
			setLoc(detail);
			setStatus(detail ? "ok" : "manual");
		};
		window.addEventListener("mds-location-change", handler);
		return () => window.removeEventListener("mds-location-change", handler);
	}, []);
	const covered = loc ? isCovered(loc.city) : false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "Localização do atendimento",
		className: "bg-primary/5 border-y border-primary/10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container py-2.5 md:py-3 flex flex-wrap items-center justify-center gap-2 md:gap-3 text-center",
			children: [
				status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), "Verificando sua região…"]
				}),
				status === "ok" && loc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "inline-flex items-center gap-1.5 text-xs md:text-sm text-foreground/90",
					children: [covered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-green-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "leading-tight",
						children: covered ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Temos prestadores próximos" }),
							" em",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [loc.neighborhood ? `${loc.neighborhood}, ` : "", loc.city] }),
							" ",
							"— atendemos hoje."
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"Detectamos ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: loc.city }),
							". Atendimento presencial em Curitiba e Região Metropolitana; remoto para todo o Brasil."
						] })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, {})] }),
				(status === "fail" || status === "manual") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "inline-flex items-center gap-1.5 text-xs md:text-sm text-foreground/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 text-secondary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "leading-tight",
						children: [
							"Não detectamos sua região automaticamente.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Informe seu bairro, cidade e endereço" }),
							" para acionarmos o prestador mais próximo de você."
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, { autoOpen: status === "fail" })] })
			]
		})
	});
};
var SERVICES = [
	{
		label: "Eletricista",
		icon: Zap,
		page: "/eletrica",
		message: "Olá! Preciso de um eletricista. Atende a partir de R$ 99,99 (até 30 min)?"
	},
	{
		label: "Encanador",
		icon: Droplets,
		page: "/hidraulica",
		message: "Olá! Preciso de um encanador. Atende a partir de R$ 99,99 (até 30 min)?"
	},
	{
		label: "Pintor",
		icon: PaintBucket,
		page: "/pintura",
		message: "Olá! Preciso de pintura. Quanto fica a partir de R$ 99,99?"
	},
	{
		label: "Marido de Aluguel",
		icon: Wrench,
		page: "/marido-de-aluguel",
		message: "Olá! Preciso de marido de aluguel a partir de R$ 99,99 (até 30 min)."
	},
	{
		label: "Informática / TI",
		icon: Monitor,
		page: "/informatica",
		message: "Olá! Preciso de suporte de informática. Atende a partir de R$ 99,99?"
	},
	{
		label: "Câmeras / CFTV",
		icon: Camera,
		page: "/cftv",
		message: "Olá! Quero orçamento de câmeras CFTV a partir de R$ 99,99."
	},
	{
		label: "Montagem de Móveis",
		icon: Armchair,
		page: "/montagem-moveis",
		message: "Olá! Preciso de montagem de móveis a partir de R$ 99,99."
	},
	{
		label: "Assistência Premium",
		icon: Cpu,
		page: "/assistencia-premium",
		message: "Olá! Quero orçamento de reparo Apple/GPU."
	}
];
var HomeServicesQuickCTA = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"data-cta": "home-quick-services",
		"aria-label": "Serviços com preço fixo a partir de R$ 99,99",
		className: "py-6 md:py-12 bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-5 md:mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-xl md:text-3xl font-bold text-foreground mb-1 md:mb-2",
					children: [
						"Qual serviço você precisa ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "agora"
						}),
						"?"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-xs md:text-base",
					children: "Toque e fale direto no WhatsApp — atendimento em até 30 min"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 gap-1.5 md:gap-2 max-w-4xl mx-auto",
				children: SERVICES.map(({ label, icon: Icon, message }) => {
					const href = `https://wa.me/5541997452053?text=${encodeURIComponent(message)}`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: () => trackWhatsApp({
							surface: "home_quick_services",
							label,
							service: label
						}),
						className: "group h-full min-h-[88px] md:min-h-[112px] flex flex-col items-center justify-center gap-1 md:gap-1.5 rounded-md md:rounded-lg border border-border/50 bg-card px-1.5 py-2 md:px-2 md:py-3 text-center hover:border-secondary/60 hover:bg-secondary/5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 md:w-9 md:h-9 rounded-md md:rounded-lg bg-secondary/15 flex items-center justify-center group-hover:bg-secondary/25 transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5 md:h-[18px] md:w-[18px] text-primary" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] md:text-sm font-semibold text-foreground leading-tight line-clamp-2",
							children: label
						})]
					}, label);
				})
			})]
		})
	});
};
var CITIES = [
	{
		label: "São José dos Pinhais",
		city: "São José dos Pinhais"
	},
	{
		label: "Curitiba",
		city: "Curitiba"
	},
	{
		label: "Pinhais",
		city: "Pinhais"
	},
	{
		label: "Piraquara",
		city: "Piraquara"
	},
	{
		label: "Colombo",
		city: "Colombo"
	},
	{
		label: "Araucária",
		city: "Araucária"
	},
	{
		label: "Campo Largo",
		city: "Campo Largo"
	}
];
var BAIRROS = [
	{
		label: "Centro (Curitiba)",
		city: "Curitiba",
		bairro: "Centro"
	},
	{
		label: "Batel",
		city: "Curitiba",
		bairro: "Batel"
	},
	{
		label: "Água Verde",
		city: "Curitiba",
		bairro: "Água Verde"
	},
	{
		label: "Boqueirão",
		city: "Curitiba",
		bairro: "Boqueirão"
	},
	{
		label: "Cajuru",
		city: "Curitiba",
		bairro: "Cajuru"
	},
	{
		label: "Portão",
		city: "Curitiba",
		bairro: "Portão"
	},
	{
		label: "Santa Felicidade",
		city: "Curitiba",
		bairro: "Santa Felicidade"
	},
	{
		label: "Bacacheri",
		city: "Curitiba",
		bairro: "Bacacheri"
	},
	{
		label: "Xaxim",
		city: "Curitiba",
		bairro: "Xaxim"
	},
	{
		label: "Pinheirinho",
		city: "Curitiba",
		bairro: "Pinheirinho"
	},
	{
		label: "CIC",
		city: "Curitiba",
		bairro: "Cidade Industrial"
	},
	{
		label: "Sítio Cercado",
		city: "Curitiba",
		bairro: "Sítio Cercado"
	},
	{
		label: "Boa Vista",
		city: "Curitiba",
		bairro: "Boa Vista"
	},
	{
		label: "Bigorrilho",
		city: "Curitiba",
		bairro: "Bigorrilho"
	},
	{
		label: "Cabral",
		city: "Curitiba",
		bairro: "Cabral"
	},
	{
		label: "Mercês",
		city: "Curitiba",
		bairro: "Mercês"
	},
	{
		label: "Capão Raso",
		city: "Curitiba",
		bairro: "Capão Raso"
	},
	{
		label: "Novo Mundo",
		city: "Curitiba",
		bairro: "Novo Mundo"
	},
	{
		label: "Tatuquara",
		city: "Curitiba",
		bairro: "Tatuquara"
	},
	{
		label: "Uberaba",
		city: "Curitiba",
		bairro: "Uberaba"
	},
	{
		label: "Centro (SJP)",
		city: "São José dos Pinhais",
		bairro: "Centro"
	},
	{
		label: "Afonso Pena (SJP)",
		city: "São José dos Pinhais",
		bairro: "Afonso Pena"
	},
	{
		label: "Cidade Jardim (SJP)",
		city: "São José dos Pinhais",
		bairro: "Cidade Jardim"
	},
	{
		label: "Boqueirão (SJP)",
		city: "São José dos Pinhais",
		bairro: "Boqueirão"
	},
	{
		label: "Cruzeiro (SJP)",
		city: "São José dos Pinhais",
		bairro: "Cruzeiro"
	},
	{
		label: "Guatupê",
		city: "São José dos Pinhais",
		bairro: "Guatupê"
	},
	{
		label: "Pedro Moro (SJP)",
		city: "São José dos Pinhais",
		bairro: "Pedro Moro"
	},
	{
		label: "Aristocrata (SJP)",
		city: "São José dos Pinhais",
		bairro: "Aristocrata"
	},
	{
		label: "IPÊ (SJP)",
		city: "São José dos Pinhais",
		bairro: "IPÊ"
	},
	{
		label: "Centro (Pinhais)",
		city: "Pinhais",
		bairro: "Centro"
	},
	{
		label: "Weissópolis",
		city: "Pinhais",
		bairro: "Weissópolis"
	},
	{
		label: "Vargem Grande (Pinhais)",
		city: "Pinhais",
		bairro: "Vargem Grande"
	},
	{
		label: "Emiliano Perneta",
		city: "Pinhais",
		bairro: "Emiliano Perneta"
	},
	{
		label: "Maria Antonieta",
		city: "Pinhais",
		bairro: "Maria Antonieta"
	},
	{
		label: "Estância Pinhais",
		city: "Pinhais",
		bairro: "Estância Pinhais"
	},
	{
		label: "Vila Tarumã",
		city: "Pinhais",
		bairro: "Vila Tarumã"
	},
	{
		label: "Centro (Piraquara)",
		city: "Piraquara",
		bairro: "Centro"
	},
	{
		label: "Vila Macedo",
		city: "Piraquara",
		bairro: "Vila Macedo"
	},
	{
		label: "Guarituba",
		city: "Piraquara",
		bairro: "Guarituba"
	},
	{
		label: "Planta Deodoro",
		city: "Piraquara",
		bairro: "Planta Deodoro"
	},
	{
		label: "São Cristóvão (Piraquara)",
		city: "Piraquara",
		bairro: "São Cristóvão"
	},
	{
		label: "Maracanã (Colombo)",
		city: "Colombo",
		bairro: "Maracanã"
	},
	{
		label: "Atuba (Colombo)",
		city: "Colombo",
		bairro: "Atuba"
	}
];
var buildHref = (c) => {
	const msg = `Olá! Preciso de um técnico em ${c.bairro ? `${c.bairro}, ${c.city}` : c.city}. Atende a partir de R$ 99,99 (até 30 min)?`;
	return `https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`;
};
var Chip = ({ c, surface }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
	href: buildHref(c),
	target: "_blank",
	rel: "noopener noreferrer",
	onClick: () => trackWhatsApp({
		surface,
		label: c.label,
		city: c.city,
		neighborhood: c.bairro
	}),
	className: "inline-flex items-center gap-1 rounded-full border border-border/60 bg-card px-2.5 py-1.5 text-[11px] md:text-xs font-medium text-foreground hover:border-secondary/60 hover:bg-secondary/10 transition-colors whitespace-nowrap",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3 text-primary" }), c.label]
});
var CityQuickChips = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "cidades",
		"data-cta": "home-city-chips",
		"aria-label": "Atendimento rápido por cidade e bairro",
		className: "py-6 md:py-10 bg-muted/30 border-y border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container max-w-5xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "group",
				"aria-label": "Lista completa de cidades e bairros atendidos",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "list-none cursor-pointer select-none text-center py-2 rounded-lg hover:bg-muted/50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors [&::-webkit-details-marker]:hidden",
					"aria-controls": "cidades-bairros-content",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-foreground/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								className: "h-3.5 w-3.5 text-primary",
								"aria-hidden": "true"
							}),
							"Ver todas as áreas atendidas (Curitiba e região)",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-muted-foreground font-normal group-open:hidden",
								children: "▾"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-muted-foreground font-normal hidden group-open:inline",
								children: "▴"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only group-open:hidden",
								children: "expandir"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only hidden group-open:inline",
								children: "recolher"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: "cidades-bairros-content",
					className: "pt-4 md:pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "cidade-list",
						className: "mb-3 md:mb-4 scroll-mt-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] md:text-xs uppercase tracking-wide text-muted-foreground mb-2 font-semibold",
							children: "Cidades"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5 md:gap-2",
							children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								id: `cidade-${c.city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-")}`,
								className: "scroll-mt-20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									c,
									surface: "home_city_chips"
								})
							}, c.label))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "bairros",
						className: "scroll-mt-20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] md:text-xs uppercase tracking-wide text-muted-foreground mb-2 font-semibold",
							children: "Bairros mais buscados"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5 md:gap-2",
							children: BAIRROS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								c,
								surface: "home_bairro_chips"
							}, c.label))
						})]
					})]
				})]
			})
		})
	});
};
/**
* Barra fixa inferior no mobile com CTA permanente do WhatsApp.
* - Aparece somente em telas < md
* - Aparece após 200px de scroll para não competir com o Hero
* - Adiciona padding inferior no <body> via classe utilitária para não cobrir conteúdo
*/
var MobileStickyCTA = () => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setVisible(window.scrollY > 200);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		document.body.classList.toggle("has-mobile-cta", visible);
		return () => document.body.classList.remove("has-mobile-cta");
	}, [visible]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": !visible,
		className: `md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-background/95 backdrop-blur border-t border-border/60 shadow-2xl px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					const surface = "mobile_sticky_bar";
					const label = "Falar no WhatsApp";
					trackWhatsApp({
						surface,
						label,
						placement: "sticky_mobile"
					});
					trackQuizOpen({
						surface,
						label,
						placement: "sticky_mobile"
					});
					setOpen(true);
				},
				className: "w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-primary-foreground font-semibold py-3 rounded-full shadow-lg cta-shine",
				"aria-label": "Falar agora no WhatsApp",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Falar no WhatsApp"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] leading-tight text-muted-foreground text-center mt-1",
				children: "Resposta em minutos • orçamento sem compromisso"
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
		open,
		onOpenChange: setOpen
	})] });
};
/** Sintomas apontando somente para rotas existentes e canônicas. */
var SYMPTOMS = [
	{
		label: "Computador lento ou travando",
		to: "/problemas/computador-lento"
	},
	{
		label: "Notebook não liga",
		to: "/problemas/notebook-nao-liga"
	},
	{
		label: "Equipamento aquecendo",
		to: "/manutencao-notebook"
	},
	{
		label: "Arquivos não aparecem",
		to: "/recuperacao-dados"
	},
	{
		label: "Internet ou Wi-Fi instável",
		to: "/rede-wifi"
	},
	{
		label: "Vírus ou programas indesejados",
		to: "/limpeza-virus"
	}
];
/**
* Bloco "por sintoma" da home — visualmente distinto dos chips de serviço:
* sintoma responde "o que está acontecendo", serviço responde "como atendemos".
*/
var HomeSymptomsBlock = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
	"aria-labelledby": "home-sintomas",
	className: "py-8 bg-background",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "container",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-4xl mx-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					id: "home-sintomas",
					className: "flex items-center gap-2 font-display text-xl md:text-2xl font-bold mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, {
						className: "h-5 w-5 text-secondary",
						"aria-hidden": true
					}), "Qual problema você está enfrentando?"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mb-4",
					children: "Comece pelo sintoma. Em seguida indicamos o atendimento adequado."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-2 sm:grid-cols-2",
					children: SYMPTOMS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: s.to,
						className: "flex min-h-11 items-center justify-between gap-3 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-foreground hover:border-secondary hover:bg-muted/60 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							className: "h-4 w-4 text-secondary shrink-0",
							"aria-hidden": true
						})]
					}) }, s.label))
				})
			]
		})
	})
});
var ClientTypes = (0, import_react.lazy)(() => import("./ClientTypes-CqlJ8WWY.mjs"));
var Testimonials = (0, import_react.lazy)(() => import("./Testimonials-nC8sRX7t.mjs").then((n) => n.n).then((n) => n.n));
var WhyChooseUs = (0, import_react.lazy)(() => import("./WhyChooseUs-DEY_0xJS.mjs"));
var HomeFAQ = (0, import_react.lazy)(() => import("./HomeFAQ-LgaVJA79.mjs"));
var PriceSection = (0, import_react.lazy)(() => import("./PriceSection-JH3-3dtg.mjs").then((n) => n.n).then((n) => n.n));
var LocationsSection = (0, import_react.lazy)(() => import("./LocationsSection-D33Og0jd.mjs"));
var TopServicesByCitySection = (0, import_react.lazy)(() => import("./TopServicesByCitySection-aYdqNFEK.mjs"));
var SocialProofNotifications = (0, import_react.lazy)(() => import("./SocialProofNotifications-BK0YX5t6.mjs").then((n) => n.n));
var ExitIntentPopup = (0, import_react.lazy)(() => import("./ExitIntentPopup-H0EtfhL0.mjs"));
var Index = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Mestre dos Serviços | Reparos em Curitiba e Região" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região. A partir de R$ 99,99. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "marido de aluguel, assistência técnica, eletricista, encanador, pintor, conserto geladeira, curitiba, são josé dos pinhais"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "LocalBusiness",
				"@id": "https://www.mestredosservicos.com.br/#organization",
				"name": "Mestre dos Serviços",
				"description": "Assistência técnica, reparos rápidos e projetos completos. Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região.",
				"url": "https://www.mestredosservicos.com.br",
				"telephone": "+5541997452053",
				"priceRange": "$$",
				"image": "https://www.mestredosservicos.com.br/logo.jpg",
				"address": {
					"@type": "PostalAddress",
					"addressLocality": "Curitiba",
					"addressRegion": "PR",
					"addressCountry": "BR"
				},
				"geo": {
					"@type": "GeoCoordinates",
					"latitude": "-25.4284",
					"longitude": "-49.2733"
				},
				"areaServed": [
					{
						"@type": "City",
						"name": "Curitiba"
					},
					{
						"@type": "City",
						"name": "São José dos Pinhais"
					},
					{
						"@type": "City",
						"name": "Pinhais"
					},
					{
						"@type": "City",
						"name": "Colombo"
					},
					{
						"@type": "City",
						"name": "Araucária"
					},
					{
						"@type": "City",
						"name": "Campo Largo"
					}
				],
				"openingHoursSpecification": [{
					"@type": "OpeningHoursSpecification",
					"dayOfWeek": [
						"Monday",
						"Tuesday",
						"Wednesday",
						"Thursday",
						"Friday"
					],
					"opens": "08:00",
					"closes": "18:00"
				}, {
					"@type": "OpeningHoursSpecification",
					"dayOfWeek": "Saturday",
					"opens": "08:00",
					"closes": "12:00"
				}],
				"sameAs": ["https://wa.me/5541997452053"],
				"aggregateRating": {
					"@type": "AggregateRating",
					"ratingValue": "4.9",
					"reviewCount": "500"
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "ItemList",
				"name": "Serviços Mestre dos Serviços",
				"itemListElement": [
					{
						"@type": "ListItem",
						"position": 1,
						"item": {
							"@type": "Service",
							"name": "Eletricista Profissional",
							"description": "Instalações, reparos e manutenção elétrica residencial e comercial",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/eletrica"
						}
					},
					{
						"@type": "ListItem",
						"position": 2,
						"item": {
							"@type": "Service",
							"name": "Encanador / Hidráulica",
							"description": "Reparos hidráulicos, desentupimentos e instalações",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/hidraulica"
						}
					},
					{
						"@type": "ListItem",
						"position": 3,
						"item": {
							"@type": "Service",
							"name": "Pintura Residencial e Comercial",
							"description": "Pintura interna e externa, textura e acabamentos",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/pintura"
						}
					},
					{
						"@type": "ListItem",
						"position": 4,
						"item": {
							"@type": "Service",
							"name": "Marido de Aluguel",
							"description": "Serviços rápidos de manutenção e pequenos reparos",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/marido-de-aluguel",
							"offers": {
								"@type": "Offer",
								"price": "99.99",
								"priceCurrency": "BRL",
								"description": "A partir de R$ 99,99 por até 30 minutos"
							}
						}
					},
					{
						"@type": "ListItem",
						"position": 5,
						"item": {
							"@type": "Service",
							"name": "Assistência Técnica",
							"description": "Conserto de geladeira, máquina de lavar, TV, ar-condicionado e eletrodomésticos",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/assistencia-tecnica"
						}
					},
					{
						"@type": "ListItem",
						"position": 6,
						"item": {
							"@type": "Service",
							"name": "Informática e TI",
							"description": "Manutenção de computadores, redes e suporte técnico",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/informatica"
						}
					},
					{
						"@type": "ListItem",
						"position": 7,
						"item": {
							"@type": "Service",
							"name": "CFTV e Segurança Eletrônica",
							"description": "Instalação e manutenção de câmeras de segurança e sistemas de monitoramento",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/cftv"
						}
					},
					{
						"@type": "ListItem",
						"position": 8,
						"item": {
							"@type": "Service",
							"name": "Montagem de Móveis",
							"description": "Montagem e desmontagem de móveis residenciais e comerciais",
							"provider": { "@id": "https://www.mestredosservicos.com.br/#organization" },
							"areaServed": "Curitiba e Região Metropolitana",
							"url": "https://www.mestredosservicos.com.br/montagem-moveis"
						}
					}
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "WebSite",
				"name": "Mestre dos Serviços",
				"url": "https://www.mestredosservicos.com.br",
				"potentialAction": {
					"@type": "SearchAction",
					"target": "https://www.mestredosservicos.com.br/?q={search_term_string}",
					"query-input": "required name=search_term_string"
				}
			})
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-6 bg-background",
						"aria-label": "Provas de confiança",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NearYouBanner, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeSymptomsBlock, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeServicesQuickCTA, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CityQuickChips, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScarcityBanner, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustBadges, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicesSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-32",
							"aria-hidden": true
						}),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientTypes, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhyChooseUs, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeFAQ, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceSection, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationsSection, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopServicesByCitySection, {})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InternalLinkHub, { title: "Continue por aqui" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileStickyCTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: null,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialProofNotifications, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitIntentPopup, {})]
			})
		]
	})] });
};
//#endregion
export { Index as default };
