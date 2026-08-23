import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { o as getUserLocation, r as detectByIP, s as setUserLocation, t as detectByGPS } from "./userLocation-9S0vb1V_.mjs";
import { A as trackWhatsApp, S as trackQuizOpen, s as trackCommunity } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Jn as ChevronDown, Ot as MapPin, P as ShieldCheck, ar as Building2, f as Users, l as Wallet, mn as FileText, wn as Earth, xr as Armchair } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as BAIRROS_TOP } from "./bairroServicos-C8VwjGf5.mjs";
import { t as LocationCard } from "./LocationCard-DpLl7wLs.mjs";
import { t as CAPITAIS_POR_REGIAO } from "./capitaisBrasil-Nrr5mipR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LocationsSection-D33Og0jd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RM_CITIES = [
	{
		nome: "Curitiba",
		href: "/curitiba"
	},
	{
		nome: "São José dos Pinhais",
		href: "/sao-jose-dos-pinhais"
	},
	{
		nome: "Pinhais",
		href: "/pinhais"
	},
	{
		nome: "Colombo",
		href: "/colombo"
	},
	{
		nome: "Araucária",
		href: "/araucaria"
	},
	{
		nome: "Campo Largo",
		href: "/campo-largo"
	},
	{
		nome: "Piraquara",
		href: "/piraquara"
	}
];
var matchCityName = (raw) => {
	if (!raw) return null;
	const norm = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
	return RM_CITIES.find((c) => {
		return c.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === norm;
	})?.nome || null;
};
var LocationsSection = () => {
	const locations = [
		{
			city: "Curitiba",
			href: "/curitiba",
			neighborhoods: [
				"Centro",
				"Batel",
				"Água Verde",
				"Portão",
				"Santa Felicidade",
				"Boa Vista"
			]
		},
		{
			city: "São José dos Pinhais",
			href: "/sao-jose-dos-pinhais",
			neighborhoods: [
				"Centro",
				"Afonso Pena",
				"Aristocrata",
				"Boneca do Iguaçu",
				"Pedro Moro"
			]
		},
		{
			city: "Pinhais",
			href: "/pinhais",
			neighborhoods: [
				"Centro",
				"Estância Pinhais",
				"Vargem Grande",
				"Emiliano Perneta"
			]
		},
		{
			city: "Colombo",
			href: "/colombo",
			neighborhoods: [
				"Centro",
				"Maracanã",
				"Roça Grande",
				"Atuba"
			]
		},
		{
			city: "Araucária",
			href: "/araucaria",
			neighborhoods: [
				"Centro",
				"Costeira",
				"Chapada",
				"Iguaçu"
			]
		},
		{
			city: "Campo Largo",
			href: "/campo-largo",
			neighborhoods: [
				"Centro",
				"Jardim Bom Pastor",
				"Vila Solene"
			]
		}
	];
	const montagemMoveisLinks = [
		{
			city: "Curitiba",
			href: "/montagem-moveis-curitiba"
		},
		{
			city: "São José dos Pinhais",
			href: "/montagem-moveis-sao-jose-dos-pinhais"
		},
		{
			city: "Pinhais",
			href: "/montagem-moveis-pinhais"
		},
		{
			city: "Colombo",
			href: "/montagem-moveis-colombo"
		},
		{
			city: "Araucária",
			href: "/montagem-moveis-araucaria"
		},
		{
			city: "Campo Largo",
			href: "/montagem-moveis-campo-largo"
		}
	];
	const [detectedCity, setDetectedCity] = (0, import_react.useState)(null);
	const [detectedNeighborhood, setDetectedNeighborhood] = (0, import_react.useState)(null);
	const [askCity, setAskCity] = (0, import_react.useState)(false);
	const [detecting, setDetecting] = (0, import_react.useState)(false);
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const saved = getUserLocation();
		const matched = matchCityName(saved?.city);
		if (matched) {
			setDetectedCity(matched);
			if (saved?.neighborhood) setDetectedNeighborhood(saved.neighborhood);
			return;
		}
		let cancelled = false;
		detectByIP().then((loc) => {
			if (cancelled) return;
			const m = matchCityName(loc?.city);
			if (m) {
				setDetectedCity(m);
				setUserLocation({
					city: m,
					neighborhood: loc?.neighborhood,
					region: loc?.region,
					country: loc?.country,
					provider: loc?.provider,
					source: "ip"
				});
			} else setAskCity(true);
		}).catch(() => !cancelled && setAskCity(true));
		return () => {
			cancelled = true;
		};
	}, []);
	const cityHref = (0, import_react.useMemo)(() => RM_CITIES.find((c) => c.nome === detectedCity)?.href || "/locais", [detectedCity]);
	const cityBairros = (0, import_react.useMemo)(() => {
		if (!detectedCity) return [];
		return BAIRROS_TOP.filter((b) => b.cidade === detectedCity).slice(0, 8);
	}, [detectedCity]);
	const openQuizFor = (cidade, bairro) => {
		setUserLocation({
			city: cidade,
			neighborhood: bairro,
			source: "manual"
		});
		trackWhatsApp({
			surface: "locations_personal",
			city: cidade,
			neighborhood: bairro
		});
		trackQuizOpen({
			surface: "locations_personal",
			city: cidade,
			neighborhood: bairro
		});
		window.dispatchEvent(new CustomEvent("mds-open-quiz"));
	};
	const useGps = async () => {
		setDetecting(true);
		try {
			const loc = await detectByGPS() || await detectByIP();
			const m = matchCityName(loc?.city);
			if (m) {
				setDetectedCity(m);
				if (loc?.neighborhood) setDetectedNeighborhood(loc.neighborhood);
				setUserLocation({
					city: m,
					neighborhood: loc?.neighborhood,
					region: loc?.region,
					country: loc?.country,
					provider: loc?.provider,
					source: "gps"
				});
				setAskCity(false);
				toast.success(`Ótimo! Atendemos em ${m}${loc?.neighborhood ? " — " + loc.neighborhood : ""}.`);
			} else {
				toast.message("Não atendemos automaticamente sua cidade — escolha uma da lista.");
				setAskCity(true);
			}
		} catch {
			toast.error("Não consegui detectar sua localização.");
			setAskCity(true);
		} finally {
			setDetecting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "regioes",
		className: "py-10 md:py-16 bg-muted/50 scroll-mt-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto rounded-2xl border border-border/60 bg-card p-5 md:p-6 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-secondary/20 rounded-xl p-2.5 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-primary" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 min-w-0",
								children: detectedCity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold uppercase tracking-wide text-primary",
										children: "Cobertura na sua região"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-xl md:text-2xl font-bold text-foreground leading-tight",
										children: [
											"Atendimento em ",
											detectedCity,
											detectedNeighborhood ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-muted-foreground font-normal",
												children: [" — ", detectedNeighborhood]
											}) : null
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs md:text-sm text-muted-foreground mt-1",
										children: "Toque no seu bairro para abrir o orçamento já preenchido."
									})
								] }) : askCity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold uppercase tracking-wide text-primary",
										children: "Cobertura"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold text-foreground leading-tight",
										children: "Qual é a sua cidade?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs md:text-sm text-muted-foreground mt-1",
										children: "Escolha para abrir o orçamento já com sua região preenchida."
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold uppercase tracking-wide text-primary",
										children: "Cobertura"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold text-foreground leading-tight",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-primary" }), "Detectando sua região…"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 flex flex-wrap gap-1.5",
										"aria-hidden": "true",
										children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block h-7 rounded-full bg-muted/70 animate-pulse",
											style: { width: `${64 + i * 13 % 70}px` }
										}, i))
									})
								] })
							})]
						}),
						detectedCity && cityBairros.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex flex-wrap gap-1.5",
							children: cityBairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openQuizFor(b.cidade, b.bairro),
								className: "text-xs rounded-full px-3 py-1.5 border border-border bg-background hover:border-primary hover:bg-primary/5 transition-colors font-medium",
								children: b.bairro
							}, `${b.cidade}-${b.bairroSlug}`))
						}),
						askCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-1.5",
							children: [RM_CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setDetectedCity(c.nome);
									setUserLocation({
										city: c.nome,
										source: "manual"
									});
									setAskCity(false);
								},
								className: "text-xs rounded-full px-3 py-1.5 border border-border bg-background hover:border-primary hover:bg-primary/5 transition-colors font-medium",
								children: c.nome
							}, c.nome)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/outra-cidade",
								className: "text-xs rounded-full px-3 py-1.5 border border-border bg-background hover:border-primary hover:bg-primary/5 transition-colors font-medium text-muted-foreground",
								children: "Outra cidade"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-2",
							children: [
								detectedCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openQuizFor(detectedCity, detectedNeighborhood || void 0),
									className: "inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm px-4 py-2 rounded-xl transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }),
										" Orçamento em ",
										detectedCity
									]
								}),
								detectedCity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: cityHref,
									className: "inline-flex items-center gap-2 bg-card border border-border hover:border-primary/50 text-foreground font-semibold text-sm px-4 py-2 rounded-xl transition-colors",
									children: ["Ver serviços em ", detectedCity]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "ghost",
									size: "sm",
									disabled: detecting,
									onClick: useGps,
									className: "gap-1.5 text-xs",
									children: [detecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), detectedCity ? "Atualizar localização" : "Usar minha localização"]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowAll((v) => !v),
						"aria-expanded": showAll,
						className: "inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline",
						children: [showAll ? "Ocultar todas as regiões" : "Ver todas as regiões e cobertura nacional", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}` })]
					})
				}),
				showAll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg md:text-xl font-bold text-foreground text-center mb-4",
							children: "Cidades atendidas (Curitiba e RM)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
							children: locations.map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationCard, { ...location }, location.href))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/60 bg-card p-5 md:p-6 flex flex-col md:flex-row items-center gap-4 md:gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 md:flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-secondary/20 rounded-xl p-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-6 w-6 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display font-bold text-foreground",
									children: "Fora de Curitiba? Temos parceiros no Brasil todo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Conectamos você a profissionais parceiros em qualquer cidade. Valores podem variar."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/comunidade",
								onClick: () => trackCommunity({
									surface: "locations_section",
									label: "regions_cta"
								}),
								className: "inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors w-full md:w-auto justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }), " Faça parte da comunidade"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/60 bg-card p-5 md:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-secondary/20 rounded-xl p-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "h-6 w-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg md:text-xl font-bold text-foreground",
										children: "Capitais atendidas por prestadores parceiros"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Profissionais credenciados nas 27 capitais. Valores podem variar conforme a região e o parceiro local."
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
									children: CAPITAIS_POR_REGIAO.map((regiao) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-muted/40 border border-border/40 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-primary mb-2",
											children: ["Região ", regiao.nome]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "text-sm text-foreground space-y-1",
											children: regiao.capitais.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-1.5 h-1.5 rounded-full bg-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
													to: c.slug === "curitiba" ? "/curitiba" : `/capital/${c.slug}`,
													className: "hover:underline",
													children: [
														c.nome,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-muted-foreground",
															children: ["— ", c.uf]
														})
													]
												})]
											}, c.slug))
										})]
									}, regiao.nome))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-4",
									children: [
										"Quer atender pela sua cidade? ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/cadastro-prestador",
											className: "underline font-medium",
											children: "Cadastre-se como parceiro"
										}),
										"."
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/5 via-card to-secondary/5 p-5 md:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-primary/15 rounded-xl p-3 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-6 w-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg md:text-xl font-bold text-foreground",
										children: "Hub de Prestadores — todo serviço, em todo o Brasil"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground mt-1",
										children: [
											"Do reparo rápido ao projeto completo: empreiteiros, mestres de obras, técnicos especialistas e equipes credenciadas em ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "todas as cidades do Brasil" }),
											". Atendemos pessoa física e jurídica, com flexibilidade comercial conforme o porte do serviço."
										]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-card border border-border/50 p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary mb-2" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold text-foreground",
													children: "Todo tipo de serviço"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: "Básico rápido, manutenções, reformas, obras, projetos comerciais e industriais."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-card border border-border/50 p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-primary mb-2" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold text-foreground",
													children: "Todo o Brasil"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: "Capitais, regiões metropolitanas e interior — rede de parceiros credenciados."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-card border border-border/50 p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-primary mb-2" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold text-foreground",
													children: "CPF, CNPJ, com ou sem NF"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: "Atendimento residencial, comercial e corporativo. Nota fiscal sob demanda."
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-card border border-border/50 p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-5 w-5 text-primary mb-2" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold text-foreground",
													children: "À vista ou faturado"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-1",
													children: "Pix, cartão, boleto e faturamento corporativo (mediante análise)."
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-4",
									children: "* Valores, prazos, emissão de NF e condições de pagamento variam conforme escopo, deslocamento, cidade e prestador parceiro. Confirmação no orçamento."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/hub-prestadores",
										className: "inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" }), " Conhecer o Hub Nacional"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/hub-prestadores#solicitar",
										className: "inline-flex items-center gap-2 bg-card border border-border hover:border-primary/50 text-foreground font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Solicitar orçamento"]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-8 border-t border-border/50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-3 mb-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Armchair, { className: "h-7 w-7 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl md:text-2xl font-bold text-foreground",
										children: "Montagem de Móveis por Cidade"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-3",
									children: montagemMoveisLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: link.href,
										className: "flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Armchair, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-medium text-foreground",
											children: link.city
										})]
									}, link.href))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/montagem-moveis",
										className: "text-primary hover:text-primary/80 font-medium text-sm underline underline-offset-4",
										children: "Ver todos os serviços de montagem →"
									})
								})
							]
						})
					]
				})
			]
		})
	});
};
//#endregion
export { LocationsSection as default };
