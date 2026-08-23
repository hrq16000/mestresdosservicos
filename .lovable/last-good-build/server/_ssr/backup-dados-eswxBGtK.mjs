import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { $t as HardDrive, Fn as Clock, N as Shield, Yn as Check, f as Users, hr as Award } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as BusinessTrustStrip } from "./BusinessTrustStrip-Ca6WGO2E.mjs";
import { t as BusinessInlineCTA } from "./BusinessInlineCTA-qu9zm3Vs.mjs";
import { t as SupportModelComparison } from "./SupportModelComparison-BLHQL5_L.mjs";
import { t as ThirdPartyLimits } from "./ThirdPartyLimits-BavaQzL9.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/backup-dados-DGATz9O0.js
var import_jsx_runtime = require_jsx_runtime();
var TOC = [
	{
		id: "servicos-backup",
		label: "Serviços de backup"
	},
	{
		id: "beneficios-backup",
		label: "Por que fazer backup"
	},
	{
		id: "conceitos-backup",
		label: "Sincronização, backup e recuperação"
	},
	{
		id: "restauracao-backup",
		label: "Teste de restauração"
	},
	{
		id: "responsabilidades-backup",
		label: "Responsabilidades"
	},
	{
		id: "empresas-backup",
		label: "Backup em empresas"
	},
	{
		id: "terceiros-backup",
		label: "Nuvem e sistemas de terceiros"
	},
	{
		id: "faq-backup",
		label: "Perguntas frequentes"
	}
];
var BackupDados = () => {
	const services = [
		"Backup em HD externo",
		"Backup em nuvem",
		"Backup de fotos e vídeos",
		"Backup de documentos",
		"Backup de e-mails",
		"Backup de WhatsApp",
		"Backup automatizado",
		"Backup empresarial",
		"Recuperação de backup",
		"Sincronização de arquivos",
		"Criptografia de dados",
		"Backup de servidor"
	];
	const benefits = [
		{
			icon: Shield,
			title: "Redução de risco",
			description: "Cópia separada dos arquivos que a perda afetaria mais"
		},
		{
			icon: Clock,
			title: "Rotina definida",
			description: "Frequência combinada conforme o volume e o uso"
		},
		{
			icon: Award,
			title: "Retenção e versões",
			description: "Quantas cópias manter e por quanto tempo"
		},
		{
			icon: Users,
			title: "Responsável claro",
			description: "Quem confere a cópia e quem autoriza mudanças"
		}
	];
	const faq = [
		{
			q: "Vocês garantem que nenhum arquivo será perdido?",
			a: "Não é possível prometer isso. O backup reduz o risco de perda, mas depende do estado do equipamento, do espaço disponível e da rotina ser mantida. Informamos no diagnóstico o que é recuperável e o que já está comprometido."
		},
		{
			q: "Qual a diferença entre backup avulso e recorrente?",
			a: "No avulso, copiamos e organizamos os dados em uma visita, com valor informado antes da execução. No recorrente, combinamos revisões periódicas da rotina e conferência das cópias, com escopo definido por escrito."
		},
		{
			q: "Vocês administram a conta de nuvem da empresa?",
			a: "Configuramos a rotina e o cliente de sincronização, mas a conta, o plano e a política de retenção pertencem à empresa e ao fornecedor da nuvem. Não alteramos contratos nem acessamos ambientes sem autorização formal."
		},
		{
			q: "Quanto custa o diagnóstico?",
			a: "O diagnóstico padrão é R$ 99,99 por até 30 minutos. Serviços com deslocamento e execução seguem o valor mínimo de R$ 300,00, sempre informado antes de qualquer execução."
		},
		{
			q: "Preciso enviar fotos ou vídeos antes?",
			a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento — é o que permite avaliar equipamento, mídia e cenário antes do deslocamento."
		}
	];
	const schemaData = {
		"@context": "https://schema.org",
		"@type": "Service",
		"name": "Backup de Dados",
		"description": "Serviço profissional de backup de dados em Curitiba e região. Backup em nuvem, HD externo, recuperação de arquivos.",
		"url": "https://www.mestredosservicos.com.br/backup-dados",
		"provider": {
			"@type": "LocalBusiness",
			"name": "Mestre dos Serviços",
			"telephone": "+5541997452053"
		},
		"areaServed": "Curitiba e Região Metropolitana",
		"offers": {
			"@type": "Offer",
			"price": "99.99",
			"priceCurrency": "BRL"
		}
	};
	const webPageSchema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name: "Backup de Dados em Curitiba",
		description: "Backup de dados para residências e empresas em Curitiba: cópia local, nuvem, rotina recorrente e limites de sistemas de terceiros.",
		url: "https://www.mestredosservicos.com.br/backup-dados",
		inLanguage: "pt-BR",
		isPartOf: {
			"@type": "WebSite",
			name: "Mestre dos Serviços",
			url: "https://www.mestredosservicos.com.br"
		}
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faq.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Backup de Dados Curitiba | Proteção de Arquivos | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Serviço profissional de backup de dados em Curitiba. Backup em nuvem, HD externo, automatizado. Proteja suas fotos, documentos e arquivos importantes. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/backup-dados"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schemaData)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(webPageSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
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
						name: "Serviços",
						item: "https://www.mestredosservicos.com.br/servicos"
					},
					{
						"@type": "ListItem",
						position: 3,
						name: "Informática Curitiba",
						item: "https://www.mestredosservicos.com.br/informatica"
					},
					{
						"@type": "ListItem",
						position: 4,
						name: "Backup de Dados",
						item: "https://www.mestredosservicos.com.br/backup-dados"
					}
				]
			})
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
						className: "bg-hero py-16 md:py-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "h-10 w-10 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: "Backup de Dados"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl text-secondary font-semibold mb-4",
										children: "Proteja seus arquivos importantes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: "Serviço profissional de backup para residências e empresas. Não perca suas fotos, documentos e arquivos importantes."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "hero",
											variant: "hero",
											size: "xl",
											noticeClassName: "text-primary-foreground/70"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessTrustStrip, {
										tone: "onDark",
										className: "mt-8 text-left"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-6 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "servicos-backup",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: "Serviços de Backup"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: services.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: service
										})]
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "beneficios-backup",
						className: "scroll-mt-24 py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-12",
								children: "Por Que Fazer Backup?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto",
								children: benefits.map((benefit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card rounded-xl p-6 text-center shadow-card border border-border/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 mx-auto mb-4 bg-secondary/20 rounded-xl flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(benefit.icon, { className: "h-6 w-6 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-foreground mb-2",
											children: benefit.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: benefit.description
										})
									]
								}, index))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "conceitos-backup",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold mb-3",
										children: "Sincronização, backup e recuperação não são a mesma coisa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground mb-8",
										children: "Confundir os três conceitos é o motivo mais comum de perda de arquivo mesmo com “tudo na nuvem”."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-3 gap-4",
										children: [
											{
												t: "Sincronização",
												d: "Replica alterações entre pastas e dispositivos. Também pode replicar exclusões, sobrescrita e arquivos corrompidos."
											},
											{
												t: "Backup",
												d: "Mantém cópias separadas, com versões ou retenção definidas na estratégia combinada."
											},
											{
												t: "Recuperação de dados",
												d: "É uma tentativa posterior à perda ou falha, sem resultado garantido e com custo próprio."
											}
										].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "rounded-xl border border-border bg-card p-5 shadow-card",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-2",
												children: c.t
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: c.d
											})]
										}, c.t))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground mt-6",
										children: [
											"Quando o arquivo já foi perdido, o caminho é outro:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/recuperacao-dados",
												className: "text-primary underline underline-offset-4",
												children: "recuperação de dados"
											}),
											"."
										]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "restauracao-backup",
						className: "scroll-mt-24 py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold",
										children: "Teste de restauração"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "verificamos",
										title: "Quando uma cópia pode ser considerada confiável",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Um backup só pode ser considerado confiável quando existe uma cópia separada e o processo de restauração é testado. Antes disso, a cópia é uma expectativa, não uma garantia." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "limites",
										title: "Do que o teste depende",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1",
											children: [
												"Disponibilidade do equipamento e janela de parada",
												"Permissões e credenciais fornecidas pela empresa",
												"Tamanho dos dados e tempo de transferência",
												"Ambiente e aplicação em que o arquivo será aberto",
												"Fornecedor externo da nuvem ou do sistema",
												"Escopo contratado para aquele atendimento"
											].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", i] }, i))
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "responsabilidades-backup",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold mb-8",
										children: "Quem responde por cada parte"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-3 gap-4",
										children: [
											{
												t: "Empresa",
												items: [
													"Definir quais arquivos são importantes",
													"Autorizar a configuração e o escopo",
													"Manter acessos e credenciais",
													"Indicar o responsável interno",
													"Comunicar mudanças no ambiente"
												]
											},
											{
												t: "Técnico",
												items: [
													"Configurar o escopo autorizado",
													"Registrar limitações encontradas",
													"Testar a restauração quando contratado",
													"Orientar sobre frequência e retenção"
												]
											},
											{
												t: "Fornecedor externo",
												items: [
													"Disponibilidade da plataforma",
													"Armazenamento, conta e licença",
													"Políticas de retenção do serviço",
													"Recuperação dentro da própria plataforma"
												]
											}
										].map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "rounded-xl border border-border bg-muted/40 p-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-3",
												children: col.t
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-1.5",
												children: col.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "text-sm text-muted-foreground",
													children: ["• ", i]
												}, i))
											})]
										}, col.t))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foreground/85 mt-6 rounded-xl border border-secondary/40 bg-secondary/10 p-4",
										children: "Não trabalhamos com armazenamento próprio, proteção absoluta, conformidade automática, recuperação garantida nem acompanhamento contínuo sem contratação. Credenciais perdidas junto ao fornecedor externo dependem do próprio fornecedor."
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "empresas-backup",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto space-y-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wider text-secondary mb-2",
											children: "Backup para empresas"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-2xl md:text-3xl font-bold mb-3",
											children: "Cópia de dados em ambiente de trabalho"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: "Em empresa, o que muda não é a cópia em si, e sim a rotina, o registro do que foi copiado e quem responde por cada parte do ambiente."
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportModelComparison, {
										models: [{
											title: "Atendimento avulso",
											summary: "Cópia e organização dos dados em uma visita pontual.",
											items: [
												"Levantamento do que precisa ser copiado",
												"Valor informado antes da execução autorizada",
												"Relação do que foi copiado ao final"
											]
										}, {
											title: "Atendimento recorrente",
											summary: "Revisões combinadas para manter a rotina viva.",
											items: [
												"Conferência periódica das cópias e do espaço disponível",
												"Ajuste da rotina quando o volume de dados cresce",
												"Escopo e periodicidade definidos por escrito antes de começar"
											]
										}],
										note: "Atendimento recorrente não significa suporte ilimitado nem garantia de recuperação: o escopo combinado define o que está incluído."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "terceiros-backup",
										className: "scroll-mt-24",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl font-bold mb-4",
											children: "Nuvem e sistemas de terceiros"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThirdPartyLimits, {
											canCheck: [
												"Rotina de cópia local e em mídia externa",
												"Cliente de sincronização instalado na máquina",
												"Espaço disponível, integridade da mídia e histórico da rotina"
											],
											vendorDependent: [
												"Plano, cota e retenção contratados com o provedor de nuvem",
												"Backup interno de ERP e sistemas administrados por terceiros",
												"Restauração dependente de suporte do próprio fabricante"
											],
											notWithoutAuth: [
												"Acesso a contas corporativas sem autorização formal",
												"Cópia de dados pessoais de terceiros sem base legal",
												"Exclusão de arquivos originais após a cópia"
											],
											moreTo: "/recuperacao-dados",
											moreLabel: "Ver recuperação de dados quando o arquivo já foi perdido"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessInlineCTA, {
										title: "Precisa estruturar o backup da empresa?",
										description: "Descreva o ambiente e envie fotos ou vídeos pelo WhatsApp — a mídia é obrigatória para iniciar o atendimento.",
										label: "Descrever a necessidade da empresa",
										service: "Backup de dados para empresas"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq-backup",
						className: "scroll-mt-24 py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
									children: "Perguntas frequentes sobre backup"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4",
									children: faq.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-card rounded-xl p-5 border border-border/50 shadow-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: f.a
										})]
									}, f.q))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: "Serviços Relacionados"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/informatica",
											className: "bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-foreground font-medium",
												children: "TI & Informática"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/formatacao-computador",
											className: "bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-foreground font-medium",
												children: "Formatação de Computador"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/suporte-tecnico",
											className: "bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-foreground font-medium",
												children: "Suporte Técnico"
											})
										})
									]
								})]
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
									children: "Proteja seus dados agora!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: ["Serviços a partir de ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" })]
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = BackupDados;
//#endregion
export { SplitComponent as component };
