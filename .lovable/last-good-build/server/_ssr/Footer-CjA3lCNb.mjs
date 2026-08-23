import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { _ as trackPdfDownload, s as trackCommunity } from "./track-BM69EJCD.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-B2uLMCbC.mjs";
import { Ct as MessageCircle, Fn as Clock, N as Shield, On as Download, Ot as MapPin, Wt as Instagram, hr as Award, kt as Mail, ot as Phone, xn as Facebook } from "../_libs/lucide-react.mjs";
import { d as logo_default } from "./Header-GGPKZsFE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Footer-CjA3lCNb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Gera o mídia kit em PDF no cliente (jsPDF sob demanda) com exatamente o
* mesmo conteúdo publicado em /publicidade — nada de números não auditados.
* `surface` permite comparar desempenho do CTA principal vs. rodapé no GA4.
*/
var LINHAS = [
	["Cobertura editorial", "Curitiba, Sao Jose dos Pinhais, Pinhais, Colombo, Araucaria, Campo Largo e Piraquara"],
	["Paginas publicadas", "Mais de 1.200 rotas indexaveis entre servicos, cidades, bairros e conteudo educativo"],
	["Perfil do publico", "Moradores, sindicos, administradoras, imobiliarias e responsaveis por facilities"],
	["Formatos aceitos", "Display responsivo, patrocinio de secao e publieditorial identificado"],
	["Posicoes", "Topo de conteudo, meio de artigo, sidebar desktop e rodape de paginas locais"],
	["O que nao aceitamos", "Anuncios enganosos, conteudo adulto, jogos de azar, emprestimo predatorio e falsas garantias"],
	["Privacidade", "Scripts de anuncio carregam apenas apos consentimento (Consent Mode v2)"],
	["Contato comercial", "WhatsApp - www.mestredosservicos.com.br/publicidade"]
];
var MidiaKitDownloadButton = ({ surface, className, label = "Baixar mídia kit (PDF)" }) => {
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handle = async () => {
		trackPdfDownload({
			surface,
			label: "midia_kit",
			category: "publicidade"
		});
		setLoading(true);
		try {
			const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => n.t);
			const doc = new jsPDF({
				unit: "pt",
				format: "a4"
			});
			const M = 48;
			let y = 64;
			doc.setFont("helvetica", "bold");
			doc.setFontSize(18);
			doc.text("Midia kit - Mestre dos Servicos", M, y);
			y += 22;
			doc.setFont("helvetica", "normal");
			doc.setFontSize(10);
			doc.setTextColor(90, 96, 110);
			doc.text("Portal tecnico de assistencia e manutencao - Curitiba e Regiao Metropolitana", M, y);
			y += 26;
			doc.setTextColor(20, 20, 20);
			LINHAS.forEach(([k, v]) => {
				doc.setFont("helvetica", "bold");
				doc.setFontSize(11);
				doc.text(k, M, y);
				y += 14;
				doc.setFont("helvetica", "normal");
				doc.setFontSize(10);
				const lines = doc.splitTextToSize(v, 500);
				doc.text(lines, M, y);
				y += lines.length * 13 + 12;
			});
			doc.setFontSize(9);
			doc.setTextColor(90, 96, 110);
			doc.text("Metricas de audiencia sao enviadas sob solicitacao, extraidas da conta de analytics do portal.", M, y + 6);
			doc.save("midia-kit-mestre-dos-servicos.pdf");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: handle,
		disabled: loading,
		"data-cta-surface": surface,
		className: cn("inline-flex items-center gap-2 rounded-md border border-current/30 px-3 py-1.5 text-sm font-semibold underline-offset-2 hover:underline disabled:opacity-60", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		}), loading ? "Gerando PDF…" : label]
	});
};
var Footer = () => {
	const [waOpen, setWaOpen] = (0, import_react.useState)(false);
	const [waService, setWaService] = (0, import_react.useState)(void 0);
	const openWa = (service) => {
		setWaService(service);
		setWaOpen(true);
	};
	/**
	* Move o foco visivelmente para a seção alvo após o smooth scroll,
	* sem sobrepor o sticky header no mobile.
	*/
	const handleAnchorClick = (id) => (e) => {
		const el = document.getElementById(id);
		if (!el) return;
		e.preventDefault();
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		el.scrollIntoView({
			behavior: reduceMotion ? "auto" : "smooth",
			block: "start"
		});
		const prevTabIndex = el.getAttribute("tabindex");
		el.setAttribute("tabindex", "-1");
		window.setTimeout(() => {
			el.focus({ preventScroll: true });
			if (prevTabIndex === null) el.removeAttribute("tabindex");
		}, reduceMotion ? 0 : 450);
		history.replaceState(null, "", `#${id}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-primary text-primary-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "chame-agora",
				className: "bg-secondary py-5 scroll-mt-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg md:text-2xl font-bold text-secondary-foreground mb-2",
							children: "Precisa de um serviço? Chame agora!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-secondary-foreground/80 mb-3 text-xs md:text-sm",
							children: [
								"Serviços a partir de ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
								" (até 30 minutos)"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => openWa(),
							className: "cta-shine inline-flex items-center gap-2 bg-[#25D366] text-primary-foreground px-6 py-3 rounded-xl font-display font-bold text-sm md:text-base shadow-lg hover:bg-[#128C7E] transition-all hover:scale-105",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Solicitar contato pelo WhatsApp" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap justify-center gap-2",
							children: [
								"Elétrica",
								"Hidráulica",
								"Pintura",
								"Marido de Aluguel",
								"Assistência Técnica",
								"TI & Informática"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openWa(s),
								className: "text-[11px] md:text-xs bg-secondary-foreground/10 hover:bg-secondary-foreground/20 text-secondary-foreground px-3 py-1.5 rounded-full transition-colors border border-secondary-foreground/15",
								children: s
							}, s))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-secondary-foreground/70 text-xs mt-2",
							children: [
								"Ao prosseguir você aceita os",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									className: "underline font-semibold",
									children: "Termos e Condições"
								}),
								" ",
								"e a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-de-privacidade",
									className: "underline font-semibold",
									children: "Política de Privacidade"
								}),
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/excluir-meus-dados",
									className: "underline font-semibold",
									children: "Excluir meus dados"
								}),
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-de-uso",
									className: "underline font-semibold",
									children: "Termos de Uso"
								}),
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-de-cookies-e-anuncios",
									className: "underline font-semibold",
									children: "Cookies e Anúncios"
								}),
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/status-anuncios",
									className: "underline font-semibold",
									children: "Status de anúncios"
								}),
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/sobre",
									className: "underline font-semibold",
									children: "Sobre nós"
								}),
								" ",
								"·",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/publicidade",
									className: "underline font-semibold",
									children: "Publicidade e patrocínio"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 flex flex-wrap items-center justify-center gap-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/areas-atendidas",
									className: "underline font-semibold",
									children: "Áreas atendidas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/diretorio-de-localidades",
									className: "underline font-semibold",
									children: "Diretório de localidades"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/ajuda-urgente",
									className: "underline font-semibold",
									children: "Ajuda urgente agora"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/precos-e-politicas",
									className: "underline font-semibold",
									children: "Preços e políticas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/mapa-do-site",
									className: "underline font-semibold",
									children: "Mapa do site"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/modelos-whatsapp",
									className: "underline font-semibold",
									children: "Modelos de mensagem"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/como-escolher-tecnico-preco-prazo",
									className: "underline font-semibold",
									children: "Como escolher o técnico"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidiaKitDownloadButton, {
									surface: "footer_midiakit",
									label: "Mídia kit (PDF)",
									className: "text-xs"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-secondary-foreground/80",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#servicos",
									onClick: handleAnchorClick("servicos"),
									className: "hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1",
									children: "Serviços"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#regioes",
									onClick: handleAnchorClick("regioes"),
									className: "hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1",
									children: "Áreas de atuação"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#faq",
									onClick: handleAnchorClick("faq"),
									className: "hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1",
									children: "Dúvidas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#chame-agora",
									onClick: handleAnchorClick("chame-agora"),
									className: "hover:underline focus:outline-hidden focus-visible:ring-2 focus-visible:ring-secondary-foreground/60 rounded px-1",
									children: "Chame agora"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container py-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/",
								className: "flex items-center gap-3 mb-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: logo_default,
									alt: "Mestre dos Serviços",
									className: "h-16 md:h-20 w-auto object-contain bg-background rounded-lg p-2",
									width: 280,
									height: 96,
									loading: "lazy",
									decoding: "async"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/80 text-sm mb-3",
								children: "Sua casa e sua empresa nas mãos dos melhores profissionais. Qualidade, segurança e atendimento rápido."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-sm text-primary-foreground/70",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Garantia" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-sm text-primary-foreground/70",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Qualidade" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.instagram.com/mestresDosServicos",
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Instagram @mestresDosServicos",
										className: "inline-flex items-center justify-center h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.facebook.com/mestresDosServicos",
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Facebook @mestresDosServicos",
										className: "inline-flex items-center justify-center h-10 w-10 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-primary-foreground/60",
										children: "@mestresDosServicos"
									})
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display font-bold text-lg mb-4",
							children: "Serviços"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: [
								{
									href: "/eletrica",
									label: "Elétrica"
								},
								{
									href: "/hidraulica",
									label: "Hidráulica"
								},
								{
									href: "/pintura",
									label: "Pintura"
								},
								{
									href: "/marido-de-aluguel",
									label: "Marido de Aluguel"
								},
								{
									href: "/informatica",
									label: "TI & Informática"
								},
								{
									href: "/cftv",
									label: "CFTV & Segurança"
								},
								{
									href: "/alarmes-pilar",
									label: "Alarmes"
								},
								{
									href: "/interfones",
									label: "Interfones"
								},
								{
									href: "/drywall",
									label: "Drywall"
								},
								{
									href: "/fechaduras",
									label: "Fechaduras"
								},
								{
									href: "/ar-condicionado",
									label: "Ar-condicionado"
								},
								{
									href: "/comunidade",
									label: "Faça parte da comunidade"
								},
								{
									href: "/tabela-de-precos",
									label: "Tabela de preços"
								},
								{
									href: "/contato",
									label: "Agendar Serviço"
								}
							].map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: service.href,
								onClick: service.href === "/comunidade" ? () => trackCommunity({
									surface: "footer",
									label: "footer_link"
								}) : void 0,
								className: "text-primary-foreground/80 hover:text-secondary transition-colors text-sm",
								children: service.label
							}) }, service.href))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display font-bold text-lg mb-4",
							children: "Regiões"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: [
								{
									href: "/curitiba",
									label: "Curitiba"
								},
								{
									href: "/sao-jose-dos-pinhais",
									label: "São José dos Pinhais"
								},
								{
									href: "/pinhais",
									label: "Pinhais"
								},
								{
									href: "/colombo",
									label: "Colombo"
								},
								{
									href: "/araucaria",
									label: "Araucária"
								}
							].map((location) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: location.href,
								className: "text-primary-foreground/80 hover:text-secondary transition-colors text-sm",
								children: location.label
							}) }, location.href))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display font-bold text-lg mb-4",
							children: "Para Empresas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: [
								{
									href: "/facilities",
									label: "Facilities (B2B)"
								},
								{
									href: "/facilities/condominios",
									label: "Condomínios"
								},
								{
									href: "/facilities/imobiliarias",
									label: "Imobiliárias"
								},
								{
									href: "/facilities/alto-padrao",
									label: "Alto padrão"
								},
								{
									href: "/garantias",
									label: "Garantias 1–30 anos"
								},
								{
									href: "/facilities/cases",
									label: "Cases prediais"
								},
								{
									href: "/facilities/abrir-chamado",
									label: "Abrir chamado B2B"
								},
								{
									href: "/chamado/consulta",
									label: "Consultar status"
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: item.href,
								className: "text-primary-foreground/80 hover:text-secondary transition-colors text-sm",
								children: item.label
							}) }, item.href))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display font-bold text-lg mb-4",
							children: "Contato"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openWa(),
										className: "hover:text-secondary transition-colors text-left",
										children: "Solicitar contato"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openWa(),
										className: "hover:text-secondary transition-colors text-left",
										children: "WhatsApp (via quiz)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "contato@mestredosservicos.com.br" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-secondary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Curitiba, RM e parceiros em todo o Brasil" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Seg-Sáb: 8h às 18h" })]
								})
							]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-primary-foreground/20 mt-6 pt-5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-primary-foreground/60 text-sm",
							children: [
								"© ",
								(/* @__PURE__ */ new Date()).getFullYear(),
								" Mestre dos Serviços. Todos os direitos reservados."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/70 text-sm mt-1 font-semibold",
							children: "CNPJ: 41.723.708/0001-58"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/40 text-xs mt-2",
							children: "www.mestredosservicos.com.br"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/30 text-xs mt-4 max-w-2xl mx-auto leading-relaxed",
							children: "Avisos de atividade exibidos com base em volume médio de solicitações e dados agregados. Disponibilidade de profissionais sujeita a confirmação. Preços e prazos variam conforme o serviço solicitado e podem ser consultados previamente sem compromisso."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
				open: waOpen,
				onOpenChange: setWaOpen,
				defaultService: waService
			}, waService || "geral")
		]
	});
};
//#endregion
export { MidiaKitDownloadButton as n, Footer as t };
