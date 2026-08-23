import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { nt as PowerOff } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
import { n as QuickChecklistDownload, t as ProblemSignals } from "./ProblemSignals-GKzGP8nw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notebook-nao-liga-3Hb8dKgn.js
var import_jsx_runtime = require_jsx_runtime();
var SIGNALS = [
	"Nenhuma luz acende ao apertar o botão",
	"Luzes acendem, mas não há imagem na tela",
	"Liga e desliga rapidamente",
	"Emite sons, bipes ou ruído incomum",
	"Carregador ou conector aquecendo",
	"Ventoinha gira, mas o sistema não inicia",
	"Liga só com a fonte conectada",
	"Houve queda, líquido ou cheiro incomum"
];
var TOC = [
	{
		id: "nao-insistir",
		label: "Quando não insistir em ligar"
	},
	{
		id: "sinais",
		label: "Sinais"
	},
	{
		id: "nao-liga-ou-sem-imagem",
		label: "Não liga ou liga sem imagem"
	},
	{
		id: "energia",
		label: "Energia, fonte e bateria"
	},
	{
		id: "tela-preta",
		label: "Liga mas a tela fica preta"
	},
	{
		id: "placa-mae",
		label: "Placa-mãe e curto"
	},
	{
		id: "testes",
		label: "Verificações seguras"
	},
	{
		id: "dados",
		label: "Risco para os dados"
	},
	{
		id: "diagnostico",
		label: "Diagnóstico"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
var FAQ = [
	{
		q: "Notebook que não liga é sempre problema de placa-mãe?",
		a: "Não. Fonte com defeito, bateria interna descarregada, conector de energia danificado ou memória mal encaixada produzem o mesmo sintoma. A origem só é confirmada após teste em bancada."
	},
	{
		q: "O LED acende mas a tela fica preta — o notebook está ligando?",
		a: "Ele pode estar energizado sem concluir a inicialização, ou inicializar sem enviar imagem para a tela. São causas diferentes: uma envolve a placa e a memória, a outra envolve tela, cabo flat ou vídeo."
	},
	{
		q: "Vale a pena tentar ligar várias vezes seguidas?",
		a: "Não recomendamos. Se houver curto, líquido ou componente aquecendo, cada nova tentativa pode ampliar o dano e encarecer o reparo."
	},
	{
		q: "Consigo recuperar meus arquivos se o notebook não ligar?",
		a: "Na maioria dos casos o disco continua íntegro e os dados podem ser copiados durante a avaliação. Quando o disco também apresenta falha, o caso passa a ser tratado como tentativa técnica de recuperação, sem garantia de resultado."
	},
	{
		q: "Como é feito o atendimento?",
		a: "O atendimento começa pelo WhatsApp com envio obrigatório de fotos e vídeos do equipamento e do sintoma. Após o diagnóstico, o valor é informado antes de qualquer execução."
	}
];
var CANONICAL = "https://www.mestredosservicos.com.br/problemas/notebook-nao-liga";
var NotebookNaoLiga = () => {
	const breadcrumbSchema = {
		"@context": "https://schema.org",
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
				name: "Problemas"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Notebook não liga",
				item: CANONICAL
			}
		]
	};
	const webPageSchema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name: "Notebook não liga: sinais, causas possíveis e quando pedir suporte",
		url: CANONICAL,
		inLanguage: "pt-BR",
		description: "Notebook não liga ou liga e a tela fica preta? Veja os sinais, as causas possíveis de energia, tela e placa e quando acionar suporte técnico em Curitiba."
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQ.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Notebook não liga: sinais e causas possíveis | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Notebook não liga ou a tela fica preta? Veja sinais, causas de energia, bateria, tela e placa e quando pedir suporte técnico em Curitiba e região."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: CANONICAL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(webPageSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-b border-border bg-muted/30 py-6 md:py-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								"aria-label": "Trilha de navegação",
								className: "mb-4 text-xs text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "flex flex-wrap items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/",
											className: "hover:underline",
											children: "Início"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-hidden": true,
											children: "›"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Problemas" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-hidden": true,
											children: "›"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-current": "page",
											className: "text-foreground font-medium",
											children: "Notebook não liga"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "inline-flex items-center gap-2 rounded-full border border-dashed border-secondary/50 bg-secondary/10 px-3 py-1 text-xs font-semibold text-foreground mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PowerOff, {
									className: "h-3.5 w-3.5 text-secondary",
									"aria-hidden": true
								}), "Sintoma"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl md:text-4xl font-bold text-foreground mb-3",
								children: "Notebook não liga ou liga e a tela fica preta"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-5 max-w-[68ch]",
								children: "\"Não liga\" descreve situações bem diferentes: sem qualquer reação, com LED aceso e tela preta, ou ligando e desligando sozinho. Cada variação aponta para um conjunto distinto de causas."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "hero",
								size: "xl",
								label: "Descrever o problema",
								defaultService: "Notebook não liga",
								defaultCity: "Curitiba",
								equipmentType: "Notebook"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, { className: "mt-5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProblemSignals, {
								signals: SIGNALS,
								className: "mt-5"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								id: "nao-insistir",
								className: "scroll-mt-24",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
									variant: "limites",
									title: "Quando não insistir em ligar",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quando há líquido, cheiro incomum, aquecimento extremo, estalos ou bateria deformada, insistir em ligar pode ampliar o dano. Desconecte a energia quando for seguro e solicite avaliação." })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "sinais",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Sinais"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/85 max-w-[68ch]",
									children: "Antes de qualquer conclusão, observe o que acontece ao pressionar o botão: LED, ruído de ventoinha, vibração do disco ou nenhuma reação. Anote também se houve queda, contato com líquido, oscilação de energia ou troca recente de fonte — esses detalhes mudam o caminho do diagnóstico."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "nao-liga-ou-sem-imagem",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "Não liga ou liga sem imagem"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border bg-card p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-foreground mb-2",
												children: "Não liga"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "list-disc pl-5 space-y-1 text-sm text-foreground/85",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Nenhuma reação ao botão." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Nenhuma luz acesa." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Nenhuma ventoinha girando." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Nenhum sinal aparente de energia." })
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border bg-card p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-semibold text-foreground mb-2",
												children: "Liga sem imagem"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "list-disc pl-5 space-y-1 text-sm text-foreground/85",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Luzes ou LED de energia acesos." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ventoinha audível." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Teclado com retroiluminação ou reação." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sons ou bipes, mas tela escura." })
												]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mt-3 max-w-[68ch]",
										children: "Os dois sintomas podem ter causas diferentes. Tela, memória, placa, armazenamento ou circuito de energia são possibilidades que só podem ser confirmadas em avaliação técnica."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "energia",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Energia, fonte e bateria"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Fonte fora da especificação de tensão e corrente do modelo." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Cabo ou pino do carregador rompido internamente." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Conector de energia da placa com solda comprometida." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Bateria interna sem carga ou em fim de vida útil." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Carga residual travando a inicialização do equipamento." })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "tela-preta",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Liga mas a tela fica preta"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/85 max-w-[68ch]",
									children: "Quando há LED, ventoinha ou som de inicialização e a imagem não aparece, o equipamento está recebendo energia. Nesse cenário avaliamos memória, cabo flat, tela, retroiluminação e saída de vídeo — conectar um monitor externo ajuda a separar falha de tela de falha de placa."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "placa-mae",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "Placa-mãe e curto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-foreground/85 max-w-[68ch] mb-3",
										children: "Oxidação por líquido, componente em curto ou trilha rompida após queda impedem a sequência de partida. São casos de bancada, com medição ponto a ponto, e podem depender de peças específicas do modelo."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "autorizar",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Peças e reparos em placa entram no atendimento apenas após o diagnóstico e a sua autorização, com o valor informado antes da execução." })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "testes",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "Verificações seguras"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Conferir a tomada e testar outra conhecida como funcional." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Verificar a conexão do carregador nas duas pontas." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Observar os LEDs do notebook e do carregador." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Retirar periféricos externos, cartões e adaptadores." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Observar sons, bipes ou ruídos ao pressionar o botão." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Registrar o que aconteceu antes da falha (queda, líquido, oscilação)." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Testar somente outro carregador comprovadamente compatível, quando disponível e seguro." })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mt-3 max-w-[68ch]",
										children: "Não abra o equipamento, não remova a bateria interna e não utilize calor, secador, congelamento ou fontes improvisadas. Essas tentativas costumam ampliar o dano."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground mt-3",
										children: [
											"Relacionado:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/manutencao-notebook",
												className: "underline text-secondary",
												children: "manutenção de notebook"
											}),
											" ",
											"e",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/problemas/computador-lento",
												className: "underline text-secondary",
												children: "computador lento"
											}),
											"."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "dados",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Risco para os dados"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/85 max-w-[68ch]",
									children: [
										"Um notebook que não inicia pode ainda possuir arquivos recuperáveis, mas isso depende do estado do armazenamento e não pode ser garantido sem avaliação. Ruídos no disco, dispositivo não reconhecido ou desligamentos repetidos são sinais relevantes: quando existem arquivos importantes, o caminho é a",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/recuperacao-dados",
											className: "underline text-secondary",
											children: "recuperação de dados"
										}),
										"."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "diagnostico",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "Diagnóstico"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "verificamos",
										className: "mb-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "list-disc pl-5 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Fonte, cabo e conector de energia sob carga." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Bateria e sequência de partida da placa." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Memória, vídeo e caminho de imagem até a tela." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sinais de líquido, oxidação ou impacto." })
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "mid",
											label: "Descrever o problema",
											defaultService: "Notebook não liga",
											defaultCity: "Curitiba",
											equipmentType: "Notebook"
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickChecklistDownload, {
								slug: "notebook-nao-liga",
								surface: "artigo_notebook_nao_liga"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "faq",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-3",
									children: "Perguntas frequentes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "space-y-4",
									children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "font-semibold text-foreground mb-1",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-sm text-foreground/85 leading-relaxed",
											children: f.a
										})]
									}, f.q))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Serviço relacionado"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/85 max-w-[68ch] mb-4",
									children: [
										"Para notebooks que não ligam em Curitiba e região, o atendimento é feito pela",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/manutencao-notebook",
											className: "underline text-secondary",
											children: "manutenção de notebook"
										}),
										". Quando o objetivo principal é resgatar arquivos, o caminho é a",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/recuperacao-dados",
											className: "underline text-secondary",
											children: "recuperação de dados"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									label: "Descrever o problema",
									defaultService: "Notebook não liga",
									defaultCity: "Curitiba",
									equipmentType: "Notebook"
								})
							] })
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = NotebookNaoLiga;
//#endregion
export { SplitComponent as component };
