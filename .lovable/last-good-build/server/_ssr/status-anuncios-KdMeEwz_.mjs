import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Hn as CircleCheck, Y as RefreshCw, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as CardContent, t as Card } from "./card-C1lk71_d.mjs";
import { i as hasAdsConsent, o as readConsentPreferences, s as resetAdsConsent, t as ADSENSE_CLIENT } from "./ads-BhmM6Du-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/status-anuncios-KdMeEwz_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PUBLISHER = "pub-3762170279587706";
var Row = ({ label, ok, detail }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-start gap-3 py-3 border-b last:border-b-0",
	children: [ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
		className: "mt-0.5 h-4 w-4 text-green-600 shrink-0",
		"aria-hidden": true
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
		className: "mt-0.5 h-4 w-4 text-amber-500 shrink-0",
		"aria-hidden": true
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm text-muted-foreground break-all",
			children: detail
		})]
	})]
});
var StatusAnuncios = () => {
	const [checks, setChecks] = (0, import_react.useState)(null);
	const [checkedAt, setCheckedAt] = (0, import_react.useState)("");
	const run = (0, import_react.useCallback)(async () => {
		setChecks(null);
		const result = [];
		try {
			const res = await fetch("/ads.txt", { cache: "no-store" });
			const line = (res.ok ? await res.text() : "").split("\n").map((l) => l.trim()).find((l) => !l.startsWith("#") && l.includes(PUBLISHER));
			const parts = (line || "").split(",").map((s) => s.trim());
			const valid = !!line && parts[0] === "google.com" && parts[2] === "DIRECT" && parts[3] === "f08c47fec0942fa0";
			result.push({
				label: "/ads.txt publicado",
				ok: res.ok && valid,
				detail: res.ok ? valid ? line : "Arquivo encontrado, mas sem a linha válida do publisher." : `HTTP ${res.status} ao buscar /ads.txt`
			});
		} catch (e) {
			result.push({
				label: "/ads.txt publicado",
				ok: false,
				detail: `Falha na requisição: ${e.message}`
			});
		}
		const meta = document.head.querySelector("meta[name=\"google-adsense-account\"]")?.getAttribute("content");
		result.push({
			label: "Metatag google-adsense-account",
			ok: meta === ADSENSE_CLIENT,
			detail: meta ? meta : "Metatag ausente no <head>."
		});
		try {
			const reportResponse = await fetch("/relatorios/ads-seo-status.json", { cache: "no-store" });
			const report = reportResponse.ok ? await reportResponse.json() : null;
			result.push({
				label: "Gate do último deploy",
				ok: report?.status === "ok",
				detail: report ? `${report.checks.filter((check) => check.ok).length}/${report.checks.length} verificações aprovadas em ${new Date(report.generatedAt).toLocaleString("pt-BR")}.` : "Relatório do deploy ainda não publicado."
			});
		} catch {
			result.push({
				label: "Gate do último deploy",
				ok: false,
				detail: "Relatório do deploy indisponível."
			});
		}
		const granted = hasAdsConsent();
		const preferences = readConsentPreferences();
		result.push({
			label: "Consentimento de anúncios (LGPD)",
			ok: true,
			detail: granted ? "Aceito — personalização liberada (Consent Mode v2: granted)." : `Bloqueado — anúncios personalizados denied; analytics ${preferences.analytics ? "granted" : "denied"}.`
		});
		result.push({
			label: "Script adsbygoogle carregado",
			ok: granted === !!document.querySelector("script[data-mds-adsense=\"1\"]"),
			detail: document.querySelector("script[data-mds-adsense=\"1\"]") ? "Carregado após o aceite." : "Não carregado (comportamento esperado sem consentimento)."
		});
		setChecks(result);
		setCheckedAt((/* @__PURE__ */ new Date()).toLocaleString("pt-BR"));
	}, []);
	(0, import_react.useEffect)(() => {
		run();
	}, [run]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Status de anúncios e privacidade | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Verificação pública do ads.txt, da metatag do AdSense e do estado do consentimento de anúncios do site Mestre dos Serviços."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,follow"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/status-anuncios"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1 container py-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl md:text-3xl font-bold",
							children: "Status de anúncios e privacidade"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground max-w-2xl",
							children: [
								"Verificação em tempo real do arquivo ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/ads.txt" }),
								", da metatag de verificação do AdSense e do estado atual do consentimento de anúncios neste navegador."
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: "Verificações"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => void run(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									className: "h-4 w-4 mr-1.5",
									"aria-hidden": true
								}), " Reexecutar"]
							})]
						}), checks ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [checks.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, { ...c }, c.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "pt-3 text-xs text-muted-foreground",
							children: ["Última verificação: ", checkedAt]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground py-4",
							children: "Verificando…"
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold",
								children: "Documentos e preferências"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "text-sm space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/ads.txt",
										className: "text-primary underline",
										target: "_blank",
										rel: "noopener noreferrer",
										children: "Ver /ads.txt"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-de-cookies-e-anuncios",
										className: "text-primary underline",
										children: "Política de Cookies e Anúncios"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-de-privacidade",
										className: "text-primary underline",
										children: "Política de Privacidade"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-de-uso",
										className: "text-primary underline",
										children: "Termos de Uso"
									}) })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => {
									resetAdsConsent();
									window.dispatchEvent(new CustomEvent("mds-consent-reopen"));
									run();
								},
								children: "Gerenciar preferências de cookies"
							})
						]
					}) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = StatusAnuncios;
//#endregion
export { SplitComponent as component };
