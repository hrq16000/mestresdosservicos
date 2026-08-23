import { a as __toESM } from "../_runtime.mjs";
import { _ as browserTracingIntegration, fn as setTag } from "../_libs/@sentry/browser+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as HelmetProvider } from "./helmet-compat-Bh18Yclf.mjs";
import { M as redirect, b as useRouter, c as HeadContent, f as createRouter, g as createRootRouteWithContext, h as createFileRoute, m as lazyRouteComponent, p as Outlet, s as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useNavigate$1, r as useLocation$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { A as trackWhatsApp, S as trackQuizOpen, n as captureUtms, r as getUtms, u as trackLocation, v as trackPhone } from "./track-BM69EJCD.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-B2uLMCbC.mjs";
import { Pn as Cookie, n as X } from "../_libs/lucide-react.mjs";
import { o as getUserLocation, r as detectByIP, s as setUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { d as logo_default } from "./Header-GGPKZsFE.mjs";
import { t as NAP } from "./nap-CofUWAM9.mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { t as NotFound } from "./NotFound-DAwZfSB0.mjs";
import { i as warmRoute, n as isWarmed, r as prewarmTopRoutes, t as hasWarmer } from "./warmRoute-BiDlIAb5.mjs";
import { t as detectRouteContext } from "./routeContext-CthDla9N.mjs";
import { n as logLocationConsent } from "./locationConsent-ByA58PoS.mjs";
import { i as logFrontendError, r as initErrorMonitor } from "./errorMonitor-BYnrkOuY.mjs";
import { a as loadAdSense, c as updateConsentMode, n as CONSENT_POLICY_VERSION, o as readConsentPreferences, r as getConsentSessionId } from "./ads-BhmM6Du-.mjs";
import { r as initWebVitals } from "./webVitals-CI1pQGBg.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { a as Root2, i as Provider, n as Close, o as Title, r as Description, s as Viewport, t as Action } from "../_libs/radix-ui__react-toast.mjs";
import { t as j } from "../_libs/next-themes.mjs";
import { n as Provider$1, t as Content2 } from "../_libs/radix-ui__react-tooltip.mjs";
import { n as init, r as replayIntegration, t as esm_exports } from "../_libs/@sentry/react+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BsbuXCud.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D09GhM06.css";
var ToastProvider = Provider;
var ToastViewport = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewport, {
	ref,
	className: cn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", className),
	...props
}));
ToastViewport.displayName = Viewport.displayName;
var toastVariants = cva("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
	variants: { variant: {
		default: "border bg-background text-foreground",
		destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
	} },
	defaultVariants: { variant: "default" }
});
var Toast = import_react.forwardRef(({ className, variant, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root2, {
		ref,
		className: cn(toastVariants({ variant }), className),
		...props
	});
});
Toast.displayName = Root2.displayName;
var ToastAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", className),
	...props
}));
ToastAction.displayName = Action.displayName;
var ToastClose = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Close, {
	ref,
	className: cn("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-hidden focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", className),
	"toast-close": "",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
}));
ToastClose.displayName = Close.displayName;
var ToastTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title, {
	ref,
	className: cn("text-sm font-semibold", className),
	...props
}));
ToastTitle.displayName = Title.displayName;
var ToastDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description, {
	ref,
	className: cn("text-sm opacity-90", className),
	...props
}));
ToastDescription.displayName = Description.displayName;
function Toaster$2() {
	const { toasts } = useToast();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToastProvider, { children: [toasts.map(function({ id, title, description, action, ...props }) {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toast, {
			...props,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1",
					children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastTitle, { children: title }), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastDescription, { children: description })]
				}),
				action,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastClose, {})
			]
		}, id);
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastViewport, {})] });
}
var Toaster$1 = ({ ...props }) => {
	const { theme = "system" } = j();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme,
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var TooltipProvider = Provider$1;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
	...props
}));
TooltipContent.displayName = Content2.displayName;
/**
* Helper único para abrir o WhatsApp de forma PROGRAMÁTICA.
*
* ── Regras do gate `scripts/check-quiz-interceptor.ts` ────────────────────────
* Qualquer navegação programática para wa.me / api.whatsapp.com / tel:
* (via window·open, location·href, location·assign ou location·replace)
* quebra o build, porque burla o
* `GlobalWhatsAppQuizInterceptor` (que garante triagem + aceite dos termos).
*
* Só passam no gate as chamadas que caem em UMA destas condições:
*   1. Arquivo em rota administrativa — `pages/admin/**`, `pages/AdminPanel.tsx`,
*      `pages/AdminLeads.tsx`, `pages/Auth.tsx`, `components/admin/**`.
*   2. Arquivo de fluxo já consentido — `WhatsAppQuizDialog`, `VideoGameQuizDialog`,
*      `OrcamentoQuiz`, `AgendarDiagnostico` (destinos finais após o quiz).
*   3. Linha marcada com `// quiz-allowed: <motivo>` (mesma linha ou anterior).
*
* Cliques em `<a href="https://wa.me/…">` NÃO precisam de marcação — o
* interceptor global os captura em runtime.
*
* Em código novo, prefira `window.dispatchEvent(new CustomEvent('mds-open-quiz'))`
* para abrir a triagem. Use este helper apenas quando o quiz não estiver
* disponível (ex.: fallback do ErrorBoundary, painéis admin).
*/
var WHATSAPP_PHONE = "5541997452053";
/** Monta a URL wa.me com o texto já codificado. */
function buildWhatsAppUrl(text, phone = WHATSAPP_PHONE) {
	return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
/**
* Tenta abrir o WhatsApp em nova aba.
* @returns `true` se a janela abriu; `false` quando o navegador bloqueou o popup
*          (nesse caso a UI deve renderizar um link clicável de fallback).
*/
function openWhatsApp(text, phone = WHATSAPP_PHONE) {
	const url = buildWhatsAppUrl(text, phone);
	try {
		const win = window.open(url, "_blank", "noopener,noreferrer");
		return Boolean(win);
	} catch {
		return false;
	}
}
/**
* Boundary global de renderização. Intercepta exceções de qualquer rota,
* registra via errorMonitor (localStorage + console + best-effort backend)
* e exibe um fallback amigável em PT-BR ao invés de tela branca.
*/
var ErrorBoundary = class extends import_react.Component {
	state = { hasError: false };
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			error,
			protocol: `ERR-${Date.now().toString(36).toUpperCase()}`
		};
	}
	componentDidCatch(error, info) {
		logFrontendError({
			type: "render",
			message: `${this.props.boundary ? `[${this.props.boundary}] ` : ""}${error.message}${this.state.protocol ? ` (protocolo ${this.state.protocol})` : ""}`,
			stack: error.stack,
			componentStack: info.componentStack ?? void 0,
			url: typeof window !== "undefined" ? window.location.href : ""
		});
	}
	handleRetry = () => {
		this.setState({
			hasError: false,
			error: void 0,
			protocol: void 0
		});
	};
	handleHome = () => {
		window.location.href = "/";
	};
	/** Texto de suporte com rota e protocolo do incidente. */
	supportText = () => {
		const route = typeof window !== "undefined" ? window.location.pathname + window.location.search : "/";
		return `Olá! Encontrei um erro no site.\n\nProtocolo: ${this.state.protocol ?? "ERR-SEM-PROTOCOLO"}\nPágina: ${route}\n\nPodem me ajudar?`;
	};
	/**
	* Abre o WhatsApp pelo helper canônico (`@/lib/whatsappOpen`). O quiz não está
	* disponível aqui — a árvore React já quebrou — por isso o helper carrega a
	* marcação `// quiz-allowed` exigida pelo gate do interceptor.
	*/
	handleSupport = () => {
		if (!openWhatsApp(this.supportText())) this.setState({ popupBlocked: true });
	};
	render() {
		if (!this.state.hasError) return this.props.children;
		if (this.props.fallback !== void 0) return typeof this.props.fallback === "function" ? this.props.fallback(this.state.error ?? /* @__PURE__ */ new Error("render error")) : this.props.fallback;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "alert",
			style: {
				minHeight: "100vh",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "24px",
				fontFamily: "system-ui, -apple-system, sans-serif",
				background: "#f8fafc",
				color: "#0f172a"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					maxWidth: 480,
					textAlign: "center"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						style: {
							fontSize: 24,
							fontWeight: 700,
							marginBottom: 12
						},
						children: "Ops! Algo deu errado"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							fontSize: 16,
							marginBottom: 8
						},
						children: "Tivemos um problema ao carregar esta página. Já registramos o erro."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							fontSize: 14,
							marginBottom: 8,
							color: "#475569"
						},
						children: "Você pode tentar novamente, voltar à página inicial ou falar com a equipe informando o protocolo abaixo."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						style: {
							fontSize: 13,
							marginBottom: 24,
							color: "#475569"
						},
						children: ["Protocolo: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: this.state.protocol ?? "—" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: 12,
							justifyContent: "center",
							flexWrap: "wrap"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: this.handleSupport,
								"data-testid": "error-support-whatsapp",
								style: {
									padding: "10px 18px",
									background: "#25D366",
									color: "#0b2e13",
									border: 0,
									borderRadius: 8,
									fontWeight: 700,
									cursor: "pointer"
								},
								children: "Falar no WhatsApp"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: this.handleRetry,
								style: {
									padding: "10px 18px",
									background: "#1e3a5f",
									color: "#fff",
									border: 0,
									borderRadius: 8,
									fontWeight: 600,
									cursor: "pointer"
								},
								children: "Tentar novamente"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: this.handleHome,
								style: {
									padding: "10px 18px",
									background: "#fff",
									color: "#1e3a5f",
									border: "1px solid #1e3a5f",
									borderRadius: 8,
									fontWeight: 600,
									cursor: "pointer"
								},
								children: "Voltar ao início"
							})
						]
					}),
					this.state.popupBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						style: {
							marginTop: 16,
							fontSize: 14
						},
						children: [
							"O navegador bloqueou a abertura automática.",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: buildWhatsAppUrl(this.supportText()),
								target: "_blank",
								rel: "noopener noreferrer",
								"data-testid": "error-support-whatsapp-link",
								style: {
									color: "#0b6b2f",
									fontWeight: 700,
									textDecoration: "underline"
								},
								children: "Abrir o WhatsApp manualmente"
							})
						]
					}),
					null
				]
			})
		});
	}
};
/**
* Wrapper resiliente do TooltipProvider (Radix).
* Se o provider falhar (ex.: dispatcher de hooks nulo por duplicação de React
* no cache do Vite ou em modo de preview com chunks divergentes), renderiza
* apenas os filhos — tooltips ficam desabilitados, mas a página segue viva.
*/
var SafeTooltipProvider = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
	boundary: "TooltipProvider",
	fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }),
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
		delayDuration: 200,
		children
	})
});
var ScrollToTop = () => {
	const { pathname } = useLocation$1();
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
};
/**
* Contexto de agendamento (#agendamento / #triagem).
*
* Captura serviço, sintoma/equipamento, cidade e bairro a partir da rota atual
* + localização silenciosa (geo/IP) já persistida, sem inventar dados.
* O snapshot é guardado em sessionStorage para que, ao recarregar a página com
* o hash de agendamento, a triagem reabra exatamente com o mesmo contexto.
*/
var KEY = "mds_scheduling_ctx_v1";
var TTL_MS = 216e5;
var buildSchedulingContext = () => {
	const path = typeof window !== "undefined" ? window.location.pathname : "/";
	const route = detectRouteContext(path);
	const stored = typeof window !== "undefined" ? getUserLocation() : null;
	const city = route.city || stored?.city || void 0;
	const neighborhood = route.neighborhood || stored?.neighborhood || void 0;
	const locationSource = route.city ? "page" : stored?.city ? "stored" : "none";
	return {
		path,
		service: route.service,
		subService: route.subService,
		city,
		neighborhood,
		locationSource,
		savedAt: Date.now()
	};
};
var saveSchedulingContext = (ctx) => {
	try {
		sessionStorage.setItem(KEY, JSON.stringify(ctx));
	} catch {}
};
/** Lê o snapshot; descarta se expirado ou de outra rota. */
var loadSchedulingContext = (path) => {
	try {
		const raw = sessionStorage.getItem(KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed?.savedAt || Date.now() - parsed.savedAt > TTL_MS) {
			sessionStorage.removeItem(KEY);
			return null;
		}
		const current = path ?? (typeof window !== "undefined" ? window.location.pathname : "");
		if (current && parsed.path && parsed.path !== current) return null;
		return parsed;
	} catch {
		return null;
	}
};
/** Parâmetros de analytics derivados do contexto (rota + UTM/campanha). */
var schedulingTrackParams = (ctx) => ({
	service: ctx.service,
	equipmentType: ctx.subService,
	city: ctx.city,
	neighborhood: ctx.neighborhood,
	page_path: ctx.path,
	location_source: ctx.locationSource,
	...getUtms()
});
/**
* URL de fallback: mesma rota + hash de agendamento, para abrir a triagem em
* nova aba caso o popup seja bloqueado ou falhe ao montar. O contexto viaja
* pelo snapshot em sessionStorage (mesma origem), sem inventar cidade/bairro
* na query nem disparar validações de link incompleto.
*/
var schedulingFallbackUrl = (ctx) => {
	const search = typeof window !== "undefined" ? window.location.search : "";
	return `${ctx.path}${search}#agendamento`;
};
/**
* Intercepta globalmente cliques em links do WhatsApp (wa.me / api.whatsapp.com)
* e abre o quiz de 3 etapas (com aceite de Termos), garantindo padr\u00e3o de
* service/city/neighborhood em todas as p\u00e1ginas.
*
* Exce\u00e7\u00f5es: p\u00e1ginas de Contato, Suporte e \u00e1rea administrativa, onde o
* comportamento direto (abrir WhatsApp) deve ser preservado, e tamb\u00e9m
* elementos marcados com data-no-quiz="true" (ex.: bot\u00f5es de admin que
* ligam para o telefone de um lead espec\u00edfico).
*/
var EXCLUDED_PREFIXES = [
	"/admin",
	"/auth",
	"/contato",
	"/suporte",
	"/suporte-tecnico"
];
var EXCLUDED_PATTERNS = [/^\/suporte(-|\/|$)/i];
var isExcludedRoute = (pathname) => {
	if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))) return true;
	if (EXCLUDED_PATTERNS.some((rx) => rx.test(pathname))) return true;
	return false;
};
/**
* Âncoras que abrem a triagem diretamente (deep-link de agendamento).
* Permite divulgar links como https://.../informatica-curitiba#agendamento
* em Google Business Profile, anúncios e assinaturas de e-mail.
*/
var SCHEDULING_HASHES = /* @__PURE__ */ new Set([
	"#agendamento",
	"#triagem",
	"#orcamento",
	"#whatsapp"
]);
var PHONE_PATTERNS = [
	/\(?41\)?\s*9?\s*9745[-\s.]?2053/g,
	/\+?55\s*41\s*9?\s*9745[-\s.]?2053/g,
	/5541997452053/g
];
var ORPHAN_LABEL = /(?:^|\s)(telefone|tel\.?|fone|ligar|ligue|whatsapp|wpp|zap|whats)\s*[:\-–]?\s*$/gi;
var scrubVisiblePhones = (root) => {
	try {
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => {
			const parent = n.parentElement;
			if (!parent) return NodeFilter.FILTER_REJECT;
			const tag = parent.tagName;
			if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
			const text = n.nodeValue || "";
			if (!text.trim()) return NodeFilter.FILTER_REJECT;
			return PHONE_PATTERNS.some((rx) => {
				rx.lastIndex = 0;
				return rx.test(text);
			}) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
		} });
		const matches = [];
		let node = walker.nextNode();
		while (node) {
			matches.push(node);
			node = walker.nextNode();
		}
		matches.forEach((t) => {
			let v = t.nodeValue || "";
			PHONE_PATTERNS.forEach((rx) => {
				v = v.replace(rx, "");
			});
			v = v.replace(/\s{2,}/g, " ").replace(ORPHAN_LABEL, "").replace(/[•·|–\-,/]\s*$/g, "").replace(/^\s*[•·|–\-,/]\s*/g, "").trim();
			t.nodeValue = v;
		});
		try {
			(root.querySelectorAll?.("a[href^=\"tel:\"], a[href*=\"wa.me\"], a[href*=\"api.whatsapp.com\"]"))?.forEach((el) => {
				if (!(el.textContent || "").replace(/\s+/g, "").trim()) {
					if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", "Solicitar atendimento via quiz");
				}
			});
		} catch {}
	} catch {}
};
var GlobalWhatsAppQuizInterceptor = () => {
	const location = useLocation$1();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [schedCtx, setSchedCtx] = (0, import_react.useState)(null);
	const fallbackTimer = (0, import_react.useRef)(null);
	const dismissedRef = (0, import_react.useRef)(false);
	const clearFallback = () => {
		if (fallbackTimer.current) {
			window.clearTimeout(fallbackTimer.current);
			fallbackTimer.current = null;
		}
	};
	const handleOpenChange = (next) => {
		if (!next) {
			dismissedRef.current = true;
			clearFallback();
			try {
				const hash = (window.location.hash || "").toLowerCase();
				if (SCHEDULING_HASHES.has(hash)) window.history.replaceState(null, "", window.location.pathname + window.location.search);
			} catch {}
		}
		setOpen(next);
	};
	/**
	* Abre a triagem já com o contexto da página de origem, registra o evento
	* com rota + UTM/campanha e programa um fallback: se o popup não montar
	* (bloqueio do navegador, erro de chunk), reabre em nova aba mantendo rota
	* e contexto salvo em sessionStorage.
	*/
	const openScheduling = (surface, label) => {
		const ctx = buildSchedulingContext();
		saveSchedulingContext(ctx);
		setSchedCtx(ctx);
		trackQuizOpen({
			surface,
			label,
			...schedulingTrackParams(ctx)
		});
		dismissedRef.current = false;
		setOpen(true);
		clearFallback();
		fallbackTimer.current = window.setTimeout(() => {
			fallbackTimer.current = null;
			if (dismissedRef.current) return;
			if (document.querySelector("[role=\"dialog\"]") || document.hidden) return;
			const url = schedulingFallbackUrl(ctx);
			if (!window.open(url, "_blank", "noopener,noreferrer")) window.location.href = url;
		}, 8e3);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			clearFallback();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (getUserLocation()?.city) return;
		const t = setTimeout(() => {
			detectByIP().then((r) => {
				if (r) logLocationConsent({
					source: "ip",
					provider: r.provider,
					city: r.city,
					region: r.region,
					country: r.country,
					consent: false
				});
				else logLocationConsent({
					source: "error",
					provider: "ip-cascade",
					consent: false
				});
			}).catch(() => {
				logLocationConsent({
					source: "error",
					provider: "ip-cascade",
					consent: false
				});
			});
		}, 800);
		return () => clearTimeout(t);
	}, []);
	(0, import_react.useEffect)(() => {
		const run = () => scrubVisiblePhones(document.body);
		run();
		const obs = new MutationObserver(() => run());
		obs.observe(document.body, {
			childList: true,
			subtree: true,
			characterData: true
		});
		return () => obs.disconnect();
	}, [location.pathname]);
	(0, import_react.useEffect)(() => {
		const onClick = (e) => {
			if (e.defaultPrevented) return;
			if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
			if (isExcludedRoute(location.pathname)) return;
			const target = e.target;
			if (!target) return;
			const anchor = target.closest("a[href]");
			if (!anchor) return;
			if (anchor.dataset.noQuiz === "true") return;
			if (anchor.closest("[data-no-quiz='true']")) return;
			const href = anchor.getAttribute("href") || "";
			const hashOnly = href.startsWith("#") ? href.toLowerCase() : "";
			if (hashOnly && SCHEDULING_HASHES.has(hashOnly)) {
				e.preventDefault();
				openScheduling("scheduling_anchor", hashOnly);
				return;
			}
			const isWa = /https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(href);
			const isTel = /^tel:/i.test(href);
			if (!isWa && !isTel) return;
			e.preventDefault();
			e.stopPropagation();
			trackWhatsApp({
				surface: isTel ? "global_intercept_tel" : "global_intercept",
				label: anchor.textContent?.trim().slice(0, 60)
			});
			openScheduling(isTel ? "global_intercept_tel" : "global_intercept");
		};
		document.addEventListener("click", onClick, true);
		return () => document.removeEventListener("click", onClick, true);
	}, [location.pathname]);
	(0, import_react.useEffect)(() => {
		const onOpen = () => {
			openScheduling("global_event");
		};
		window.addEventListener("mds-open-quiz", onOpen);
		return () => window.removeEventListener("mds-open-quiz", onOpen);
	}, []);
	(0, import_react.useEffect)(() => {
		const openFromHash = () => {
			const hash = (window.location.hash || "").toLowerCase();
			if (!SCHEDULING_HASHES.has(hash)) return;
			const restored = loadSchedulingContext();
			if (restored) {
				setSchedCtx(restored);
				trackQuizOpen({
					surface: "scheduling_restore",
					label: hash,
					...schedulingTrackParams(restored)
				});
				setOpen(true);
				return;
			}
			openScheduling("scheduling_deeplink", hash);
		};
		openFromHash();
		window.addEventListener("hashchange", openFromHash);
		return () => window.removeEventListener("hashchange", openFromHash);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
		open,
		onOpenChange: handleOpenChange,
		defaultService: schedCtx?.service,
		defaultCity: schedCtx?.city,
		defaultNeighborhood: schedCtx?.neighborhood
	});
};
var ASK_KEY = "mds_geo_asked_v1";
/**
* Solicita GPS uma única vez por sessão/dispositivo, disparado no primeiro scroll
* de qualquer página. Se o usuário negar ou GPS falhar, faz fallback por IP.
* Resultado é gravado em localStorage (setUserLocation) e usado pelo quiz/CTAs.
*/
var GlobalLocationPrompt = () => {
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		try {
			if (localStorage.getItem(ASK_KEY)) return;
			const existing = getUserLocation();
			if (existing && existing.source === "gps") return;
		} catch {}
		let triggered = false;
		const onScroll = () => {
			if (triggered) return;
			triggered = true;
			cleanup();
			try {
				localStorage.setItem(ASK_KEY, String(Date.now()));
			} catch {}
			const ipFallback = async () => {
				try {
					const r = await detectByIP();
					if (r?.city) {
						logLocationConsent({
							source: "ip",
							provider: r.provider || "ip",
							city: r.city,
							region: r.region,
							country: r.country,
							consent: true
						});
						trackLocation("ip_used", {
							city: r.city,
							surface: "global_prompt"
						});
					}
				} catch {}
			};
			if (!navigator.geolocation) {
				trackLocation("gps_unavailable", { surface: "global_prompt" });
				ipFallback();
				return;
			}
			navigator.geolocation.getCurrentPosition(async (pos) => {
				try {
					const { latitude, longitude } = pos.coords;
					const a = (await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=16`, { headers: { Accept: "application/json" } })).json())?.address || {};
					const city = a.city || a.town || a.village || a.municipality || a.county || "";
					const neighborhood = a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
					if (city || neighborhood) {
						setUserLocation({
							city: city || "",
							neighborhood: neighborhood || void 0,
							provider: "nominatim",
							source: "gps"
						});
						logLocationConsent({
							source: "gps",
							provider: "nominatim",
							city,
							neighborhood,
							consent: true
						});
						trackLocation("gps_accepted", {
							city,
							neighborhood,
							surface: "global_prompt"
						});
					} else ipFallback();
				} catch {
					ipFallback();
				}
			}, () => {
				logLocationConsent({
					source: "denied",
					provider: "gps",
					consent: false
				});
				trackLocation("gps_denied", { surface: "global_prompt" });
				try {
					toast("Não conseguimos detectar sua região automaticamente.", {
						description: "Toque em “Informar minha região” no Hero para um atendimento mais preciso.",
						duration: 6e3
					});
				} catch {}
				ipFallback();
			}, {
				enableHighAccuracy: false,
				timeout: 8e3,
				maximumAge: 6e5
			});
		};
		const cleanup = () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("touchmove", onScroll);
			window.removeEventListener("wheel", onScroll);
			window.removeEventListener("pointerdown", onScroll);
			window.removeEventListener("keydown", onScroll);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("touchmove", onScroll, { passive: true });
		window.addEventListener("wheel", onScroll, { passive: true });
		window.addEventListener("pointerdown", onScroll, { passive: true });
		window.addEventListener("keydown", onScroll);
		const timer = window.setTimeout(() => onScroll(), 2e3);
		return () => {
			cleanup();
			window.clearTimeout(timer);
		};
	}, []);
	return null;
};
/**
* Rastreamento global (GA4/dataLayer) de cliques em WhatsApp e telefone.
* Usa um listener em captura no document, então cobre TODAS as páginas e
* todos os botões/links — inclusive os renderizados dinamicamente.
* Só dispara uma vez por clique: CTAs que já chamam trackWhatsApp marcam o
* evento com `data-cta-tracked`.
*/
var isWhatsApp = (href) => /(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp:)/i.test(href);
var GlobalCtaTracking = () => {
	(0, import_react.useEffect)(() => {
		captureUtms();
		const onClick = (ev) => {
			try {
				const anchor = ev.target?.closest?.("a[href]");
				if (!anchor) return;
				const href = anchor.getAttribute("href") || "";
				const surface = anchor.dataset.ctaSurface || "auto_link";
				const label = (anchor.getAttribute("aria-label") || anchor.textContent || "").trim().slice(0, 80);
				if (href.startsWith("tel:")) {
					trackPhone({
						label,
						surface,
						placement: anchor.dataset.ctaPlacement
					});
					return;
				}
				if (isWhatsApp(href)) {
					if (anchor.dataset.ctaTracked === "true") return;
					trackWhatsApp({
						label,
						surface,
						placement: anchor.dataset.ctaPlacement
					});
				}
			} catch {}
		};
		document.addEventListener("click", onClick, { capture: true });
		return () => document.removeEventListener("click", onClick, { capture: true });
	}, []);
	return null;
};
/**
* Schema global de agendamento + BreadcrumbList de fallback.
*
* 1) ReserveAction: sinaliza que a página oferece triagem/agendamento online
*    (deep link #agendamento), enriquecendo o resultado de busca.
* 2) BreadcrumbList: só é emitido quando a rota NÃO possui um BreadcrumbList
*    próprio (evita duplicidade nos templates que já emitem o seu).
*
* Ambos são injetados no <head> via DOM para não conflitar com o Helmet das
* páginas e são removidos ao trocar de rota.
*/
var SITE$2 = "https://www.mestredosservicos.com.br";
var titleize = (slug) => slug.split("-").filter(Boolean).map((w) => w.length <= 2 ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
var SchedulingSchema = () => {
	const location = useLocation$1();
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		const path = location.pathname;
		if (path.startsWith("/admin") || path.startsWith("/auth")) return;
		const nodes = [];
		const inject = (data, id) => {
			const el = document.createElement("script");
			el.type = "application/ld+json";
			el.dataset.mdsSchema = id;
			el.textContent = JSON.stringify(data);
			document.head.appendChild(el);
			nodes.push(el);
		};
		const url = `${SITE$2}${path}`;
		inject({
			"@context": "https://schema.org",
			"@type": "WebPage",
			"@id": `${url}#agendamento`,
			url,
			potentialAction: {
				"@type": "ReserveAction",
				name: "Agendar triagem online",
				target: {
					"@type": "EntryPoint",
					urlTemplate: `${url}#agendamento`,
					actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]
				},
				result: {
					"@type": "Reservation",
					name: "Triagem e agendamento de atendimento técnico",
					provider: {
						"@type": "LocalBusiness",
						name: NAP.name,
						url: SITE$2
					}
				}
			}
		}, "reserve-action");
		const raf = window.setTimeout(() => {
			if (Array.from(document.querySelectorAll("script[type=\"application/ld+json\"]")).some((s) => s.dataset.mdsSchema !== "breadcrumb-fallback" && (s.textContent || "").includes("\"BreadcrumbList\"")) || path === "/") return;
			const segments = path.split("/").filter(Boolean);
			if (!segments.length) return;
			const itemListElement = [{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: SITE$2
			}, ...segments.map((seg, i) => ({
				"@type": "ListItem",
				position: i + 2,
				name: titleize(seg),
				item: `${SITE$2}/${segments.slice(0, i + 1).join("/")}`
			}))];
			inject({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement
			}, "breadcrumb-fallback");
		}, 1500);
		return () => {
			window.clearTimeout(raf);
			nodes.forEach((n) => n.remove());
		};
	}, [location.pathname]);
	return null;
};
var SITE$1 = "https://www.mestredosservicos.com.br";
/**
* Garante exatamente UM <link rel="canonical"> no <head>.
*
* react-helmet-async não deduplica <link> por rel, então um canonical estático
* no index.html conviveria com o canonical da rota — e o crawler leria o
* primeiro (a home) em todas as páginas. Este componente:
*  1. espera o flush do Helmet após a troca de rota;
*  2. mantém o canonical declarado pela página (data-rh="true"), se existir;
*  3. caso a rota não declare nenhum, cria um autorreferente pelo pathname.
*/
/** Normaliza para o host canônico com www (o mesmo anunciado no sitemap). */
var normalize = (href) => {
	try {
		const u = new URL(href, SITE$1);
		if (u.hostname === "mestredosservicos.com.br") u.hostname = "www.mestredosservicos.com.br";
		return u.toString().replace(/\/$/, u.pathname === "/" ? "/" : "");
	} catch {
		return href;
	}
};
var CanonicalManager = () => {
	const { pathname } = useLocation$1();
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		const sync = () => {
			const links = Array.from(document.querySelectorAll("link[rel=\"canonical\"]"));
			const fromHelmet = links.find((l) => l.getAttribute("data-rh") === "true");
			if (fromHelmet) {
				links.forEach((l) => l !== fromHelmet && l.remove());
				const normalized = normalize(fromHelmet.getAttribute("href") || "");
				if (normalized && fromHelmet.getAttribute("href") !== normalized) fromHelmet.setAttribute("href", normalized);
				return;
			}
			const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
			const href = `${SITE$1}${path === "/" ? "/" : path}`;
			const keep = links[0] ?? document.createElement("link");
			keep.setAttribute("rel", "canonical");
			keep.setAttribute("href", href);
			keep.setAttribute("data-canonical-fallback", "true");
			if (!keep.parentNode) document.head.appendChild(keep);
			links.slice(1).forEach((l) => l.remove());
		};
		sync();
		const observer = new MutationObserver(() => sync());
		observer.observe(document.head, {
			childList: true,
			subtree: false
		});
		const stop = window.setTimeout(() => observer.disconnect(), 4e3);
		return () => {
			observer.disconnect();
			window.clearTimeout(stop);
		};
	}, [pathname]);
	return null;
};
/**
* RouteLoader — fallback visual id\u00eantico ao shell est\u00e1tico do index.html.
* S\u00f3 aparece se a transi\u00e7\u00e3o ultrapassar `delayMs` (default 90ms),
* evitando flicker em rotas pr\u00e9-aquecidas (warmRoute cache hit).
*/
var RouteLoader = ({ delayMs = 90 }) => {
	const [show, setShow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const t = window.setTimeout(() => setShow(true), delayMs);
		return () => clearTimeout(t);
	}, [delayMs]);
	if (!show) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "status",
		"aria-live": "polite",
		"aria-busy": "true",
		className: "min-h-screen w-full flex items-center justify-center bg-hero",
		"data-route-loader": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: logo_default,
				alt: "",
				"aria-hidden": "true",
				width: 72,
				height: 72,
				decoding: "async",
				className: "route-loader-pulse rounded-xl shadow-lg"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-white/80",
				children: "Carregando…"
			})]
		})
	});
};
/**
* instantNav — pr\u00e9-fetch agressivo por inten\u00e7\u00e3o + intercepta\u00e7\u00e3o de cliques.
*
* H\u00edbrido com React Router v6: n\u00e3o substitui o roteador. Apenas:
*  1. Aquece o chunk da rota em pointerover/pointerdown/focusin/touchstart.
*  2. Intercepta clicks em `<a href>` internos para esperar o chunk antes
*     de delegar para o React Router (via `window.__instantNavigate`).
*
* Se `__instantNavigate` ainda n\u00e3o estiver dispon\u00edvel (Router n\u00e3o montou),
* o handler n\u00e3o intercepta — o browser segue navega\u00e7\u00e3o normal.
*/
function isInternalHref(a) {
	if (!a.href) return null;
	if (a.target && a.target !== "" && a.target !== "_self") return null;
	if (a.hasAttribute("download")) return null;
	if (a.getAttribute("rel")?.includes("external")) return null;
	if (a.dataset.noInstant === "true") return null;
	let url;
	try {
		url = new URL(a.href);
	} catch {
		return null;
	}
	if (url.origin !== window.location.origin) return null;
	return url.pathname + url.search + url.hash;
}
function findAnchor(target) {
	let el = target;
	while (el && el.nodeType === 1) {
		if (el.tagName === "A") return el;
		el = el.parentElement;
	}
	return null;
}
function onIntent(e) {
	const a = findAnchor(e.target);
	if (!a) return;
	const path = isInternalHref(a);
	if (!path) return;
	const pathname = path.split("?")[0].split("#")[0];
	if (!hasWarmer(pathname)) return;
	warmRoute(pathname);
}
function onClick(e) {
	if (e.defaultPrevented) return;
	if (e.button !== 0) return;
	if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
	const a = findAnchor(e.target);
	if (!a) return;
	const path = isInternalHref(a);
	if (!path) return;
	const nav = window.__instantNavigate;
	if (!nav) return;
	const pathname = path.split("?")[0].split("#")[0];
	if (window.location.pathname === pathname && !path.includes("#")) return;
	e.preventDefault();
	const doNavigate = () => {
		try {
			window.scrollTo({
				top: 0,
				behavior: "instant"
			});
		} catch {
			window.scrollTo(0, 0);
		}
		nav(path);
	};
	if (isWarmed(pathname)) {
		doNavigate();
		return;
	}
	let done = false;
	const t = window.setTimeout(() => {
		if (done) return;
		done = true;
		doNavigate();
	}, 700);
	warmRoute(pathname).finally(() => {
		if (done) return;
		done = true;
		clearTimeout(t);
		doNavigate();
	});
}
var installed = false;
function installInstantNav() {
	if (installed || typeof window === "undefined") return;
	installed = true;
	const opts = {
		capture: true,
		passive: true
	};
	window.addEventListener("pointerover", onIntent, opts);
	window.addEventListener("pointerdown", onIntent, opts);
	window.addEventListener("focusin", onIntent, opts);
	window.addEventListener("touchstart", onIntent, opts);
	window.addEventListener("click", onClick, { capture: true });
}
var InstantNavBridge = () => {
	const navigate = useNavigate$1();
	(0, import_react.useEffect)(() => {
		window.__instantNavigate = (to) => navigate(to);
		installInstantNav();
		const t = window.setTimeout(() => prewarmTopRoutes(), 40);
		return () => {
			window.clearTimeout(t);
			if (window.__instantNavigate) delete window.__instantNavigate;
		};
	}, [navigate]);
	return null;
};
var STORAGE_KEY = "mds_consent";
/**
* Banner LGPD de consentimento de cookies.
* - "granted": habilita disparo de eventos de marketing/analytics (trackClick).
* - "denied":  bloqueia eventos não-essenciais.
* Emite o evento window `mds-consent-change` para componentes interessados.
*/
var CookieConsent = () => {
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
			const preferences = readConsentPreferences();
			updateConsentMode(preferences);
			if (preferences.ads) loadAdSense();
		} catch {}
		const reopen = () => setVisible(true);
		window.addEventListener("mds-consent-reopen", reopen);
		return () => window.removeEventListener("mds-consent-reopen", reopen);
	}, []);
	const decide = (choice) => {
		const value = choice === "all" ? "granted" : choice;
		const preferences = {
			analytics: choice === "all" || choice === "analytics",
			ads: choice === "all"
		};
		try {
			localStorage.setItem(STORAGE_KEY, value);
			window.dispatchEvent(new CustomEvent("mds-consent-change", { detail: value }));
			updateConsentMode(preferences);
			if (preferences.ads) loadAdSense();
			supabase.from("consent_preferences").insert({
				session_id: getConsentSessionId(),
				analytics_storage: preferences.analytics,
				ad_storage: preferences.ads,
				ad_user_data: preferences.ads,
				ad_personalization: preferences.ads,
				policy_version: CONSENT_POLICY_VERSION,
				page_path: window.location.pathname.slice(0, 300),
				user_agent: navigator.userAgent.slice(0, 500)
			}).then(void 0, () => {});
		} catch {}
		setVisible(false);
	};
	if (!visible) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-live": "polite",
		"aria-label": "Aviso de cookies",
		style: { bottom: "calc(env(safe-area-inset-bottom, 0px) + 0.5rem)" },
		className: "fixed inset-x-2 z-[60] md:inset-x-auto md:right-4 md:max-w-sm rounded-xl border border-border bg-background/95 backdrop-blur px-3 py-2.5 shadow-xl mb-[6rem] md:mb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cookie, {
				className: "h-4 w-4 text-secondary shrink-0",
				"aria-hidden": true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex-1 text-xs leading-snug text-foreground/85",
				children: [
					"Cookies de analytics medem o uso; cookies de anúncios permitem personalização. Você escolhe cada finalidade.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/politica-de-cookies-e-anuncios",
						className: "underline text-secondary",
						children: "Política de Cookies"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap items-center justify-end gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					className: "min-h-11 md:min-h-9 flex-1 md:flex-none",
					onClick: () => decide("denied"),
					"aria-label": "Recusar cookies de medição",
					children: "Recusar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					className: "min-h-11 md:min-h-9 flex-1 md:flex-none",
					onClick: () => decide("analytics"),
					"aria-label": "Aceitar apenas cookies de analytics",
					children: "Só analytics"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "whatsapp",
					className: "min-h-11 md:min-h-9 flex-1 md:flex-none",
					onClick: () => decide("all"),
					"aria-label": "Aceitar cookies de medição",
					children: "Aceitar todos"
				})
			]
		})]
	});
};
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
/**
* Inicializa o Sentry quando VITE_SENTRY_DSN está configurado.
* Captura stack traces, breadcrumbs e marca release/route via tags globais.
* Sem DSN, vira no-op (o errorMonitor segue funcionando localmente).
*/
function initSentry() {
	if (typeof window === "undefined") return;
	const env = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_APP_RELEASE": "202608230617",
		"VITE_SUPABASE_ANON_KEY": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k",
		"VITE_SUPABASE_PROJECT_ID": "vylpjfshosvsyntqwbmc",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k",
		"VITE_SUPABASE_URL": "https://vylpjfshosvsyntqwbmc.supabase.co",
		"VITE_TRIAGE_ENABLED": "true"
	};
	const dsn = env.VITE_SENTRY_DSN;
	if (!dsn) return;
	const release = env.VITE_APP_RELEASE || "dev";
	try {
		init({
			dsn,
			release,
			environment: env.MODE || "production",
			tracesSampleRate: .05,
			replaysSessionSampleRate: 0,
			replaysOnErrorSampleRate: .1,
			integrations: [browserTracingIntegration(), replayIntegration()],
			beforeSend(event, hint) {
				const msg = (hint?.originalException)?.message ?? event.exception?.values?.[0]?.value ?? "";
				let failureType = null;
				if (/Failed to fetch dynamically imported module|Loading chunk|ChunkLoadError|Importing a module script failed/i.test(msg)) failureType = "chunk_load";
				else if (/Hydration failed|Text content does not match|did not match|Minified React error #(418|423|425)/i.test(msg)) failureType = "hydration";
				if (failureType) {
					event.tags = {
						...event.tags,
						failure_type: failureType
					};
					event.level = "fatal";
					event.fingerprint = [failureType, "{{ default }}"];
				}
				return event;
			}
		});
		setTag("release", release);
		setTag("route", window.location.pathname);
		const updateRoute = () => setTag("route", window.location.pathname);
		const _push = history.pushState;
		history.pushState = function(...args) {
			const r = _push.apply(this, args);
			queueMicrotask(updateRoute);
			return r;
		};
		window.addEventListener("popstate", updateRoute);
		window.Sentry = esm_exports;
	} catch (err) {
		console.warn("[sentry] init falhou", err);
	}
}
var initialized = false;
function initRootClient() {
	if (initialized || typeof window === "undefined") return;
	initialized = true;
	initErrorMonitor();
	const ric = window.requestIdleCallback || ((cb) => setTimeout(cb, 250));
	ric(() => initSentry());
	/**
	* Recuperação de chunks inválidos após deploy novo.
	* Quando o servidor invalida os JS antigos, qualquer rota lazy lança
	* `vite:preloadError` / `ChunkLoadError`. Recarregamos a página UMA única vez
	* (flag em sessionStorage) para baixar os assets novos sem entrar em loop.
	*/
	const RELOAD_FLAG = "__chunk_reloaded__";
	const onChunkError = (err) => {
		const msg = err instanceof Error ? err.message : String(err ?? "");
		if (!/chunk|preload|dynamic|importing/i.test(msg)) return;
		if (sessionStorage.getItem(RELOAD_FLAG)) return;
		sessionStorage.setItem(RELOAD_FLAG, "1");
		window.location.reload();
	};
	window.addEventListener("vite:preloadError", (e) => {
		e.preventDefault();
		onChunkError(e.payload);
	});
	window.addEventListener("error", (e) => {
		if (e?.error?.name === "ChunkLoadError") onChunkError(e.error);
	});
	window.addEventListener("load", () => {
		setTimeout(() => sessionStorage.removeItem(RELOAD_FLAG), 2e3);
	});
	ric(() => initWebVitals());
	/**
	* Scroll-reveal global: marca toda <section> com [data-reveal] e revela
	* via IntersectionObserver. Roda uma vez no mount + reaplica em mudanças
	* de rota (MutationObserver no body). Respeita prefers-reduced-motion.
	*/
	const applyRouteClass = () => {
		const p = window.location.pathname;
		const b = document.body;
		b.classList.toggle("route-admin", p.startsWith("/admin"));
		b.classList.toggle("route-local", p.startsWith("/local"));
		b.classList.toggle("route-home", p === "/" || p === "/index");
	};
	applyRouteClass();
	const _push = history.pushState;
	history.pushState = function(...args) {
		const r = _push.apply(this, args);
		queueMicrotask(applyRouteClass);
		return r;
	};
	window.addEventListener("popstate", applyRouteClass);
	if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
		const startReveal = () => {
			const io = new IntersectionObserver((entries) => {
				for (const e of entries) if (e.isIntersecting) {
					e.target.classList.add("is-revealed");
					io.unobserve(e.target);
				}
			}, {
				rootMargin: "0px 0px -8% 0px",
				threshold: .08
			});
			const tag = (root) => {
				if (window.location.pathname.startsWith("/admin")) return;
				if (window.location.pathname.startsWith("/local")) return;
				root.querySelectorAll("section:not([data-reveal])").forEach((el) => {
					if (el.closest("[data-no-reveal]")) return;
					el.setAttribute("data-reveal", "");
					io.observe(el);
				});
			};
			tag(document);
			new MutationObserver((mutations) => {
				for (const m of mutations) m.addedNodes.forEach((n) => {
					if (n.nodeType === 1) tag(n);
				});
			}).observe(document.body, {
				childList: true,
				subtree: true
			});
		};
		const scheduleReveal = () => ric(startReveal);
		if (document.readyState === "complete") scheduleReveal();
		else window.addEventListener("load", scheduleReveal, { once: true });
	}
}
var SITE = "https://www.mestredosservicos.com.br";
var DEFAULT_TITLE = "Mestre dos Serviços Curitiba | Reparos a partir de R$ 99,99";
var DEFAULT_DESCRIPTION = "Elétrica, hidráulica, pintura, TI, CFTV e conserto de eletrodomésticos em Curitiba e região. A partir de R$ 99,99. Atendimento por WhatsApp.";
var GTAG_INLINE = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function () {
  var granted = false;
  try { granted = localStorage.getItem('mds_consent') === 'granted'; } catch (e) {}
  var v = granted ? 'granted' : 'denied';
  gtag('consent', 'default', {
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
    analytics_storage: v,
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
})();
gtag('js', new Date());
gtag('config', 'AW-17779990894');`;
var LOCAL_BUSINESS_JSONLD = JSON.stringify({
	"@context": "https://schema.org",
	"@type": "LocalBusiness",
	"@id": `${SITE}/#localbusiness`,
	name: "Mestre dos Serviços",
	url: SITE,
	image: `${SITE}/og-image.jpg`,
	logo: `${SITE}/logo.jpg`,
	telephone: "+5541997452053",
	priceRange: "R$ 99,99+",
	description: "Serviços técnicos completos: elétrica, hidráulica, pintura, marido de aluguel, montagem de móveis, TI, CFTV, conserto de eletrodomésticos e reparo Apple/MacBook/iPhone em Curitiba e região metropolitana.",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Curitiba",
		addressRegion: "PR",
		addressCountry: "BR"
	},
	geo: {
		"@type": "GeoCoordinates",
		latitude: -25.4284,
		longitude: -49.2733
	},
	areaServed: [
		{
			"@type": "City",
			name: "Curitiba"
		},
		{
			"@type": "City",
			name: "São José dos Pinhais"
		},
		{
			"@type": "City",
			name: "Pinhais"
		},
		{
			"@type": "City",
			name: "Colombo"
		},
		{
			"@type": "City",
			name: "Araucária"
		},
		{
			"@type": "City",
			name: "Campo Largo"
		}
	],
	openingHoursSpecification: [{
		"@type": "OpeningHoursSpecification",
		dayOfWeek: [
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday",
			"Sunday"
		],
		opens: "07:00",
		closes: "22:00"
	}],
	sameAs: ["https://wa.me/5541997452053"],
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.9",
		reviewCount: "523"
	},
	vatID: "41.723.708/0001-58"
});
var ORGANIZATION_JSONLD = JSON.stringify({
	"@context": "https://schema.org",
	"@type": "Organization",
	"@id": `${SITE}/#organization`,
	name: "Mestre dos Serviços",
	legalName: "Mestre dos Serviços",
	url: SITE,
	logo: {
		"@type": "ImageObject",
		url: `${SITE}/logo.jpg`
	},
	image: `${SITE}/og-image.jpg`,
	vatID: "41.723.708/0001-58",
	taxID: "41.723.708/0001-58",
	telephone: "+5541997452053",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Curitiba",
		addressRegion: "PR",
		addressCountry: "BR"
	},
	areaServed: [
		{
			"@type": "City",
			name: "Curitiba"
		},
		{
			"@type": "City",
			name: "São José dos Pinhais"
		},
		{
			"@type": "City",
			name: "Pinhais"
		},
		{
			"@type": "City",
			name: "Colombo"
		},
		{
			"@type": "City",
			name: "Araucária"
		},
		{
			"@type": "City",
			name: "Campo Largo"
		}
	],
	contactPoint: [{
		"@type": "ContactPoint",
		telephone: "+5541997452053",
		contactType: "customer service",
		areaServed: "BR",
		availableLanguage: ["Portuguese"]
	}],
	sameAs: ["https://wa.me/5541997452053"],
	subOrganization: { "@id": `${SITE}/#localbusiness` }
});
var Route$393 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "UTF-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			},
			{ title: DEFAULT_TITLE },
			{
				name: "description",
				content: DEFAULT_DESCRIPTION
			},
			{
				name: "author",
				content: "Mestre dos Serviços"
			},
			{
				name: "keywords",
				content: "marido de aluguel, eletricista, encanador, pintor, assistência técnica, conserto geladeira, montagem móveis, curitiba, são josé dos pinhais, pinhais, colombo, araucária, campo largo"
			},
			{
				name: "application-name",
				content: "Mestre dos Serviços"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "Mestre Serviços"
			},
			{
				name: "msapplication-TileImage",
				content: "/favicon.png"
			},
			{
				name: "color-scheme",
				content: "light dark"
			},
			{
				name: "theme-color",
				content: "#1e3a5f",
				media: "(prefers-color-scheme: light)"
			},
			{
				name: "theme-color",
				content: "#0b1d33",
				media: "(prefers-color-scheme: dark)"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: `${SITE}/`
			},
			{
				property: "og:title",
				content: DEFAULT_TITLE
			},
			{
				property: "og:description",
				content: DEFAULT_DESCRIPTION
			},
			{
				property: "og:image",
				content: `${SITE}/og-image.jpg`
			},
			{
				property: "og:image:url",
				content: `${SITE}/og-image.jpg`
			},
			{
				property: "og:image:secure_url",
				content: `${SITE}/og-image.jpg`
			},
			{
				property: "og:image:type",
				content: "image/jpeg"
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				property: "og:image:alt",
				content: "Mestre dos Serviços - Soluções completas para sua casa e empresa"
			},
			{
				property: "og:locale",
				content: "pt_BR"
			},
			{
				property: "og:site_name",
				content: "Mestre dos Serviços"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:url",
				content: `${SITE}/`
			},
			{
				name: "twitter:title",
				content: DEFAULT_TITLE
			},
			{
				name: "twitter:description",
				content: DEFAULT_DESCRIPTION
			},
			{
				name: "twitter:image",
				content: `${SITE}/og-image.jpg`
			},
			{
				name: "twitter:image:alt",
				content: "Mestre dos Serviços - Soluções completas para sua casa e empresa"
			},
			{
				name: "twitter:creator",
				content: "@mestredosservicos"
			},
			{
				name: "twitter:site",
				content: "@mestredosservicos"
			},
			{
				name: "linkedin:owner",
				content: "Mestre dos Serviços"
			},
			{
				name: "pinterest-rich-pin",
				content: "true"
			},
			{
				property: "article:author",
				content: "Mestre dos Serviços"
			},
			{
				name: "robots",
				content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
			},
			{
				name: "googlebot",
				content: "index, follow, max-image-preview:large"
			},
			{
				name: "bingbot",
				content: "index, follow"
			},
			{
				name: "theme-color",
				content: "#1e3a5f"
			},
			{
				name: "msapplication-TileColor",
				content: "#1e3a5f"
			},
			{
				name: "geo.region",
				content: "BR-PR"
			},
			{
				name: "geo.placename",
				content: "Curitiba"
			},
			{
				name: "geo.position",
				content: "-25.4284;-49.2733"
			},
			{
				name: "ICBM",
				content: "-25.4284, -49.2733"
			},
			{
				name: "google-adsense-account",
				content: "ca-pub-3762170279587706"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://wa.me",
				crossOrigin: "anonymous"
			},
			{
				rel: "dns-prefetch",
				href: "https://wa.me"
			},
			{
				rel: "preconnect",
				href: "https://www.googletagmanager.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "dns-prefetch",
				href: "https://www.googletagmanager.com"
			},
			{
				rel: "preconnect",
				href: "https://vylpjfshosvsyntqwbmc.supabase.co",
				crossOrigin: "anonymous"
			},
			{
				rel: "dns-prefetch",
				href: "https://vylpjfshosvsyntqwbmc.supabase.co"
			},
			{
				rel: "preconnect",
				href: "https://pagead2.googlesyndication.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/montserrat-latin-400-normal.woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/montserrat-latin-600-normal.woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/montserrat-latin-700-normal.woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/inter-latin-400-normal.woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/inter-latin-500-normal.woff2",
				crossOrigin: "anonymous"
			},
			{
				rel: "icon",
				type: "image/x-icon",
				href: "/favicon.ico"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32.png"
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "16x16",
				href: "/favicon-16.png"
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "apple-touch-icon",
				sizes: "120x120",
				href: "/icons/apple-touch-icon-120.png"
			},
			{
				rel: "apple-touch-icon",
				sizes: "152x152",
				href: "/icons/apple-touch-icon-152.png"
			},
			{
				rel: "apple-touch-icon",
				sizes: "167x167",
				href: "/icons/apple-touch-icon-167.png"
			},
			{
				rel: "shortcut icon",
				href: "/favicon.ico"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1170-2532.png",
				media: "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1284-2778.png",
				media: "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1179-2556.png",
				media: "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1290-2796.png",
				media: "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-828-1792.png",
				media: "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1125-2436.png",
				media: "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1242-2688.png",
				media: "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-750-1334.png",
				media: "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1536-2048.png",
				media: "(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-1668-2388.png",
				media: "(device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2)"
			},
			{
				rel: "apple-touch-startup-image",
				href: "/icons/apple-splash-2048-2732.png",
				media: "(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2)"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "alternate",
				type: "application/rss+xml",
				title: "Blog Mestre dos Serviços (RSS)",
				href: `${SITE}/rss.xml`
			},
			{
				rel: "alternate",
				type: "application/atom+xml",
				title: "Blog Mestre dos Serviços (Atom)",
				href: `${SITE}/atom.xml`
			},
			{
				rel: "alternate",
				hrefLang: "pt-BR",
				href: `${SITE}/`
			},
			{
				rel: "alternate",
				hrefLang: "x-default",
				href: `${SITE}/`
			}
		],
		scripts: [
			{
				src: "https://www.googletagmanager.com/gtag/js?id=AW-17779990894",
				async: true
			},
			{ children: GTAG_INLINE },
			{
				type: "application/ld+json",
				children: LOCAL_BUSINESS_JSONLD
			},
			{
				type: "application/ld+json",
				children: ORGANIZATION_JSONLD
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {}),
	errorComponent: RootErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-BR",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$393.useRouteContext();
	(0, import_react.useEffect)(() => {
		initRootClient();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelmetProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SafeTooltipProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$2, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollToTop, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstantNavBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalWhatsAppQuizInterceptor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalLocationPrompt, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalCtaTracking, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchedulingSchema, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CanonicalManager, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CookieConsent, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteLoader, {}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			})
		] })
	}) }) });
}
function RootErrorComponent({ error, reset }) {
	const router = useRouter();
	console.error(error);
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground flex items-center justify-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md w-full text-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold font-display",
					children: "Esta página não carregou"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Algo deu errado do nosso lado. Você pode tentar de novo ou voltar para a página inicial."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-3 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "px-4 py-2 rounded-md bg-primary text-primary-foreground font-semibold",
						onClick: () => {
							router.invalidate();
							reset();
						},
						children: "Tentar novamente"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "px-4 py-2 rounded-md border border-border bg-card text-card-foreground font-semibold",
						children: "Ir para o início"
					})]
				})
			]
		})
	});
}
var $$splitComponentImporter$369 = () => import("./routes-CveD7p6B.mjs");
var Route$392 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$369, "component") });
var $$splitComponentImporter$368 = () => import("./acompanhar-os-PSMoPwDQ.mjs");
var Route$391 = createFileRoute("/acompanhar-os")({ component: lazyRouteComponent($$splitComponentImporter$368, "component") });
var $$splitComponentImporter$367 = () => import("./admin-BK-5icui.mjs");
var Route$390 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$367, "component") });
var $$splitComponentImporter$366 = () => import("./agendar-diagnostico-Dc0njjX1.mjs");
var Route$389 = createFileRoute("/agendar-diagnostico")({ component: lazyRouteComponent($$splitComponentImporter$366, "component") });
var $$splitComponentImporter$365 = () => import("./ajuda-urgente-81EBK8EY.mjs");
var Route$388 = createFileRoute("/ajuda-urgente")({ component: lazyRouteComponent($$splitComponentImporter$365, "component") });
var $$splitComponentImporter$364 = () => import("./alarmes-DJXnxWHF.mjs");
var Route$387 = createFileRoute("/alarmes")({ component: lazyRouteComponent($$splitComponentImporter$364, "component") });
var $$splitComponentImporter$363 = () => import("./alarmes-pilar-D1bHimYb.mjs");
var Route$386 = createFileRoute("/alarmes-pilar")({ component: lazyRouteComponent($$splitComponentImporter$363, "component") });
var $$splitComponentImporter$362 = () => import("./alarmes-__citySlug_-B6bWDr-6.mjs");
var Route$385 = createFileRoute("/alarmes-{$citySlug}")({ component: lazyRouteComponent($$splitComponentImporter$362, "component") });
var $$splitComponentImporter$361 = () => import("./ar-condicionado-DqUOgyNz.mjs");
var Route$384 = createFileRoute("/ar-condicionado")({ component: lazyRouteComponent($$splitComponentImporter$361, "component") });
var $$splitComponentImporter$360 = () => import("./araucaria-Dr4FnCJS.mjs");
var Route$383 = createFileRoute("/araucaria")({ component: lazyRouteComponent($$splitComponentImporter$360, "component") });
var $$splitComponentImporter$359 = () => import("./areas-atendidas-CcnNUIG1.mjs");
var Route$382 = createFileRoute("/areas-atendidas")({ component: lazyRouteComponent($$splitComponentImporter$359, "component") });
var $$splitComponentImporter$358 = () => import("./assistencia-premium-BSTKNyVv.mjs");
var Route$381 = createFileRoute("/assistencia-premium")({ component: lazyRouteComponent($$splitComponentImporter$358, "component") });
var $$splitComponentImporter$357 = () => import("./assistencia-tecnica-BYabGISR.mjs");
var Route$380 = createFileRoute("/assistencia-tecnica")({ component: lazyRouteComponent($$splitComponentImporter$357, "component") });
var $$splitComponentImporter$356 = () => import("./assistencia-tecnica-araucaria-bfuf21ok.mjs");
var Route$379 = createFileRoute("/assistencia-tecnica-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$356, "component") });
var $$splitComponentImporter$355 = () => import("./assistencia-tecnica-campo-largo-DSzcbpR1.mjs");
var Route$378 = createFileRoute("/assistencia-tecnica-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$355, "component") });
var $$splitComponentImporter$354 = () => import("./assistencia-tecnica-colombo-BI4Vsh98.mjs");
var Route$377 = createFileRoute("/assistencia-tecnica-colombo")({ component: lazyRouteComponent($$splitComponentImporter$354, "component") });
var $$splitComponentImporter$353 = () => import("./assistencia-tecnica-curitiba-DQTj5wXo.mjs");
var Route$376 = createFileRoute("/assistencia-tecnica-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$353, "component") });
var $$splitComponentImporter$352 = () => import("./assistencia-tecnica-empresas-curitiba-DRVtlRpR.mjs");
var Route$375 = createFileRoute("/assistencia-tecnica-empresas-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$352, "component") });
var $$splitComponentImporter$351 = () => import("./assistencia-tecnica-pinhais-BQdrikBa.mjs");
var Route$374 = createFileRoute("/assistencia-tecnica-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$351, "component") });
var $$splitComponentImporter$350 = () => import("./assistencia-tecnica-sao-jose-dos-pinhais-r6C_A5nd.mjs");
var Route$373 = createFileRoute("/assistencia-tecnica-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$350, "component") });
var $$splitComponentImporter$349 = () => import("./atendimento-remoto-DWp0jy14.mjs");
var Route$372 = createFileRoute("/atendimento-remoto")({ component: lazyRouteComponent($$splitComponentImporter$349, "component") });
var $$splitComponentImporter$348 = () => import("./auth-CHJ0KfM0.mjs");
var Route$371 = createFileRoute("/auth")({ component: lazyRouteComponent($$splitComponentImporter$348, "component") });
var Route$370 = createFileRoute("/avaliacoes")({ beforeLoad: () => {
	throw redirect({
		href: "/depoimentos",
		statusCode: 301
	});
} });
var $$splitComponentImporter$347 = () => import("./avaliar-Dnm4W591.mjs");
var Route$369 = createFileRoute("/avaliar")({ component: lazyRouteComponent($$splitComponentImporter$347, "component") });
var $$splitComponentImporter$346 = () => import("./backup-dados-DC4Dz5wc.mjs");
var Route$368 = createFileRoute("/backup-dados")({ component: lazyRouteComponent($$splitComponentImporter$346, "component") });
var $$splitComponentImporter$345 = () => import("./bairros-atendidos-BjIhVmKV.mjs");
var Route$367 = createFileRoute("/bairros-atendidos")({ component: lazyRouteComponent($$splitComponentImporter$345, "component") });
var $$splitComponentImporter$344 = () => import("./blog-BwLBRb1N.mjs");
var Route$366 = createFileRoute("/blog")({ component: lazyRouteComponent($$splitComponentImporter$344, "component") });
var Route$365 = createFileRoute("/busca")({ beforeLoad: () => {
	throw redirect({
		href: "/buscar",
		statusCode: 301
	});
} });
var $$splitComponentImporter$343 = () => import("./buscar-DGk88t5Z.mjs");
var Route$364 = createFileRoute("/buscar")({ component: lazyRouteComponent($$splitComponentImporter$343, "component") });
var $$splitComponentImporter$342 = () => import("./cadastro-prestador-ByS9PL8R.mjs");
var Route$363 = createFileRoute("/cadastro-prestador")({ component: lazyRouteComponent($$splitComponentImporter$342, "component") });
var $$splitComponentImporter$341 = () => import("./campo-largo-CFGGvfj_.mjs");
var Route$362 = createFileRoute("/campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$341, "component") });
var $$splitComponentImporter$340 = () => import("./cases-b2b-D801mj9_.mjs");
var Route$361 = createFileRoute("/cases-b2b")({ component: lazyRouteComponent($$splitComponentImporter$340, "component") });
var $$splitComponentImporter$339 = () => import("./cftv-B4PDzKVo.mjs");
var Route$360 = createFileRoute("/cftv")({ component: lazyRouteComponent($$splitComponentImporter$339, "component") });
var $$splitComponentImporter$338 = () => import("./cftv-araucaria-a8ZljUKq.mjs");
var Route$359 = createFileRoute("/cftv-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$338, "component") });
var $$splitComponentImporter$337 = () => import("./cftv-campo-largo-TjdMTB5w.mjs");
var Route$358 = createFileRoute("/cftv-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$337, "component") });
var $$splitComponentImporter$336 = () => import("./cftv-colombo-8jHZTdSv.mjs");
var Route$357 = createFileRoute("/cftv-colombo")({ component: lazyRouteComponent($$splitComponentImporter$336, "component") });
var $$splitComponentImporter$335 = () => import("./cftv-curitiba-BfJlL5pI.mjs");
var Route$356 = createFileRoute("/cftv-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$335, "component") });
var $$splitComponentImporter$334 = () => import("./cftv-pinhais-Dt6kDfjN.mjs");
var Route$355 = createFileRoute("/cftv-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$334, "component") });
var $$splitComponentImporter$333 = () => import("./cftv-sao-jose-dos-pinhais-DNvjM3xa.mjs");
var Route$354 = createFileRoute("/cftv-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$333, "component") });
var Route$353 = createFileRoute("/chaveiro")({ beforeLoad: () => {
	throw redirect({
		href: "/fechaduras",
		statusCode: 301
	});
} });
var $$splitComponentImporter$332 = () => import("./cidades-atendidas-DoGqKGc-.mjs");
var Route$352 = createFileRoute("/cidades-atendidas")({ component: lazyRouteComponent($$splitComponentImporter$332, "component") });
var Route$351 = createFileRoute("/cidades-atendidos")({ beforeLoad: () => {
	throw redirect({
		href: "/cidades-atendidas",
		statusCode: 301
	});
} });
var $$splitComponentImporter$331 = () => import("./colombo-Cf1u2MQc.mjs");
var Route$350 = createFileRoute("/colombo")({ component: lazyRouteComponent($$splitComponentImporter$331, "component") });
var $$splitComponentImporter$330 = () => import("./como-avaliar-CjBy-wUX.mjs");
var Route$349 = createFileRoute("/como-avaliar")({ component: lazyRouteComponent($$splitComponentImporter$330, "component") });
var $$splitComponentImporter$329 = () => import("./como-escolher-tecnico-preco-prazo-DgC6Xe2z.mjs");
var Route$348 = createFileRoute("/como-escolher-tecnico-preco-prazo")({ component: lazyRouteComponent($$splitComponentImporter$329, "component") });
var $$splitComponentImporter$328 = () => import("./como-funciona-CpsNpL8Y.mjs");
var Route$347 = createFileRoute("/como-funciona")({ component: lazyRouteComponent($$splitComponentImporter$328, "component") });
var $$splitComponentImporter$327 = () => import("./comunidade-ZuT7IYZp.mjs");
var Route$346 = createFileRoute("/comunidade")({ component: lazyRouteComponent($$splitComponentImporter$327, "component") });
var $$splitComponentImporter$326 = () => import("./configuracao-wifi-colombo-DaR0LN_f.mjs");
var Route$345 = createFileRoute("/configuracao-wifi-colombo")({ component: lazyRouteComponent($$splitComponentImporter$326, "component") });
var $$splitComponentImporter$325 = () => import("./configuracao-wifi-curitiba-BQ36CUC4.mjs");
var Route$344 = createFileRoute("/configuracao-wifi-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$325, "component") });
var $$splitComponentImporter$324 = () => import("./configuracao-wifi-pinhais-C2HTPA25.mjs");
var Route$343 = createFileRoute("/configuracao-wifi-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$324, "component") });
var $$splitComponentImporter$323 = () => import("./configuracao-wifi-sao-jose-dos-pinhais-4PiD0Lys.mjs");
var Route$342 = createFileRoute("/configuracao-wifi-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$323, "component") });
var $$splitComponentImporter$322 = () => import("./conserto-amplificador-CS-2s2EQ.mjs");
var Route$341 = createFileRoute("/conserto-amplificador")({ component: lazyRouteComponent($$splitComponentImporter$322, "component") });
var $$splitComponentImporter$321 = () => import("./conserto-ar-condicionado-C_1e7xDs.mjs");
var Route$340 = createFileRoute("/conserto-ar-condicionado")({ component: lazyRouteComponent($$splitComponentImporter$321, "component") });
var $$splitComponentImporter$320 = () => import("./conserto-ar-condicionado-colombo-DXdzpD-f.mjs");
var Route$339 = createFileRoute("/conserto-ar-condicionado-colombo")({ component: lazyRouteComponent($$splitComponentImporter$320, "component") });
var $$splitComponentImporter$319 = () => import("./conserto-ar-condicionado-curitiba-BLVzx_5d.mjs");
var Route$338 = createFileRoute("/conserto-ar-condicionado-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$319, "component") });
var $$splitComponentImporter$318 = () => import("./conserto-ar-condicionado-pinhais-czNH2Ufv.mjs");
var Route$337 = createFileRoute("/conserto-ar-condicionado-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$318, "component") });
var $$splitComponentImporter$317 = () => import("./conserto-ar-condicionado-sao-jose-dos-pinhais-CuKVXaio.mjs");
var Route$336 = createFileRoute("/conserto-ar-condicionado-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$317, "component") });
var $$splitComponentImporter$316 = () => import("./conserto-caixa-de-som-Dj5AvHwl.mjs");
var Route$335 = createFileRoute("/conserto-caixa-de-som")({ component: lazyRouteComponent($$splitComponentImporter$316, "component") });
var $$splitComponentImporter$315 = () => import("./conserto-console-CeCucgiY.mjs");
var Route$334 = createFileRoute("/conserto-console")({ component: lazyRouteComponent($$splitComponentImporter$315, "component") });
var $$splitComponentImporter$314 = () => import("./conserto-display-tv-B9P_L8FY.mjs");
var Route$333 = createFileRoute("/conserto-display-tv")({ component: lazyRouteComponent($$splitComponentImporter$314, "component") });
var $$splitComponentImporter$313 = () => import("./conserto-ferramentas-sdJbPAtr.mjs");
var Route$332 = createFileRoute("/conserto-ferramentas")({ component: lazyRouteComponent($$splitComponentImporter$313, "component") });
var $$splitComponentImporter$312 = () => import("./conserto-fogao-CjRo5SU-.mjs");
var Route$331 = createFileRoute("/conserto-fogao")({ component: lazyRouteComponent($$splitComponentImporter$312, "component") });
var $$splitComponentImporter$311 = () => import("./conserto-fonte-scooter-Dz7b6_rk.mjs");
var Route$330 = createFileRoute("/conserto-fonte-scooter")({ component: lazyRouteComponent($$splitComponentImporter$311, "component") });
var $$splitComponentImporter$310 = () => import("./conserto-geladeira-DdUtEXv4.mjs");
var Route$329 = createFileRoute("/conserto-geladeira")({ component: lazyRouteComponent($$splitComponentImporter$310, "component") });
var $$splitComponentImporter$309 = () => import("./conserto-geladeira-colombo-C34JxWod.mjs");
var Route$328 = createFileRoute("/conserto-geladeira-colombo")({ component: lazyRouteComponent($$splitComponentImporter$309, "component") });
var $$splitComponentImporter$308 = () => import("./conserto-geladeira-curitiba-sL-oYwbx.mjs");
var Route$327 = createFileRoute("/conserto-geladeira-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$308, "component") });
var $$splitComponentImporter$307 = () => import("./conserto-geladeira-pinhais-DKW5XH7J.mjs");
var Route$326 = createFileRoute("/conserto-geladeira-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$307, "component") });
var $$splitComponentImporter$306 = () => import("./conserto-geladeira-sao-jose-dos-pinhais-C50mAdXu.mjs");
var Route$325 = createFileRoute("/conserto-geladeira-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$306, "component") });
var $$splitComponentImporter$305 = () => import("./conserto-maquina-de-lavar-BRTBSZl6.mjs");
var Route$324 = createFileRoute("/conserto-maquina-de-lavar")({ component: lazyRouteComponent($$splitComponentImporter$305, "component") });
var $$splitComponentImporter$304 = () => import("./conserto-maquina-de-lavar-colombo-C-QE6zMT.mjs");
var Route$323 = createFileRoute("/conserto-maquina-de-lavar-colombo")({ component: lazyRouteComponent($$splitComponentImporter$304, "component") });
var $$splitComponentImporter$303 = () => import("./conserto-maquina-de-lavar-curitiba-BjQcoqe_.mjs");
var Route$322 = createFileRoute("/conserto-maquina-de-lavar-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$303, "component") });
var $$splitComponentImporter$302 = () => import("./conserto-maquina-de-lavar-pinhais-itMwc6CP.mjs");
var Route$321 = createFileRoute("/conserto-maquina-de-lavar-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$302, "component") });
var $$splitComponentImporter$301 = () => import("./conserto-maquina-de-lavar-sao-jose-dos-pinhais-FhGiWcQm.mjs");
var Route$320 = createFileRoute("/conserto-maquina-de-lavar-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$301, "component") });
var $$splitComponentImporter$300 = () => import("./conserto-micro-ondas-CJK197S_.mjs");
var Route$319 = createFileRoute("/conserto-micro-ondas")({ component: lazyRouteComponent($$splitComponentImporter$300, "component") });
var $$splitComponentImporter$299 = () => import("./conserto-micro-system-C8xdoMXO.mjs");
var Route$318 = createFileRoute("/conserto-micro-system")({ component: lazyRouteComponent($$splitComponentImporter$299, "component") });
var Route$317 = createFileRoute("/conserto-monitor")({ beforeLoad: () => {
	throw redirect({
		href: "/servicos/conserto-monitor",
		statusCode: 301
	});
} });
var Route$316 = createFileRoute("/conserto-placa")({ beforeLoad: () => {
	throw redirect({
		href: "/reparo-placa-de-video",
		statusCode: 301
	});
} });
var Route$315 = createFileRoute("/conserto-placa-eletronica")({ beforeLoad: () => {
	throw redirect({
		href: "/reparo-placa-de-video",
		statusCode: 301
	});
} });
var $$splitComponentImporter$298 = () => import("./conserto-radio-CBm2BfwN.mjs");
var Route$314 = createFileRoute("/conserto-radio")({ component: lazyRouteComponent($$splitComponentImporter$298, "component") });
var $$splitComponentImporter$297 = () => import("./conserto-som-audio-DP_g_CVu.mjs");
var Route$313 = createFileRoute("/conserto-som-audio")({ component: lazyRouteComponent($$splitComponentImporter$297, "component") });
var $$splitComponentImporter$296 = () => import("./conserto-tela-tv-B0mIuaz4.mjs");
var Route$312 = createFileRoute("/conserto-tela-tv")({ component: lazyRouteComponent($$splitComponentImporter$296, "component") });
var $$splitComponentImporter$295 = () => import("./conserto-tv-yuQ0lBH2.mjs");
var Route$311 = createFileRoute("/conserto-tv")({ component: lazyRouteComponent($$splitComponentImporter$295, "component") });
var $$splitComponentImporter$294 = () => import("./conserto-tv-colombo-3i5mlXWw.mjs");
var Route$310 = createFileRoute("/conserto-tv-colombo")({ component: lazyRouteComponent($$splitComponentImporter$294, "component") });
var $$splitComponentImporter$293 = () => import("./conserto-tv-curitiba-DvDRPHrm.mjs");
var Route$309 = createFileRoute("/conserto-tv-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$293, "component") });
var $$splitComponentImporter$292 = () => import("./conserto-tv-pinhais-DICGD5YN.mjs");
var Route$308 = createFileRoute("/conserto-tv-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$292, "component") });
var $$splitComponentImporter$291 = () => import("./conserto-tv-roku-DJejSVxV.mjs");
var Route$307 = createFileRoute("/conserto-tv-roku")({ component: lazyRouteComponent($$splitComponentImporter$291, "component") });
var $$splitComponentImporter$290 = () => import("./conserto-tv-sao-jose-dos-pinhais-CyO1oVPn.mjs");
var Route$306 = createFileRoute("/conserto-tv-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$290, "component") });
var $$splitComponentImporter$289 = () => import("./conserto-tv-smart-colombo-Bq-LKUFs.mjs");
var Route$305 = createFileRoute("/conserto-tv-smart-colombo")({ component: lazyRouteComponent($$splitComponentImporter$289, "component") });
var $$splitComponentImporter$288 = () => import("./conserto-tv-smart-curitiba-2z5rPSLT.mjs");
var Route$304 = createFileRoute("/conserto-tv-smart-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$288, "component") });
var $$splitComponentImporter$287 = () => import("./conserto-tv-smart-pinhais-DjH0DhaT.mjs");
var Route$303 = createFileRoute("/conserto-tv-smart-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$287, "component") });
var $$splitComponentImporter$286 = () => import("./conserto-tv-smart-sao-jose-dos-pinhais-C-oCaSDO.mjs");
var Route$302 = createFileRoute("/conserto-tv-smart-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$286, "component") });
var $$splitComponentImporter$285 = () => import("./conserto-tv-tcl-BgnpLmiG.mjs");
var Route$301 = createFileRoute("/conserto-tv-tcl")({ component: lazyRouteComponent($$splitComponentImporter$285, "component") });
var $$splitComponentImporter$284 = () => import("./conserto-tv-tcl-roku-CyiHTBZN.mjs");
var Route$300 = createFileRoute("/conserto-tv-tcl-roku")({ component: lazyRouteComponent($$splitComponentImporter$284, "component") });
var $$splitComponentImporter$283 = () => import("./conserto-video-game--Q_tXvjZ.mjs");
var Route$299 = createFileRoute("/conserto-video-game")({ component: lazyRouteComponent($$splitComponentImporter$283, "component") });
var $$splitComponentImporter$282 = () => import("./conserto-videogame-DjcX8f7v.mjs");
var Route$298 = createFileRoute("/conserto-videogame")({ component: lazyRouteComponent($$splitComponentImporter$282, "component") });
var $$splitComponentImporter$281 = () => import("./construcao-RRapA0RP.mjs");
var Route$297 = createFileRoute("/construcao")({ component: lazyRouteComponent($$splitComponentImporter$281, "component") });
var $$splitComponentImporter$280 = () => import("./contato-CULMc3-8.mjs");
var Route$296 = createFileRoute("/contato")({ component: lazyRouteComponent($$splitComponentImporter$280, "component") });
var $$splitComponentImporter$279 = () => import("./curitiba-DJMsoigR.mjs");
var Route$295 = createFileRoute("/curitiba")({ component: lazyRouteComponent($$splitComponentImporter$279, "component") });
var $$splitComponentImporter$278 = () => import("./depoimentos-CUugarC2.mjs");
var Route$294 = createFileRoute("/depoimentos")({ component: lazyRouteComponent($$splitComponentImporter$278, "component") });
var $$splitComponentImporter$277 = () => import("./diretorio-de-localidades-CEFbmqHq.mjs");
var Route$293 = createFileRoute("/diretorio-de-localidades")({ component: lazyRouteComponent($$splitComponentImporter$277, "component") });
var $$splitComponentImporter$276 = () => import("./drywall-C_dctL9z.mjs");
var Route$292 = createFileRoute("/drywall")({ component: lazyRouteComponent($$splitComponentImporter$276, "component") });
var $$splitComponentImporter$275 = () => import("./eletrica-CHk55hd0.mjs");
var Route$291 = createFileRoute("/eletrica")({ component: lazyRouteComponent($$splitComponentImporter$275, "component") });
var Route$290 = createFileRoute("/eletrica-curitiba")({ beforeLoad: () => {
	throw redirect({
		href: "/eletricista-curitiba",
		statusCode: 301
	});
} });
var $$splitComponentImporter$274 = () => import("./eletricista-araucaria-DAMc85dr.mjs");
var Route$289 = createFileRoute("/eletricista-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$274, "component") });
var $$splitComponentImporter$273 = () => import("./eletricista-campo-largo-CRVb4hp_.mjs");
var Route$288 = createFileRoute("/eletricista-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$273, "component") });
var $$splitComponentImporter$272 = () => import("./eletricista-colombo-BkUT_Phu.mjs");
var Route$287 = createFileRoute("/eletricista-colombo")({ component: lazyRouteComponent($$splitComponentImporter$272, "component") });
var $$splitComponentImporter$271 = () => import("./eletricista-curitiba-szCigK42.mjs");
var Route$286 = createFileRoute("/eletricista-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$271, "component") });
var $$splitComponentImporter$270 = () => import("./eletricista-pinhais-JwccCM4x.mjs");
var Route$285 = createFileRoute("/eletricista-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$270, "component") });
var $$splitComponentImporter$269 = () => import("./eletricista-sao-jose-dos-pinhais-nv3P0FBy.mjs");
var Route$284 = createFileRoute("/eletricista-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$269, "component") });
var $$splitComponentImporter$268 = () => import("./eletronicos-dcF596a5.mjs");
var Route$283 = createFileRoute("/eletronicos")({ component: lazyRouteComponent($$splitComponentImporter$268, "component") });
var $$splitComponentImporter$267 = () => import("./encanador-araucaria-B353Lu8d.mjs");
var Route$282 = createFileRoute("/encanador-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$267, "component") });
var $$splitComponentImporter$266 = () => import("./encanador-campo-largo-DuPXWIV5.mjs");
var Route$281 = createFileRoute("/encanador-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$266, "component") });
var $$splitComponentImporter$265 = () => import("./encanador-colombo-CxK78HZm.mjs");
var Route$280 = createFileRoute("/encanador-colombo")({ component: lazyRouteComponent($$splitComponentImporter$265, "component") });
var $$splitComponentImporter$264 = () => import("./encanador-curitiba-B2AE5E5W.mjs");
var Route$279 = createFileRoute("/encanador-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$264, "component") });
var $$splitComponentImporter$263 = () => import("./encanador-pinhais-iV2qxpSh.mjs");
var Route$278 = createFileRoute("/encanador-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$263, "component") });
var $$splitComponentImporter$262 = () => import("./encanador-sao-jose-dos-pinhais-BmS_Cd_-.mjs");
var Route$277 = createFileRoute("/encanador-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$262, "component") });
var $$splitComponentImporter$261 = () => import("./excluir-meus-dados-BSRk9nsL.mjs");
var Route$276 = createFileRoute("/excluir-meus-dados")({ component: lazyRouteComponent($$splitComponentImporter$261, "component") });
var Route$275 = createFileRoute("/exclusao-de-dados")({ beforeLoad: () => {
	throw redirect({
		href: "/excluir-meus-dados",
		statusCode: 301
	});
} });
var $$splitComponentImporter$260 = () => import("./facilities-Ie5LDrSg.mjs");
var Route$274 = createFileRoute("/facilities")({ component: lazyRouteComponent($$splitComponentImporter$260, "component") });
var $$splitComponentImporter$259 = () => import("./faq-assistencia-tecnica-C3oH1AkZ.mjs");
var Route$273 = createFileRoute("/faq-assistencia-tecnica")({ component: lazyRouteComponent($$splitComponentImporter$259, "component") });
var $$splitComponentImporter$258 = () => import("./faq-cftv-DghhH7us.mjs");
var Route$272 = createFileRoute("/faq-cftv")({ component: lazyRouteComponent($$splitComponentImporter$258, "component") });
var $$splitComponentImporter$257 = () => import("./faq-eletrica-Cxp9Q7n4.mjs");
var Route$271 = createFileRoute("/faq-eletrica")({ component: lazyRouteComponent($$splitComponentImporter$257, "component") });
var $$splitComponentImporter$256 = () => import("./faq-hidraulica-CmwuEvEX.mjs");
var Route$270 = createFileRoute("/faq-hidraulica")({ component: lazyRouteComponent($$splitComponentImporter$256, "component") });
var $$splitComponentImporter$255 = () => import("./faq-informatica-CYKEWlm_.mjs");
var Route$269 = createFileRoute("/faq-informatica")({ component: lazyRouteComponent($$splitComponentImporter$255, "component") });
var $$splitComponentImporter$254 = () => import("./faq-marido-de-aluguel-DPSiRH5u.mjs");
var Route$268 = createFileRoute("/faq-marido-de-aluguel")({ component: lazyRouteComponent($$splitComponentImporter$254, "component") });
var $$splitComponentImporter$253 = () => import("./faq-montagem-moveis-CGCZjy3y.mjs");
var Route$267 = createFileRoute("/faq-montagem-moveis")({ component: lazyRouteComponent($$splitComponentImporter$253, "component") });
var $$splitComponentImporter$252 = () => import("./faq-pintura-CeO_BUmV.mjs");
var Route$266 = createFileRoute("/faq-pintura")({ component: lazyRouteComponent($$splitComponentImporter$252, "component") });
var $$splitComponentImporter$251 = () => import("./fechaduras-C0sf7qai.mjs");
var Route$265 = createFileRoute("/fechaduras")({ component: lazyRouteComponent($$splitComponentImporter$251, "component") });
var $$splitComponentImporter$250 = () => import("./formatacao-computador-DTTxV6fv.mjs");
var Route$264 = createFileRoute("/formatacao-computador")({ component: lazyRouteComponent($$splitComponentImporter$250, "component") });
var $$splitComponentImporter$249 = () => import("./garantias-CfQOuU6X.mjs");
var Route$263 = createFileRoute("/garantias")({ component: lazyRouteComponent($$splitComponentImporter$249, "component") });
var $$splitComponentImporter$248 = () => import("./guia-tecnico-informatica-Uo2PE3Fu.mjs");
var Route$262 = createFileRoute("/guia-tecnico-informatica")({ component: lazyRouteComponent($$splitComponentImporter$248, "component") });
var $$splitComponentImporter$247 = () => import("./guincho-DflOsHux.mjs");
var Route$261 = createFileRoute("/guincho")({ component: lazyRouteComponent($$splitComponentImporter$247, "component") });
var $$splitComponentImporter$246 = () => import("./hidraulica-Dk2Nb8xp.mjs");
var Route$260 = createFileRoute("/hidraulica")({ component: lazyRouteComponent($$splitComponentImporter$246, "component") });
var Route$259 = createFileRoute("/hidraulica-curitiba")({ beforeLoad: () => {
	throw redirect({
		href: "/encanador-curitiba",
		statusCode: 301
	});
} });
var $$splitComponentImporter$245 = () => import("./hub-prestadores-B1RhQhrG.mjs");
var Route$258 = createFileRoute("/hub-prestadores")({ component: lazyRouteComponent($$splitComponentImporter$245, "component") });
var $$splitComponentImporter$244 = () => import("./informatica-DnU0NIGJ.mjs");
var Route$257 = createFileRoute("/informatica")({ component: lazyRouteComponent($$splitComponentImporter$244, "component") });
var $$splitComponentImporter$243 = () => import("./informatica-araucaria-ClV8yqnv.mjs");
var Route$256 = createFileRoute("/informatica-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$243, "component") });
var $$splitComponentImporter$242 = () => import("./informatica-campo-largo-Bat1VDZ4.mjs");
var Route$255 = createFileRoute("/informatica-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$242, "component") });
var $$splitComponentImporter$241 = () => import("./informatica-colombo-qnSHPlR7.mjs");
var Route$254 = createFileRoute("/informatica-colombo")({ component: lazyRouteComponent($$splitComponentImporter$241, "component") });
var $$splitComponentImporter$240 = () => import("./informatica-curitiba-B-hDwn9W.mjs");
var Route$253 = createFileRoute("/informatica-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$240, "component") });
var $$splitComponentImporter$239 = () => import("./informatica-pinhais-dY1PVdr1.mjs");
var Route$252 = createFileRoute("/informatica-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$239, "component") });
var $$splitComponentImporter$238 = () => import("./informatica-sao-jose-dos-pinhais-bWqxeNQB.mjs");
var Route$251 = createFileRoute("/informatica-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$238, "component") });
var $$splitComponentImporter$237 = () => import("./instalacao-wifi-curitiba-D3bwN6yG.mjs");
var Route$250 = createFileRoute("/instalacao-wifi-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$237, "component") });
var $$splitComponentImporter$236 = () => import("./interfones-CZMWXGcW.mjs");
var Route$249 = createFileRoute("/interfones")({ component: lazyRouteComponent($$splitComponentImporter$236, "component") });
var $$splitComponentImporter$235 = () => import("./interfonia-DaaldGgR.mjs");
var Route$248 = createFileRoute("/interfonia")({ component: lazyRouteComponent($$splitComponentImporter$235, "component") });
var $$splitComponentImporter$234 = () => import("./interfonia-__citySlug_-DdreJJmh.mjs");
var Route$247 = createFileRoute("/interfonia-{$citySlug}")({ component: lazyRouteComponent($$splitComponentImporter$234, "component") });
var Route$246 = createFileRoute("/lgpd")({ beforeLoad: () => {
	throw redirect({
		href: "/politica-de-privacidade",
		statusCode: 301
	});
} });
var $$splitComponentImporter$233 = () => import("./limpeza-virus-CYtj8Pcn.mjs");
var Route$245 = createFileRoute("/limpeza-virus")({ component: lazyRouteComponent($$splitComponentImporter$233, "component") });
var $$splitComponentImporter$232 = () => import("./locais-BqRbJVFs.mjs");
var Route$244 = createFileRoute("/locais")({ component: lazyRouteComponent($$splitComponentImporter$232, "component") });
var $$splitComponentImporter$231 = () => import("./manutencao-notebook-CaCBxylt.mjs");
var Route$243 = createFileRoute("/manutencao-notebook")({ component: lazyRouteComponent($$splitComponentImporter$231, "component") });
var $$splitComponentImporter$230 = () => import("./mapa-do-site-D0xA01Wx.mjs");
var Route$242 = createFileRoute("/mapa-do-site")({ component: lazyRouteComponent($$splitComponentImporter$230, "component") });
var $$splitComponentImporter$229 = () => import("./marido-de-aluguel-BFdgB8qR.mjs");
var Route$241 = createFileRoute("/marido-de-aluguel")({ component: lazyRouteComponent($$splitComponentImporter$229, "component") });
var $$splitComponentImporter$228 = () => import("./marido-de-aluguel-araucaria-CGespqBV.mjs");
var Route$240 = createFileRoute("/marido-de-aluguel-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$228, "component") });
var $$splitComponentImporter$227 = () => import("./marido-de-aluguel-campo-largo-DhOtGvwG.mjs");
var Route$239 = createFileRoute("/marido-de-aluguel-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$227, "component") });
var $$splitComponentImporter$226 = () => import("./marido-de-aluguel-colombo-BaDNjm8o.mjs");
var Route$238 = createFileRoute("/marido-de-aluguel-colombo")({ component: lazyRouteComponent($$splitComponentImporter$226, "component") });
var $$splitComponentImporter$225 = () => import("./marido-de-aluguel-curitiba-Q9gYhoX3.mjs");
var Route$237 = createFileRoute("/marido-de-aluguel-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$225, "component") });
var $$splitComponentImporter$224 = () => import("./marido-de-aluguel-pinhais-BAL5X86a.mjs");
var Route$236 = createFileRoute("/marido-de-aluguel-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$224, "component") });
var $$splitComponentImporter$223 = () => import("./marido-de-aluguel-sao-jose-dos-pinhais-Dgu9Bc6U.mjs");
var Route$235 = createFileRoute("/marido-de-aluguel-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$223, "component") });
var $$splitComponentImporter$222 = () => import("./meu-cadastro-prestador-Bb2Gf9Jo.mjs");
var Route$234 = createFileRoute("/meu-cadastro-prestador")({ component: lazyRouteComponent($$splitComponentImporter$222, "component") });
var $$splitComponentImporter$221 = () => import("./modelos-whatsapp-5jLnQWpw.mjs");
var Route$233 = createFileRoute("/modelos-whatsapp")({ component: lazyRouteComponent($$splitComponentImporter$221, "component") });
var $$splitComponentImporter$220 = () => import("./montagem-moveis-Cm-ISSaA.mjs");
var Route$232 = createFileRoute("/montagem-moveis")({ component: lazyRouteComponent($$splitComponentImporter$220, "component") });
var $$splitComponentImporter$219 = () => import("./montagem-moveis-afonso-pena-sao-jose-sL4pb9fe.mjs");
var Route$231 = createFileRoute("/montagem-moveis-afonso-pena-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$219, "component") });
var $$splitComponentImporter$218 = () => import("./montagem-moveis-agua-verde-curitiba-DwsjdzlM.mjs");
var Route$230 = createFileRoute("/montagem-moveis-agua-verde-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$218, "component") });
var $$splitComponentImporter$217 = () => import("./montagem-moveis-alto-maracana-colombo-DoSvDuCe.mjs");
var Route$229 = createFileRoute("/montagem-moveis-alto-maracana-colombo")({ component: lazyRouteComponent($$splitComponentImporter$217, "component") });
var $$splitComponentImporter$216 = () => import("./montagem-moveis-araucaria-DHand4Uf.mjs");
var Route$228 = createFileRoute("/montagem-moveis-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$216, "component") });
var $$splitComponentImporter$215 = () => import("./montagem-moveis-aristocrata-sao-jose-CzPsgmeu.mjs");
var Route$227 = createFileRoute("/montagem-moveis-aristocrata-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$215, "component") });
var $$splitComponentImporter$214 = () => import("./montagem-moveis-atuba-colombo-j0Ve2ixA.mjs");
var Route$226 = createFileRoute("/montagem-moveis-atuba-colombo")({ component: lazyRouteComponent($$splitComponentImporter$214, "component") });
var $$splitComponentImporter$213 = () => import("./montagem-moveis-bacacheri-curitiba-BWVEB7Z5.mjs");
var Route$225 = createFileRoute("/montagem-moveis-bacacheri-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$213, "component") });
var $$splitComponentImporter$212 = () => import("./montagem-moveis-batel-curitiba-k1QmGYK5.mjs");
var Route$224 = createFileRoute("/montagem-moveis-batel-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$212, "component") });
var $$splitComponentImporter$211 = () => import("./montagem-moveis-bigorrilho-curitiba-C6_7Ko59.mjs");
var Route$223 = createFileRoute("/montagem-moveis-bigorrilho-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$211, "component") });
var $$splitComponentImporter$210 = () => import("./montagem-moveis-boa-vista-curitiba-AbAys53G.mjs");
var Route$222 = createFileRoute("/montagem-moveis-boa-vista-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$210, "component") });
var $$splitComponentImporter$209 = () => import("./montagem-moveis-boqueirao-curitiba-CsWf68h4.mjs");
var Route$221 = createFileRoute("/montagem-moveis-boqueirao-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$209, "component") });
var $$splitComponentImporter$208 = () => import("./montagem-moveis-boqueirao-sao-jose-C6ulXmw0.mjs");
var Route$220 = createFileRoute("/montagem-moveis-boqueirao-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$208, "component") });
var $$splitComponentImporter$207 = () => import("./montagem-moveis-cabral-curitiba-Dbp9OIww.mjs");
var Route$219 = createFileRoute("/montagem-moveis-cabral-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$207, "component") });
var $$splitComponentImporter$206 = () => import("./montagem-moveis-cachoeira-araucaria-D5pL4zXV.mjs");
var Route$218 = createFileRoute("/montagem-moveis-cachoeira-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$206, "component") });
var $$splitComponentImporter$205 = () => import("./montagem-moveis-cajuru-curitiba-9QuW014I.mjs");
var Route$217 = createFileRoute("/montagem-moveis-cajuru-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$205, "component") });
var $$splitComponentImporter$204 = () => import("./montagem-moveis-campo-largo-DTZ04oeF.mjs");
var Route$216 = createFileRoute("/montagem-moveis-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$204, "component") });
var $$splitComponentImporter$203 = () => import("./montagem-moveis-capao-raso-curitiba-c5gp-mNG.mjs");
var Route$215 = createFileRoute("/montagem-moveis-capao-raso-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$203, "component") });
var $$splitComponentImporter$202 = () => import("./montagem-moveis-centro-araucaria-BUrmP4e5.mjs");
var Route$214 = createFileRoute("/montagem-moveis-centro-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$202, "component") });
var $$splitComponentImporter$201 = () => import("./montagem-moveis-centro-campo-largo-cPDrfi1Q.mjs");
var Route$213 = createFileRoute("/montagem-moveis-centro-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$201, "component") });
var $$splitComponentImporter$200 = () => import("./montagem-moveis-centro-colombo-CNcXLFwP.mjs");
var Route$212 = createFileRoute("/montagem-moveis-centro-colombo")({ component: lazyRouteComponent($$splitComponentImporter$200, "component") });
var $$splitComponentImporter$199 = () => import("./montagem-moveis-centro-curitiba-CenshMDK.mjs");
var Route$211 = createFileRoute("/montagem-moveis-centro-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$199, "component") });
var $$splitComponentImporter$198 = () => import("./montagem-moveis-centro-pinhais-B6PJbQ_D.mjs");
var Route$210 = createFileRoute("/montagem-moveis-centro-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$198, "component") });
var $$splitComponentImporter$197 = () => import("./montagem-moveis-centro-sao-jose-dos-pinhais-zm4T9UwC.mjs");
var Route$209 = createFileRoute("/montagem-moveis-centro-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$197, "component") });
var $$splitComponentImporter$196 = () => import("./montagem-moveis-chapada-araucaria-D6dvInm6.mjs");
var Route$208 = createFileRoute("/montagem-moveis-chapada-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$196, "component") });
var $$splitComponentImporter$195 = () => import("./montagem-moveis-cic-curitiba-Da48D4D9.mjs");
var Route$207 = createFileRoute("/montagem-moveis-cic-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$195, "component") });
var $$splitComponentImporter$194 = () => import("./montagem-moveis-cidade-jardim-sao-jose-C3L7gOOS.mjs");
var Route$206 = createFileRoute("/montagem-moveis-cidade-jardim-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$194, "component") });
var $$splitComponentImporter$193 = () => import("./montagem-moveis-colombo-CO5RgYRV.mjs");
var Route$205 = createFileRoute("/montagem-moveis-colombo")({ component: lazyRouteComponent($$splitComponentImporter$193, "component") });
var $$splitComponentImporter$192 = () => import("./montagem-moveis-colonia-rio-grande-sao-jose-Bq_cmutm.mjs");
var Route$204 = createFileRoute("/montagem-moveis-colonia-rio-grande-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$192, "component") });
var $$splitComponentImporter$191 = () => import("./montagem-moveis-costeira-araucaria-B5I4GULl.mjs");
var Route$203 = createFileRoute("/montagem-moveis-costeira-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$191, "component") });
var $$splitComponentImporter$190 = () => import("./montagem-moveis-cristo-rei-curitiba-Ca5d4zaG.mjs");
var Route$202 = createFileRoute("/montagem-moveis-cristo-rei-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$190, "component") });
var $$splitComponentImporter$189 = () => import("./montagem-moveis-cruzeiro-sao-jose-CCLiGtFj.mjs");
var Route$201 = createFileRoute("/montagem-moveis-cruzeiro-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$189, "component") });
var $$splitComponentImporter$188 = () => import("./montagem-moveis-curitiba-B0lIn1fC.mjs");
var Route$200 = createFileRoute("/montagem-moveis-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$188, "component") });
var $$splitComponentImporter$187 = () => import("./montagem-moveis-emiliano-perneta-pinhais-Bx_OXhQv.mjs");
var Route$199 = createFileRoute("/montagem-moveis-emiliano-perneta-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$187, "component") });
var $$splitComponentImporter$186 = () => import("./montagem-moveis-estancia-pinhais-BlNV39oa.mjs");
var Route$198 = createFileRoute("/montagem-moveis-estancia-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$186, "component") });
var $$splitComponentImporter$185 = () => import("./montagem-moveis-ferraria-campo-largo-DCQJzbDa.mjs");
var Route$197 = createFileRoute("/montagem-moveis-ferraria-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$185, "component") });
var $$splitComponentImporter$184 = () => import("./montagem-moveis-guaraituba-colombo-BJqrd3Wx.mjs");
var Route$196 = createFileRoute("/montagem-moveis-guaraituba-colombo")({ component: lazyRouteComponent($$splitComponentImporter$184, "component") });
var $$splitComponentImporter$183 = () => import("./montagem-moveis-guatupe-sao-jose-CEguWXIw.mjs");
var Route$195 = createFileRoute("/montagem-moveis-guatupe-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$183, "component") });
var $$splitComponentImporter$182 = () => import("./montagem-moveis-iguacu-araucaria-BSXLfL3B.mjs");
var Route$194 = createFileRoute("/montagem-moveis-iguacu-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$182, "component") });
var $$splitComponentImporter$181 = () => import("./montagem-moveis-ipe-sao-jose-B-WUFiw4.mjs");
var Route$193 = createFileRoute("/montagem-moveis-ipe-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$181, "component") });
var $$splitComponentImporter$180 = () => import("./montagem-moveis-jardim-bom-pastor-campo-largo-DfH6twPo.mjs");
var Route$192 = createFileRoute("/montagem-moveis-jardim-bom-pastor-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$180, "component") });
var $$splitComponentImporter$179 = () => import("./montagem-moveis-jardim-botanico-curitiba-CWj9uOOs.mjs");
var Route$191 = createFileRoute("/montagem-moveis-jardim-botanico-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$179, "component") });
var $$splitComponentImporter$178 = () => import("./montagem-moveis-juveve-curitiba-nvtQ41M2.mjs");
var Route$190 = createFileRoute("/montagem-moveis-juveve-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$178, "component") });
var $$splitComponentImporter$177 = () => import("./montagem-moveis-maracana-colombo-xwEnMbXz.mjs");
var Route$189 = createFileRoute("/montagem-moveis-maracana-colombo")({ component: lazyRouteComponent($$splitComponentImporter$177, "component") });
var $$splitComponentImporter$176 = () => import("./montagem-moveis-maria-antonieta-pinhais-DgShOPJe.mjs");
var Route$188 = createFileRoute("/montagem-moveis-maria-antonieta-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$176, "component") });
var $$splitComponentImporter$175 = () => import("./montagem-moveis-merces-curitiba-C-ThmF46.mjs");
var Route$187 = createFileRoute("/montagem-moveis-merces-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$175, "component") });
var $$splitComponentImporter$174 = () => import("./montagem-moveis-novo-mundo-curitiba-C2ijpazP.mjs");
var Route$186 = createFileRoute("/montagem-moveis-novo-mundo-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$174, "component") });
var $$splitComponentImporter$173 = () => import("./montagem-moveis-osasco-colombo-DshsIzWk.mjs");
var Route$185 = createFileRoute("/montagem-moveis-osasco-colombo")({ component: lazyRouteComponent($$splitComponentImporter$173, "component") });
var $$splitComponentImporter$172 = () => import("./montagem-moveis-palmital-colombo-Ukx4q1Dy.mjs");
var Route$184 = createFileRoute("/montagem-moveis-palmital-colombo")({ component: lazyRouteComponent($$splitComponentImporter$172, "component") });
var $$splitComponentImporter$171 = () => import("./montagem-moveis-pedro-moro-sao-jose-xVOEzcow.mjs");
var Route$183 = createFileRoute("/montagem-moveis-pedro-moro-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$171, "component") });
var $$splitComponentImporter$170 = () => import("./montagem-moveis-pinhais-QLP2IgiA.mjs");
var Route$182 = createFileRoute("/montagem-moveis-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$170, "component") });
var $$splitComponentImporter$169 = () => import("./montagem-moveis-pinheirinho-curitiba-D8X7iQIK.mjs");
var Route$181 = createFileRoute("/montagem-moveis-pinheirinho-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$169, "component") });
var $$splitComponentImporter$168 = () => import("./montagem-moveis-portao-curitiba-DQ0PXcCY.mjs");
var Route$180 = createFileRoute("/montagem-moveis-portao-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$168, "component") });
var $$splitComponentImporter$167 = () => import("./montagem-moveis-roca-grande-colombo-CPY70pzj.mjs");
var Route$179 = createFileRoute("/montagem-moveis-roca-grande-colombo")({ component: lazyRouteComponent($$splitComponentImporter$167, "component") });
var $$splitComponentImporter$166 = () => import("./montagem-moveis-rondinha-campo-largo-BZkDcbBM.mjs");
var Route$178 = createFileRoute("/montagem-moveis-rondinha-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$166, "component") });
var $$splitComponentImporter$165 = () => import("./montagem-moveis-santa-felicidade-curitiba-IduNBQ1u.mjs");
var Route$177 = createFileRoute("/montagem-moveis-santa-felicidade-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$165, "component") });
var $$splitComponentImporter$164 = () => import("./montagem-moveis-sao-jose-dos-pinhais-DcG_jFqS.mjs");
var Route$176 = createFileRoute("/montagem-moveis-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$164, "component") });
var $$splitComponentImporter$163 = () => import("./montagem-moveis-sao-silvestre-campo-largo-D7fPBZt6.mjs");
var Route$175 = createFileRoute("/montagem-moveis-sao-silvestre-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$163, "component") });
var $$splitComponentImporter$162 = () => import("./montagem-moveis-sitio-cercado-curitiba-CikzOG95.mjs");
var Route$174 = createFileRoute("/montagem-moveis-sitio-cercado-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$162, "component") });
var $$splitComponentImporter$161 = () => import("./montagem-moveis-tatuquara-curitiba-VXalqWLv.mjs");
var Route$173 = createFileRoute("/montagem-moveis-tatuquara-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$161, "component") });
var $$splitComponentImporter$160 = () => import("./montagem-moveis-thomaz-coelho-araucaria-DpsfRmbk.mjs");
var Route$172 = createFileRoute("/montagem-moveis-thomaz-coelho-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$160, "component") });
var $$splitComponentImporter$159 = () => import("./montagem-moveis-uberaba-curitiba-BHP_BA2w.mjs");
var Route$171 = createFileRoute("/montagem-moveis-uberaba-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$159, "component") });
var $$splitComponentImporter$158 = () => import("./montagem-moveis-vargem-grande-pinhais-BbvideWg.mjs");
var Route$170 = createFileRoute("/montagem-moveis-vargem-grande-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$158, "component") });
var $$splitComponentImporter$157 = () => import("./montagem-moveis-vila-taruma-pinhais-BAy-KdB_.mjs");
var Route$169 = createFileRoute("/montagem-moveis-vila-taruma-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$157, "component") });
var $$splitComponentImporter$156 = () => import("./montagem-moveis-weissopolis-pinhais-Bs8kmr0L.mjs");
var Route$168 = createFileRoute("/montagem-moveis-weissopolis-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$156, "component") });
var $$splitComponentImporter$155 = () => import("./montagem-moveis-xaxim-curitiba-_cwPgD0j.mjs");
var Route$167 = createFileRoute("/montagem-moveis-xaxim-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$155, "component") });
var $$splitComponentImporter$154 = () => import("./orcamento-quiz-CobyROzA.mjs");
var Route$166 = createFileRoute("/orcamento-quiz")({ component: lazyRouteComponent($$splitComponentImporter$154, "component") });
var $$splitComponentImporter$153 = () => import("./ordem-de-servico-CFpndE3J.mjs");
var Route$165 = createFileRoute("/ordem-de-servico")({ component: lazyRouteComponent($$splitComponentImporter$153, "component") });
var $$splitComponentImporter$152 = () => import("./outra-cidade-By0okt65.mjs");
var Route$164 = createFileRoute("/outra-cidade")({ component: lazyRouteComponent($$splitComponentImporter$152, "component") });
var $$splitComponentImporter$151 = () => import("./pasta-termica-D6urHA92.mjs");
var Route$163 = createFileRoute("/pasta-termica")({ component: lazyRouteComponent($$splitComponentImporter$151, "component") });
var Route$162 = createFileRoute("/patrocinadores")({ beforeLoad: () => {
	throw redirect({
		href: "/publicidade",
		statusCode: 301
	});
} });
var $$splitComponentImporter$150 = () => import("./pinhais-1379-UT6.mjs");
var Route$161 = createFileRoute("/pinhais")({ component: lazyRouteComponent($$splitComponentImporter$150, "component") });
var $$splitComponentImporter$149 = () => import("./pintor-araucaria-BT2sH_6L.mjs");
var Route$160 = createFileRoute("/pintor-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$149, "component") });
var $$splitComponentImporter$148 = () => import("./pintor-campo-largo-BBAXAKTv.mjs");
var Route$159 = createFileRoute("/pintor-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$148, "component") });
var $$splitComponentImporter$147 = () => import("./pintor-colombo-CKqOuPiL.mjs");
var Route$158 = createFileRoute("/pintor-colombo")({ component: lazyRouteComponent($$splitComponentImporter$147, "component") });
var $$splitComponentImporter$146 = () => import("./pintor-curitiba-BjccIPMX.mjs");
var Route$157 = createFileRoute("/pintor-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$146, "component") });
var $$splitComponentImporter$145 = () => import("./pintor-pinhais-9p2aP-MY.mjs");
var Route$156 = createFileRoute("/pintor-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$145, "component") });
var $$splitComponentImporter$144 = () => import("./pintor-sao-jose-dos-pinhais-saONW75x.mjs");
var Route$155 = createFileRoute("/pintor-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$144, "component") });
var $$splitComponentImporter$143 = () => import("./pintura-BkcWlNgf.mjs");
var Route$154 = createFileRoute("/pintura")({ component: lazyRouteComponent($$splitComponentImporter$143, "component") });
var $$splitComponentImporter$142 = () => import("./piraquara-CA8WHAPO.mjs");
var Route$153 = createFileRoute("/piraquara")({ component: lazyRouteComponent($$splitComponentImporter$142, "component") });
var Route$152 = createFileRoute("/politica-de-cookies")({ beforeLoad: () => {
	throw redirect({
		href: "/politica-de-cookies-e-anuncios",
		statusCode: 301
	});
} });
var $$splitComponentImporter$141 = () => import("./politica-de-cookies-e-anuncios-BXrLBVj0.mjs");
var Route$151 = createFileRoute("/politica-de-cookies-e-anuncios")({ component: lazyRouteComponent($$splitComponentImporter$141, "component") });
var $$splitComponentImporter$140 = () => import("./politica-de-privacidade-bu5qgxnu.mjs");
var Route$150 = createFileRoute("/politica-de-privacidade")({ component: lazyRouteComponent($$splitComponentImporter$140, "component") });
var $$splitComponentImporter$139 = () => import("./politica-pecas-do-cliente-B3C6khrl.mjs");
var Route$149 = createFileRoute("/politica-pecas-do-cliente")({ component: lazyRouteComponent($$splitComponentImporter$139, "component") });
var $$splitComponentImporter$138 = () => import("./precos-EX73jIus.mjs");
var Route$148 = createFileRoute("/precos")({ component: lazyRouteComponent($$splitComponentImporter$138, "component") });
var $$splitComponentImporter$137 = () => import("./precos-e-politicas-s2I8yRMC.mjs");
var Route$147 = createFileRoute("/precos-e-politicas")({ component: lazyRouteComponent($$splitComponentImporter$137, "component") });
var Route$146 = createFileRoute("/privacidade")({ beforeLoad: () => {
	throw redirect({
		href: "/politica-de-privacidade",
		statusCode: 301
	});
} });
var $$splitComponentImporter$136 = () => import("./publicidade-BzL3zCLS.mjs");
var Route$145 = createFileRoute("/publicidade")({ component: lazyRouteComponent($$splitComponentImporter$136, "component") });
var $$splitComponentImporter$135 = () => import("./recuperacao-dados-BjhxqrQw.mjs");
var Route$144 = createFileRoute("/recuperacao-dados")({ component: lazyRouteComponent($$splitComponentImporter$135, "component") });
var $$splitComponentImporter$134 = () => import("./rede-wifi-CHK365Jf.mjs");
var Route$143 = createFileRoute("/rede-wifi")({ component: lazyRouteComponent($$splitComponentImporter$134, "component") });
var $$splitComponentImporter$133 = () => import("./reparo-iphone-araucaria-zaLzyHLX.mjs");
var Route$142 = createFileRoute("/reparo-iphone-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$133, "component") });
var $$splitComponentImporter$132 = () => import("./reparo-iphone-campo-largo-JX-HhFmD.mjs");
var Route$141 = createFileRoute("/reparo-iphone-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$132, "component") });
var $$splitComponentImporter$131 = () => import("./reparo-iphone-colombo-DKrecIK2.mjs");
var Route$140 = createFileRoute("/reparo-iphone-colombo")({ component: lazyRouteComponent($$splitComponentImporter$131, "component") });
var $$splitComponentImporter$130 = () => import("./reparo-iphone-curitiba-9r_hsDCB.mjs");
var Route$139 = createFileRoute("/reparo-iphone-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$130, "component") });
var $$splitComponentImporter$129 = () => import("./reparo-iphone-pinhais-B9_0kq_q.mjs");
var Route$138 = createFileRoute("/reparo-iphone-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$129, "component") });
var $$splitComponentImporter$128 = () => import("./reparo-iphone-sao-jose-dos-pinhais-Dhykmykp.mjs");
var Route$137 = createFileRoute("/reparo-iphone-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$128, "component") });
var $$splitComponentImporter$127 = () => import("./reparo-macbook-araucaria-DkQJ9G_a.mjs");
var Route$136 = createFileRoute("/reparo-macbook-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$127, "component") });
var $$splitComponentImporter$126 = () => import("./reparo-macbook-campo-largo-CdU2dBQF.mjs");
var Route$135 = createFileRoute("/reparo-macbook-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$126, "component") });
var $$splitComponentImporter$125 = () => import("./reparo-macbook-colombo-DgmzsjJu.mjs");
var Route$134 = createFileRoute("/reparo-macbook-colombo")({ component: lazyRouteComponent($$splitComponentImporter$125, "component") });
var $$splitComponentImporter$124 = () => import("./reparo-macbook-curitiba-BuicZqm3.mjs");
var Route$133 = createFileRoute("/reparo-macbook-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$124, "component") });
var $$splitComponentImporter$123 = () => import("./reparo-macbook-pinhais-BhikQJRo.mjs");
var Route$132 = createFileRoute("/reparo-macbook-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$123, "component") });
var $$splitComponentImporter$122 = () => import("./reparo-macbook-sao-jose-dos-pinhais-F44huITD.mjs");
var Route$131 = createFileRoute("/reparo-macbook-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$122, "component") });
var $$splitComponentImporter$121 = () => import("./reparo-placa-de-video-Bbtvhe-5.mjs");
var Route$130 = createFileRoute("/reparo-placa-de-video")({ component: lazyRouteComponent($$splitComponentImporter$121, "component") });
var $$splitComponentImporter$120 = () => import("./reparo-placa-de-video-araucaria-CpRaUohH.mjs");
var Route$129 = createFileRoute("/reparo-placa-de-video-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$120, "component") });
var $$splitComponentImporter$119 = () => import("./reparo-placa-de-video-campo-largo-CviVlj8R.mjs");
var Route$128 = createFileRoute("/reparo-placa-de-video-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$119, "component") });
var $$splitComponentImporter$118 = () => import("./reparo-placa-de-video-colombo-B408Dr-k.mjs");
var Route$127 = createFileRoute("/reparo-placa-de-video-colombo")({ component: lazyRouteComponent($$splitComponentImporter$118, "component") });
var $$splitComponentImporter$117 = () => import("./reparo-placa-de-video-curitiba-B7HoSr00.mjs");
var Route$126 = createFileRoute("/reparo-placa-de-video-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$117, "component") });
var $$splitComponentImporter$116 = () => import("./reparo-placa-de-video-pinhais-F-044237.mjs");
var Route$125 = createFileRoute("/reparo-placa-de-video-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$116, "component") });
var $$splitComponentImporter$115 = () => import("./reparo-placa-de-video-sao-jose-dos-pinhais-BEf5bO_B.mjs");
var Route$124 = createFileRoute("/reparo-placa-de-video-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$115, "component") });
var $$splitComponentImporter$114 = () => import("./sao-jose-dos-pinhais-DpYkMNa6.mjs");
var Route$123 = createFileRoute("/sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$114, "component") });
var $$splitComponentImporter$113 = () => import("./seguranca-dos-dados-D8hqWRDp.mjs");
var Route$122 = createFileRoute("/seguranca-dos-dados")({ component: lazyRouteComponent($$splitComponentImporter$113, "component") });
var $$splitComponentImporter$112 = () => import("./servicos-B43wn6d4.mjs");
var Route$121 = createFileRoute("/servicos")({ component: lazyRouteComponent($$splitComponentImporter$112, "component") });
var $$splitComponentImporter$111 = () => import("./sitemap-status-B7SPs9wi.mjs");
var Route$120 = createFileRoute("/sitemap-status")({ component: lazyRouteComponent($$splitComponentImporter$111, "component") });
var $$splitComponentImporter$110 = () => import("./sobre-DX_AO62Z.mjs");
var Route$119 = createFileRoute("/sobre")({ component: lazyRouteComponent($$splitComponentImporter$110, "component") });
var $$splitComponentImporter$109 = () => import("./sobre-assistencia-tecnica-D1FAnYmc.mjs");
var Route$118 = createFileRoute("/sobre-assistencia-tecnica")({ component: lazyRouteComponent($$splitComponentImporter$109, "component") });
var $$splitComponentImporter$108 = () => import("./sobre-cftv-Ba3t8h4K.mjs");
var Route$117 = createFileRoute("/sobre-cftv")({ component: lazyRouteComponent($$splitComponentImporter$108, "component") });
var $$splitComponentImporter$107 = () => import("./sobre-eletrica-Cg1Xov3a.mjs");
var Route$116 = createFileRoute("/sobre-eletrica")({ component: lazyRouteComponent($$splitComponentImporter$107, "component") });
var $$splitComponentImporter$106 = () => import("./sobre-hidraulica-DAPhYu_C.mjs");
var Route$115 = createFileRoute("/sobre-hidraulica")({ component: lazyRouteComponent($$splitComponentImporter$106, "component") });
var $$splitComponentImporter$105 = () => import("./sobre-informatica-hSpm2hho.mjs");
var Route$114 = createFileRoute("/sobre-informatica")({ component: lazyRouteComponent($$splitComponentImporter$105, "component") });
var $$splitComponentImporter$104 = () => import("./sobre-marido-de-aluguel-EQ2ZloL6.mjs");
var Route$113 = createFileRoute("/sobre-marido-de-aluguel")({ component: lazyRouteComponent($$splitComponentImporter$104, "component") });
var $$splitComponentImporter$103 = () => import("./sobre-pintura-Blnq_f-5.mjs");
var Route$112 = createFileRoute("/sobre-pintura")({ component: lazyRouteComponent($$splitComponentImporter$103, "component") });
var $$splitComponentImporter$102 = () => import("./social-debug-DGIarihh.mjs");
var Route$111 = createFileRoute("/social-debug")({ component: lazyRouteComponent($$splitComponentImporter$102, "component") });
var $$splitComponentImporter$101 = () => import("./status-anuncios-ulv-Tjpj.mjs");
var Route$110 = createFileRoute("/status-anuncios")({ component: lazyRouteComponent($$splitComponentImporter$101, "component") });
var $$splitComponentImporter$100 = () => import("./status-os-C6z3qbWm.mjs");
var Route$109 = createFileRoute("/status-os")({ component: lazyRouteComponent($$splitComponentImporter$100, "component") });
var $$splitComponentImporter$99 = () => import("./suporte-tecnico-CYxJkjcm.mjs");
var Route$108 = createFileRoute("/suporte-tecnico")({ component: lazyRouteComponent($$splitComponentImporter$99, "component") });
var $$splitComponentImporter$98 = () => import("./tabela-de-precos-BztHfp3h.mjs");
var Route$107 = createFileRoute("/tabela-de-precos")({ component: lazyRouteComponent($$splitComponentImporter$98, "component") });
var $$splitComponentImporter$97 = () => import("./tecnicos-D2RTj1Qn.mjs");
var Route$106 = createFileRoute("/tecnicos")({ component: lazyRouteComponent($$splitComponentImporter$97, "component") });
var Route$105 = createFileRoute("/termos")({ beforeLoad: () => {
	throw redirect({
		href: "/termos-de-uso",
		statusCode: 301
	});
} });
var $$splitComponentImporter$96 = () => import("./termos-de-uso-DEaCaffU.mjs");
var Route$104 = createFileRoute("/termos-de-uso")({ component: lazyRouteComponent($$splitComponentImporter$96, "component") });
var $$splitComponentImporter$95 = () => import("./termos-eletronicos-e-informatica-BlJe3fgw.mjs");
var Route$103 = createFileRoute("/termos-eletronicos-e-informatica")({ component: lazyRouteComponent($$splitComponentImporter$95, "component") });
var $$splitComponentImporter$94 = () => import("./termos-orcamento-pre-aprovado-BgIQSUMT.mjs");
var Route$102 = createFileRoute("/termos-orcamento-pre-aprovado")({ component: lazyRouteComponent($$splitComponentImporter$94, "component") });
var $$splitComponentImporter$93 = () => import("./triagem-preview-pGd796_h.mjs");
var Route$101 = createFileRoute("/triagem-preview")({ component: lazyRouteComponent($$splitComponentImporter$93, "component") });
var $$splitComponentImporter$92 = () => import("./troca-display-tv-curitiba-CC7Y0hXR.mjs");
var Route$100 = createFileRoute("/troca-display-tv-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$92, "component") });
var $$splitComponentImporter$91 = () => import("./troca-hd-ssd-videogame-xJjnda21.mjs");
var Route$99 = createFileRoute("/troca-hd-ssd-videogame")({ component: lazyRouteComponent($$splitComponentImporter$91, "component") });
var $$splitComponentImporter$90 = () => import("./troca-tela-tv-colombo-JO3g4Phz.mjs");
var Route$98 = createFileRoute("/troca-tela-tv-colombo")({ component: lazyRouteComponent($$splitComponentImporter$90, "component") });
var $$splitComponentImporter$89 = () => import("./troca-tela-tv-curitiba-BZ62pcZk.mjs");
var Route$97 = createFileRoute("/troca-tela-tv-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$89, "component") });
var $$splitComponentImporter$88 = () => import("./troca-tela-tv-pinhais-CANg5RA1.mjs");
var Route$96 = createFileRoute("/troca-tela-tv-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$88, "component") });
var $$splitComponentImporter$87 = () => import("./troca-tela-tv-sao-jose-dos-pinhais-BEfQ3_XD.mjs");
var Route$95 = createFileRoute("/troca-tela-tv-sao-jose-dos-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$87, "component") });
var $$splitComponentImporter$86 = () => import("./tv-smart-curitiba-DQ0NoTSJ.mjs");
var Route$94 = createFileRoute("/tv-smart-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$86, "component") });
var $$splitComponentImporter$85 = () => import("./upgrade-hardware-Sju0ckZY.mjs");
var Route$93 = createFileRoute("/upgrade-hardware")({ component: lazyRouteComponent($$splitComponentImporter$85, "component") });
var $$splitComponentImporter$84 = () => import("./upgrade-ssd-videogame-Cdun3WJ2.mjs");
var Route$92 = createFileRoute("/upgrade-ssd-videogame")({ component: lazyRouteComponent($$splitComponentImporter$84, "component") });
var $$splitComponentImporter$83 = () => import("./analytics-conversao-CpJt3Fow.mjs");
var Route$91 = createFileRoute("/admin/analytics-conversao")({ component: lazyRouteComponent($$splitComponentImporter$83, "component") });
var $$splitComponentImporter$82 = () => import("./article-assets-D2CgKvXo.mjs");
var Route$90 = createFileRoute("/admin/article-assets")({ component: lazyRouteComponent($$splitComponentImporter$82, "component") });
var $$splitComponentImporter$81 = () => import("./conversoes-K-t-ujmj.mjs");
var Route$89 = createFileRoute("/admin/conversoes")({ component: lazyRouteComponent($$splitComponentImporter$81, "component") });
var $$splitComponentImporter$80 = () => import("./depoimentos-aAKN9Kyf.mjs");
var Route$88 = createFileRoute("/admin/depoimentos")({ component: lazyRouteComponent($$splitComponentImporter$80, "component") });
var $$splitComponentImporter$79 = () => import("./diagnosticos-B6AODL-D.mjs");
var Route$87 = createFileRoute("/admin/diagnosticos")({ component: lazyRouteComponent($$splitComponentImporter$79, "component") });
var $$splitComponentImporter$78 = () => import("./fotos-bairro-BRCqH8Sm.mjs");
var Route$86 = createFileRoute("/admin/fotos-bairro")({ component: lazyRouteComponent($$splitComponentImporter$78, "component") });
var $$splitComponentImporter$77 = () => import("./google-business-CnTNDNJL.mjs");
var Route$85 = createFileRoute("/admin/google-business")({ component: lazyRouteComponent($$splitComponentImporter$77, "component") });
var $$splitComponentImporter$76 = () => import("./leads-Jvb18CUf.mjs");
var Route$84 = createFileRoute("/admin/leads")({ component: lazyRouteComponent($$splitComponentImporter$76, "component") });
var $$splitComponentImporter$75 = () => import("./leads-b2b-CDts0QXD.mjs");
var Route$83 = createFileRoute("/admin/leads-b2b")({ component: lazyRouteComponent($$splitComponentImporter$75, "component") });
var $$splitComponentImporter$74 = () => import("./localizacao-BWnjohf-.mjs");
var Route$82 = createFileRoute("/admin/localizacao")({ component: lazyRouteComponent($$splitComponentImporter$74, "component") });
var $$splitComponentImporter$73 = () => import("./manifesto-provas-DujW67kZ.mjs");
var Route$81 = createFileRoute("/admin/manifesto-provas")({ component: lazyRouteComponent($$splitComponentImporter$73, "component") });
var $$splitComponentImporter$72 = () => import("./matriz-p0-BnVcAH5C.mjs");
var Route$80 = createFileRoute("/admin/matriz-p0")({ component: lazyRouteComponent($$splitComponentImporter$72, "component") });
var $$splitComponentImporter$71 = () => import("./metricas-D78nLn2w.mjs");
var Route$79 = createFileRoute("/admin/metricas")({ component: lazyRouteComponent($$splitComponentImporter$71, "component") });
var $$splitComponentImporter$70 = () => import("./ordens-servico-HIyz5WLX.mjs");
var Route$78 = createFileRoute("/admin/ordens-servico")({ component: lazyRouteComponent($$splitComponentImporter$70, "component") });
var $$splitComponentImporter$69 = () => import("./os-audit-DJKzMuUr.mjs");
var Route$77 = createFileRoute("/admin/os-audit")({ component: lazyRouteComponent($$splitComponentImporter$69, "component") });
var $$splitComponentImporter$68 = () => import("./parceiros-C1SnDuFk.mjs");
var Route$76 = createFileRoute("/admin/parceiros")({ component: lazyRouteComponent($$splitComponentImporter$68, "component") });
var $$splitComponentImporter$67 = () => import("./precos-D6j4AX6F.mjs");
var Route$75 = createFileRoute("/admin/precos")({ component: lazyRouteComponent($$splitComponentImporter$67, "component") });
var $$splitComponentImporter$66 = () => import("./quiz-photos-CqZxzJ0g.mjs");
var Route$74 = createFileRoute("/admin/quiz-photos")({ component: lazyRouteComponent($$splitComponentImporter$66, "component") });
var $$splitComponentImporter$65 = () => import("./quiz-vs-modal-BxEbl0en.mjs");
var Route$73 = createFileRoute("/admin/quiz-vs-modal")({ component: lazyRouteComponent($$splitComponentImporter$65, "component") });
var $$splitComponentImporter$64 = () => import("./runtime-errors-DwOK72Fm.mjs");
var Route$72 = createFileRoute("/admin/runtime-errors")({ component: lazyRouteComponent($$splitComponentImporter$64, "component") });
var $$splitComponentImporter$63 = () => import("./seo-0q5IA4K4.mjs");
var Route$71 = createFileRoute("/admin/seo")({ component: lazyRouteComponent($$splitComponentImporter$63, "component") });
var $$splitComponentImporter$62 = () => import("./seo-status-BLGLKGKM.mjs");
var Route$70 = createFileRoute("/admin/seo-status")({ component: lazyRouteComponent($$splitComponentImporter$62, "component") });
var $$splitComponentImporter$61 = () => import("./sitemap-status-BCQMnQzC.mjs");
var Route$69 = createFileRoute("/admin/sitemap-status")({ component: lazyRouteComponent($$splitComponentImporter$61, "component") });
var $$splitComponentImporter$60 = () => import("./solicitacoes-C1GcOlhc.mjs");
var Route$68 = createFileRoute("/admin/solicitacoes")({ component: lazyRouteComponent($$splitComponentImporter$60, "component") });
var $$splitComponentImporter$59 = () => import("./storage-audit-CQJ3OhkK.mjs");
var Route$67 = createFileRoute("/admin/storage-audit")({ component: lazyRouteComponent($$splitComponentImporter$59, "component") });
var $$splitComponentImporter$58 = () => import("./triagem-Bv8amKg9.mjs");
var Route$66 = createFileRoute("/admin/triagem")({ component: lazyRouteComponent($$splitComponentImporter$58, "component") });
var $$splitComponentImporter$57 = () => import("./web-vitals-DOuuDsRo.mjs");
var Route$65 = createFileRoute("/admin/web-vitals")({ component: lazyRouteComponent($$splitComponentImporter$57, "component") });
var $$splitComponentImporter$56 = () => import("./afonso-pena-sao-jose-BTYKbL9t.mjs");
var Route$64 = createFileRoute("/bairro/afonso-pena-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$56, "component") });
var $$splitComponentImporter$55 = () => import("./agua-verde-curitiba-vgu2T9lc.mjs");
var Route$63 = createFileRoute("/bairro/agua-verde-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$55, "component") });
var $$splitComponentImporter$54 = () => import("./batel-curitiba-DZ-t58mG.mjs");
var Route$62 = createFileRoute("/bairro/batel-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$54, "component") });
var $$splitComponentImporter$53 = () => import("./boa-vista-curitiba-CzmFEcEn.mjs");
var Route$61 = createFileRoute("/bairro/boa-vista-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$53, "component") });
var $$splitComponentImporter$52 = () => import("./boqueirao-curitiba-DYvmZZuq.mjs");
var Route$60 = createFileRoute("/bairro/boqueirao-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$52, "component") });
var $$splitComponentImporter$51 = () => import("./cajuru-curitiba-DD037W6j.mjs");
var Route$59 = createFileRoute("/bairro/cajuru-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$51, "component") });
var $$splitComponentImporter$50 = () => import("./centro-araucaria-C-mDCeoa.mjs");
var Route$58 = createFileRoute("/bairro/centro-araucaria")({ component: lazyRouteComponent($$splitComponentImporter$50, "component") });
var $$splitComponentImporter$49 = () => import("./centro-campo-largo-BMN9qjhZ.mjs");
var Route$57 = createFileRoute("/bairro/centro-campo-largo")({ component: lazyRouteComponent($$splitComponentImporter$49, "component") });
var $$splitComponentImporter$48 = () => import("./centro-colombo-erPyivhA.mjs");
var Route$56 = createFileRoute("/bairro/centro-colombo")({ component: lazyRouteComponent($$splitComponentImporter$48, "component") });
var $$splitComponentImporter$47 = () => import("./centro-curitiba-CJffA9Ky.mjs");
var Route$55 = createFileRoute("/bairro/centro-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$47, "component") });
var $$splitComponentImporter$46 = () => import("./centro-pinhais-CfL5uLkc.mjs");
var Route$54 = createFileRoute("/bairro/centro-pinhais")({ component: lazyRouteComponent($$splitComponentImporter$46, "component") });
var $$splitComponentImporter$45 = () => import("./centro-sao-jose-sHLuMOoW.mjs");
var Route$53 = createFileRoute("/bairro/centro-sao-jose")({ component: lazyRouteComponent($$splitComponentImporter$45, "component") });
var $$splitComponentImporter$44 = () => import("./portao-curitiba-wKxpjkBL.mjs");
var Route$52 = createFileRoute("/bairro/portao-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$44, "component") });
var $$splitComponentImporter$43 = () => import("./santa-felicidade-curitiba-rn33S7bY.mjs");
var Route$51 = createFileRoute("/bairro/santa-felicidade-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$43, "component") });
var $$splitComponentImporter$42 = () => import("./xaxim-curitiba-Bq8TnDc_.mjs");
var Route$50 = createFileRoute("/bairro/xaxim-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$42, "component") });
var $$splitComponentImporter$41 = () => import("../_slug-Djrzo0Jk.mjs");
var Route$49 = createFileRoute("/blog/$slug")({ component: lazyRouteComponent($$splitComponentImporter$41, "component") });
var $$splitComponentImporter$40 = () => import("../_slug-Fl3RIdfF.mjs");
var Route$48 = createFileRoute("/capital/$slug")({ component: lazyRouteComponent($$splitComponentImporter$40, "component") });
var $$splitComponentImporter$39 = () => import("./consulta-Ba9m8olJ.mjs");
var Route$47 = createFileRoute("/chamado/consulta")({ component: lazyRouteComponent($$splitComponentImporter$39, "component") });
var $$splitComponentImporter$38 = () => import("../_bairroSlug-rtZoKDAH.mjs");
var Route$46 = createFileRoute("/conserto-video-game/$bairroSlug")({ component: lazyRouteComponent($$splitComponentImporter$38, "component") });
var $$splitComponentImporter$37 = () => import("../_slug-BfMMRvOj.mjs");
var Route$45 = createFileRoute("/construcao/$slug")({ component: lazyRouteComponent($$splitComponentImporter$37, "component") });
var $$splitComponentImporter$36 = () => import("../_slug-0nn0UWCW.mjs");
var Route$44 = createFileRoute("/eletronicos/$slug")({ component: lazyRouteComponent($$splitComponentImporter$36, "component") });
var $$splitComponentImporter$35 = () => import("./abrir-chamado-BPeGkgKT.mjs");
var Route$43 = createFileRoute("/facilities/abrir-chamado")({ component: lazyRouteComponent($$splitComponentImporter$35, "component") });
var $$splitComponentImporter$34 = () => import("./alto-padrao-DO76k6_a.mjs");
var Route$42 = createFileRoute("/facilities/alto-padrao")({ component: lazyRouteComponent($$splitComponentImporter$34, "component") });
var $$splitComponentImporter$33 = () => import("./cases-CUBj2abQ.mjs");
var Route$41 = createFileRoute("/facilities/cases")({ component: lazyRouteComponent($$splitComponentImporter$33, "component") });
var $$splitComponentImporter$32 = () => import("./chamado-recebido-DDjnFKVy.mjs");
var Route$40 = createFileRoute("/facilities/chamado-recebido")({ component: lazyRouteComponent($$splitComponentImporter$32, "component") });
var $$splitComponentImporter$31 = () => import("./checklist-pmoc-NJMK_ULA.mjs");
var Route$39 = createFileRoute("/facilities/checklist-pmoc")({ component: lazyRouteComponent($$splitComponentImporter$31, "component") });
var $$splitComponentImporter$30 = () => import("./condominios-CKnb6lMB.mjs");
var Route$38 = createFileRoute("/facilities/condominios")({ component: lazyRouteComponent($$splitComponentImporter$30, "component") });
var $$splitComponentImporter$29 = () => import("./garantia-15-anos-BAbKpF7F.mjs");
var Route$37 = createFileRoute("/facilities/garantia-15-anos")({ component: lazyRouteComponent($$splitComponentImporter$29, "component") });
var $$splitComponentImporter$28 = () => import("./garantia-30-anos-C-l6boOs.mjs");
var Route$36 = createFileRoute("/facilities/garantia-30-anos")({ component: lazyRouteComponent($$splitComponentImporter$28, "component") });
var $$splitComponentImporter$27 = () => import("./imobiliarias-5TZHa6Fe.mjs");
var Route$35 = createFileRoute("/facilities/imobiliarias")({ component: lazyRouteComponent($$splitComponentImporter$27, "component") });
var $$splitComponentImporter$26 = () => import("./manutencao-predial-curitiba-BgwrOhPa.mjs");
var Route$34 = createFileRoute("/facilities/manutencao-predial-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$26, "component") });
var $$splitComponentImporter$25 = () => import("./o-que-e-facilities-GMkXr9rx.mjs");
var Route$33 = createFileRoute("/facilities/o-que-e-facilities")({ component: lazyRouteComponent($$splitComponentImporter$25, "component") });
var $$splitComponentImporter$24 = () => import("./zeladoria-predial-curitiba-w_lw2rbI.mjs");
var Route$32 = createFileRoute("/facilities/zeladoria-predial-curitiba")({ component: lazyRouteComponent($$splitComponentImporter$24, "component") });
var $$splitComponentImporter$23 = () => import("./como-escolher-uma-workstation-cONe0LyF.mjs");
var Route$31 = createFileRoute("/guias/como-escolher-uma-workstation")({ component: lazyRouteComponent($$splitComponentImporter$23, "component") });
var $$splitComponentImporter$22 = () => import("./organizacao-de-ti-para-pequenos-escritorios-CBr40SeP.mjs");
var Route$30 = createFileRoute("/guias/organizacao-de-ti-para-pequenos-escritorios")({ component: lazyRouteComponent($$splitComponentImporter$22, "component") });
var $$splitComponentImporter$21 = () => import("../_citySlug-A_UalC5y.mjs");
var Route$29 = createFileRoute("/hidraulica/$citySlug")({ component: lazyRouteComponent($$splitComponentImporter$21, "component") });
var $$splitComponentImporter$20 = () => import("../_citySlug-CZ64xtn3.mjs");
var Route$28 = createFileRoute("/interfones/$citySlug")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var $$splitComponentImporter$19 = () => import("../_slug-Das_DoYb.mjs");
var Route$27 = createFileRoute("/local/$slug")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var $$splitComponentImporter$18 = () => import("../_slug-nwBNdOkg.mjs");
var Route$26 = createFileRoute("/marca/$slug")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./verificar-B_F5LHsp.mjs");
var Route$25 = createFileRoute("/pmoc/verificar")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./computador-lento-ClR8n5HK.mjs");
var Route$24 = createFileRoute("/problemas/computador-lento")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./notebook-nao-liga-mOUM5r1Y.mjs");
var Route$23 = createFileRoute("/problemas/notebook-nao-liga")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var Route$22 = createFileRoute("/servicos/backup-para-empresas")({ beforeLoad: () => {
	throw redirect({
		href: "/backup-dados",
		statusCode: 301
	});
} });
var $$splitComponentImporter$14 = () => import("./conserto-monitor-C7_9t0kE.mjs");
var Route$21 = createFileRoute("/servicos/conserto-monitor")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var Route$20 = createFileRoute("/servicos/conserto-placa")({ beforeLoad: () => {
	throw redirect({
		href: "/reparo-placa-de-video",
		statusCode: 301
	});
} });
var Route$19 = createFileRoute("/servicos/conserto-tv")({ beforeLoad: () => {
	throw redirect({
		href: "/conserto-tv",
		statusCode: 301
	});
} });
var Route$18 = createFileRoute("/servicos/manutencao-de-computador")({ beforeLoad: () => {
	throw redirect({
		href: "/manutencao-notebook",
		statusCode: 301
	});
} });
var $$splitComponentImporter$13 = () => import("./manutencao-preventiva-empresas-Dakn7Nhq.mjs");
var Route$17 = createFileRoute("/servicos/manutencao-preventiva-empresas")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./montagem-de-pc-CXh3jZ5e.mjs");
var Route$16 = createFileRoute("/servicos/montagem-de-pc")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var Route$15 = createFileRoute("/servicos/pc-gamer")({ beforeLoad: () => {
	throw redirect({
		href: "/servicos/montagem-de-pc",
		statusCode: 301
	});
} });
var Route$14 = createFileRoute("/servicos/redes-e-wifi")({ beforeLoad: () => {
	throw redirect({
		href: "/rede-wifi",
		statusCode: 301
	});
} });
var Route$13 = createFileRoute("/servicos/upgrade-ssd-ram")({ beforeLoad: () => {
	throw redirect({
		href: "/upgrade-hardware",
		statusCode: 301
	});
} });
var $$splitComponentImporter$11 = () => import("../_slug-BQOeBqwf.mjs");
var Route$12 = createFileRoute("/tecnicos/$slug")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("../_._lovable.oauth.consent-n6aO0fyQ.mjs");
var Route$11 = createFileRoute("/.lovable/oauth/consent")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var cors = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};
async function dispatch(name, request) {
	const { portedFunctions } = await import("./fn-registry.server-fcHdiVBu.mjs");
	const loader = portedFunctions[name];
	if (!loader) return new Response(JSON.stringify({
		error: "not_found",
		name
	}), {
		status: 404,
		headers: {
			...cors,
			"Content-Type": "application/json"
		}
	});
	return (await loader()).default(request);
}
var Route$10 = createFileRoute("/api/fn/$name")({ server: { handlers: {
	OPTIONS: () => new Response("ok", { headers: cors }),
	GET: ({ request, params }) => dispatch(params.name, request),
	POST: ({ request, params }) => dispatch(params.name, request)
} } });
var $$splitComponentImporter$9 = () => import("../_categorySlug-BzQ_eqBj.mjs");
var Route$9 = createFileRoute("/blog/categoria/$categorySlug")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("../_bairro-mfIsxm82.mjs");
var Route$8 = createFileRoute("/conserto-tv-smart-bairro/$cidade/$bairro")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("../_bairro-FcmyDB3l.mjs");
var Route$7 = createFileRoute("/construcao/$slug/$bairro")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("../_bairroSlug-BkeEpHkV.mjs");
var Route$6 = createFileRoute("/eletronicos/$slug/$bairroSlug")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("../_slug-CHpbbjBV.mjs");
var Route$5 = createFileRoute("/facilities/cases/$slug")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("../_bairroSlug-DM9-XRiF.mjs");
var Route$4 = createFileRoute("/hidraulica/$citySlug/$bairroSlug")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("../_bairroSlug-CDHnPLoG.mjs");
var Route$3 = createFileRoute("/interfones/$citySlug/$bairroSlug")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./como-funciona-CAZbMimP.mjs");
var Route$2 = createFileRoute("/servicos/montagem-de-pc/como-funciona")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("../_bairroCidadeSlug-BBdtC2dr.mjs");
var Route$1 = createFileRoute("/tecnicos/$servicoSlug/$bairroCidadeSlug")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_cidadeSlug-NiwOmQNp.mjs");
var Route = createFileRoute("/blog/categoria/$categorySlug/$cidadeSlug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$392.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$393
});
var AcompanharOsRoute = Route$391.update({
	id: "/acompanhar-os",
	path: "/acompanhar-os",
	getParentRoute: () => Route$393
});
var AdminRoute = Route$390.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$393
});
var AgendarDiagnosticoRoute = Route$389.update({
	id: "/agendar-diagnostico",
	path: "/agendar-diagnostico",
	getParentRoute: () => Route$393
});
var AjudaUrgenteRoute = Route$388.update({
	id: "/ajuda-urgente",
	path: "/ajuda-urgente",
	getParentRoute: () => Route$393
});
var AlarmesRoute = Route$387.update({
	id: "/alarmes",
	path: "/alarmes",
	getParentRoute: () => Route$393
});
var AlarmesPilarRoute = Route$386.update({
	id: "/alarmes-pilar",
	path: "/alarmes-pilar",
	getParentRoute: () => Route$393
});
var AlarmesChar123citySlugChar125Route = Route$385.update({
	id: "/alarmes-{$citySlug}",
	path: "/alarmes-{$citySlug}",
	getParentRoute: () => Route$393
});
var ArCondicionadoRoute = Route$384.update({
	id: "/ar-condicionado",
	path: "/ar-condicionado",
	getParentRoute: () => Route$393
});
var AraucariaRoute = Route$383.update({
	id: "/araucaria",
	path: "/araucaria",
	getParentRoute: () => Route$393
});
var AreasAtendidasRoute = Route$382.update({
	id: "/areas-atendidas",
	path: "/areas-atendidas",
	getParentRoute: () => Route$393
});
var AssistenciaPremiumRoute = Route$381.update({
	id: "/assistencia-premium",
	path: "/assistencia-premium",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaRoute = Route$380.update({
	id: "/assistencia-tecnica",
	path: "/assistencia-tecnica",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaAraucariaRoute = Route$379.update({
	id: "/assistencia-tecnica-araucaria",
	path: "/assistencia-tecnica-araucaria",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaCampoLargoRoute = Route$378.update({
	id: "/assistencia-tecnica-campo-largo",
	path: "/assistencia-tecnica-campo-largo",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaColomboRoute = Route$377.update({
	id: "/assistencia-tecnica-colombo",
	path: "/assistencia-tecnica-colombo",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaCuritibaRoute = Route$376.update({
	id: "/assistencia-tecnica-curitiba",
	path: "/assistencia-tecnica-curitiba",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaEmpresasCuritibaRoute = Route$375.update({
	id: "/assistencia-tecnica-empresas-curitiba",
	path: "/assistencia-tecnica-empresas-curitiba",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaPinhaisRoute = Route$374.update({
	id: "/assistencia-tecnica-pinhais",
	path: "/assistencia-tecnica-pinhais",
	getParentRoute: () => Route$393
});
var AssistenciaTecnicaSaoJoseDosPinhaisRoute = Route$373.update({
	id: "/assistencia-tecnica-sao-jose-dos-pinhais",
	path: "/assistencia-tecnica-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var AtendimentoRemotoRoute = Route$372.update({
	id: "/atendimento-remoto",
	path: "/atendimento-remoto",
	getParentRoute: () => Route$393
});
var AuthRoute = Route$371.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$393
});
var AvaliacoesRoute = Route$370.update({
	id: "/avaliacoes",
	path: "/avaliacoes",
	getParentRoute: () => Route$393
});
var AvaliarRoute = Route$369.update({
	id: "/avaliar",
	path: "/avaliar",
	getParentRoute: () => Route$393
});
var BackupDadosRoute = Route$368.update({
	id: "/backup-dados",
	path: "/backup-dados",
	getParentRoute: () => Route$393
});
var BairrosAtendidosRoute = Route$367.update({
	id: "/bairros-atendidos",
	path: "/bairros-atendidos",
	getParentRoute: () => Route$393
});
var BlogRoute = Route$366.update({
	id: "/blog",
	path: "/blog",
	getParentRoute: () => Route$393
});
var BuscaRoute = Route$365.update({
	id: "/busca",
	path: "/busca",
	getParentRoute: () => Route$393
});
var BuscarRoute = Route$364.update({
	id: "/buscar",
	path: "/buscar",
	getParentRoute: () => Route$393
});
var CadastroPrestadorRoute = Route$363.update({
	id: "/cadastro-prestador",
	path: "/cadastro-prestador",
	getParentRoute: () => Route$393
});
var CampoLargoRoute = Route$362.update({
	id: "/campo-largo",
	path: "/campo-largo",
	getParentRoute: () => Route$393
});
var CasesB2bRoute = Route$361.update({
	id: "/cases-b2b",
	path: "/cases-b2b",
	getParentRoute: () => Route$393
});
var CftvRoute = Route$360.update({
	id: "/cftv",
	path: "/cftv",
	getParentRoute: () => Route$393
});
var CftvAraucariaRoute = Route$359.update({
	id: "/cftv-araucaria",
	path: "/cftv-araucaria",
	getParentRoute: () => Route$393
});
var CftvCampoLargoRoute = Route$358.update({
	id: "/cftv-campo-largo",
	path: "/cftv-campo-largo",
	getParentRoute: () => Route$393
});
var CftvColomboRoute = Route$357.update({
	id: "/cftv-colombo",
	path: "/cftv-colombo",
	getParentRoute: () => Route$393
});
var CftvCuritibaRoute = Route$356.update({
	id: "/cftv-curitiba",
	path: "/cftv-curitiba",
	getParentRoute: () => Route$393
});
var CftvPinhaisRoute = Route$355.update({
	id: "/cftv-pinhais",
	path: "/cftv-pinhais",
	getParentRoute: () => Route$393
});
var CftvSaoJoseDosPinhaisRoute = Route$354.update({
	id: "/cftv-sao-jose-dos-pinhais",
	path: "/cftv-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ChaveiroRoute = Route$353.update({
	id: "/chaveiro",
	path: "/chaveiro",
	getParentRoute: () => Route$393
});
var CidadesAtendidasRoute = Route$352.update({
	id: "/cidades-atendidas",
	path: "/cidades-atendidas",
	getParentRoute: () => Route$393
});
var CidadesAtendidosRoute = Route$351.update({
	id: "/cidades-atendidos",
	path: "/cidades-atendidos",
	getParentRoute: () => Route$393
});
var ColomboRoute = Route$350.update({
	id: "/colombo",
	path: "/colombo",
	getParentRoute: () => Route$393
});
var ComoAvaliarRoute = Route$349.update({
	id: "/como-avaliar",
	path: "/como-avaliar",
	getParentRoute: () => Route$393
});
var ComoEscolherTecnicoPrecoPrazoRoute = Route$348.update({
	id: "/como-escolher-tecnico-preco-prazo",
	path: "/como-escolher-tecnico-preco-prazo",
	getParentRoute: () => Route$393
});
var ComoFuncionaRoute = Route$347.update({
	id: "/como-funciona",
	path: "/como-funciona",
	getParentRoute: () => Route$393
});
var ComunidadeRoute = Route$346.update({
	id: "/comunidade",
	path: "/comunidade",
	getParentRoute: () => Route$393
});
var ConfiguracaoWifiColomboRoute = Route$345.update({
	id: "/configuracao-wifi-colombo",
	path: "/configuracao-wifi-colombo",
	getParentRoute: () => Route$393
});
var ConfiguracaoWifiCuritibaRoute = Route$344.update({
	id: "/configuracao-wifi-curitiba",
	path: "/configuracao-wifi-curitiba",
	getParentRoute: () => Route$393
});
var ConfiguracaoWifiPinhaisRoute = Route$343.update({
	id: "/configuracao-wifi-pinhais",
	path: "/configuracao-wifi-pinhais",
	getParentRoute: () => Route$393
});
var ConfiguracaoWifiSaoJoseDosPinhaisRoute = Route$342.update({
	id: "/configuracao-wifi-sao-jose-dos-pinhais",
	path: "/configuracao-wifi-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoAmplificadorRoute = Route$341.update({
	id: "/conserto-amplificador",
	path: "/conserto-amplificador",
	getParentRoute: () => Route$393
});
var ConsertoArCondicionadoRoute = Route$340.update({
	id: "/conserto-ar-condicionado",
	path: "/conserto-ar-condicionado",
	getParentRoute: () => Route$393
});
var ConsertoArCondicionadoColomboRoute = Route$339.update({
	id: "/conserto-ar-condicionado-colombo",
	path: "/conserto-ar-condicionado-colombo",
	getParentRoute: () => Route$393
});
var ConsertoArCondicionadoCuritibaRoute = Route$338.update({
	id: "/conserto-ar-condicionado-curitiba",
	path: "/conserto-ar-condicionado-curitiba",
	getParentRoute: () => Route$393
});
var ConsertoArCondicionadoPinhaisRoute = Route$337.update({
	id: "/conserto-ar-condicionado-pinhais",
	path: "/conserto-ar-condicionado-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoArCondicionadoSaoJoseDosPinhaisRoute = Route$336.update({
	id: "/conserto-ar-condicionado-sao-jose-dos-pinhais",
	path: "/conserto-ar-condicionado-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoCaixaDeSomRoute = Route$335.update({
	id: "/conserto-caixa-de-som",
	path: "/conserto-caixa-de-som",
	getParentRoute: () => Route$393
});
var ConsertoConsoleRoute = Route$334.update({
	id: "/conserto-console",
	path: "/conserto-console",
	getParentRoute: () => Route$393
});
var ConsertoDisplayTvRoute = Route$333.update({
	id: "/conserto-display-tv",
	path: "/conserto-display-tv",
	getParentRoute: () => Route$393
});
var ConsertoFerramentasRoute = Route$332.update({
	id: "/conserto-ferramentas",
	path: "/conserto-ferramentas",
	getParentRoute: () => Route$393
});
var ConsertoFogaoRoute = Route$331.update({
	id: "/conserto-fogao",
	path: "/conserto-fogao",
	getParentRoute: () => Route$393
});
var ConsertoFonteScooterRoute = Route$330.update({
	id: "/conserto-fonte-scooter",
	path: "/conserto-fonte-scooter",
	getParentRoute: () => Route$393
});
var ConsertoGeladeiraRoute = Route$329.update({
	id: "/conserto-geladeira",
	path: "/conserto-geladeira",
	getParentRoute: () => Route$393
});
var ConsertoGeladeiraColomboRoute = Route$328.update({
	id: "/conserto-geladeira-colombo",
	path: "/conserto-geladeira-colombo",
	getParentRoute: () => Route$393
});
var ConsertoGeladeiraCuritibaRoute = Route$327.update({
	id: "/conserto-geladeira-curitiba",
	path: "/conserto-geladeira-curitiba",
	getParentRoute: () => Route$393
});
var ConsertoGeladeiraPinhaisRoute = Route$326.update({
	id: "/conserto-geladeira-pinhais",
	path: "/conserto-geladeira-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoGeladeiraSaoJoseDosPinhaisRoute = Route$325.update({
	id: "/conserto-geladeira-sao-jose-dos-pinhais",
	path: "/conserto-geladeira-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoMaquinaDeLavarRoute = Route$324.update({
	id: "/conserto-maquina-de-lavar",
	path: "/conserto-maquina-de-lavar",
	getParentRoute: () => Route$393
});
var ConsertoMaquinaDeLavarColomboRoute = Route$323.update({
	id: "/conserto-maquina-de-lavar-colombo",
	path: "/conserto-maquina-de-lavar-colombo",
	getParentRoute: () => Route$393
});
var ConsertoMaquinaDeLavarCuritibaRoute = Route$322.update({
	id: "/conserto-maquina-de-lavar-curitiba",
	path: "/conserto-maquina-de-lavar-curitiba",
	getParentRoute: () => Route$393
});
var ConsertoMaquinaDeLavarPinhaisRoute = Route$321.update({
	id: "/conserto-maquina-de-lavar-pinhais",
	path: "/conserto-maquina-de-lavar-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoMaquinaDeLavarSaoJoseDosPinhaisRoute = Route$320.update({
	id: "/conserto-maquina-de-lavar-sao-jose-dos-pinhais",
	path: "/conserto-maquina-de-lavar-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoMicroOndasRoute = Route$319.update({
	id: "/conserto-micro-ondas",
	path: "/conserto-micro-ondas",
	getParentRoute: () => Route$393
});
var ConsertoMicroSystemRoute = Route$318.update({
	id: "/conserto-micro-system",
	path: "/conserto-micro-system",
	getParentRoute: () => Route$393
});
var ConsertoMonitorRoute = Route$317.update({
	id: "/conserto-monitor",
	path: "/conserto-monitor",
	getParentRoute: () => Route$393
});
var ConsertoPlacaRoute = Route$316.update({
	id: "/conserto-placa",
	path: "/conserto-placa",
	getParentRoute: () => Route$393
});
var ConsertoPlacaEletronicaRoute = Route$315.update({
	id: "/conserto-placa-eletronica",
	path: "/conserto-placa-eletronica",
	getParentRoute: () => Route$393
});
var ConsertoRadioRoute = Route$314.update({
	id: "/conserto-radio",
	path: "/conserto-radio",
	getParentRoute: () => Route$393
});
var ConsertoSomAudioRoute = Route$313.update({
	id: "/conserto-som-audio",
	path: "/conserto-som-audio",
	getParentRoute: () => Route$393
});
var ConsertoTelaTvRoute = Route$312.update({
	id: "/conserto-tela-tv",
	path: "/conserto-tela-tv",
	getParentRoute: () => Route$393
});
var ConsertoTvRoute = Route$311.update({
	id: "/conserto-tv",
	path: "/conserto-tv",
	getParentRoute: () => Route$393
});
var ConsertoTvColomboRoute = Route$310.update({
	id: "/conserto-tv-colombo",
	path: "/conserto-tv-colombo",
	getParentRoute: () => Route$393
});
var ConsertoTvCuritibaRoute = Route$309.update({
	id: "/conserto-tv-curitiba",
	path: "/conserto-tv-curitiba",
	getParentRoute: () => Route$393
});
var ConsertoTvPinhaisRoute = Route$308.update({
	id: "/conserto-tv-pinhais",
	path: "/conserto-tv-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoTvRokuRoute = Route$307.update({
	id: "/conserto-tv-roku",
	path: "/conserto-tv-roku",
	getParentRoute: () => Route$393
});
var ConsertoTvSaoJoseDosPinhaisRoute = Route$306.update({
	id: "/conserto-tv-sao-jose-dos-pinhais",
	path: "/conserto-tv-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoTvSmartColomboRoute = Route$305.update({
	id: "/conserto-tv-smart-colombo",
	path: "/conserto-tv-smart-colombo",
	getParentRoute: () => Route$393
});
var ConsertoTvSmartCuritibaRoute = Route$304.update({
	id: "/conserto-tv-smart-curitiba",
	path: "/conserto-tv-smart-curitiba",
	getParentRoute: () => Route$393
});
var ConsertoTvSmartPinhaisRoute = Route$303.update({
	id: "/conserto-tv-smart-pinhais",
	path: "/conserto-tv-smart-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoTvSmartSaoJoseDosPinhaisRoute = Route$302.update({
	id: "/conserto-tv-smart-sao-jose-dos-pinhais",
	path: "/conserto-tv-smart-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ConsertoTvTclRoute = Route$301.update({
	id: "/conserto-tv-tcl",
	path: "/conserto-tv-tcl",
	getParentRoute: () => Route$393
});
var ConsertoTvTclRokuRoute = Route$300.update({
	id: "/conserto-tv-tcl-roku",
	path: "/conserto-tv-tcl-roku",
	getParentRoute: () => Route$393
});
var ConsertoVideoGameRoute = Route$299.update({
	id: "/conserto-video-game",
	path: "/conserto-video-game",
	getParentRoute: () => Route$393
});
var ConsertoVideogameRoute = Route$298.update({
	id: "/conserto-videogame",
	path: "/conserto-videogame",
	getParentRoute: () => Route$393
});
var ConstrucaoRoute = Route$297.update({
	id: "/construcao",
	path: "/construcao",
	getParentRoute: () => Route$393
});
var ContatoRoute = Route$296.update({
	id: "/contato",
	path: "/contato",
	getParentRoute: () => Route$393
});
var CuritibaRoute = Route$295.update({
	id: "/curitiba",
	path: "/curitiba",
	getParentRoute: () => Route$393
});
var DepoimentosRoute = Route$294.update({
	id: "/depoimentos",
	path: "/depoimentos",
	getParentRoute: () => Route$393
});
var DiretorioDeLocalidadesRoute = Route$293.update({
	id: "/diretorio-de-localidades",
	path: "/diretorio-de-localidades",
	getParentRoute: () => Route$393
});
var DrywallRoute = Route$292.update({
	id: "/drywall",
	path: "/drywall",
	getParentRoute: () => Route$393
});
var EletricaRoute = Route$291.update({
	id: "/eletrica",
	path: "/eletrica",
	getParentRoute: () => Route$393
});
var EletricaCuritibaRoute = Route$290.update({
	id: "/eletrica-curitiba",
	path: "/eletrica-curitiba",
	getParentRoute: () => Route$393
});
var EletricistaAraucariaRoute = Route$289.update({
	id: "/eletricista-araucaria",
	path: "/eletricista-araucaria",
	getParentRoute: () => Route$393
});
var EletricistaCampoLargoRoute = Route$288.update({
	id: "/eletricista-campo-largo",
	path: "/eletricista-campo-largo",
	getParentRoute: () => Route$393
});
var EletricistaColomboRoute = Route$287.update({
	id: "/eletricista-colombo",
	path: "/eletricista-colombo",
	getParentRoute: () => Route$393
});
var EletricistaCuritibaRoute = Route$286.update({
	id: "/eletricista-curitiba",
	path: "/eletricista-curitiba",
	getParentRoute: () => Route$393
});
var EletricistaPinhaisRoute = Route$285.update({
	id: "/eletricista-pinhais",
	path: "/eletricista-pinhais",
	getParentRoute: () => Route$393
});
var EletricistaSaoJoseDosPinhaisRoute = Route$284.update({
	id: "/eletricista-sao-jose-dos-pinhais",
	path: "/eletricista-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var EletronicosRoute = Route$283.update({
	id: "/eletronicos",
	path: "/eletronicos",
	getParentRoute: () => Route$393
});
var EncanadorAraucariaRoute = Route$282.update({
	id: "/encanador-araucaria",
	path: "/encanador-araucaria",
	getParentRoute: () => Route$393
});
var EncanadorCampoLargoRoute = Route$281.update({
	id: "/encanador-campo-largo",
	path: "/encanador-campo-largo",
	getParentRoute: () => Route$393
});
var EncanadorColomboRoute = Route$280.update({
	id: "/encanador-colombo",
	path: "/encanador-colombo",
	getParentRoute: () => Route$393
});
var EncanadorCuritibaRoute = Route$279.update({
	id: "/encanador-curitiba",
	path: "/encanador-curitiba",
	getParentRoute: () => Route$393
});
var EncanadorPinhaisRoute = Route$278.update({
	id: "/encanador-pinhais",
	path: "/encanador-pinhais",
	getParentRoute: () => Route$393
});
var EncanadorSaoJoseDosPinhaisRoute = Route$277.update({
	id: "/encanador-sao-jose-dos-pinhais",
	path: "/encanador-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ExcluirMeusDadosRoute = Route$276.update({
	id: "/excluir-meus-dados",
	path: "/excluir-meus-dados",
	getParentRoute: () => Route$393
});
var ExclusaoDeDadosRoute = Route$275.update({
	id: "/exclusao-de-dados",
	path: "/exclusao-de-dados",
	getParentRoute: () => Route$393
});
var FacilitiesRoute = Route$274.update({
	id: "/facilities",
	path: "/facilities",
	getParentRoute: () => Route$393
});
var FaqAssistenciaTecnicaRoute = Route$273.update({
	id: "/faq-assistencia-tecnica",
	path: "/faq-assistencia-tecnica",
	getParentRoute: () => Route$393
});
var FaqCftvRoute = Route$272.update({
	id: "/faq-cftv",
	path: "/faq-cftv",
	getParentRoute: () => Route$393
});
var FaqEletricaRoute = Route$271.update({
	id: "/faq-eletrica",
	path: "/faq-eletrica",
	getParentRoute: () => Route$393
});
var FaqHidraulicaRoute = Route$270.update({
	id: "/faq-hidraulica",
	path: "/faq-hidraulica",
	getParentRoute: () => Route$393
});
var FaqInformaticaRoute = Route$269.update({
	id: "/faq-informatica",
	path: "/faq-informatica",
	getParentRoute: () => Route$393
});
var FaqMaridoDeAluguelRoute = Route$268.update({
	id: "/faq-marido-de-aluguel",
	path: "/faq-marido-de-aluguel",
	getParentRoute: () => Route$393
});
var FaqMontagemMoveisRoute = Route$267.update({
	id: "/faq-montagem-moveis",
	path: "/faq-montagem-moveis",
	getParentRoute: () => Route$393
});
var FaqPinturaRoute = Route$266.update({
	id: "/faq-pintura",
	path: "/faq-pintura",
	getParentRoute: () => Route$393
});
var FechadurasRoute = Route$265.update({
	id: "/fechaduras",
	path: "/fechaduras",
	getParentRoute: () => Route$393
});
var FormatacaoComputadorRoute = Route$264.update({
	id: "/formatacao-computador",
	path: "/formatacao-computador",
	getParentRoute: () => Route$393
});
var GarantiasRoute = Route$263.update({
	id: "/garantias",
	path: "/garantias",
	getParentRoute: () => Route$393
});
var GuiaTecnicoInformaticaRoute = Route$262.update({
	id: "/guia-tecnico-informatica",
	path: "/guia-tecnico-informatica",
	getParentRoute: () => Route$393
});
var GuinchoRoute = Route$261.update({
	id: "/guincho",
	path: "/guincho",
	getParentRoute: () => Route$393
});
var HidraulicaRoute = Route$260.update({
	id: "/hidraulica",
	path: "/hidraulica",
	getParentRoute: () => Route$393
});
var HidraulicaCuritibaRoute = Route$259.update({
	id: "/hidraulica-curitiba",
	path: "/hidraulica-curitiba",
	getParentRoute: () => Route$393
});
var HubPrestadoresRoute = Route$258.update({
	id: "/hub-prestadores",
	path: "/hub-prestadores",
	getParentRoute: () => Route$393
});
var InformaticaRoute = Route$257.update({
	id: "/informatica",
	path: "/informatica",
	getParentRoute: () => Route$393
});
var InformaticaAraucariaRoute = Route$256.update({
	id: "/informatica-araucaria",
	path: "/informatica-araucaria",
	getParentRoute: () => Route$393
});
var InformaticaCampoLargoRoute = Route$255.update({
	id: "/informatica-campo-largo",
	path: "/informatica-campo-largo",
	getParentRoute: () => Route$393
});
var InformaticaColomboRoute = Route$254.update({
	id: "/informatica-colombo",
	path: "/informatica-colombo",
	getParentRoute: () => Route$393
});
var InformaticaCuritibaRoute = Route$253.update({
	id: "/informatica-curitiba",
	path: "/informatica-curitiba",
	getParentRoute: () => Route$393
});
var InformaticaPinhaisRoute = Route$252.update({
	id: "/informatica-pinhais",
	path: "/informatica-pinhais",
	getParentRoute: () => Route$393
});
var InformaticaSaoJoseDosPinhaisRoute = Route$251.update({
	id: "/informatica-sao-jose-dos-pinhais",
	path: "/informatica-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var InstalacaoWifiCuritibaRoute = Route$250.update({
	id: "/instalacao-wifi-curitiba",
	path: "/instalacao-wifi-curitiba",
	getParentRoute: () => Route$393
});
var InterfonesRoute = Route$249.update({
	id: "/interfones",
	path: "/interfones",
	getParentRoute: () => Route$393
});
var InterfoniaRoute = Route$248.update({
	id: "/interfonia",
	path: "/interfonia",
	getParentRoute: () => Route$393
});
var InterfoniaChar123citySlugChar125Route = Route$247.update({
	id: "/interfonia-{$citySlug}",
	path: "/interfonia-{$citySlug}",
	getParentRoute: () => Route$393
});
var LgpdRoute = Route$246.update({
	id: "/lgpd",
	path: "/lgpd",
	getParentRoute: () => Route$393
});
var LimpezaVirusRoute = Route$245.update({
	id: "/limpeza-virus",
	path: "/limpeza-virus",
	getParentRoute: () => Route$393
});
var LocaisRoute = Route$244.update({
	id: "/locais",
	path: "/locais",
	getParentRoute: () => Route$393
});
var ManutencaoNotebookRoute = Route$243.update({
	id: "/manutencao-notebook",
	path: "/manutencao-notebook",
	getParentRoute: () => Route$393
});
var MapaDoSiteRoute = Route$242.update({
	id: "/mapa-do-site",
	path: "/mapa-do-site",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelRoute = Route$241.update({
	id: "/marido-de-aluguel",
	path: "/marido-de-aluguel",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelAraucariaRoute = Route$240.update({
	id: "/marido-de-aluguel-araucaria",
	path: "/marido-de-aluguel-araucaria",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelCampoLargoRoute = Route$239.update({
	id: "/marido-de-aluguel-campo-largo",
	path: "/marido-de-aluguel-campo-largo",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelColomboRoute = Route$238.update({
	id: "/marido-de-aluguel-colombo",
	path: "/marido-de-aluguel-colombo",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelCuritibaRoute = Route$237.update({
	id: "/marido-de-aluguel-curitiba",
	path: "/marido-de-aluguel-curitiba",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelPinhaisRoute = Route$236.update({
	id: "/marido-de-aluguel-pinhais",
	path: "/marido-de-aluguel-pinhais",
	getParentRoute: () => Route$393
});
var MaridoDeAluguelSaoJoseDosPinhaisRoute = Route$235.update({
	id: "/marido-de-aluguel-sao-jose-dos-pinhais",
	path: "/marido-de-aluguel-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var MeuCadastroPrestadorRoute = Route$234.update({
	id: "/meu-cadastro-prestador",
	path: "/meu-cadastro-prestador",
	getParentRoute: () => Route$393
});
var ModelosWhatsappRoute = Route$233.update({
	id: "/modelos-whatsapp",
	path: "/modelos-whatsapp",
	getParentRoute: () => Route$393
});
var MontagemMoveisRoute = Route$232.update({
	id: "/montagem-moveis",
	path: "/montagem-moveis",
	getParentRoute: () => Route$393
});
var MontagemMoveisAfonsoPenaSaoJoseRoute = Route$231.update({
	id: "/montagem-moveis-afonso-pena-sao-jose",
	path: "/montagem-moveis-afonso-pena-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisAguaVerdeCuritibaRoute = Route$230.update({
	id: "/montagem-moveis-agua-verde-curitiba",
	path: "/montagem-moveis-agua-verde-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisAltoMaracanaColomboRoute = Route$229.update({
	id: "/montagem-moveis-alto-maracana-colombo",
	path: "/montagem-moveis-alto-maracana-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisAraucariaRoute = Route$228.update({
	id: "/montagem-moveis-araucaria",
	path: "/montagem-moveis-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisAristocrataSaoJoseRoute = Route$227.update({
	id: "/montagem-moveis-aristocrata-sao-jose",
	path: "/montagem-moveis-aristocrata-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisAtubaColomboRoute = Route$226.update({
	id: "/montagem-moveis-atuba-colombo",
	path: "/montagem-moveis-atuba-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisBacacheriCuritibaRoute = Route$225.update({
	id: "/montagem-moveis-bacacheri-curitiba",
	path: "/montagem-moveis-bacacheri-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisBatelCuritibaRoute = Route$224.update({
	id: "/montagem-moveis-batel-curitiba",
	path: "/montagem-moveis-batel-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisBigorrilhoCuritibaRoute = Route$223.update({
	id: "/montagem-moveis-bigorrilho-curitiba",
	path: "/montagem-moveis-bigorrilho-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisBoaVistaCuritibaRoute = Route$222.update({
	id: "/montagem-moveis-boa-vista-curitiba",
	path: "/montagem-moveis-boa-vista-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisBoqueiraoCuritibaRoute = Route$221.update({
	id: "/montagem-moveis-boqueirao-curitiba",
	path: "/montagem-moveis-boqueirao-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisBoqueiraoSaoJoseRoute = Route$220.update({
	id: "/montagem-moveis-boqueirao-sao-jose",
	path: "/montagem-moveis-boqueirao-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisCabralCuritibaRoute = Route$219.update({
	id: "/montagem-moveis-cabral-curitiba",
	path: "/montagem-moveis-cabral-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisCachoeiraAraucariaRoute = Route$218.update({
	id: "/montagem-moveis-cachoeira-araucaria",
	path: "/montagem-moveis-cachoeira-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisCajuruCuritibaRoute = Route$217.update({
	id: "/montagem-moveis-cajuru-curitiba",
	path: "/montagem-moveis-cajuru-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisCampoLargoRoute = Route$216.update({
	id: "/montagem-moveis-campo-largo",
	path: "/montagem-moveis-campo-largo",
	getParentRoute: () => Route$393
});
var MontagemMoveisCapaoRasoCuritibaRoute = Route$215.update({
	id: "/montagem-moveis-capao-raso-curitiba",
	path: "/montagem-moveis-capao-raso-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisCentroAraucariaRoute = Route$214.update({
	id: "/montagem-moveis-centro-araucaria",
	path: "/montagem-moveis-centro-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisCentroCampoLargoRoute = Route$213.update({
	id: "/montagem-moveis-centro-campo-largo",
	path: "/montagem-moveis-centro-campo-largo",
	getParentRoute: () => Route$393
});
var MontagemMoveisCentroColomboRoute = Route$212.update({
	id: "/montagem-moveis-centro-colombo",
	path: "/montagem-moveis-centro-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisCentroCuritibaRoute = Route$211.update({
	id: "/montagem-moveis-centro-curitiba",
	path: "/montagem-moveis-centro-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisCentroPinhaisRoute = Route$210.update({
	id: "/montagem-moveis-centro-pinhais",
	path: "/montagem-moveis-centro-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisCentroSaoJoseDosPinhaisRoute = Route$209.update({
	id: "/montagem-moveis-centro-sao-jose-dos-pinhais",
	path: "/montagem-moveis-centro-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisChapadaAraucariaRoute = Route$208.update({
	id: "/montagem-moveis-chapada-araucaria",
	path: "/montagem-moveis-chapada-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisCicCuritibaRoute = Route$207.update({
	id: "/montagem-moveis-cic-curitiba",
	path: "/montagem-moveis-cic-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisCidadeJardimSaoJoseRoute = Route$206.update({
	id: "/montagem-moveis-cidade-jardim-sao-jose",
	path: "/montagem-moveis-cidade-jardim-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisColomboRoute = Route$205.update({
	id: "/montagem-moveis-colombo",
	path: "/montagem-moveis-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisColoniaRioGrandeSaoJoseRoute = Route$204.update({
	id: "/montagem-moveis-colonia-rio-grande-sao-jose",
	path: "/montagem-moveis-colonia-rio-grande-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisCosteiraAraucariaRoute = Route$203.update({
	id: "/montagem-moveis-costeira-araucaria",
	path: "/montagem-moveis-costeira-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisCristoReiCuritibaRoute = Route$202.update({
	id: "/montagem-moveis-cristo-rei-curitiba",
	path: "/montagem-moveis-cristo-rei-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisCruzeiroSaoJoseRoute = Route$201.update({
	id: "/montagem-moveis-cruzeiro-sao-jose",
	path: "/montagem-moveis-cruzeiro-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisCuritibaRoute = Route$200.update({
	id: "/montagem-moveis-curitiba",
	path: "/montagem-moveis-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisEmilianoPernetaPinhaisRoute = Route$199.update({
	id: "/montagem-moveis-emiliano-perneta-pinhais",
	path: "/montagem-moveis-emiliano-perneta-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisEstanciaPinhaisRoute = Route$198.update({
	id: "/montagem-moveis-estancia-pinhais",
	path: "/montagem-moveis-estancia-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisFerrariaCampoLargoRoute = Route$197.update({
	id: "/montagem-moveis-ferraria-campo-largo",
	path: "/montagem-moveis-ferraria-campo-largo",
	getParentRoute: () => Route$393
});
var MontagemMoveisGuaraitubaColomboRoute = Route$196.update({
	id: "/montagem-moveis-guaraituba-colombo",
	path: "/montagem-moveis-guaraituba-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisGuatupeSaoJoseRoute = Route$195.update({
	id: "/montagem-moveis-guatupe-sao-jose",
	path: "/montagem-moveis-guatupe-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisIguacuAraucariaRoute = Route$194.update({
	id: "/montagem-moveis-iguacu-araucaria",
	path: "/montagem-moveis-iguacu-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisIpeSaoJoseRoute = Route$193.update({
	id: "/montagem-moveis-ipe-sao-jose",
	path: "/montagem-moveis-ipe-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisJardimBomPastorCampoLargoRoute = Route$192.update({
	id: "/montagem-moveis-jardim-bom-pastor-campo-largo",
	path: "/montagem-moveis-jardim-bom-pastor-campo-largo",
	getParentRoute: () => Route$393
});
var MontagemMoveisJardimBotanicoCuritibaRoute = Route$191.update({
	id: "/montagem-moveis-jardim-botanico-curitiba",
	path: "/montagem-moveis-jardim-botanico-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisJuveveCuritibaRoute = Route$190.update({
	id: "/montagem-moveis-juveve-curitiba",
	path: "/montagem-moveis-juveve-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisMaracanaColomboRoute = Route$189.update({
	id: "/montagem-moveis-maracana-colombo",
	path: "/montagem-moveis-maracana-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisMariaAntonietaPinhaisRoute = Route$188.update({
	id: "/montagem-moveis-maria-antonieta-pinhais",
	path: "/montagem-moveis-maria-antonieta-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisMercesCuritibaRoute = Route$187.update({
	id: "/montagem-moveis-merces-curitiba",
	path: "/montagem-moveis-merces-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisNovoMundoCuritibaRoute = Route$186.update({
	id: "/montagem-moveis-novo-mundo-curitiba",
	path: "/montagem-moveis-novo-mundo-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisOsascoColomboRoute = Route$185.update({
	id: "/montagem-moveis-osasco-colombo",
	path: "/montagem-moveis-osasco-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisPalmitalColomboRoute = Route$184.update({
	id: "/montagem-moveis-palmital-colombo",
	path: "/montagem-moveis-palmital-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisPedroMoroSaoJoseRoute = Route$183.update({
	id: "/montagem-moveis-pedro-moro-sao-jose",
	path: "/montagem-moveis-pedro-moro-sao-jose",
	getParentRoute: () => Route$393
});
var MontagemMoveisPinhaisRoute = Route$182.update({
	id: "/montagem-moveis-pinhais",
	path: "/montagem-moveis-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisPinheirinhoCuritibaRoute = Route$181.update({
	id: "/montagem-moveis-pinheirinho-curitiba",
	path: "/montagem-moveis-pinheirinho-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisPortaoCuritibaRoute = Route$180.update({
	id: "/montagem-moveis-portao-curitiba",
	path: "/montagem-moveis-portao-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisRocaGrandeColomboRoute = Route$179.update({
	id: "/montagem-moveis-roca-grande-colombo",
	path: "/montagem-moveis-roca-grande-colombo",
	getParentRoute: () => Route$393
});
var MontagemMoveisRondinhaCampoLargoRoute = Route$178.update({
	id: "/montagem-moveis-rondinha-campo-largo",
	path: "/montagem-moveis-rondinha-campo-largo",
	getParentRoute: () => Route$393
});
var MontagemMoveisSantaFelicidadeCuritibaRoute = Route$177.update({
	id: "/montagem-moveis-santa-felicidade-curitiba",
	path: "/montagem-moveis-santa-felicidade-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisSaoJoseDosPinhaisRoute = Route$176.update({
	id: "/montagem-moveis-sao-jose-dos-pinhais",
	path: "/montagem-moveis-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisSaoSilvestreCampoLargoRoute = Route$175.update({
	id: "/montagem-moveis-sao-silvestre-campo-largo",
	path: "/montagem-moveis-sao-silvestre-campo-largo",
	getParentRoute: () => Route$393
});
var MontagemMoveisSitioCercadoCuritibaRoute = Route$174.update({
	id: "/montagem-moveis-sitio-cercado-curitiba",
	path: "/montagem-moveis-sitio-cercado-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisTatuquaraCuritibaRoute = Route$173.update({
	id: "/montagem-moveis-tatuquara-curitiba",
	path: "/montagem-moveis-tatuquara-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisThomazCoelhoAraucariaRoute = Route$172.update({
	id: "/montagem-moveis-thomaz-coelho-araucaria",
	path: "/montagem-moveis-thomaz-coelho-araucaria",
	getParentRoute: () => Route$393
});
var MontagemMoveisUberabaCuritibaRoute = Route$171.update({
	id: "/montagem-moveis-uberaba-curitiba",
	path: "/montagem-moveis-uberaba-curitiba",
	getParentRoute: () => Route$393
});
var MontagemMoveisVargemGrandePinhaisRoute = Route$170.update({
	id: "/montagem-moveis-vargem-grande-pinhais",
	path: "/montagem-moveis-vargem-grande-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisVilaTarumaPinhaisRoute = Route$169.update({
	id: "/montagem-moveis-vila-taruma-pinhais",
	path: "/montagem-moveis-vila-taruma-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisWeissopolisPinhaisRoute = Route$168.update({
	id: "/montagem-moveis-weissopolis-pinhais",
	path: "/montagem-moveis-weissopolis-pinhais",
	getParentRoute: () => Route$393
});
var MontagemMoveisXaximCuritibaRoute = Route$167.update({
	id: "/montagem-moveis-xaxim-curitiba",
	path: "/montagem-moveis-xaxim-curitiba",
	getParentRoute: () => Route$393
});
var OrcamentoQuizRoute = Route$166.update({
	id: "/orcamento-quiz",
	path: "/orcamento-quiz",
	getParentRoute: () => Route$393
});
var OrdemDeServicoRoute = Route$165.update({
	id: "/ordem-de-servico",
	path: "/ordem-de-servico",
	getParentRoute: () => Route$393
});
var OutraCidadeRoute = Route$164.update({
	id: "/outra-cidade",
	path: "/outra-cidade",
	getParentRoute: () => Route$393
});
var PastaTermicaRoute = Route$163.update({
	id: "/pasta-termica",
	path: "/pasta-termica",
	getParentRoute: () => Route$393
});
var PatrocinadoresRoute = Route$162.update({
	id: "/patrocinadores",
	path: "/patrocinadores",
	getParentRoute: () => Route$393
});
var PinhaisRoute = Route$161.update({
	id: "/pinhais",
	path: "/pinhais",
	getParentRoute: () => Route$393
});
var PintorAraucariaRoute = Route$160.update({
	id: "/pintor-araucaria",
	path: "/pintor-araucaria",
	getParentRoute: () => Route$393
});
var PintorCampoLargoRoute = Route$159.update({
	id: "/pintor-campo-largo",
	path: "/pintor-campo-largo",
	getParentRoute: () => Route$393
});
var PintorColomboRoute = Route$158.update({
	id: "/pintor-colombo",
	path: "/pintor-colombo",
	getParentRoute: () => Route$393
});
var PintorCuritibaRoute = Route$157.update({
	id: "/pintor-curitiba",
	path: "/pintor-curitiba",
	getParentRoute: () => Route$393
});
var PintorPinhaisRoute = Route$156.update({
	id: "/pintor-pinhais",
	path: "/pintor-pinhais",
	getParentRoute: () => Route$393
});
var PintorSaoJoseDosPinhaisRoute = Route$155.update({
	id: "/pintor-sao-jose-dos-pinhais",
	path: "/pintor-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var PinturaRoute = Route$154.update({
	id: "/pintura",
	path: "/pintura",
	getParentRoute: () => Route$393
});
var PiraquaraRoute = Route$153.update({
	id: "/piraquara",
	path: "/piraquara",
	getParentRoute: () => Route$393
});
var PoliticaDeCookiesRoute = Route$152.update({
	id: "/politica-de-cookies",
	path: "/politica-de-cookies",
	getParentRoute: () => Route$393
});
var PoliticaDeCookiesEAnunciosRoute = Route$151.update({
	id: "/politica-de-cookies-e-anuncios",
	path: "/politica-de-cookies-e-anuncios",
	getParentRoute: () => Route$393
});
var PoliticaDePrivacidadeRoute = Route$150.update({
	id: "/politica-de-privacidade",
	path: "/politica-de-privacidade",
	getParentRoute: () => Route$393
});
var PoliticaPecasDoClienteRoute = Route$149.update({
	id: "/politica-pecas-do-cliente",
	path: "/politica-pecas-do-cliente",
	getParentRoute: () => Route$393
});
var PrecosRoute = Route$148.update({
	id: "/precos",
	path: "/precos",
	getParentRoute: () => Route$393
});
var PrecosEPoliticasRoute = Route$147.update({
	id: "/precos-e-politicas",
	path: "/precos-e-politicas",
	getParentRoute: () => Route$393
});
var PrivacidadeRoute = Route$146.update({
	id: "/privacidade",
	path: "/privacidade",
	getParentRoute: () => Route$393
});
var PublicidadeRoute = Route$145.update({
	id: "/publicidade",
	path: "/publicidade",
	getParentRoute: () => Route$393
});
var RecuperacaoDadosRoute = Route$144.update({
	id: "/recuperacao-dados",
	path: "/recuperacao-dados",
	getParentRoute: () => Route$393
});
var RedeWifiRoute = Route$143.update({
	id: "/rede-wifi",
	path: "/rede-wifi",
	getParentRoute: () => Route$393
});
var ReparoIphoneAraucariaRoute = Route$142.update({
	id: "/reparo-iphone-araucaria",
	path: "/reparo-iphone-araucaria",
	getParentRoute: () => Route$393
});
var ReparoIphoneCampoLargoRoute = Route$141.update({
	id: "/reparo-iphone-campo-largo",
	path: "/reparo-iphone-campo-largo",
	getParentRoute: () => Route$393
});
var ReparoIphoneColomboRoute = Route$140.update({
	id: "/reparo-iphone-colombo",
	path: "/reparo-iphone-colombo",
	getParentRoute: () => Route$393
});
var ReparoIphoneCuritibaRoute = Route$139.update({
	id: "/reparo-iphone-curitiba",
	path: "/reparo-iphone-curitiba",
	getParentRoute: () => Route$393
});
var ReparoIphonePinhaisRoute = Route$138.update({
	id: "/reparo-iphone-pinhais",
	path: "/reparo-iphone-pinhais",
	getParentRoute: () => Route$393
});
var ReparoIphoneSaoJoseDosPinhaisRoute = Route$137.update({
	id: "/reparo-iphone-sao-jose-dos-pinhais",
	path: "/reparo-iphone-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ReparoMacbookAraucariaRoute = Route$136.update({
	id: "/reparo-macbook-araucaria",
	path: "/reparo-macbook-araucaria",
	getParentRoute: () => Route$393
});
var ReparoMacbookCampoLargoRoute = Route$135.update({
	id: "/reparo-macbook-campo-largo",
	path: "/reparo-macbook-campo-largo",
	getParentRoute: () => Route$393
});
var ReparoMacbookColomboRoute = Route$134.update({
	id: "/reparo-macbook-colombo",
	path: "/reparo-macbook-colombo",
	getParentRoute: () => Route$393
});
var ReparoMacbookCuritibaRoute = Route$133.update({
	id: "/reparo-macbook-curitiba",
	path: "/reparo-macbook-curitiba",
	getParentRoute: () => Route$393
});
var ReparoMacbookPinhaisRoute = Route$132.update({
	id: "/reparo-macbook-pinhais",
	path: "/reparo-macbook-pinhais",
	getParentRoute: () => Route$393
});
var ReparoMacbookSaoJoseDosPinhaisRoute = Route$131.update({
	id: "/reparo-macbook-sao-jose-dos-pinhais",
	path: "/reparo-macbook-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoRoute = Route$130.update({
	id: "/reparo-placa-de-video",
	path: "/reparo-placa-de-video",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoAraucariaRoute = Route$129.update({
	id: "/reparo-placa-de-video-araucaria",
	path: "/reparo-placa-de-video-araucaria",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoCampoLargoRoute = Route$128.update({
	id: "/reparo-placa-de-video-campo-largo",
	path: "/reparo-placa-de-video-campo-largo",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoColomboRoute = Route$127.update({
	id: "/reparo-placa-de-video-colombo",
	path: "/reparo-placa-de-video-colombo",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoCuritibaRoute = Route$126.update({
	id: "/reparo-placa-de-video-curitiba",
	path: "/reparo-placa-de-video-curitiba",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoPinhaisRoute = Route$125.update({
	id: "/reparo-placa-de-video-pinhais",
	path: "/reparo-placa-de-video-pinhais",
	getParentRoute: () => Route$393
});
var ReparoPlacaDeVideoSaoJoseDosPinhaisRoute = Route$124.update({
	id: "/reparo-placa-de-video-sao-jose-dos-pinhais",
	path: "/reparo-placa-de-video-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var SaoJoseDosPinhaisRoute = Route$123.update({
	id: "/sao-jose-dos-pinhais",
	path: "/sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var SegurancaDosDadosRoute = Route$122.update({
	id: "/seguranca-dos-dados",
	path: "/seguranca-dos-dados",
	getParentRoute: () => Route$393
});
var ServicosRoute = Route$121.update({
	id: "/servicos",
	path: "/servicos",
	getParentRoute: () => Route$393
});
var SitemapStatusRoute = Route$120.update({
	id: "/sitemap-status",
	path: "/sitemap-status",
	getParentRoute: () => Route$393
});
var SobreRoute = Route$119.update({
	id: "/sobre",
	path: "/sobre",
	getParentRoute: () => Route$393
});
var SobreAssistenciaTecnicaRoute = Route$118.update({
	id: "/sobre-assistencia-tecnica",
	path: "/sobre-assistencia-tecnica",
	getParentRoute: () => Route$393
});
var SobreCftvRoute = Route$117.update({
	id: "/sobre-cftv",
	path: "/sobre-cftv",
	getParentRoute: () => Route$393
});
var SobreEletricaRoute = Route$116.update({
	id: "/sobre-eletrica",
	path: "/sobre-eletrica",
	getParentRoute: () => Route$393
});
var SobreHidraulicaRoute = Route$115.update({
	id: "/sobre-hidraulica",
	path: "/sobre-hidraulica",
	getParentRoute: () => Route$393
});
var SobreInformaticaRoute = Route$114.update({
	id: "/sobre-informatica",
	path: "/sobre-informatica",
	getParentRoute: () => Route$393
});
var SobreMaridoDeAluguelRoute = Route$113.update({
	id: "/sobre-marido-de-aluguel",
	path: "/sobre-marido-de-aluguel",
	getParentRoute: () => Route$393
});
var SobrePinturaRoute = Route$112.update({
	id: "/sobre-pintura",
	path: "/sobre-pintura",
	getParentRoute: () => Route$393
});
var SocialDebugRoute = Route$111.update({
	id: "/social-debug",
	path: "/social-debug",
	getParentRoute: () => Route$393
});
var StatusAnunciosRoute = Route$110.update({
	id: "/status-anuncios",
	path: "/status-anuncios",
	getParentRoute: () => Route$393
});
var StatusOsRoute = Route$109.update({
	id: "/status-os",
	path: "/status-os",
	getParentRoute: () => Route$393
});
var SuporteTecnicoRoute = Route$108.update({
	id: "/suporte-tecnico",
	path: "/suporte-tecnico",
	getParentRoute: () => Route$393
});
var TabelaDePrecosRoute = Route$107.update({
	id: "/tabela-de-precos",
	path: "/tabela-de-precos",
	getParentRoute: () => Route$393
});
var TecnicosRoute = Route$106.update({
	id: "/tecnicos",
	path: "/tecnicos",
	getParentRoute: () => Route$393
});
var TermosRoute = Route$105.update({
	id: "/termos",
	path: "/termos",
	getParentRoute: () => Route$393
});
var TermosDeUsoRoute = Route$104.update({
	id: "/termos-de-uso",
	path: "/termos-de-uso",
	getParentRoute: () => Route$393
});
var TermosEletronicosEInformaticaRoute = Route$103.update({
	id: "/termos-eletronicos-e-informatica",
	path: "/termos-eletronicos-e-informatica",
	getParentRoute: () => Route$393
});
var TermosOrcamentoPreAprovadoRoute = Route$102.update({
	id: "/termos-orcamento-pre-aprovado",
	path: "/termos-orcamento-pre-aprovado",
	getParentRoute: () => Route$393
});
var TriagemPreviewRoute = Route$101.update({
	id: "/triagem-preview",
	path: "/triagem-preview",
	getParentRoute: () => Route$393
});
var TrocaDisplayTvCuritibaRoute = Route$100.update({
	id: "/troca-display-tv-curitiba",
	path: "/troca-display-tv-curitiba",
	getParentRoute: () => Route$393
});
var TrocaHdSsdVideogameRoute = Route$99.update({
	id: "/troca-hd-ssd-videogame",
	path: "/troca-hd-ssd-videogame",
	getParentRoute: () => Route$393
});
var TrocaTelaTvColomboRoute = Route$98.update({
	id: "/troca-tela-tv-colombo",
	path: "/troca-tela-tv-colombo",
	getParentRoute: () => Route$393
});
var TrocaTelaTvCuritibaRoute = Route$97.update({
	id: "/troca-tela-tv-curitiba",
	path: "/troca-tela-tv-curitiba",
	getParentRoute: () => Route$393
});
var TrocaTelaTvPinhaisRoute = Route$96.update({
	id: "/troca-tela-tv-pinhais",
	path: "/troca-tela-tv-pinhais",
	getParentRoute: () => Route$393
});
var TrocaTelaTvSaoJoseDosPinhaisRoute = Route$95.update({
	id: "/troca-tela-tv-sao-jose-dos-pinhais",
	path: "/troca-tela-tv-sao-jose-dos-pinhais",
	getParentRoute: () => Route$393
});
var TvSmartCuritibaRoute = Route$94.update({
	id: "/tv-smart-curitiba",
	path: "/tv-smart-curitiba",
	getParentRoute: () => Route$393
});
var UpgradeHardwareRoute = Route$93.update({
	id: "/upgrade-hardware",
	path: "/upgrade-hardware",
	getParentRoute: () => Route$393
});
var UpgradeSsdVideogameRoute = Route$92.update({
	id: "/upgrade-ssd-videogame",
	path: "/upgrade-ssd-videogame",
	getParentRoute: () => Route$393
});
var AdminAnalyticsConversaoRoute = Route$91.update({
	id: "/analytics-conversao",
	path: "/analytics-conversao",
	getParentRoute: () => AdminRoute
});
var AdminArticleAssetsRoute = Route$90.update({
	id: "/article-assets",
	path: "/article-assets",
	getParentRoute: () => AdminRoute
});
var AdminConversoesRoute = Route$89.update({
	id: "/conversoes",
	path: "/conversoes",
	getParentRoute: () => AdminRoute
});
var AdminDepoimentosRoute = Route$88.update({
	id: "/depoimentos",
	path: "/depoimentos",
	getParentRoute: () => AdminRoute
});
var AdminDiagnosticosRoute = Route$87.update({
	id: "/diagnosticos",
	path: "/diagnosticos",
	getParentRoute: () => AdminRoute
});
var AdminFotosBairroRoute = Route$86.update({
	id: "/fotos-bairro",
	path: "/fotos-bairro",
	getParentRoute: () => AdminRoute
});
var AdminGoogleBusinessRoute = Route$85.update({
	id: "/google-business",
	path: "/google-business",
	getParentRoute: () => AdminRoute
});
var AdminLeadsRoute = Route$84.update({
	id: "/leads",
	path: "/leads",
	getParentRoute: () => AdminRoute
});
var AdminLeadsB2bRoute = Route$83.update({
	id: "/leads-b2b",
	path: "/leads-b2b",
	getParentRoute: () => AdminRoute
});
var AdminLocalizacaoRoute = Route$82.update({
	id: "/localizacao",
	path: "/localizacao",
	getParentRoute: () => AdminRoute
});
var AdminManifestoProvasRoute = Route$81.update({
	id: "/manifesto-provas",
	path: "/manifesto-provas",
	getParentRoute: () => AdminRoute
});
var AdminMatrizP0Route = Route$80.update({
	id: "/matriz-p0",
	path: "/matriz-p0",
	getParentRoute: () => AdminRoute
});
var AdminMetricasRoute = Route$79.update({
	id: "/metricas",
	path: "/metricas",
	getParentRoute: () => AdminRoute
});
var AdminOrdensServicoRoute = Route$78.update({
	id: "/ordens-servico",
	path: "/ordens-servico",
	getParentRoute: () => AdminRoute
});
var AdminOsAuditRoute = Route$77.update({
	id: "/os-audit",
	path: "/os-audit",
	getParentRoute: () => AdminRoute
});
var AdminParceirosRoute = Route$76.update({
	id: "/parceiros",
	path: "/parceiros",
	getParentRoute: () => AdminRoute
});
var AdminPrecosRoute = Route$75.update({
	id: "/precos",
	path: "/precos",
	getParentRoute: () => AdminRoute
});
var AdminQuizPhotosRoute = Route$74.update({
	id: "/quiz-photos",
	path: "/quiz-photos",
	getParentRoute: () => AdminRoute
});
var AdminQuizVsModalRoute = Route$73.update({
	id: "/quiz-vs-modal",
	path: "/quiz-vs-modal",
	getParentRoute: () => AdminRoute
});
var AdminRuntimeErrorsRoute = Route$72.update({
	id: "/runtime-errors",
	path: "/runtime-errors",
	getParentRoute: () => AdminRoute
});
var AdminSeoRoute = Route$71.update({
	id: "/seo",
	path: "/seo",
	getParentRoute: () => AdminRoute
});
var AdminSeoStatusRoute = Route$70.update({
	id: "/seo-status",
	path: "/seo-status",
	getParentRoute: () => AdminRoute
});
var AdminSitemapStatusRoute = Route$69.update({
	id: "/sitemap-status",
	path: "/sitemap-status",
	getParentRoute: () => AdminRoute
});
var AdminSolicitacoesRoute = Route$68.update({
	id: "/solicitacoes",
	path: "/solicitacoes",
	getParentRoute: () => AdminRoute
});
var AdminStorageAuditRoute = Route$67.update({
	id: "/storage-audit",
	path: "/storage-audit",
	getParentRoute: () => AdminRoute
});
var AdminTriagemRoute = Route$66.update({
	id: "/triagem",
	path: "/triagem",
	getParentRoute: () => AdminRoute
});
var AdminWebVitalsRoute = Route$65.update({
	id: "/web-vitals",
	path: "/web-vitals",
	getParentRoute: () => AdminRoute
});
var BairroAfonsoPenaSaoJoseRoute = Route$64.update({
	id: "/bairro/afonso-pena-sao-jose",
	path: "/bairro/afonso-pena-sao-jose",
	getParentRoute: () => Route$393
});
var BairroAguaVerdeCuritibaRoute = Route$63.update({
	id: "/bairro/agua-verde-curitiba",
	path: "/bairro/agua-verde-curitiba",
	getParentRoute: () => Route$393
});
var BairroBatelCuritibaRoute = Route$62.update({
	id: "/bairro/batel-curitiba",
	path: "/bairro/batel-curitiba",
	getParentRoute: () => Route$393
});
var BairroBoaVistaCuritibaRoute = Route$61.update({
	id: "/bairro/boa-vista-curitiba",
	path: "/bairro/boa-vista-curitiba",
	getParentRoute: () => Route$393
});
var BairroBoqueiraoCuritibaRoute = Route$60.update({
	id: "/bairro/boqueirao-curitiba",
	path: "/bairro/boqueirao-curitiba",
	getParentRoute: () => Route$393
});
var BairroCajuruCuritibaRoute = Route$59.update({
	id: "/bairro/cajuru-curitiba",
	path: "/bairro/cajuru-curitiba",
	getParentRoute: () => Route$393
});
var BairroCentroAraucariaRoute = Route$58.update({
	id: "/bairro/centro-araucaria",
	path: "/bairro/centro-araucaria",
	getParentRoute: () => Route$393
});
var BairroCentroCampoLargoRoute = Route$57.update({
	id: "/bairro/centro-campo-largo",
	path: "/bairro/centro-campo-largo",
	getParentRoute: () => Route$393
});
var BairroCentroColomboRoute = Route$56.update({
	id: "/bairro/centro-colombo",
	path: "/bairro/centro-colombo",
	getParentRoute: () => Route$393
});
var BairroCentroCuritibaRoute = Route$55.update({
	id: "/bairro/centro-curitiba",
	path: "/bairro/centro-curitiba",
	getParentRoute: () => Route$393
});
var BairroCentroPinhaisRoute = Route$54.update({
	id: "/bairro/centro-pinhais",
	path: "/bairro/centro-pinhais",
	getParentRoute: () => Route$393
});
var BairroCentroSaoJoseRoute = Route$53.update({
	id: "/bairro/centro-sao-jose",
	path: "/bairro/centro-sao-jose",
	getParentRoute: () => Route$393
});
var BairroPortaoCuritibaRoute = Route$52.update({
	id: "/bairro/portao-curitiba",
	path: "/bairro/portao-curitiba",
	getParentRoute: () => Route$393
});
var BairroSantaFelicidadeCuritibaRoute = Route$51.update({
	id: "/bairro/santa-felicidade-curitiba",
	path: "/bairro/santa-felicidade-curitiba",
	getParentRoute: () => Route$393
});
var BairroXaximCuritibaRoute = Route$50.update({
	id: "/bairro/xaxim-curitiba",
	path: "/bairro/xaxim-curitiba",
	getParentRoute: () => Route$393
});
var BlogSlugRoute = Route$49.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => BlogRoute
});
var CapitalSlugRoute = Route$48.update({
	id: "/capital/$slug",
	path: "/capital/$slug",
	getParentRoute: () => Route$393
});
var ChamadoConsultaRoute = Route$47.update({
	id: "/chamado/consulta",
	path: "/chamado/consulta",
	getParentRoute: () => Route$393
});
var ConsertoVideoGameBairroSlugRoute = Route$46.update({
	id: "/$bairroSlug",
	path: "/$bairroSlug",
	getParentRoute: () => ConsertoVideoGameRoute
});
var ConstrucaoSlugRoute = Route$45.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => ConstrucaoRoute
});
var EletronicosSlugRoute = Route$44.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => EletronicosRoute
});
var FacilitiesAbrirChamadoRoute = Route$43.update({
	id: "/abrir-chamado",
	path: "/abrir-chamado",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesAltoPadraoRoute = Route$42.update({
	id: "/alto-padrao",
	path: "/alto-padrao",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesCasesRoute = Route$41.update({
	id: "/cases",
	path: "/cases",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesChamadoRecebidoRoute = Route$40.update({
	id: "/chamado-recebido",
	path: "/chamado-recebido",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesChecklistPmocRoute = Route$39.update({
	id: "/checklist-pmoc",
	path: "/checklist-pmoc",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesCondominiosRoute = Route$38.update({
	id: "/condominios",
	path: "/condominios",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesGarantia15AnosRoute = Route$37.update({
	id: "/garantia-15-anos",
	path: "/garantia-15-anos",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesGarantia30AnosRoute = Route$36.update({
	id: "/garantia-30-anos",
	path: "/garantia-30-anos",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesImobiliariasRoute = Route$35.update({
	id: "/imobiliarias",
	path: "/imobiliarias",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesManutencaoPredialCuritibaRoute = Route$34.update({
	id: "/manutencao-predial-curitiba",
	path: "/manutencao-predial-curitiba",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesOQueEFacilitiesRoute = Route$33.update({
	id: "/o-que-e-facilities",
	path: "/o-que-e-facilities",
	getParentRoute: () => FacilitiesRoute
});
var FacilitiesZeladoriaPredialCuritibaRoute = Route$32.update({
	id: "/zeladoria-predial-curitiba",
	path: "/zeladoria-predial-curitiba",
	getParentRoute: () => FacilitiesRoute
});
var GuiasComoEscolherUmaWorkstationRoute = Route$31.update({
	id: "/guias/como-escolher-uma-workstation",
	path: "/guias/como-escolher-uma-workstation",
	getParentRoute: () => Route$393
});
var GuiasOrganizacaoDeTiParaPequenosEscritoriosRoute = Route$30.update({
	id: "/guias/organizacao-de-ti-para-pequenos-escritorios",
	path: "/guias/organizacao-de-ti-para-pequenos-escritorios",
	getParentRoute: () => Route$393
});
var HidraulicaCitySlugRoute = Route$29.update({
	id: "/$citySlug",
	path: "/$citySlug",
	getParentRoute: () => HidraulicaRoute
});
var InterfonesCitySlugRoute = Route$28.update({
	id: "/$citySlug",
	path: "/$citySlug",
	getParentRoute: () => InterfonesRoute
});
var LocalSlugRoute = Route$27.update({
	id: "/local/$slug",
	path: "/local/$slug",
	getParentRoute: () => Route$393
});
var MarcaSlugRoute = Route$26.update({
	id: "/marca/$slug",
	path: "/marca/$slug",
	getParentRoute: () => Route$393
});
var PmocVerificarRoute = Route$25.update({
	id: "/pmoc/verificar",
	path: "/pmoc/verificar",
	getParentRoute: () => Route$393
});
var ProblemasComputadorLentoRoute = Route$24.update({
	id: "/problemas/computador-lento",
	path: "/problemas/computador-lento",
	getParentRoute: () => Route$393
});
var ProblemasNotebookNaoLigaRoute = Route$23.update({
	id: "/problemas/notebook-nao-liga",
	path: "/problemas/notebook-nao-liga",
	getParentRoute: () => Route$393
});
var ServicosBackupParaEmpresasRoute = Route$22.update({
	id: "/backup-para-empresas",
	path: "/backup-para-empresas",
	getParentRoute: () => ServicosRoute
});
var ServicosConsertoMonitorRoute = Route$21.update({
	id: "/conserto-monitor",
	path: "/conserto-monitor",
	getParentRoute: () => ServicosRoute
});
var ServicosConsertoPlacaRoute = Route$20.update({
	id: "/conserto-placa",
	path: "/conserto-placa",
	getParentRoute: () => ServicosRoute
});
var ServicosConsertoTvRoute = Route$19.update({
	id: "/conserto-tv",
	path: "/conserto-tv",
	getParentRoute: () => ServicosRoute
});
var ServicosManutencaoDeComputadorRoute = Route$18.update({
	id: "/manutencao-de-computador",
	path: "/manutencao-de-computador",
	getParentRoute: () => ServicosRoute
});
var ServicosManutencaoPreventivaEmpresasRoute = Route$17.update({
	id: "/manutencao-preventiva-empresas",
	path: "/manutencao-preventiva-empresas",
	getParentRoute: () => ServicosRoute
});
var ServicosMontagemDePcRoute = Route$16.update({
	id: "/montagem-de-pc",
	path: "/montagem-de-pc",
	getParentRoute: () => ServicosRoute
});
var ServicosPcGamerRoute = Route$15.update({
	id: "/pc-gamer",
	path: "/pc-gamer",
	getParentRoute: () => ServicosRoute
});
var ServicosRedesEWifiRoute = Route$14.update({
	id: "/redes-e-wifi",
	path: "/redes-e-wifi",
	getParentRoute: () => ServicosRoute
});
var ServicosUpgradeSsdRamRoute = Route$13.update({
	id: "/upgrade-ssd-ram",
	path: "/upgrade-ssd-ram",
	getParentRoute: () => ServicosRoute
});
var TecnicosSlugRoute = Route$12.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => TecnicosRoute
});
var DotlovableOauthConsentRoute = Route$11.update({
	id: "/.lovable/oauth/consent",
	path: "/.lovable/oauth/consent",
	getParentRoute: () => Route$393
});
var ApiFnNameRoute = Route$10.update({
	id: "/api/fn/$name",
	path: "/api/fn/$name",
	getParentRoute: () => Route$393
});
var BlogCategoriaCategorySlugRoute = Route$9.update({
	id: "/categoria/$categorySlug",
	path: "/categoria/$categorySlug",
	getParentRoute: () => BlogRoute
});
var ConsertoTvSmartBairroCidadeBairroRoute = Route$8.update({
	id: "/conserto-tv-smart-bairro/$cidade/$bairro",
	path: "/conserto-tv-smart-bairro/$cidade/$bairro",
	getParentRoute: () => Route$393
});
var ConstrucaoSlugBairroRoute = Route$7.update({
	id: "/$bairro",
	path: "/$bairro",
	getParentRoute: () => ConstrucaoSlugRoute
});
var EletronicosSlugBairroSlugRoute = Route$6.update({
	id: "/$bairroSlug",
	path: "/$bairroSlug",
	getParentRoute: () => EletronicosSlugRoute
});
var FacilitiesCasesSlugRoute = Route$5.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => FacilitiesCasesRoute
});
var HidraulicaCitySlugBairroSlugRoute = Route$4.update({
	id: "/$bairroSlug",
	path: "/$bairroSlug",
	getParentRoute: () => HidraulicaCitySlugRoute
});
var InterfonesCitySlugBairroSlugRoute = Route$3.update({
	id: "/$bairroSlug",
	path: "/$bairroSlug",
	getParentRoute: () => InterfonesCitySlugRoute
});
var ServicosMontagemDePcComoFuncionaRoute = Route$2.update({
	id: "/como-funciona",
	path: "/como-funciona",
	getParentRoute: () => ServicosMontagemDePcRoute
});
var TecnicosServicoSlugBairroCidadeSlugRoute = Route$1.update({
	id: "/$servicoSlug/$bairroCidadeSlug",
	path: "/$servicoSlug/$bairroCidadeSlug",
	getParentRoute: () => TecnicosRoute
});
var BlogCategoriaCategorySlugCidadeSlugRoute = Route.update({
	id: "/$cidadeSlug",
	path: "/$cidadeSlug",
	getParentRoute: () => BlogCategoriaCategorySlugRoute
});
var AdminRouteChildren = {
	AdminAnalyticsConversaoRoute,
	AdminArticleAssetsRoute,
	AdminConversoesRoute,
	AdminDepoimentosRoute,
	AdminDiagnosticosRoute,
	AdminFotosBairroRoute,
	AdminGoogleBusinessRoute,
	AdminLeadsRoute,
	AdminLeadsB2bRoute,
	AdminLocalizacaoRoute,
	AdminManifestoProvasRoute,
	AdminMatrizP0Route,
	AdminMetricasRoute,
	AdminOrdensServicoRoute,
	AdminOsAuditRoute,
	AdminParceirosRoute,
	AdminPrecosRoute,
	AdminQuizPhotosRoute,
	AdminQuizVsModalRoute,
	AdminRuntimeErrorsRoute,
	AdminSeoRoute,
	AdminSeoStatusRoute,
	AdminSitemapStatusRoute,
	AdminSolicitacoesRoute,
	AdminStorageAuditRoute,
	AdminTriagemRoute,
	AdminWebVitalsRoute
};
var AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
var BlogCategoriaCategorySlugRouteChildren = { BlogCategoriaCategorySlugCidadeSlugRoute };
var BlogRouteChildren = {
	BlogSlugRoute,
	BlogCategoriaCategorySlugRoute: BlogCategoriaCategorySlugRoute._addFileChildren(BlogCategoriaCategorySlugRouteChildren)
};
var BlogRouteWithChildren = BlogRoute._addFileChildren(BlogRouteChildren);
var ConsertoVideoGameRouteChildren = { ConsertoVideoGameBairroSlugRoute };
var ConsertoVideoGameRouteWithChildren = ConsertoVideoGameRoute._addFileChildren(ConsertoVideoGameRouteChildren);
var ConstrucaoSlugRouteChildren = { ConstrucaoSlugBairroRoute };
var ConstrucaoRouteChildren = { ConstrucaoSlugRoute: ConstrucaoSlugRoute._addFileChildren(ConstrucaoSlugRouteChildren) };
var ConstrucaoRouteWithChildren = ConstrucaoRoute._addFileChildren(ConstrucaoRouteChildren);
var EletronicosSlugRouteChildren = { EletronicosSlugBairroSlugRoute };
var EletronicosRouteChildren = { EletronicosSlugRoute: EletronicosSlugRoute._addFileChildren(EletronicosSlugRouteChildren) };
var EletronicosRouteWithChildren = EletronicosRoute._addFileChildren(EletronicosRouteChildren);
var FacilitiesCasesRouteChildren = { FacilitiesCasesSlugRoute };
var FacilitiesRouteChildren = {
	FacilitiesAbrirChamadoRoute,
	FacilitiesAltoPadraoRoute,
	FacilitiesCasesRoute: FacilitiesCasesRoute._addFileChildren(FacilitiesCasesRouteChildren),
	FacilitiesChamadoRecebidoRoute,
	FacilitiesChecklistPmocRoute,
	FacilitiesCondominiosRoute,
	FacilitiesGarantia15AnosRoute,
	FacilitiesGarantia30AnosRoute,
	FacilitiesImobiliariasRoute,
	FacilitiesManutencaoPredialCuritibaRoute,
	FacilitiesOQueEFacilitiesRoute,
	FacilitiesZeladoriaPredialCuritibaRoute
};
var FacilitiesRouteWithChildren = FacilitiesRoute._addFileChildren(FacilitiesRouteChildren);
var HidraulicaCitySlugRouteChildren = { HidraulicaCitySlugBairroSlugRoute };
var HidraulicaRouteChildren = { HidraulicaCitySlugRoute: HidraulicaCitySlugRoute._addFileChildren(HidraulicaCitySlugRouteChildren) };
var HidraulicaRouteWithChildren = HidraulicaRoute._addFileChildren(HidraulicaRouteChildren);
var InterfonesCitySlugRouteChildren = { InterfonesCitySlugBairroSlugRoute };
var InterfonesRouteChildren = { InterfonesCitySlugRoute: InterfonesCitySlugRoute._addFileChildren(InterfonesCitySlugRouteChildren) };
var InterfonesRouteWithChildren = InterfonesRoute._addFileChildren(InterfonesRouteChildren);
var ServicosMontagemDePcRouteChildren = { ServicosMontagemDePcComoFuncionaRoute };
var ServicosRouteChildren = {
	ServicosBackupParaEmpresasRoute,
	ServicosConsertoMonitorRoute,
	ServicosConsertoPlacaRoute,
	ServicosConsertoTvRoute,
	ServicosManutencaoDeComputadorRoute,
	ServicosManutencaoPreventivaEmpresasRoute,
	ServicosMontagemDePcRoute: ServicosMontagemDePcRoute._addFileChildren(ServicosMontagemDePcRouteChildren),
	ServicosPcGamerRoute,
	ServicosRedesEWifiRoute,
	ServicosUpgradeSsdRamRoute
};
var ServicosRouteWithChildren = ServicosRoute._addFileChildren(ServicosRouteChildren);
var TecnicosRouteChildren = {
	TecnicosSlugRoute,
	TecnicosServicoSlugBairroCidadeSlugRoute
};
var rootRouteChildren = {
	IndexRoute,
	AcompanharOsRoute,
	AdminRoute: AdminRouteWithChildren,
	AgendarDiagnosticoRoute,
	AjudaUrgenteRoute,
	AlarmesRoute,
	AlarmesPilarRoute,
	AlarmesChar123citySlugChar125Route,
	ArCondicionadoRoute,
	AraucariaRoute,
	AreasAtendidasRoute,
	AssistenciaPremiumRoute,
	AssistenciaTecnicaRoute,
	AssistenciaTecnicaAraucariaRoute,
	AssistenciaTecnicaCampoLargoRoute,
	AssistenciaTecnicaColomboRoute,
	AssistenciaTecnicaCuritibaRoute,
	AssistenciaTecnicaEmpresasCuritibaRoute,
	AssistenciaTecnicaPinhaisRoute,
	AssistenciaTecnicaSaoJoseDosPinhaisRoute,
	AtendimentoRemotoRoute,
	AuthRoute,
	AvaliacoesRoute,
	AvaliarRoute,
	BackupDadosRoute,
	BairrosAtendidosRoute,
	BlogRoute: BlogRouteWithChildren,
	BuscaRoute,
	BuscarRoute,
	CadastroPrestadorRoute,
	CampoLargoRoute,
	CasesB2bRoute,
	CftvRoute,
	CftvAraucariaRoute,
	CftvCampoLargoRoute,
	CftvColomboRoute,
	CftvCuritibaRoute,
	CftvPinhaisRoute,
	CftvSaoJoseDosPinhaisRoute,
	ChaveiroRoute,
	CidadesAtendidasRoute,
	CidadesAtendidosRoute,
	ColomboRoute,
	ComoAvaliarRoute,
	ComoEscolherTecnicoPrecoPrazoRoute,
	ComoFuncionaRoute,
	ComunidadeRoute,
	ConfiguracaoWifiColomboRoute,
	ConfiguracaoWifiCuritibaRoute,
	ConfiguracaoWifiPinhaisRoute,
	ConfiguracaoWifiSaoJoseDosPinhaisRoute,
	ConsertoAmplificadorRoute,
	ConsertoArCondicionadoRoute,
	ConsertoArCondicionadoColomboRoute,
	ConsertoArCondicionadoCuritibaRoute,
	ConsertoArCondicionadoPinhaisRoute,
	ConsertoArCondicionadoSaoJoseDosPinhaisRoute,
	ConsertoCaixaDeSomRoute,
	ConsertoConsoleRoute,
	ConsertoDisplayTvRoute,
	ConsertoFerramentasRoute,
	ConsertoFogaoRoute,
	ConsertoFonteScooterRoute,
	ConsertoGeladeiraRoute,
	ConsertoGeladeiraColomboRoute,
	ConsertoGeladeiraCuritibaRoute,
	ConsertoGeladeiraPinhaisRoute,
	ConsertoGeladeiraSaoJoseDosPinhaisRoute,
	ConsertoMaquinaDeLavarRoute,
	ConsertoMaquinaDeLavarColomboRoute,
	ConsertoMaquinaDeLavarCuritibaRoute,
	ConsertoMaquinaDeLavarPinhaisRoute,
	ConsertoMaquinaDeLavarSaoJoseDosPinhaisRoute,
	ConsertoMicroOndasRoute,
	ConsertoMicroSystemRoute,
	ConsertoMonitorRoute,
	ConsertoPlacaRoute,
	ConsertoPlacaEletronicaRoute,
	ConsertoRadioRoute,
	ConsertoSomAudioRoute,
	ConsertoTelaTvRoute,
	ConsertoTvRoute,
	ConsertoTvColomboRoute,
	ConsertoTvCuritibaRoute,
	ConsertoTvPinhaisRoute,
	ConsertoTvRokuRoute,
	ConsertoTvSaoJoseDosPinhaisRoute,
	ConsertoTvSmartColomboRoute,
	ConsertoTvSmartCuritibaRoute,
	ConsertoTvSmartPinhaisRoute,
	ConsertoTvSmartSaoJoseDosPinhaisRoute,
	ConsertoTvTclRoute,
	ConsertoTvTclRokuRoute,
	ConsertoVideoGameRoute: ConsertoVideoGameRouteWithChildren,
	ConsertoVideogameRoute,
	ConstrucaoRoute: ConstrucaoRouteWithChildren,
	ContatoRoute,
	CuritibaRoute,
	DepoimentosRoute,
	DiretorioDeLocalidadesRoute,
	DrywallRoute,
	EletricaRoute,
	EletricaCuritibaRoute,
	EletricistaAraucariaRoute,
	EletricistaCampoLargoRoute,
	EletricistaColomboRoute,
	EletricistaCuritibaRoute,
	EletricistaPinhaisRoute,
	EletricistaSaoJoseDosPinhaisRoute,
	EletronicosRoute: EletronicosRouteWithChildren,
	EncanadorAraucariaRoute,
	EncanadorCampoLargoRoute,
	EncanadorColomboRoute,
	EncanadorCuritibaRoute,
	EncanadorPinhaisRoute,
	EncanadorSaoJoseDosPinhaisRoute,
	ExcluirMeusDadosRoute,
	ExclusaoDeDadosRoute,
	FacilitiesRoute: FacilitiesRouteWithChildren,
	FaqAssistenciaTecnicaRoute,
	FaqCftvRoute,
	FaqEletricaRoute,
	FaqHidraulicaRoute,
	FaqInformaticaRoute,
	FaqMaridoDeAluguelRoute,
	FaqMontagemMoveisRoute,
	FaqPinturaRoute,
	FechadurasRoute,
	FormatacaoComputadorRoute,
	GarantiasRoute,
	GuiaTecnicoInformaticaRoute,
	GuinchoRoute,
	HidraulicaRoute: HidraulicaRouteWithChildren,
	HidraulicaCuritibaRoute,
	HubPrestadoresRoute,
	InformaticaRoute,
	InformaticaAraucariaRoute,
	InformaticaCampoLargoRoute,
	InformaticaColomboRoute,
	InformaticaCuritibaRoute,
	InformaticaPinhaisRoute,
	InformaticaSaoJoseDosPinhaisRoute,
	InstalacaoWifiCuritibaRoute,
	InterfonesRoute: InterfonesRouteWithChildren,
	InterfoniaRoute,
	InterfoniaChar123citySlugChar125Route,
	LgpdRoute,
	LimpezaVirusRoute,
	LocaisRoute,
	ManutencaoNotebookRoute,
	MapaDoSiteRoute,
	MaridoDeAluguelRoute,
	MaridoDeAluguelAraucariaRoute,
	MaridoDeAluguelCampoLargoRoute,
	MaridoDeAluguelColomboRoute,
	MaridoDeAluguelCuritibaRoute,
	MaridoDeAluguelPinhaisRoute,
	MaridoDeAluguelSaoJoseDosPinhaisRoute,
	MeuCadastroPrestadorRoute,
	ModelosWhatsappRoute,
	MontagemMoveisRoute,
	MontagemMoveisAfonsoPenaSaoJoseRoute,
	MontagemMoveisAguaVerdeCuritibaRoute,
	MontagemMoveisAltoMaracanaColomboRoute,
	MontagemMoveisAraucariaRoute,
	MontagemMoveisAristocrataSaoJoseRoute,
	MontagemMoveisAtubaColomboRoute,
	MontagemMoveisBacacheriCuritibaRoute,
	MontagemMoveisBatelCuritibaRoute,
	MontagemMoveisBigorrilhoCuritibaRoute,
	MontagemMoveisBoaVistaCuritibaRoute,
	MontagemMoveisBoqueiraoCuritibaRoute,
	MontagemMoveisBoqueiraoSaoJoseRoute,
	MontagemMoveisCabralCuritibaRoute,
	MontagemMoveisCachoeiraAraucariaRoute,
	MontagemMoveisCajuruCuritibaRoute,
	MontagemMoveisCampoLargoRoute,
	MontagemMoveisCapaoRasoCuritibaRoute,
	MontagemMoveisCentroAraucariaRoute,
	MontagemMoveisCentroCampoLargoRoute,
	MontagemMoveisCentroColomboRoute,
	MontagemMoveisCentroCuritibaRoute,
	MontagemMoveisCentroPinhaisRoute,
	MontagemMoveisCentroSaoJoseDosPinhaisRoute,
	MontagemMoveisChapadaAraucariaRoute,
	MontagemMoveisCicCuritibaRoute,
	MontagemMoveisCidadeJardimSaoJoseRoute,
	MontagemMoveisColomboRoute,
	MontagemMoveisColoniaRioGrandeSaoJoseRoute,
	MontagemMoveisCosteiraAraucariaRoute,
	MontagemMoveisCristoReiCuritibaRoute,
	MontagemMoveisCruzeiroSaoJoseRoute,
	MontagemMoveisCuritibaRoute,
	MontagemMoveisEmilianoPernetaPinhaisRoute,
	MontagemMoveisEstanciaPinhaisRoute,
	MontagemMoveisFerrariaCampoLargoRoute,
	MontagemMoveisGuaraitubaColomboRoute,
	MontagemMoveisGuatupeSaoJoseRoute,
	MontagemMoveisIguacuAraucariaRoute,
	MontagemMoveisIpeSaoJoseRoute,
	MontagemMoveisJardimBomPastorCampoLargoRoute,
	MontagemMoveisJardimBotanicoCuritibaRoute,
	MontagemMoveisJuveveCuritibaRoute,
	MontagemMoveisMaracanaColomboRoute,
	MontagemMoveisMariaAntonietaPinhaisRoute,
	MontagemMoveisMercesCuritibaRoute,
	MontagemMoveisNovoMundoCuritibaRoute,
	MontagemMoveisOsascoColomboRoute,
	MontagemMoveisPalmitalColomboRoute,
	MontagemMoveisPedroMoroSaoJoseRoute,
	MontagemMoveisPinhaisRoute,
	MontagemMoveisPinheirinhoCuritibaRoute,
	MontagemMoveisPortaoCuritibaRoute,
	MontagemMoveisRocaGrandeColomboRoute,
	MontagemMoveisRondinhaCampoLargoRoute,
	MontagemMoveisSantaFelicidadeCuritibaRoute,
	MontagemMoveisSaoJoseDosPinhaisRoute,
	MontagemMoveisSaoSilvestreCampoLargoRoute,
	MontagemMoveisSitioCercadoCuritibaRoute,
	MontagemMoveisTatuquaraCuritibaRoute,
	MontagemMoveisThomazCoelhoAraucariaRoute,
	MontagemMoveisUberabaCuritibaRoute,
	MontagemMoveisVargemGrandePinhaisRoute,
	MontagemMoveisVilaTarumaPinhaisRoute,
	MontagemMoveisWeissopolisPinhaisRoute,
	MontagemMoveisXaximCuritibaRoute,
	OrcamentoQuizRoute,
	OrdemDeServicoRoute,
	OutraCidadeRoute,
	PastaTermicaRoute,
	PatrocinadoresRoute,
	PinhaisRoute,
	PintorAraucariaRoute,
	PintorCampoLargoRoute,
	PintorColomboRoute,
	PintorCuritibaRoute,
	PintorPinhaisRoute,
	PintorSaoJoseDosPinhaisRoute,
	PinturaRoute,
	PiraquaraRoute,
	PoliticaDeCookiesRoute,
	PoliticaDeCookiesEAnunciosRoute,
	PoliticaDePrivacidadeRoute,
	PoliticaPecasDoClienteRoute,
	PrecosRoute,
	PrecosEPoliticasRoute,
	PrivacidadeRoute,
	PublicidadeRoute,
	RecuperacaoDadosRoute,
	RedeWifiRoute,
	ReparoIphoneAraucariaRoute,
	ReparoIphoneCampoLargoRoute,
	ReparoIphoneColomboRoute,
	ReparoIphoneCuritibaRoute,
	ReparoIphonePinhaisRoute,
	ReparoIphoneSaoJoseDosPinhaisRoute,
	ReparoMacbookAraucariaRoute,
	ReparoMacbookCampoLargoRoute,
	ReparoMacbookColomboRoute,
	ReparoMacbookCuritibaRoute,
	ReparoMacbookPinhaisRoute,
	ReparoMacbookSaoJoseDosPinhaisRoute,
	ReparoPlacaDeVideoRoute,
	ReparoPlacaDeVideoAraucariaRoute,
	ReparoPlacaDeVideoCampoLargoRoute,
	ReparoPlacaDeVideoColomboRoute,
	ReparoPlacaDeVideoCuritibaRoute,
	ReparoPlacaDeVideoPinhaisRoute,
	ReparoPlacaDeVideoSaoJoseDosPinhaisRoute,
	SaoJoseDosPinhaisRoute,
	SegurancaDosDadosRoute,
	ServicosRoute: ServicosRouteWithChildren,
	SitemapStatusRoute,
	SobreRoute,
	SobreAssistenciaTecnicaRoute,
	SobreCftvRoute,
	SobreEletricaRoute,
	SobreHidraulicaRoute,
	SobreInformaticaRoute,
	SobreMaridoDeAluguelRoute,
	SobrePinturaRoute,
	SocialDebugRoute,
	StatusAnunciosRoute,
	StatusOsRoute,
	SuporteTecnicoRoute,
	TabelaDePrecosRoute,
	TecnicosRoute: TecnicosRoute._addFileChildren(TecnicosRouteChildren),
	TermosRoute,
	TermosDeUsoRoute,
	TermosEletronicosEInformaticaRoute,
	TermosOrcamentoPreAprovadoRoute,
	TriagemPreviewRoute,
	TrocaDisplayTvCuritibaRoute,
	TrocaHdSsdVideogameRoute,
	TrocaTelaTvColomboRoute,
	TrocaTelaTvCuritibaRoute,
	TrocaTelaTvPinhaisRoute,
	TrocaTelaTvSaoJoseDosPinhaisRoute,
	TvSmartCuritibaRoute,
	UpgradeHardwareRoute,
	UpgradeSsdVideogameRoute,
	BairroAfonsoPenaSaoJoseRoute,
	BairroAguaVerdeCuritibaRoute,
	BairroBatelCuritibaRoute,
	BairroBoaVistaCuritibaRoute,
	BairroBoqueiraoCuritibaRoute,
	BairroCajuruCuritibaRoute,
	BairroCentroAraucariaRoute,
	BairroCentroCampoLargoRoute,
	BairroCentroColomboRoute,
	BairroCentroCuritibaRoute,
	BairroCentroPinhaisRoute,
	BairroCentroSaoJoseRoute,
	BairroPortaoCuritibaRoute,
	BairroSantaFelicidadeCuritibaRoute,
	BairroXaximCuritibaRoute,
	CapitalSlugRoute,
	ChamadoConsultaRoute,
	GuiasComoEscolherUmaWorkstationRoute,
	GuiasOrganizacaoDeTiParaPequenosEscritoriosRoute,
	LocalSlugRoute,
	MarcaSlugRoute,
	PmocVerificarRoute,
	ProblemasComputadorLentoRoute,
	ProblemasNotebookNaoLigaRoute,
	DotlovableOauthConsentRoute,
	ApiFnNameRoute,
	ConsertoTvSmartBairroCidadeBairroRoute
};
var routeTree = Route$393._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
