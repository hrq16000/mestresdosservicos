import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { L as Settings, Qn as Camera, Tn as Droplets, Vt as Laptop, _t as Monitor, dt as PaintBucket, r as Wrench, t as Zap, vr as ArrowRight, xr as Armchair } from "../_libs/lucide-react.mjs";
import { a as montagem_moveis_default, i as marido_aluguel_default, n as eletrica_default, o as pintura_default, r as hidraulica_default, t as cftv_default } from "./montagem-moveis-BPBdO4VV.mjs";
import { t as informatica_default } from "./informatica-RVNuC3jE.mjs";
import { t as assistencia_tecnica_default } from "./assistencia-tecnica-CTN40POh.mjs";
import { t as assistencia_premium_default } from "./assistencia-premium-CKMIoI3n.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ServicesSection-3gR6Q20a.js
var import_jsx_runtime = require_jsx_runtime();
var ServiceCard = ({ title, description, icon: Icon, href, items, image }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
		to: href,
		className: "group block bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/50",
		children: [image && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-28 md:h-40 overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: image,
					alt: title,
					width: 640,
					height: 360,
					loading: "lazy",
					decoding: "async",
					className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute bottom-2 left-2 w-8 h-8 md:w-10 md:h-10 bg-secondary rounded-lg flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 md:h-5 md:w-5 text-secondary-foreground" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-3 md:p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 md:gap-4",
				children: [!image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-shrink-0 w-10 h-10 md:w-14 md:h-14 bg-secondary/20 rounded-xl flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 md:h-7 md:w-7 text-primary group-hover:text-secondary-foreground transition-colors" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-bold text-base md:text-xl text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors leading-tight",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-xs md:text-sm mb-2 md:mb-3 leading-snug",
							children: description
						}),
						items && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-0.5 md:space-y-1 mb-2 md:mb-4",
							children: items.slice(0, 4).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-xs md:text-sm text-foreground/70 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-1 md:w-1.5 md:h-1.5 bg-secondary rounded-full shrink-0" }), item]
							}, index))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-primary group-hover:text-secondary transition-colors",
							children: ["Ver mais", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" })]
						})
					]
				})]
			})
		})]
	});
};
var ServicesSection = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "servicos",
		className: "py-10 md:py-16 bg-muted/50 scroll-mt-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-6 md:mb-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block bg-secondary/20 text-primary px-3 py-1 rounded-full text-xs md:text-sm font-semibold mb-2",
						children: "Nossos Serviços"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl md:text-3xl font-bold text-foreground mb-2",
						children: "Tudo em Um Só Lugar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm md:text-base max-w-2xl mx-auto",
						children: "Residencial, comercial e corporativo — equipes qualificadas em diversas áreas."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6",
				children: [
					{
						title: "Elétrica Profissional",
						description: "Instalações completas, troca de disjuntores, iluminação, quadros elétricos e laudos.",
						icon: Zap,
						href: "/eletrica",
						image: eletrica_default,
						items: [
							"Instalações completas",
							"Troca de disjuntores",
							"Iluminação interna e externa",
							"Quadros elétricos"
						]
					},
					{
						title: "Hidráulica & Reparos",
						description: "Vazamentos, instalação de louças e metais, chuveiros, pias e reparos emergenciais.",
						icon: Droplets,
						href: "/hidraulica",
						image: hidraulica_default,
						items: [
							"Vazamentos",
							"Instalação de louças",
							"Chuveiros e torneiras",
							"Reparos emergenciais"
						]
					},
					{
						title: "Pintura Residencial",
						description: "Acabamento de alto padrão, pintura decorativa, pós-obra e ambientes internos/externos.",
						icon: PaintBucket,
						href: "/pintura",
						image: pintura_default,
						items: [
							"Acabamento premium",
							"Pintura decorativa",
							"Pintura pós-obra",
							"Ambientes internos e externos"
						]
					},
					{
						title: "Marido de Aluguel",
						description: "Montagem de móveis, fixação de TVs e prateleiras, pequenos consertos e soluções rápidas.",
						icon: Wrench,
						href: "/marido-de-aluguel",
						image: marido_aluguel_default,
						items: [
							"Montagem de móveis",
							"Fixação de TVs e quadros",
							"Pequenos consertos",
							"Soluções rápidas"
						]
					},
					{
						title: "TI & Informática",
						description: "Formatação, upgrades, manutenção de computadores, redes Wi-Fi e suporte técnico.",
						icon: Monitor,
						href: "/informatica",
						image: informatica_default,
						items: [
							"Formatação e otimização",
							"Upgrades (RAM, SSD)",
							"Redes Wi-Fi",
							"Suporte remoto e presencial"
						]
					},
					{
						title: "CFTV & Segurança",
						description: "Instalação de câmeras, DVR/NVR, monitoramento via smartphone e projetos completos.",
						icon: Camera,
						href: "/cftv",
						image: cftv_default,
						items: [
							"Câmeras de segurança",
							"DVR/NVR e acesso remoto",
							"Alarmes",
							"Fechaduras digitais"
						]
					},
					{
						title: "Assistência Técnica",
						description: "Conserto de eletrodomésticos, eletrônicos, linha branca, linha marrom e ferramentas.",
						icon: Settings,
						href: "/assistencia-tecnica",
						image: assistencia_tecnica_default,
						items: [
							"Linha branca (geladeira, máquina de lavar)",
							"Linha marrom (TV, som)",
							"Eletrônicos",
							"Ferramentas"
						]
					},
					{
						title: "Montagem de Móveis",
						description: "Montagem e desmontagem de móveis de todas as lojas. Guarda-roupas, camas, estantes e planejados.",
						icon: Armchair,
						href: "/montagem-moveis",
						image: montagem_moveis_default,
						items: [
							"Guarda-roupas e armários",
							"Camas e beliches",
							"Móveis planejados",
							"Desmontagem para mudança"
						]
					},
					{
						title: "🔥 Assistência Premium",
						description: "Reparo avançado em placa para MacBook, iPhone e placas de vídeo. Microsolda profissional.",
						icon: Laptop,
						href: "/assistencia-premium",
						image: assistencia_premium_default,
						items: [
							"MacBook (placa lógica)",
							"iPhone (microsolda)",
							"Placa de vídeo (reballing)",
							"Coleta em domicílio"
						]
					}
				].map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, { ...service }, service.href))
			})]
		})
	});
};
//#endregion
export { ServicesSection as t };
