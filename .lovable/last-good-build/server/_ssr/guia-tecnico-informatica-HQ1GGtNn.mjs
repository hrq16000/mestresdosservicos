import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { $t as HardDrive, Kn as ChevronRight, Mn as Cpu, P as ShieldCheck, V as Search, o as Wifi, w as Thermometer } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as InformaticaClusterLinks } from "./InformaticaClusterLinks-CvVqrENb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guia-tecnico-informatica-D9YPfKJx.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/guia-tecnico-informatica`;
var SUMARIO = [
	{
		id: "diagnostico",
		label: "Como diagnosticar antes de gastar"
	},
	{
		id: "nao-liga",
		label: "Equipamento não liga"
	},
	{
		id: "lentidao",
		label: "Lentidão e travamentos"
	},
	{
		id: "rede",
		label: "Internet, Wi-Fi e rede"
	},
	{
		id: "dados",
		label: "Dados, backup e segurança"
	},
	{
		id: "temperatura",
		label: "Temperatura e limpeza"
	},
	{
		id: "quando-chamar",
		label: "Quando chamar um técnico"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	},
	{
		id: "proximos-passos",
		label: "Próximos passos"
	}
];
var BLOCOS = [
	{
		id: "nao-liga",
		icon: Cpu,
		title: "Equipamento não liga",
		body: [
			"Separe o sintoma real: nada acontece, liga e desliga em segundos, liga com tela preta ou trava na logomarca. Cada um aponta para uma família diferente de causas.",
			"Testes seguros em ordem: outra tomada e outro carregador compatível, hard reset de 30 segundos sem fonte e sem bateria, teste com monitor externo e verificação de módulos de memória.",
			"Bateria inchada, cheiro de queimado ou contato com líquido interrompem os testes caseiros. A partir daí o caminho é bancada com fonte ajustável e medição ponto a ponto."
		],
		link: {
			to: "/blog/notebook-nao-liga-o-que-fazer",
			label: "Guia completo: notebook não liga"
		}
	},
	{
		id: "lentidao",
		icon: HardDrive,
		title: "Lentidão e travamentos",
		body: [
			"Use o Gerenciador de Tarefas e observe qual recurso fica no limite: disco em 100% indica HD no fim da vida, memória saturada indica falta de RAM, CPU alta em repouso indica processo indevido.",
			"Ordem de investimento com melhor retorno: limpeza de inicialização, verificação de malware, limpeza interna com pasta térmica, SSD e por último memória.",
			"Formatação resolve quando a causa é o sistema. Não substitui disco defeituoso nem compensa memória insuficiente."
		],
		link: {
			to: "/blog/computador-lento-como-resolver",
			label: "Guia completo: computador lento"
		}
	},
	{
		id: "rede",
		icon: Wifi,
		title: "Internet, Wi-Fi e rede",
		body: [
			"Antes de trocar roteador, teste com cabo direto no modem. Se a velocidade normaliza, o problema é cobertura ou interferência, não a operadora.",
			"Posição do roteador, canais congestionados em 2,4 GHz e paredes de concreto explicam a maior parte das quedas em apartamentos e escritórios.",
			"Ambientes com muitos usuários pedem projeto: pontos cabeados, mesh bem posicionado e separação de redes para visitantes e equipamentos."
		],
		link: {
			to: "/rede-wifi",
			label: "Configuração de redes e Wi-Fi"
		}
	},
	{
		id: "dados",
		icon: ShieldCheck,
		title: "Dados, backup e segurança",
		body: [
			"Backup só existe quando foi testado. Cópia que nunca foi restaurada é expectativa, não proteção.",
			"O padrão prático continua sendo três cópias, em dois meios diferentes, com uma fora do local de trabalho.",
			"Antes de qualquer formatação ou reparo em disco que ainda responde, exija a cópia dos dados registrada na ordem de serviço."
		],
		link: {
			to: "/backup-dados",
			label: "Backup de dados"
		}
	},
	{
		id: "temperatura",
		icon: Thermometer,
		title: "Temperatura e limpeza",
		body: [
			"Máquina rápida nos primeiros minutos e arrastada depois é sinal clássico de redução de desempenho por proteção térmica.",
			"Poeira no dissipador e pasta térmica ressecada resolvem-se com limpeza interna, sem troca de peças.",
			"Notebooks usados sobre cama, sofá ou almofada obstruem a entrada de ar e aceleram o problema."
		],
		link: {
			to: "/manutencao-notebook",
			label: "Manutenção de notebook"
		}
	}
];
var FAQ = [
	{
		q: "Como saber se o problema do computador é hardware ou software?",
		a: "Se a falha aparece antes do sistema carregar — não liga, apita, trava na logomarca ou reinicia sozinho — a suspeita principal é hardware. Se o equipamento inicia normalmente e a falha é lentidão, erro de programa ou travamento em uso, a investigação começa pelo software."
	},
	{
		q: "Vale mais a pena consertar ou trocar o equipamento?",
		a: "A referência prática é comparar o orçamento com o valor de mercado de um equipamento equivalente. Acima de cerca de metade desse valor, indicamos avaliar a troca, e dizemos isso abertamente no diagnóstico."
	},
	{
		q: "Qual upgrade dá mais ganho de desempenho?",
		a: "Em máquinas com disco mecânico, a troca por SSD é o upgrade de maior impacto percebido. Depois vem memória, quando o uso real satura a capacidade instalada."
	},
	{
		q: "Preciso levar o equipamento ou vocês vão até mim?",
		a: "A maior parte dos serviços é feita em domicílio em Curitiba e região metropolitana. Casos que exigem bancada, como reparo eletrônico, seguem a política de coleta com diagnóstico."
	},
	{
		q: "Como funciona o orçamento?",
		a: "A triagem é feita por WhatsApp com fotos e vídeos do cenário, obrigatórios para avaliar o caso. Em seguida informamos escopo e faixa de valor, e a execução só começa após sua autorização."
	},
	{
		q: "Quanto custam os serviços rápidos de informática?",
		a: "Serviços rápidos partem de R$ 99,99 por 30 minutos. Serviços com peça, bancada ou escopo maior são orçados após a triagem, sempre com aprovação prévia."
	},
	{
		q: "Meu notebook liga mas a tela fica preta — o que isso indica?",
		a: "Tela preta com ventoinha girando costuma apontar para vídeo, cabo flat ou memória mal encaixada. O teste que separa os casos é ligar um monitor externo: se a imagem aparece nele, o problema está na tela ou no flat; se não aparece, a investigação vai para memória, vídeo ou placa-mãe."
	},
	{
		q: "Formatar o computador apaga meus arquivos?",
		a: "A formatação recria o sistema e apaga a partição escolhida. Por isso, fazemos backup verificado dos arquivos antes de qualquer instalação limpa e conferimos a restauração com você ao final do serviço."
	},
	{
		q: "Quanto tempo demora uma formatação com backup?",
		a: "Na maior parte dos casos, entre duas e quatro horas, dependendo do volume de dados e da velocidade do disco. Máquinas com disco mecânico e muitos arquivos podem levar mais tempo — informamos a estimativa ainda na triagem."
	},
	{
		q: "O Wi-Fi cai só em alguns cômodos. É problema do provedor?",
		a: "Quase sempre não. Queda localizada é cobertura: posição do roteador, paredes, interferência de canal ou equipamento antigo. A solução costuma ser reposicionamento, troca de canal, repetidor bem posicionado ou sistema mesh, avaliado no local."
	},
	{
		q: "Vocês atendem empresas e condomínios?",
		a: "Sim. Atendemos chamados avulsos e contratos recorrentes de suporte, redes e backup para escritórios, clínicas, comércios e condomínios em Curitiba e região metropolitana, com escopo e valor autorizados antes da execução."
	},
	{
		q: "É seguro entregar o equipamento com meus dados dentro?",
		a: "Sim. Registramos a ordem de serviço, trabalhamos apenas no escopo autorizado e não acessamos arquivos pessoais além do necessário para o reparo. Quando há risco de perda de dados, o backup é feito antes de qualquer intervenção."
	}
];
var GuiaTecnicoInformatica = () => {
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
	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: SITE
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "TI & Informática",
				item: `${SITE}/informatica`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Guia técnico de informática",
				item: URL
			}
		]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Guia Técnico de Informática: Diagnóstico e Manutenção" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Guia técnico de informática: como diagnosticar computador que não liga, lentidão, falhas de rede, backup e superaquecimento — e quando chamar um técnico em Curitiba."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "guia tecnico informatica, diagnostico computador, notebook nao liga, computador lento, manutencao de computador curitiba"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Guia Técnico de Informática | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Diagnóstico passo a passo de computadores e notebooks antes de contratar serviço."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "article"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "TechArticle",
				headline: "Guia técnico de informática: diagnóstico, manutenção e upgrades",
				description: "Guia prático para diagnosticar computadores e notebooks: equipamento que não liga, lentidão, rede, backup, temperatura e quando chamar um técnico.",
				inLanguage: "pt-BR",
				datePublished: "2026-08-08",
				dateModified: "2026-08-08",
				author: {
					"@type": "Organization",
					name: "Mestre dos Serviços",
					url: SITE
				},
				publisher: {
					"@type": "Organization",
					name: "Mestre dos Serviços",
					logo: {
						"@type": "ImageObject",
						url: `${SITE}/logo.jpg`
					}
				},
				mainEntityOfPage: {
					"@type": "WebPage",
					"@id": URL
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbSchema)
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
						className: "bg-primary text-primary-foreground py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									"aria-label": "Breadcrumb",
									className: "text-xs text-primary-foreground/70 mb-4 flex items-center gap-1 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/",
											className: "hover:underline",
											children: "Início"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/informatica",
											className: "hover:underline",
											children: "TI & Informática"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary-foreground",
											children: "Guia técnico"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold max-w-3xl",
									children: "Guia técnico de informática: diagnóstico, manutenção e upgrades"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-primary-foreground/85 max-w-2xl",
									children: "Um método em etapas para descobrir o que está errado no computador ou notebook antes de gastar — escrito pela nossa equipe técnica em Curitiba, com base nos atendimentos do dia a dia."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										placement: "hero",
										defaultService: "Informática — diagnóstico",
										variant: "hero",
										size: "lg",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container grid lg:grid-cols-[260px_1fr] gap-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "lg:sticky lg:top-24 self-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-bold uppercase tracking-wide text-muted-foreground mb-3",
									children: "Neste guia"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2 text-sm",
									children: SUMARIO.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `#${s.id}`,
										className: "text-foreground/80 hover:text-primary",
										children: s.label
									}) }, s.id))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										id: "diagnostico",
										className: "scroll-mt-24",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "font-display text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-6 w-6" }), " Como diagnosticar antes de gastar"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground leading-relaxed mb-3",
												children: "Todo atendimento bem-feito começa com a mesma pergunta: qual é o sintoma exato e desde quando ele aparece. Descrições genéricas como \"não funciona\" levam a trocas de peça desnecessárias. Registre o que acontece, em que momento, com qual mensagem na tela e se houve queda de energia, atualização ou contato com líquido antes da falha."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground leading-relaxed mb-3",
												children: "Com esse relato, a triagem separa três grupos: falhas de alimentação e hardware, falhas de sistema e falhas de rede. Cada grupo tem uma sequência de testes própria, descrita abaixo. Em todos eles, o princípio é o mesmo: testar do mais barato e reversível para o mais caro e definitivo."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground leading-relaxed",
												children: "Na nossa operação, o envio de fotos e vídeos do cenário é obrigatório justamente para encurtar essa etapa e evitar orçamento no escuro. Depois da triagem, o escopo e o valor são informados por escrito e a execução só começa com sua autorização."
											})
										]
									}),
									BLOCOS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										id: b.id,
										className: "scroll-mt-24 mt-12",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "font-display text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "h-6 w-6" }),
													" ",
													b.title
												]
											}),
											b.body.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground leading-relaxed mb-3",
												children: p
											}, p)),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: b.link.to,
												className: "text-sm text-primary font-semibold hover:underline",
												children: [b.link.label, " →"]
											})
										]
									}, b.id)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										id: "quando-chamar",
										className: "scroll-mt-24 mt-12",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-2xl md:text-3xl font-bold text-primary mb-3",
												children: "Quando chamar um técnico"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "list-disc pl-5 space-y-2 text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Cheiro de queimado, estufamento de bateria ou contato com líquido." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Equipamento que não dá nenhum sinal após troca de tomada e carregador." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Arquivos importantes em disco que apresenta ruído ou some do sistema." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Rede corporativa com quedas recorrentes afetando vários usuários." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Qualquer intervenção interna em equipamento ainda na garantia do fabricante." })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-muted-foreground leading-relaxed mt-3",
												children: [
													"Para empresas, o caminho é a",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
														to: "/assistencia-tecnica-empresas-curitiba",
														className: "text-primary hover:underline",
														children: "assistência técnica para empresas"
													}),
													", com chamados recorrentes e escopo autorizado antes da execução."
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										id: "faq",
										className: "scroll-mt-24 mt-12",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-2xl md:text-3xl font-bold text-primary mb-4",
											children: "Perguntas frequentes"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
											className: "space-y-3",
											children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-border bg-card p-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "font-semibold text-foreground mb-1",
													children: f.q
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "text-sm text-muted-foreground leading-relaxed",
													children: f.a
												})]
											}, f.q))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										id: "proximos-passos",
										className: "scroll-mt-24 mt-12",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-2xl md:text-3xl font-bold text-primary mb-3",
												children: "Próximos passos"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground mb-5 max-w-2xl",
												children: "Se o diagnóstico deste guia apontou o caminho, o passo seguinte é a triagem. Envie fotos e vídeos do equipamento e do sintoma pelo WhatsApp — com esse material definimos escopo e faixa de valor antes de qualquer deslocamento ou cobrança."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-2xl border border-border bg-card p-5 md:p-6",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
														className: "space-y-2 text-sm text-muted-foreground mb-5 list-decimal pl-5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Descreva o sintoma e quando ele começou." }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Envie fotos do equipamento e um vídeo curto da falha acontecendo." }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Receba escopo, prazo e faixa de valor — só então autorize a execução." })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
														defaultService: "Informática",
														defaultCity: "Curitiba",
														placement: "final",
														showNotice: true,
														surface: "guia_informatica_proximos_passos"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-muted-foreground mt-4",
														children: [
															"Prefere ler antes de contratar?",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
																to: "/informatica-curitiba",
																className: "underline font-medium",
																children: "assistência de informática em Curitiba"
															}),
															",",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
																to: "/formatacao-computador",
																className: "underline font-medium",
																children: "formatação com backup"
															}),
															" ",
															"e",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
																to: "/upgrade-hardware",
																className: "underline font-medium",
																children: "upgrade de SSD e memória"
															}),
															"."
														]
													})
												]
											})
										]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InformaticaClusterLinks, {
						currentPath: "/guia-tecnico-informatica",
						limit: 6
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = GuiaTecnicoInformatica;
//#endregion
export { SplitComponent as component };
