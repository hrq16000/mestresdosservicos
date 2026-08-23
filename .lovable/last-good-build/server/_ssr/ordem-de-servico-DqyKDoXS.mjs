import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { hn as FilePenLine } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceOrderForm } from "./ServiceOrderForm-Kj_JJYm4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ordem-de-servico-AKmYIRdZ.js
var import_jsx_runtime = require_jsx_runtime();
var OrdemDeServico = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Abrir Ordem de Serviço | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Registre sua Ordem de Serviço formal: dados, mídia obrigatória, ciência de valores (R$ 99,99 / R$ 299,99 após 24h) e aceite dos termos."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: "https://www.mestredosservicos.com.br/ordem-de-servico"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,follow"
	})
] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "min-h-screen flex flex-col",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			id: "main-content",
			className: "flex-1 py-10 md:py-14 bg-muted/40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 h-14 mx-auto mb-3 bg-primary/10 rounded-2xl flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePenLine, { className: "h-7 w-7 text-primary" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-4xl font-bold text-primary",
							children: "Ordem de Serviço"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-2 max-w-lg mx-auto",
							children: "Registro formal do atendimento. Preencha os dados, envie mídia obrigatória pelo WhatsApp e assine o aceite dos termos."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-card rounded-2xl border border-border/50 shadow-card p-5 md:p-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceOrderForm, {})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
var SplitComponent = OrdemDeServico;
//#endregion
export { SplitComponent as component };
