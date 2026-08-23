import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as useLocation$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ot as MapPin, V as Search, Yt as House, ot as Phone, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/NotFound-DrIU-AIZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NotFound = () => {
	const location = useLocation$1();
	(0, import_react.useEffect)(() => {
		console.error("404 Error: User attempted to access non-existent route:", location.pathname);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Página Não Encontrada | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "A página que você procura não foi encontrada. Confira nossos serviços de manutenção, assistência técnica e reparos em Curitiba e região."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex, follow"
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			id: "main-content",
			className: "min-h-screen bg-gradient-to-b from-background to-muted pt-24 pb-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container mx-auto px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-12 h-12 text-primary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-5xl md:text-6xl font-bold text-foreground mb-4",
								children: "404"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl text-muted-foreground mb-2",
								children: "Página Não Encontrada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground max-w-md mx-auto mb-8",
								children: "A página que você está procurando pode ter sido movida ou não existe mais. Mas não se preocupe, temos muitos serviços para ajudá-lo!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									className: "gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-5 h-5" }), "Voltar para o Início"]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card rounded-xl p-6 shadow-lg border border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-2 rounded-lg bg-primary/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "w-6 h-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl font-semibold text-foreground",
										children: "Nossos Serviços"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2",
									children: [
										{
											name: "Eletricista",
											path: "/eletrica"
										},
										{
											name: "Encanador",
											path: "/hidraulica"
										},
										{
											name: "Pintor",
											path: "/pintura"
										},
										{
											name: "Marido de Aluguel",
											path: "/marido-de-aluguel"
										},
										{
											name: "Informática",
											path: "/informatica"
										},
										{
											name: "Assistência Técnica",
											path: "/assistencia-tecnica"
										},
										{
											name: "CFTV & Segurança",
											path: "/cftv"
										}
									].map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: service.path,
										className: "text-muted-foreground hover:text-primary transition-colors block py-1",
										children: service.name
									}) }, service.path))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card rounded-xl p-6 shadow-lg border border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-2 rounded-lg bg-primary/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-6 h-6 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl font-semibold text-foreground",
										children: "Locais Atendidos"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2",
									children: [
										{
											name: "Curitiba",
											path: "/curitiba"
										},
										{
											name: "São José dos Pinhais",
											path: "/sao-jose-dos-pinhais"
										},
										{
											name: "Pinhais",
											path: "/pinhais"
										},
										{
											name: "Colombo",
											path: "/colombo"
										},
										{
											name: "Araucária",
											path: "/araucaria"
										},
										{
											name: "Campo Largo",
											path: "/campo-largo"
										}
									].map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: location.path,
										className: "text-muted-foreground hover:text-primary transition-colors block py-1",
										children: location.name
									}) }, location.path))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card rounded-xl p-6 shadow-lg border border-border md:col-span-2 lg:col-span-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 mb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-2 rounded-lg bg-primary/10",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-6 h-6 text-primary" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-xl font-semibold text-foreground",
											children: "Fale Conosco"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground mb-4",
										children: "Precisa de ajuda? Entre em contato conosco pelo WhatsApp ou visite nossa página de contato."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/contato",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												className: "w-full",
												children: "Página de Contato"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "final",
											variant: "whatsapp",
											size: "lg",
											fullWidth: true,
											label: "WhatsApp"
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 text-center max-w-2xl mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Mestre dos Serviços oferece serviços de manutenção, assistência técnica, eletricista, encanador, pintor, informática e CFTV em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo."
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
};
//#endregion
export { NotFound as t };
