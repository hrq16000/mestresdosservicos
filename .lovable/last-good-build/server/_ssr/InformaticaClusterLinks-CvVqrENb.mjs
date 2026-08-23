import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { vr as ArrowRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/InformaticaClusterLinks-CvVqrENb.js
var import_jsx_runtime = require_jsx_runtime();
var buildSrc = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&fm=webp&w=${w}&h=${Math.round(w * 2 / 3)}&q=70`;
var INFORMATICA_CLUSTER = [
	{
		to: "/informatica-curitiba",
		label: "Assistência de informática em Curitiba",
		description: "Atendimento em domicílio na capital e região metropolitana.",
		photo: "photo-1517430816045-df4b7de11d1d",
		alt: "Técnico trabalhando em notebook aberto sobre bancada de atendimento"
	},
	{
		to: "/formatacao-computador",
		label: "Formatação com backup",
		description: "Instalação limpa, drivers oficiais e cópia dos arquivos antes.",
		photo: "photo-1593642532400-2682810df593",
		alt: "Notebook em mesa de escritório durante manutenção de sistema"
	},
	{
		to: "/upgrade-hardware",
		label: "Upgrade de SSD e memória",
		description: "Ganho real de desempenho sem trocar o equipamento inteiro.",
		photo: "photo-1531492746076-161ca9bcad58",
		alt: "Interior de computador desktop com módulos de memória instalados"
	},
	{
		to: "/rede-wifi",
		label: "Redes e Wi-Fi",
		description: "Cobertura, roteadores, mesh e cabeamento estruturado.",
		photo: "photo-1544197150-b99a580bb7a8",
		alt: "Switch de rede com cabos coloridos conectados em rack"
	},
	{
		to: "/backup-dados",
		label: "Backup de dados",
		description: "Rotina verificada para arquivos de trabalho e sistemas.",
		photo: "photo-1558494949-ef010cbdcc31",
		alt: "Rack de servidores com discos de armazenamento em operação"
	},
	{
		to: "/suporte-tecnico",
		label: "Suporte técnico",
		description: "Chamados avulsos ou recorrentes, remoto e presencial.",
		photo: "photo-1547082299-de196ea013d6",
		alt: "Estação de trabalho com computador iMac em ambiente de escritório"
	},
	{
		to: "/manutencao-notebook",
		label: "Manutenção de notebook",
		description: "Limpeza interna, pasta térmica e troca de componentes.",
		photo: "photo-1591799264318-7e6ef8ddb7ea",
		alt: "Notebook desmontado em bancada com ferramentas de manutenção"
	},
	{
		to: "/guia-tecnico-informatica",
		label: "Guia técnico de informática",
		description: "Diagnóstico passo a passo antes de contratar serviço.",
		photo: "photo-1498050108023-c5249f4df085",
		alt: "Estação de trabalho com computador e código exibido na tela"
	},
	{
		to: "/como-escolher-tecnico-preco-prazo",
		label: "Como escolher pelo preço e prazo",
		description: "Comparativo de orçamento, prazo, garantia e registro antes de contratar.",
		photo: "photo-1454165804606-c3d57bc86b40",
		alt: "Mesa de trabalho com notebook, planilha e anotações de orçamento"
	},
	{
		to: "/servicos/conserto-monitor",
		label: "Conserto de monitor",
		description: "Tela sem imagem, listras, backlight e troca de placa.",
		photo: "photo-1527443224154-c4a3942d3acf",
		alt: "Monitor de computador aberto sobre bancada durante reparo técnico"
	}
];
var InformaticaClusterLinks = ({ currentPath, title = "Serviços correlatos de informática", subtitle = "Continue pelo serviço certo para o seu caso — todos com triagem por fotos e vídeos e orçamento pré-aprovado.", limit = 6 }) => {
	const items = INFORMATICA_CLUSTER.filter((i) => i.to !== currentPath).slice(0, limit);
	if (items.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-14 bg-muted/40 border-t border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-primary mb-2",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mb-6 max-w-2xl",
					children: subtitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: item.to,
						className: "group rounded-xl overflow-hidden border border-border bg-card hover:border-primary transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "aspect-[3/2] bg-muted overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: buildSrc(item.photo, 600),
								srcSet: `${buildSrc(item.photo, 400)} 400w, ${buildSrc(item.photo, 600)} 600w`,
								sizes: "(max-width: 640px) 100vw, 360px",
								alt: item.alt,
								width: 600,
								height: 400,
								loading: "lazy",
								decoding: "async",
								className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-base font-bold text-primary flex items-center gap-1",
								children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 opacity-60 group-hover:translate-x-0.5 transition-transform" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mt-1",
								children: item.description
							})]
						})]
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-muted-foreground mt-4",
					children: "Fotos reais de referência — Unsplash, licença livre para uso comercial."
				})
			]
		})
	});
};
//#endregion
export { InformaticaClusterLinks as t };
