import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Ot as MapPin } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { t as LocationCard } from "./LocationCard-DpLl7wLs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/locais-vhmBHbQY.js
var import_jsx_runtime = require_jsx_runtime();
var Locais = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Regiões Atendidas | Mestre dos Serviços Curitiba e Região" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e região. Marido de aluguel, elétrica, hidráulica e mais."
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-8 w-8 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: "Regiões Atendidas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-lg max-w-2xl mx-auto",
									children: "Atendemos toda Curitiba e Região Metropolitana com serviços profissionais de qualidade. Encontre atendimento especializado no seu bairro."
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
								children: [
									{
										city: "Curitiba",
										href: "/curitiba",
										neighborhoods: [
											"Centro",
											"Batel",
											"Água Verde",
											"Portão",
											"Santa Felicidade",
											"Boa Vista",
											"Cajuru",
											"Boqueirão",
											"Xaxim"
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
											"Pedro Moro",
											"Cidade Jardim",
											"Cruzeiro"
										]
									},
									{
										city: "Pinhais",
										href: "/pinhais",
										neighborhoods: [
											"Centro",
											"Estância Pinhais",
											"Vargem Grande",
											"Emiliano Perneta",
											"Weissópolis",
											"Maria Antonieta"
										]
									},
									{
										city: "Colombo",
										href: "/colombo",
										neighborhoods: [
											"Centro",
											"Maracanã",
											"Roça Grande",
											"Atuba",
											"Santa Terezinha",
											"Alto Maracanã"
										]
									},
									{
										city: "Araucária",
										href: "/araucaria",
										neighborhoods: [
											"Centro",
											"Costeira",
											"Chapada",
											"Iguaçu",
											"Cachoeira",
											"Thomaz Coelho"
										]
									},
									{
										city: "Campo Largo",
										href: "/campo-largo",
										neighborhoods: [
											"Centro",
											"Jardim Bom Pastor",
											"Vila Solene",
											"Jardim das Américas"
										]
									}
								].map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationCard, { ...location }, location.href))
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: "Não encontrou sua região?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: "Entre em contato conosco. Podemos atender outras regiões!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									variant: "default",
									size: "xl",
									noticeClassName: "text-secondary-foreground/80"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/locais" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = Locais;
//#endregion
export { SplitComponent as component };
