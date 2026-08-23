import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, In as ClipboardList, b as Truck, on as Gauge, pt as PackageCheck, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/como-funciona-DTdD7A8U.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/servicos/montagem-de-pc/como-funciona";
var etapas = [
	{
		icon: MessageCircle,
		t: "1. Orçamento pelo mini-wizard",
		prazo: "Resposta em minutos no horário comercial",
		d: "Você informa uso pretendido, configuração desejada, origem das peças e cidade/bairro. A mensagem chega no WhatsApp já preenchida e com protocolo de pré-Ordem de Serviço em PDF."
	},
	{
		icon: ClipboardList,
		t: "2. Conferência de compatibilidade",
		prazo: "Até 24 horas úteis",
		d: "Checamos placa-mãe, processador, memória, armazenamento, placa de vídeo, dimensionamento da fonte e espaço do gabinete. Se algo for incompatível, avisamos antes de qualquer compra ou montagem."
	},
	{
		icon: PackageCheck,
		t: "3. Recebimento das peças",
		prazo: "Conforme sua entrega ou prazo do fornecedor",
		d: "Fotografamos o estado de cada item no recebimento e registramos dano visível, lacre rompido ou indício de reparo anterior na Ordem de Serviço, antes de instalar qualquer coisa."
	},
	{
		icon: Wrench,
		t: "4. Montagem e configuração",
		prazo: "1 a 2 dias úteis para a maioria dos casos",
		d: "Montagem física, refrigeração e pasta térmica, organização de cabos e fluxo de ar, BIOS/UEFI (boot, XMP/EXPO, curvas de ventoinha), sistema operacional e drivers oficiais do fabricante."
	},
	{
		icon: Gauge,
		t: "5. Testes documentados",
		prazo: "4 a 8 horas de bancada",
		d: "MemTest até a conclusão dos ciclos, temperatura de CPU e GPU sob carga, stress test de estabilidade e verificação S.M.A.R.T. do armazenamento. Tudo registrado no checklist de entrega."
	},
	{
		icon: Truck,
		t: "6. Entrega com checklist assinado",
		prazo: "No mesmo dia da liberação",
		d: "Conferência de portas USB, áudio, rede e inicialização limpa na sua frente ou em vídeo, com o checklist final em PDF assinado por técnico e cliente."
	}
];
var faqs = [
	{
		q: "Quanto tempo leva a montagem de um PC Gamer do zero?",
		a: "Com todas as peças em mãos, a montagem, a configuração e os testes levam de 1 a 2 dias úteis. O prazo total depende da chegada das peças quando a compra é feita por você."
	},
	{
		q: "Preciso enviar fotos antes do atendimento?",
		a: "Sim. O envio de fotos e vídeos das peças ou do equipamento é obrigatório e universal para iniciar qualquer atendimento, orçamento ou agendamento."
	},
	{
		q: "Vocês montam com peças que eu comprei?",
		a: "Sim, novas ou usadas, de qualquer loja ou marketplace. Conferimos a compatibilidade antes de montar e registramos o estado de cada peça no recebimento, conforme a política de peças do cliente."
	},
	{
		q: "O que sai junto com o computador na entrega?",
		a: "O checklist final de entrega em PDF (BIOS/UEFI, drivers, MemTest, temperatura, estabilidade, armazenamento, cabeamento e conferência final) e a Ordem de Serviço com a garantia descrita."
	},
	{
		q: "Vocês garantem FPS em um jogo específico?",
		a: "Não. Não prometemos FPS, pontuação em benchmark ou desempenho em software específico, e não executamos overclock. O que garantimos é o procedimento de montagem, configuração e testes."
	}
];
var schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "BreadcrumbList",
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "Início",
					item: "https://www.mestredosservicos.com.br/"
				},
				{
					"@type": "ListItem",
					position: 2,
					name: "Montagem de PC e PC Gamer",
					item: "https://www.mestredosservicos.com.br/servicos/montagem-de-pc"
				},
				{
					"@type": "ListItem",
					position: 3,
					name: "Como funciona",
					item: CANONICAL
				}
			]
		},
		{
			"@type": "HowTo",
			name: "Como funciona a montagem de PC Gamer em Curitiba",
			description: "Etapas do atendimento de montagem de computador e PC Gamer: orçamento, compatibilidade, recebimento de peças, montagem, testes e entrega com checklist.",
			totalTime: "P2D",
			estimatedCost: {
				"@type": "MonetaryAmount",
				currency: "BRL",
				value: "300"
			},
			step: etapas.map((e, i) => ({
				"@type": "HowToStep",
				position: i + 1,
				name: e.t.replace(/^\d+\.\s*/, ""),
				text: e.d
			}))
		},
		{
			"@type": "FAQPage",
			mainEntity: faqs.map((f) => ({
				"@type": "Question",
				name: f.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: f.a
				}
			}))
		}
	]
};
var MontagemComoFunciona = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Como funciona a montagem de PC Gamer | Etapas e prazos" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Passo a passo do atendimento de montagem de PC Gamer e desktop em Curitiba: orçamento, compatibilidade, montagem, testes documentados e entrega com checklist e prazos."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Como funciona a montagem de PC Gamer | Etapas e prazos"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:url",
		content: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:type",
		content: "article"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(schema)
	})
] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "min-h-screen flex flex-col",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-hero py-14",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
							children: "Como funciona a montagem de PC Gamer e desktop"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Seis etapas com prazo estimado em cada uma — do orçamento pelo WhatsApp até a entrega com checklist assinado. Curitiba e Região Metropolitana."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl space-y-4",
						children: etapas.map(({ icon: Icon, t, d, prazo }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-secondary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold",
										children: t
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mb-2",
									children: d
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "inline-flex items-center gap-1.5 text-xs font-medium text-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
										" ",
										prazo
									]
								})
							]
						}, t))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
								children: "Perguntas frequentes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: f.a
									})]
								}, f.q))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mt-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/servicos/montagem-de-pc",
										children: "Montar meu orçamento em 1 minuto"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-3",
									children: [
										"Veja também:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/politica-pecas-do-cliente",
											className: "underline",
											children: "política de peças do cliente"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/guias/como-escolher-uma-workstation",
											className: "underline",
											children: "como escolher uma workstation"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-eletronicos-e-informatica",
											className: "underline",
											children: "termos para eletrônicos e informática"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/tabela-de-precos",
											className: "underline",
											children: "tabela de preços"
										})
									]
								})]
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
var SplitComponent = MontagemComoFunciona;
//#endregion
export { SplitComponent as component };
