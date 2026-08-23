import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { $t as HardDrive, Mn as Cpu, P as ShieldCheck, Tt as MemoryStick, bt as MonitorCog, t as Zap, zn as CircleX } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/como-escolher-uma-workstation-DCdh-8Il.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/guias/como-escolher-uma-workstation";
var criterios = [
	{
		icon: Cpu,
		t: "Processador: núcleos ou frequência?",
		d: "Renderização, compilação e simulação aproveitam muitos núcleos. CAD 2D, ERP, planilhas pesadas e a maioria dos softwares de escritório dependem mais de frequência por núcleo. Escolher errado aqui é o desperdício mais caro de uma workstation."
	},
	{
		icon: MemoryStick,
		t: "Memória: quanto e de que tipo",
		d: "16 GB para escritório exigente, 32 GB para CAD, edição e virtualização leve, 64 GB ou mais para renderização e grandes bases. Se o software indicar memória ECC, a escolha passa a definir também a placa-mãe e o processador."
	},
	{
		icon: HardDrive,
		t: "Armazenamento em camadas",
		d: "SSD NVMe para sistema e projetos ativos, disco secundário maior para acervo e uma terceira cópia fora da máquina. Workstation rápida sem cópia de segurança continua sendo um ponto único de falha."
	},
	{
		icon: MonitorCog,
		t: "Placa de vídeo conforme o software",
		d: "Verifique a lista de hardware certificado do fabricante do seu software antes de comprar. Alguns aplicativos profissionais só têm suporte oficial com placas de linha profissional; outros funcionam bem com placas de consumo."
	},
	{
		icon: Zap,
		t: "Fonte, refrigeração e nobreak",
		d: "Fonte dimensionada com folga e boa certificação, refrigeração compatível com carga contínua e nobreak para a máquina e o monitor. Máquina de trabalho que reinicia em queda de energia perde horas de projeto."
	},
	{
		icon: ShieldCheck,
		t: "Garantia, suporte e continuidade",
		d: "Registre o prazo de garantia de cada peça e mantenha as notas. Na montagem, a garantia da peça é do fabricante ou do vendedor; nossa garantia cobre a mão de obra de montagem, configuração e testes."
	}
];
var checklist = [
	"Lista dos softwares que a máquina vai rodar, com a versão de cada um",
	"Requisitos oficiais recomendados (não os mínimos) de cada software",
	"Tamanho típico dos projetos e quantos ficam abertos ao mesmo tempo",
	"Número de monitores e resoluções que serão usados",
	"Necessidade de memória ECC ou de placa certificada pelo fabricante",
	"Espaço físico, ruído aceitável e tomadas disponíveis na mesa",
	"Plano de backup dos projetos e onde ficará a segunda cópia",
	"Orçamento separado entre máquina, monitor e nobreak"
];
var limites = [
	"Não prometemos FPS, pontuação de benchmark ou tempo de render em software específico",
	"Não fazemos overclock nem alteração de tensões fora do padrão do fabricante",
	"Não instalamos software sem licença válida do cliente",
	"Não damos suporte de uso ou treinamento do software profissional em si",
	"Não recuperamos dados de mídia com dano físico"
];
var faqs = [
	{
		q: "Qual a diferença entre uma workstation e um PC gamer?",
		a: "O PC gamer prioriza desempenho gráfico em jogos. A workstation prioriza estabilidade em carga contínua, memória em volume, armazenamento confiável e compatibilidade certificada com o software profissional usado pela empresa."
	},
	{
		q: "Preciso mesmo de placa de vídeo profissional?",
		a: "Depende do software. Consulte a lista de hardware certificado do fabricante: alguns aplicativos só oferecem suporte oficial com placas profissionais, enquanto outros rodam bem com placas de consumo e economizam boa parte do orçamento."
	},
	{
		q: "Vocês montam workstation com peças que a empresa já comprou?",
		a: "Sim. Conferimos compatibilidade antes de montar e registramos o estado de cada peça no recebimento, conforme a política de peças do cliente. O envio de fotos e vídeos das peças é obrigatório para iniciar o atendimento."
	},
	{
		q: "Qual é o prazo de montagem e entrega?",
		a: "Com todas as peças em mãos, de 1 a 2 dias úteis para montagem, configuração e testes documentados, mais o tempo de bancada dos testes de estabilidade e memória."
	},
	{
		q: "A empresa recebe algum documento na entrega?",
		a: "Sim. Checklist final em PDF com BIOS/UEFI, drivers, MemTest, temperaturas, teste de estabilidade e verificação do armazenamento, além da Ordem de Serviço com a garantia descrita."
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
					name: "Montagem de PC e workstation",
					item: "https://www.mestredosservicos.com.br/servicos/montagem-de-pc"
				},
				{
					"@type": "ListItem",
					position: 3,
					name: "Como escolher uma workstation",
					item: CANONICAL
				}
			]
		},
		{
			"@type": "Article",
			headline: "Como escolher uma workstation para empresas",
			description: "Checklist de requisitos para escolher uma workstation: processador, memória, armazenamento, placa certificada, energia, garantia e limites operacionais.",
			mainEntityOfPage: CANONICAL,
			author: {
				"@type": "Organization",
				name: "Mestre dos Serviços"
			},
			publisher: {
				"@type": "Organization",
				name: "Mestre dos Serviços"
			}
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
var ComoEscolherWorkstation = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Como escolher uma workstation | Checklist para empresas" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Como escolher uma workstation para CAD, edição, renderização e escritórios exigentes: processador, memória, SSD, placa certificada, nobreak, garantia e limites operacionais."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Como escolher uma workstation | Checklist para empresas"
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
							children: "Como escolher uma workstation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/80 max-w-2xl mx-auto",
							children: "Critérios técnicos, checklist de requisitos e limites operacionais para empresas que precisam de uma máquina de trabalho estável — não de um PC gamer com outro nome."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl space-y-4",
						children: criterios.map(({ icon: Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-xl border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-secondary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-semibold",
									children: t
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: d
							})]
						}, t))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl grid md:grid-cols-2 gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold mb-3",
							children: "Checklist de requisitos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm text-muted-foreground",
							children: checklist.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-lg border bg-card p-3",
								children: c
							}, c))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl font-bold mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-5 w-5 text-secondary" }), " Limites operacionais"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm text-muted-foreground",
							children: limites.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-lg border bg-card p-3",
								children: l
							}, l))
						})] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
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
										children: "Orçar minha workstation"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-3",
									children: [
										"Veja também:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/servicos/montagem-de-pc/como-funciona",
											className: "underline",
											children: "como funciona a montagem"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/politica-pecas-do-cliente",
											className: "underline",
											children: "política de peças do cliente"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/guias/organizacao-de-ti-para-pequenos-escritorios",
											className: "underline",
											children: "organização de TI para escritórios"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/assistencia-tecnica-empresas-curitiba",
											className: "underline",
											children: "assistência técnica para empresas"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/upgrade-hardware",
											className: "underline",
											children: "upgrade de SSD e memória"
										}),
										" •",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/backup-dados",
											className: "underline",
											children: "backup dos projetos"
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
var SplitComponent = ComoEscolherWorkstation;
//#endregion
export { SplitComponent as component };
