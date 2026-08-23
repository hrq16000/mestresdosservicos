import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { I as Share2, et as Printer, x as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/NetworkPeripheralsSection-DrdT_qX5.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Bloco de impressoras e periféricos tratados EXCLUSIVAMENTE como dispositivos
* de rede. Não cria rota nova e não promete reparo mecânico/eletrônico —
* esses casos são encaminhados para a página de conserto de impressora.
*/
var IN_SCOPE = [
	"Impressora já funcional conectada à rede Wi-Fi ou cabeada",
	"Compartilhamento da impressora entre vários computadores",
	"Instalação do driver oficial do fabricante",
	"Fila de impressão travada por falha de comunicação",
	"IP fixo e descoberta do equipamento na rede",
	"Reconexão após troca de roteador ou de provedor",
	"Scanner em rede, quando o equipamento oferece o recurso",
	"Armazenamento em rede simples (pasta compartilhada / NAS doméstico)"
];
var OUT_OF_SCOPE = [
	"Reparo mecânico (roletes, tracionamento, fusor)",
	"Troca de cabeçote de impressão",
	"Recarga de cartucho, toner ou tinta",
	"Reparo eletrônico de placa lógica",
	"Manutenção de plotter"
];
function NetworkPeripheralsSection({ city }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16 bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-3",
					children: ["Impressoras e periféricos em rede em ", city]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-center max-w-2xl mx-auto mb-8",
					children: "Dentro do atendimento de redes e Wi-Fi, impressoras e periféricos são tratados como dispositivos de rede: colocamos o equipamento para conversar com os computadores, celulares e Smart TVs da casa ou do escritório."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold",
								children: "O que fazemos nesta página"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm text-muted-foreground",
							children: IN_SCOPE.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-secondary",
									children: "•"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
							}, i))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold",
								children: "O que não entra no atendimento de rede"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm text-muted-foreground",
							children: OUT_OF_SCOPE.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
							}, i))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-xl border border-dashed bg-muted/40 p-5 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3",
						children: "O atendimento de impressoras e periféricos nesta página se limita à configuração, comunicação e compartilhamento em rede. Defeitos mecânicos ou eletrônicos dependem de assistência específica para o equipamento."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/eletronicos/conserto-de-impressora",
								className: "inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card hover:bg-secondary/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), " Defeito físico na impressora"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/informatica-curitiba",
								className: "inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card hover:bg-secondary/10",
								children: "Suporte de informática"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities",
								className: "inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-card hover:bg-secondary/10",
								children: "Atendimento para empresas"
							})
						]
					})]
				})
			]
		})
	});
}
//#endregion
export { NetworkPeripheralsSection as t };
