import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, r as useLocation$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { f as trackNav, u as trackLocation } from "./track-BM69EJCD.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-B2uLMCbC.mjs";
import { A as Sofa, Bt as Layers, Ct as MessageCircle, Dt as Map, Ft as LoaderCircle, Jn as ChevronDown, Mn as Cpu, Nt as Lock, Ot as MapPin, P as ShieldCheck, Pt as Locate, Qn as Camera, R as Settings2, T as Tag, Tn as Droplets, Ut as KeyRound, V as Search, Vt as Laptop, Yn as Check, Yt as House, a as Wind, ar as Building2, cr as BookOpen, dt as PaintBucket, f as Users, k as Sparkles, kn as DollarSign, kt as Mail, mn as FileText, mt as Newspaper, n as X, nn as Hammer, ot as Phone, r as Wrench, rr as Cable, sr as Briefcase, st as PhoneCall, t as Zap, ur as Bell, v as Tv, w as Thermometer, wt as Menu } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as getUserLocation, r as detectByIP, s as setUserLocation, t as detectByGPS } from "./userLocation-9S0vb1V_.mjs";
import { n as DialogContent, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { i as categorySlug, t as ARTICLES } from "./blogArticles-YEYIT_CP.mjs";
import { i as Trigger, n as Portal, r as Root2, t as Content2 } from "../_libs/@radix-ui/react-popover+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as _e } from "../_libs/cmdk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Header-GGPKZsFE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var logo_default = "/assets/logo-Cj5LPImX.webp";
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
	...props
}) }));
PopoverContent.displayName = Content2.displayName;
var CITIES = [
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo",
	"Outra"
];
var LocationSelector = ({ variant = "compact", className = "", autoOpen = false }) => {
	const [loc, setLoc] = (0, import_react.useState)(null);
	const [city, setCity] = (0, import_react.useState)("");
	const [neighborhood, setNeighborhood] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (autoOpen) setOpen(true);
	}, [autoOpen]);
	(0, import_react.useEffect)(() => {
		const cur = getUserLocation();
		setLoc(cur);
		if (cur) {
			setCity(cur.city);
			setNeighborhood(cur.neighborhood || "");
		}
		const handler = (e) => {
			const detail = e.detail;
			setLoc(detail);
			if (detail) {
				setCity(detail.city);
				setNeighborhood(detail.neighborhood || "");
			}
		};
		window.addEventListener("mds-location-change", handler);
		return () => window.removeEventListener("mds-location-change", handler);
	}, []);
	const detect = async () => {
		setBusy(true);
		try {
			let r = await detectByGPS();
			if (!r) {
				toast.message("GPS indisponível, usando localização por IP…");
				r = await detectByIP();
			}
			if (r) toast.success(`Local detectado: ${r.city}${r.neighborhood ? " — " + r.neighborhood : ""}`);
			else toast.error("Não foi possível detectar. Selecione manualmente.");
		} finally {
			setBusy(false);
		}
	};
	const save = () => {
		if (!city.trim()) {
			toast.error("Informe a cidade.");
			return;
		}
		setUserLocation({
			city: city.trim(),
			neighborhood: neighborhood.trim() || void 0,
			source: "manual"
		});
		trackLocation("manual_set", {
			city: city.trim(),
			neighborhood: neighborhood.trim() || void 0,
			surface: "location_selector"
		});
		toast.success("Local salvo. Suas mensagens serão personalizadas.");
		setOpen(false);
	};
	const label = loc?.city ? `${loc.city}${loc.neighborhood ? " · " + loc.neighborhood : ""}` : "Definir bairro";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: `inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-foreground/80 hover:text-primary bg-card/60 hover:bg-card border border-border/60 rounded-full px-3 py-1.5 transition-colors max-w-full ${className}`,
				"aria-label": "Selecionar bairro e cidade",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate max-w-[160px]",
					children: label
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
			className: "w-80",
			align: "end",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display font-semibold text-sm",
						children: "Sua localização"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Personaliza o atendimento e o texto do WhatsApp por bairro."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						className: "w-full gap-2",
						onClick: detect,
						disabled: busy,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Locate, { className: "h-4 w-4" }), "Detectar automaticamente"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] text-muted-foreground text-center",
						children: "— ou preencha —"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "loc-city",
								className: "text-xs",
								children: "Cidade"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "loc-city",
								list: "loc-cities",
								value: city,
								onChange: (e) => setCity(e.target.value),
								placeholder: "Ex: Curitiba",
								className: "h-9"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
								id: "loc-cities",
								children: CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c }, c))
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "loc-bairro",
							className: "text-xs",
							children: "Bairro"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "loc-bairro",
							value: neighborhood,
							onChange: (e) => setNeighborhood(e.target.value),
							placeholder: "Ex: Batel, Centro, Boqueirão…",
							className: "h-9"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						className: "w-full gap-2",
						onClick: save,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), " Salvar local"]
					})
				]
			})
		})]
	});
};
var Command$1 = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command$1.displayName = _e.displayName;
var CommandDialog = ({ children, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "overflow-hidden p-0 shadow-lg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Command$1, {
				className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5",
				children
			})
		})
	});
};
var CommandInput = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Input, {
		ref,
		className: cn("flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react.forwardRef((props, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(_e.Item, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-hidden data-[disabled=true]:pointer-events-none data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
var MACRO_NAV = [
	{
		key: "facilities",
		label: "Facilities (B2B)",
		href: "/facilities",
		icon: Briefcase,
		items: [
			{
				label: "Visão geral Facilities",
				href: "/facilities",
				description: "Manutenção predial e gestão de serviços",
				icon: Briefcase
			},
			{
				label: "O que é Facilities",
				href: "/facilities/o-que-e-facilities",
				description: "Guia 2026: hard, soft, contrato e garantias",
				icon: FileText
			},
			{
				label: "Manutenção predial Curitiba",
				href: "/facilities/manutencao-predial-curitiba",
				description: "Corretiva, preventiva e preditiva",
				icon: Wrench
			},
			{
				label: "Zeladoria predial Curitiba",
				href: "/facilities/zeladoria-predial-curitiba",
				description: "Rotina e pequenos reparos",
				icon: Sparkles
			},
			{
				label: "Condomínios",
				href: "/facilities/condominios",
				description: "PMOC, plantão 24h, laudos e SLA",
				icon: Building2
			},
			{
				label: "Imobiliárias",
				href: "/facilities/imobiliarias",
				description: "Vistoria, reparos e chave em mãos",
				icon: Briefcase
			},
			{
				label: "Alto padrão",
				href: "/facilities/alto-padrao",
				description: "Sigilo, NDA e garantia estendida",
				icon: House
			},
			{
				label: "Garantias 1–30 anos",
				href: "/garantias",
				description: "Tabela conforme CDC e NBR 15575",
				icon: ShieldCheck
			}
		]
	},
	{
		key: "reparos",
		label: "Reparos",
		href: "/servicos",
		icon: Wrench,
		items: [
			{
				label: "Elétrica",
				href: "/eletrica",
				description: "Tomadas, disjuntores, fiação, quadros",
				icon: Zap
			},
			{
				label: "Hidráulica",
				href: "/hidraulica",
				description: "Vazamentos, desentupimento, louças",
				icon: Droplets
			},
			{
				label: "Marido de Aluguel",
				href: "/marido-de-aluguel",
				description: "Pequenos reparos sob demanda",
				icon: Hammer
			},
			{
				label: "Pintura",
				href: "/pintura",
				description: "Residencial, comercial, retoques",
				icon: PaintBucket
			},
			{
				label: "Drywall",
				href: "/drywall",
				description: "Reparos, sancas, divisórias, forros",
				icon: Layers
			},
			{
				label: "Assistência Técnica",
				href: "/assistencia-tecnica",
				description: "Eletrodomésticos e linha branca",
				icon: Settings2
			}
		]
	},
	{
		key: "instalacoes",
		label: "Instalações",
		icon: Hammer,
		items: [
			{
				label: "Montagem de Móveis",
				href: "/montagem-moveis",
				description: "Tok&Stok, Mobly, planejados",
				icon: Sofa
			},
			{
				label: "Ar-condicionado",
				href: "/ar-condicionado",
				description: "Split, instalação, higienização",
				icon: Wind
			},
			{
				label: "Fechaduras",
				href: "/fechaduras",
				description: "Mecânicas, digitais, biométricas",
				icon: KeyRound
			},
			{
				label: "Interfones",
				href: "/interfones",
				description: "Convencional, vídeo, IP, condomínio",
				icon: PhoneCall
			},
			{
				label: "Drywall",
				href: "/drywall",
				description: "Divisórias, forros, sancas",
				icon: Layers
			}
		]
	},
	{
		key: "seguranca",
		label: "Segurança",
		href: "/alarmes-pilar",
		icon: ShieldCheck,
		items: [
			{
				label: "CFTV / Câmeras",
				href: "/cftv",
				description: "Intelbras, Hikvision, Dahua, IP",
				icon: Camera
			},
			{
				label: "Alarmes",
				href: "/alarmes-pilar",
				description: "Monitoramento, sensores, sirenes",
				icon: Bell
			},
			{
				label: "Fechaduras",
				href: "/fechaduras",
				description: "Eletrônicas e biométricas",
				icon: Lock
			},
			{
				label: "Interfones",
				href: "/interfones",
				description: "Videoporteiro, IP com app",
				icon: PhoneCall
			},
			{
				label: "Cerca elétrica",
				href: "/alarmes-pilar",
				description: "Integração com central de alarme",
				icon: Cable
			}
		]
	},
	{
		key: "eletronicos",
		label: "Eletrônicos & TI",
		href: "/eletronicos",
		icon: Cpu,
		items: [
			{
				label: "TI & Informática",
				href: "/informatica",
				description: "Notebooks, redes, formatação",
				icon: Laptop
			},
			{
				label: "Eletrônicos",
				href: "/eletronicos",
				description: "TV, áudio, vídeo, consoles",
				icon: Tv
			},
			{
				label: "Assistência Premium",
				href: "/assistencia-premium",
				description: "MacBook, iPhone, GPU",
				icon: Sparkles
			},
			{
				label: "Pasta térmica",
				href: "/pasta-termica",
				description: "Notebooks e desktops",
				icon: Thermometer
			}
		]
	},
	{
		key: "regioes",
		label: "Regiões",
		href: "/locais",
		icon: MapPin,
		items: [
			{
				label: "Curitiba",
				href: "/curitiba",
				icon: Building2
			},
			{
				label: "São José dos Pinhais",
				href: "/sao-jose-dos-pinhais",
				icon: Building2
			},
			{
				label: "Pinhais",
				href: "/pinhais",
				icon: Building2
			},
			{
				label: "Colombo",
				href: "/colombo",
				icon: Building2
			},
			{
				label: "Araucária",
				href: "/araucaria",
				icon: Building2
			},
			{
				label: "Campo Largo",
				href: "/campo-largo",
				icon: Building2
			},
			{
				label: "Piraquara",
				href: "/piraquara",
				icon: Building2
			},
			{
				label: "Hub Nacional",
				href: "/hub-prestadores",
				icon: Map
			}
		]
	},
	{
		key: "empresa",
		label: "Mais",
		icon: Sparkles,
		items: [
			{
				label: "Blog",
				href: "/blog",
				icon: Newspaper
			},
			{
				label: "Orçamento",
				href: "/orcamento-quiz",
				icon: FileText
			},
			{
				label: "Preços",
				href: "/precos",
				icon: DollarSign
			},
			{
				label: "Contato",
				href: "/contato",
				icon: Mail
			},
			{
				label: "Para prestadores",
				href: "/cadastro-prestador",
				icon: Users
			}
		]
	}
];
var locations = {
	curitiba: {
		name: "Curitiba",
		slug: "curitiba",
		neighborhoods: [
			"Centro",
			"Água Verde",
			"Batel",
			"Bigorrilho",
			"Boa Vista",
			"Boqueirão",
			"Cabral",
			"Cajuru",
			"Campina do Siqueira",
			"Campo Comprido",
			"Capão Raso",
			"Centro Cívico",
			"Cidade Industrial",
			"Cristo Rei",
			"Fanny",
			"Hauer",
			"Hugo Lange",
			"Jardim Botânico",
			"Jardim Social",
			"Juvevê",
			"Mercês",
			"Novo Mundo",
			"Pinheirinho",
			"Portão",
			"Rebouças",
			"Santa Felicidade",
			"Santo Inácio",
			"São Francisco",
			"Seminário",
			"Tarumã",
			"Uberaba",
			"Vila Izabel",
			"Vista Alegre",
			"Xaxim",
			"Alto da Glória",
			"Alto da XV",
			"Bacacheri",
			"Barreirinha",
			"Tingui",
			"Pilarzinho",
			"Ahú"
		]
	},
	"sao-jose-dos-pinhais": {
		name: "São José dos Pinhais",
		slug: "sao-jose-dos-pinhais",
		neighborhoods: [
			"Centro",
			"Afonso Pena",
			"Aristocrata",
			"Boneca do Iguaçu",
			"Pedro Moro",
			"Cidade Jardim",
			"Cruzeiro",
			"Colônia Rio Grande",
			"Dom Rodrigo",
			"Guatupê",
			"Ipê",
			"Itália",
			"Jardim Américas",
			"Ouro Fino",
			"Quissisana",
			"Rio Pequeno",
			"Roseira de São Sebastião",
			"São Cristóvão",
			"São Domingos",
			"São Marcos",
			"São Pedro",
			"Vila Mariana",
			"Academia",
			"Aeroporto",
			"Águas Belas",
			"Barro Preto",
			"Borda do Campo",
			"Campo Largo da Roseira",
			"Costeira",
			"Cristal",
			"Del Rey",
			"Independência",
			"Jurema",
			"Miringuava"
		]
	},
	pinhais: {
		name: "Pinhais",
		slug: "pinhais",
		neighborhoods: [
			"Centro",
			"Estância Pinhais",
			"Vargem Grande",
			"Emiliano Perneta",
			"Weissópolis",
			"Maria Antonieta",
			"Palmital",
			"Vila Amélia",
			"Jardim Claudia",
			"Jardim Pedro Demeterco",
			"Jardim Karla",
			"Vila Tarumã",
			"Alto Tarumã",
			"Vila Maria Antonieta",
			"Sete Vilas",
			"Jardim Cláudia",
			"Vale das Águas",
			"Planta Miro",
			"Planta Deodoro",
			"Vila Esplanada",
			"Vila Dona Zulmira",
			"Jardim Leopoldina"
		]
	},
	colombo: {
		name: "Colombo",
		slug: "colombo",
		neighborhoods: [
			"Centro",
			"Maracanã",
			"Roça Grande",
			"Atuba",
			"Santa Terezinha",
			"Alto Maracanã",
			"Osasco",
			"Guaraituba",
			"Campo Pequeno",
			"Mauá",
			"São Dimas",
			"Jardim das Graças",
			"Jardim Monza",
			"Jardim Guaraituba",
			"Jardim Cristina",
			"Jardim Adriana",
			"Jardim São Gabriel",
			"Vila Zumbi",
			"Vila Liberdade",
			"Palmital",
			"Arruda",
			"Colônia Faria",
			"Embu"
		]
	},
	araucaria: {
		name: "Araucária",
		slug: "araucaria",
		neighborhoods: [
			"Centro",
			"Costeira",
			"Chapada",
			"Iguaçu",
			"Cachoeira",
			"Thomaz Coelho",
			"Tindiquera",
			"Guajuvira",
			"Campina da Barra",
			"Porto das Laranjeiras",
			"Fazenda Velha",
			"Vila Nova",
			"Barigui",
			"Jardim Iguaçu",
			"Jardim Alvorada",
			"Jardim São Paulo",
			"Jardim das Américas",
			"Capela Velha",
			"Sabiá"
		]
	},
	"campo-largo": {
		name: "Campo Largo",
		slug: "campo-largo",
		neighborhoods: [
			"Centro",
			"Jardim Bom Pastor",
			"Vila Solene",
			"Jardim das Américas",
			"Canguiri",
			"São Silvestre",
			"Ferraria",
			"Itaqui",
			"Três Córregos",
			"Rondinha",
			"Botiatuva",
			"Vila Bernardete",
			"Vila Gillette",
			"Jardim Campo Verde",
			"Jardim Santa Bárbara",
			"Jardim Esperança"
		]
	},
	piraquara: {
		name: "Piraquara",
		slug: "piraquara",
		neighborhoods: [
			"Centro",
			"Vila Macedo",
			"Planta Araçatuba",
			"Jardim Esmeralda",
			"Vila Fuck",
			"Guarituba",
			"Planta Deodoro",
			"Jardim Primavera",
			"Vila Franca",
			"São Cristóvão",
			"Recanto Bom Jesus",
			"Jardim Bandeirantes",
			"Borda do Campo",
			"Roça Velha",
			"Planta Suburbana",
			"Vila Rosa",
			"Jardim Iguaçu",
			"Vila Juliana",
			"Jardim Liane",
			"Jardim Esperança",
			"Capoeira dos Dinos",
			"Vila Marumbi"
		]
	}
};
var services = {
	eletrica: {
		name: "Eletricista",
		slug: "eletrica",
		services: [
			"Instalação de tomadas e interruptores",
			"Troca de disjuntores",
			"Instalação de luminárias",
			"Instalação de ventiladores de teto",
			"Reparo de curtos-circuitos",
			"Instalação de chuveiro elétrico",
			"Quadro de distribuição",
			"Instalação de ar-condicionado",
			"Cabeamento elétrico",
			"Instalação de campainha",
			"Troca de fiação",
			"Manutenção elétrica preventiva"
		]
	},
	hidraulica: {
		name: "Encanador",
		slug: "hidraulica",
		services: [
			"Conserto de vazamentos",
			"Instalação de louças sanitárias",
			"Instalação de metais",
			"Troca de chuveiros",
			"Instalação e reparo de pias",
			"Troca de torneiras",
			"Reparos emergenciais",
			"Adequações hidráulicas",
			"Desentupimento",
			"Instalação de aquecedores",
			"Troca de sifões",
			"Reparo de caixas d'água"
		]
	},
	pintura: {
		name: "Pintor",
		slug: "pintura",
		services: [
			"Pintura residencial",
			"Pintura comercial",
			"Acabamento de alto padrão",
			"Pintura decorativa",
			"Pintura pós-obra",
			"Ambientes internos",
			"Ambientes externos",
			"Textura e grafiato",
			"Pintura de portões",
			"Pintura de muros",
			"Repintura de paredes",
			"Aplicação de massa corrida"
		]
	},
	"marido-de-aluguel": {
		name: "Marido de Aluguel",
		slug: "marido-de-aluguel",
		services: [
			"Montagem de móveis",
			"Instalação de prateleiras",
			"Instalação de cortinas e persianas",
			"Fixação de quadros e espelhos",
			"Instalação de suporte de TV",
			"Reparos em gesso e drywall",
			"Ajuste de portas e janelas",
			"Instalação de fechaduras",
			"Pequenos reparos em geral",
			"Instalação de acessórios",
			"Troca de resistências",
			"Serviços diversos"
		]
	},
	informatica: {
		name: "Assistência Técnica em Informática",
		slug: "informatica",
		services: [
			"Formatação e otimização",
			"Limpeza de computadores",
			"Upgrades (RAM, SSD etc.)",
			"Manutenção de computadores",
			"Manutenção de notebooks",
			"Configuração de redes Wi-Fi",
			"Cabeamento estruturado",
			"Instalação de programas",
			"Recuperação de arquivos",
			"Suporte remoto",
			"Suporte presencial",
			"Backup de dados"
		]
	},
	cftv: {
		name: "CFTV e Segurança",
		slug: "cftv",
		services: [
			"Instalação de câmeras",
			"Configuração de DVR/NVR",
			"Instalação de alarmes",
			"Cerca elétrica",
			"Controle de acesso",
			"Interfones e videoporteiros",
			"Manutenção de sistemas",
			"Cabeamento estruturado",
			"Acesso remoto pelo celular",
			"Câmeras Wi-Fi",
			"Sistemas de monitoramento",
			"Automação residencial"
		]
	},
	"assistencia-tecnica": {
		name: "Assistência Técnica",
		slug: "assistencia-tecnica",
		services: [
			"Conserto de geladeira",
			"Conserto de máquina de lavar",
			"Conserto de micro-ondas",
			"Conserto de fogão",
			"Conserto de ar-condicionado",
			"Conserto de TV",
			"Conserto de som e home theater",
			"Conserto de aspirador de pó",
			"Conserto de liquidificador",
			"Conserto de furadeira",
			"Conserto de serra elétrica",
			"Conserto de lixadeira",
			"Conserto de parafusadeira",
			"Manutenção preventiva",
			"Diagnóstico de defeitos",
			"Orçamento sem compromisso"
		]
	}
};
var BRANDS_BY_NICHE = {
	eletrica: [
		"Schneider",
		"Siemens",
		"WEG",
		"Steck",
		"Pial Legrand",
		"Tramontina",
		"Lorenzetti"
	],
	hidraulica: [
		"Deca",
		"Docol",
		"Roca",
		"Lorenzetti",
		"Bosch",
		"Rinnai",
		"Tigre",
		"Amanco"
	],
	pintura: [
		"Suvinil",
		"Coral",
		"Sherwin-Williams",
		"Eucatex",
		"Lukscolor",
		"Hydronorth"
	],
	cftv: [
		"Intelbras",
		"Hikvision",
		"Dahua",
		"Giga Security",
		"Vivotek",
		"TP-Link"
	],
	seguranca: [
		"Intelbras",
		"JFL",
		"ECP",
		"Genno",
		"Compatec",
		"Positivo Casa Inteligente"
	],
	interfonia: [
		"Intelbras",
		"HDL",
		"Amelco",
		"Lider",
		"Khronos",
		"Citrox"
	],
	alarmes: [
		"Intelbras",
		"JFL",
		"ECP",
		"Genno",
		"PPA",
		"Garnet"
	],
	"marido-aluguel": [
		"Tramontina",
		"Vonder",
		"Bosch",
		"Makita",
		"DeWalt",
		"Black+Decker"
	],
	informatica: [
		"Dell",
		"Lenovo",
		"HP",
		"Acer",
		"Apple",
		"Asus",
		"Kingston",
		"Crucial",
		"TP-Link",
		"Samsung"
	],
	eletronicos: [
		"Samsung",
		"LG",
		"Sony",
		"Philips",
		"TCL",
		"AOC",
		"Hisense",
		"Panasonic",
		"Apple"
	],
	climatizacao: [
		"Springer",
		"Carrier",
		"Fujitsu",
		"Daikin",
		"Gree",
		"Elgin",
		"Midea",
		"Samsung",
		"LG"
	]
};
var ALL_BRANDS = Array.from(new Set(Object.values(BRANDS_BY_NICHE).flat())).sort();
var getBrandsForNiches = (niches) => {
	const set = /* @__PURE__ */ new Set();
	niches.forEach((n) => BRANDS_BY_NICHE[n]?.forEach((b) => set.add(b)));
	return Array.from(set);
};
var slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var buildIndex = () => {
	const out = [];
	MACRO_NAV.forEach((macro) => {
		if (macro.href) out.push({
			id: `macro-${macro.key}`,
			label: macro.label,
			href: macro.href,
			group: "Serviços",
			hint: "Categoria"
		});
		macro.items.forEach((it) => {
			out.push({
				id: `svc-${macro.key}-${slugify(it.label)}`,
				label: it.label,
				href: it.href,
				group: "Serviços",
				hint: macro.label,
				keywords: it.description
			});
		});
	});
	Object.values(locations).forEach((loc) => {
		out.push({
			id: `city-${loc.slug}`,
			label: loc.name,
			href: `/${loc.slug}`,
			group: "Bairros & Cidades",
			hint: "Cidade"
		});
		loc.neighborhoods.forEach((b) => {
			const bSlug = slugify(b);
			out.push({
				id: `bairro-${loc.slug}-${bSlug}`,
				label: `${b} — ${loc.name}`,
				href: `/bairros/${loc.slug}/${bSlug}`,
				group: "Bairros & Cidades",
				hint: "Bairro"
			});
		});
	});
	ALL_BRANDS.forEach((brand) => {
		out.push({
			id: `brand-${slugify(brand)}`,
			label: brand,
			href: `/servicos?marca=${encodeURIComponent(brand)}`,
			group: "Marcas",
			hint: "Marca atendida"
		});
	});
	ARTICLES.forEach((a) => {
		out.push({
			id: `blog-${a.slug}`,
			label: a.title,
			href: `/blog/${a.slug}`,
			group: "Blog & FAQ",
			hint: a.category ? `Blog · ${a.category}` : "Blog",
			keywords: a.category ? categorySlug(a.category) : void 0
		});
	});
	return out;
};
var GlobalSearch = () => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const navigate = useNavigate$1();
	const index = (0, import_react.useMemo)(buildIndex, []);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setOpen((o) => !o);
			}
			if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
				e.preventDefault();
				setOpen(true);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const groups = (0, import_react.useMemo)(() => {
		const g = {};
		index.forEach((e) => {
			g[e.group] = g[e.group] || [];
			g[e.group].push(e);
		});
		return g;
	}, [index]);
	const go = (href) => {
		setOpen(false);
		navigate(href);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: "outline",
		size: "sm",
		className: "gap-2 text-foreground/70 px-3",
		onClick: () => setOpen(true),
		"aria-label": "Buscar no site",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden md:inline",
				children: "Buscar serviços, bairros, marcas…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
				className: "hidden md:inline-flex ml-2 h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground",
				children: "⌘K"
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandDialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: "Buscar serviços, bairros, marcas, artigos do blog…" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "Nada encontrado. Tente outra palavra." }), [
			"Serviços",
			"Bairros & Cidades",
			"Marcas",
			"Blog & FAQ"
		].map((groupName, idx) => {
			const items = groups[groupName] || [];
			if (!items.length) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [idx > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandSeparator, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
				heading: groupName,
				children: items.slice(0, 200).map((e) => {
					const Icon = e.group === "Serviços" ? Wrench : e.group === "Bairros & Cidades" ? MapPin : e.group === "Marcas" ? Tag : BookOpen;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
						value: `${e.label} ${e.hint ?? ""} ${e.keywords ?? ""}`,
						onSelect: () => go(e.href),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "mr-2 h-4 w-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 truncate",
								children: e.label
							}),
							e.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-xs text-muted-foreground",
								children: e.hint
							})
						]
					}, e.id);
				})
			})] }, groupName);
		})] })]
	})] });
};
var Header = () => {
	const [isMenuOpen, setIsMenuOpen] = (0, import_react.useState)(false);
	const [waOpen, setWaOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [activeMacro, setActiveMacro] = (0, import_react.useState)(null);
	const [openMobileMacro, setOpenMobileMacro] = (0, import_react.useState)(null);
	const location = useLocation$1();
	const headerRef = (0, import_react.useRef)(null);
	const isActive = (href) => location.pathname === href;
	const currentMacro = (0, import_react.useMemo)(() => {
		return MACRO_NAV.find((m) => m.href === location.pathname || m.items.some((it) => it.href === location.pathname))?.key ?? MACRO_NAV[0].key;
	}, [location.pathname]);
	const visibleMacro = activeMacro ?? currentMacro;
	const subItems = MACRO_NAV.find((m) => m.key === visibleMacro)?.items ?? [];
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isMenuOpen) return;
		const onPointerDown = (e) => {
			const target = e.target;
			if (target && headerRef.current && !headerRef.current.contains(target)) setIsMenuOpen(false);
		};
		const onKeyDown = (e) => {
			if (e.key === "Escape") setIsMenuOpen(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [isMenuOpen]);
	(0, import_react.useEffect)(() => {
		setIsMenuOpen(false);
		setOpenMobileMacro(null);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: "#main-content",
		className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:shadow-lg",
		children: "Pular para o conteúdo"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		ref: headerRef,
		className: "sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
		onMouseLeave: () => setActiveMacro(null),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `container flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? "h-14" : "h-16 md:h-20"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/",
						className: "flex items-center gap-2 transition-transform hover:scale-105 shrink-0",
						"aria-label": "Mestre dos Serviços — início",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: logo_default,
							alt: "Mestre dos Serviços",
							className: `object-contain w-auto transition-all duration-300 ${scrolled ? "h-10" : "h-14 md:h-20"}`,
							width: 240,
							height: 80,
							decoding: "async",
							fetchPriority: "high"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Mestre dos Serviços"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 max-w-xl hidden md:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalSearch, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "gap-2",
								onClick: () => setWaOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden xl:inline",
									children: "Contato"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "whatsapp",
								size: "sm",
								className: "gap-2",
								onClick: () => setWaOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "WhatsApp"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "md:hidden p-2 rounded-lg hover:bg-muted transition-colors",
						onClick: () => setIsMenuOpen(!isMenuOpen),
						"aria-label": "Menu",
						children: isMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-6 w-6" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "hidden md:block border-t border-border/40 bg-background/80",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container flex items-center gap-1 overflow-x-auto",
					children: MACRO_NAV.map((macro) => {
						const isCur = visibleMacro === macro.key;
						const MacroIcon = macro.icon;
						const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `group inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${isCur ? "border-secondary text-foreground" : "border-transparent text-foreground/70 hover:text-foreground hover:border-border"}`,
							children: [
								MacroIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MacroIcon, {
									className: `h-4 w-4 transition-colors ${isCur ? "text-secondary" : "text-foreground/55 group-hover:text-secondary"}`,
									"aria-hidden": "true"
								}),
								macro.label,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5 opacity-60" })
							]
						});
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							onMouseEnter: () => setActiveMacro(macro.key),
							onFocus: () => setActiveMacro(macro.key),
							children: macro.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: macro.href,
								onClick: () => trackNav({
									surface: "header_macro",
									label: macro.label,
									category: "navigation"
								}),
								children: content
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveMacro(macro.key);
									trackNav({
										surface: "header_macro_open",
										label: macro.label
									});
								},
								children: content
							})
						}, macro.key);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "hidden md:block border-t border-border/30 bg-muted/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container flex items-center gap-1 overflow-x-auto py-1.5",
					children: subItems.map((it) => {
						const ItemIcon = it.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: it.href,
							onClick: () => trackNav({
								surface: "header_subnav",
								label: it.label,
								service: it.label
							}),
							className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all hover:-translate-y-0.5 ${isActive(it.href) ? "bg-secondary text-secondary-foreground" : "text-foreground/75 hover:text-foreground hover:bg-background"}`,
							children: [ItemIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIcon, {
								className: "h-3.5 w-3.5 opacity-80",
								"aria-hidden": "true"
							}), it.label]
						}, `${visibleMacro}-${it.href}-${it.label}`);
					})
				})
			}),
			isMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "md:hidden border-t border-border bg-background animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalSearch, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/",
							onClick: () => setIsMenuOpen(false),
							className: `block px-4 py-3 rounded-lg font-medium ${isActive("/") ? "bg-secondary text-secondary-foreground" : "text-foreground/80 hover:bg-muted"}`,
							children: "Início"
						}),
						MACRO_NAV.map((macro) => {
							const opened = openMobileMacro === macro.key;
							const MacroIcon = macro.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b border-border/40 last:border-b-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-foreground",
									onClick: () => setOpenMobileMacro(opened ? null : macro.key),
									"aria-expanded": opened,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [MacroIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MacroIcon, {
											className: "h-4 w-4 text-secondary",
											"aria-hidden": "true"
										}), macro.label]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-4 w-4 transition-transform ${opened ? "rotate-180" : ""}` })]
								}), opened && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pb-2 pl-2",
									children: [macro.href && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: macro.href,
										onClick: () => setIsMenuOpen(false),
										className: "block px-3 py-2 text-sm text-secondary font-medium",
										children: [
											"Ver ",
											macro.label.toLowerCase(),
											" →"
										]
									}), macro.items.map((it) => {
										const ItemIcon = it.icon;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: it.href,
											onClick: () => setIsMenuOpen(false),
											className: `flex items-start gap-2 px-3 py-2 rounded-md text-sm ${isActive(it.href) ? "bg-secondary text-secondary-foreground" : "text-foreground/80 hover:bg-muted"}`,
											children: [ItemIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIcon, {
												className: "h-4 w-4 mt-0.5 shrink-0 text-secondary/80",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex-1",
												children: [it.label, it.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs text-foreground/55 font-normal mt-0.5",
													children: it.description
												})]
											})]
										}, `m-${macro.key}-${it.href}-${it.label}`);
									})]
								})]
							}, macro.key);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationSelector, { className: "w-full justify-center" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "flex-1 gap-2",
								onClick: () => {
									setIsMenuOpen(false);
									setWaOpen(true);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), "Contato"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "whatsapp",
								className: "flex-1 gap-2",
								onClick: () => {
									setIsMenuOpen(false);
									setWaOpen(true);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "WhatsApp"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[10px] leading-tight text-muted-foreground text-center",
							children: [
								"Ao prosseguir você aceita os",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									className: "underline",
									onClick: () => setIsMenuOpen(false),
									children: "Termos"
								}),
								"."
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
				open: waOpen,
				onOpenChange: setWaOpen
			})
		]
	})] });
};
//#endregion
export { MACRO_NAV as a, PopoverTrigger as c, logo_default as d, services as f, LocationSelector as i, getBrandsForNiches as l, BRANDS_BY_NICHE as n, Popover as o, Header as r, PopoverContent as s, ALL_BRANDS as t, locations as u };
