import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Yn as Check, o as Wifi } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as BusinessTrustStrip } from "./BusinessTrustStrip-Ca6WGO2E.mjs";
import { t as BusinessInlineCTA } from "./BusinessInlineCTA-qu9zm3Vs.mjs";
import { t as SupportModelComparison } from "./SupportModelComparison-BLHQL5_L.mjs";
import { t as ThirdPartyLimits } from "./ThirdPartyLimits-BavaQzL9.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rede-wifi-mOZZEzdA.js
var import_jsx_runtime = require_jsx_runtime();
var TOC = [
	{
		id: "servicos-rede",
		label: "Nossos serviços"
	},
	{
		id: "contextos-rede",
		label: "Em casa e no escritório"
	},
	{
		id: "cobertura",
		label: "Cobertura, velocidade e operadora"
	},
	{
		id: "problemas",
		label: "Problemas que resolvemos"
	},
	{
		id: "perifericos",
		label: "Impressoras e periféricos"
	},
	{
		id: "empresas-rede",
		label: "Redes em empresas"
	},
	{
		id: "terceiros-rede",
		label: "Operadora e sistemas de terceiros"
	},
	{
		id: "faq-rede",
		label: "Perguntas frequentes"
	}
];
var RedeWifi = () => {
	const services = [
		"Instalação de roteadores Wi-Fi",
		"Configuração de rede mesh",
		"Instalação de repetidores de sinal",
		"Cabeamento estruturado (rede cabeada)",
		"Configuração de segurança da rede",
		"Resolução de internet lenta",
		"Configuração de smart TV e dispositivos",
		"Instalação de access points"
	];
	const problems = [
		"Internet lenta ou instável",
		"Wi-Fi não alcança todos os cômodos",
		"Muitos dispositivos na rede",
		"Problemas de conexão em jogos",
		"Smart TV não conecta",
		"Trabalho remoto com quedas"
	];
	const dispositivosRede = [
		{
			t: "Impressoras em rede",
			d: "Colocamos a impressora na rede (Wi-Fi ou cabo), fixamos IP, instalamos o driver oficial do fabricante e compartilhamos com os computadores e celulares da casa ou do escritório."
		},
		{
			t: "Scanners e multifuncionais",
			d: "Configuramos digitalização em rede e pastas de destino. O suporte é de conexão e software — não abrimos o equipamento."
		},
		{
			t: "Smart TVs, consoles e streaming",
			d: "Conexão à rede, priorização de banda e ajuste de canal/faixa (2,4 GHz x 5 GHz) para reduzir travamento."
		},
		{
			t: "Câmeras, NVR e automação",
			d: "Endereçamento na rede local, acesso remoto pelo app do fabricante e segmentação do tráfego."
		},
		{
			t: "Computadores e pastas compartilhadas",
			d: "Compartilhamento de arquivos e de impressora entre máquinas Windows na mesma rede."
		}
	];
	const limitesRede = [
		"Não fazemos reparo mecânico de impressoras (tracionador, cabeça de impressão, engrenagem, atolamento recorrente).",
		"Não fazemos reparo eletrônico de placas de impressora, scanner ou periférico.",
		"Não recarregamos cartuchos, não trocamos toner defeituoso nem fazemos manutenção de peças de consumo.",
		"Não garantimos velocidade de internet — a banda contratada é responsabilidade da sua operadora.",
		"Periférico com defeito físico é encaminhado à assistência da marca; nosso escopo é rede, driver e configuração."
	];
	const faq = [
		{
			q: "Vocês consertam impressora?",
			a: "Não. Atendemos a impressora apenas como dispositivo de rede: conexão Wi-Fi ou cabo, IP fixo, driver oficial, digitalização e compartilhamento entre os computadores. Defeito mecânico ou eletrônico (atolamento recorrente, cabeça de impressão, placa) é encaminhado à assistência da marca."
		},
		{
			q: "A impressora some da rede toda hora. Isso vocês resolvem?",
			a: "Sim, quando a causa é de rede. Normalmente é IP dinâmico mudando, faixa 2,4 GHz x 5 GHz ou isolamento de clientes no roteador. Fixamos o endereço e reinstalamos o driver oficial. Se o equipamento estiver com falha de hardware, informamos no diagnóstico."
		},
		{
			q: "Dá para compartilhar a impressora entre vários computadores?",
			a: "Sim. Configuramos a impressora em rede para todos os computadores e celulares autorizados, sem depender de um PC ligado como servidor, quando o modelo tem Wi-Fi ou porta de rede."
		},
		{
			q: "Vocês configuram periféricos como scanner, leitor de código e câmera IP?",
			a: "Configuramos a parte de rede e software: endereçamento, acesso pelo app, driver oficial e permissões. Reparo físico do periférico não faz parte do escopo."
		},
		{
			q: "Quanto custa o diagnóstico?",
			a: "O diagnóstico padrão é R$ 99,99 por até 30 minutos. Serviços com deslocamento e execução seguem o valor mínimo de R$ 300,00, informado antes de qualquer execução."
		},
		{
			q: "Preciso enviar fotos ou vídeos antes?",
			a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento — é o que permite avaliar o cenário da rede e dos equipamentos antes do deslocamento."
		}
	];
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Configuração de Rede Wi-Fi Curitiba | Instalação de Roteador | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação e configuração de rede Wi-Fi em Curitiba. Roteador, mesh, repetidor, cabeamento. Resolva internet lenta. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/rede-wifi"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Service",
				"name": "Configuração de Rede Wi-Fi",
				"description": "Instalação e configuração de redes Wi-Fi em Curitiba. Roteadores, mesh, repetidores, cabeamento estruturado.",
				"url": "https://www.mestredosservicos.com.br/rede-wifi",
				"provider": {
					"@type": "LocalBusiness",
					"name": "Mestre dos Serviços",
					"telephone": "+5541997452053"
				},
				"offers": {
					"@type": "Offer",
					"price": "99.99",
					"priceCurrency": "BRL"
				}
			})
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
						name: "Redes e Wi-Fi",
						item: "https://www.mestredosservicos.com.br/rede-wifi"
					}
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "WebPage",
				name: "Configuração de Rede Wi-Fi em Curitiba",
				description: "Instalação e configuração de redes Wi-Fi para residências e empresas em Curitiba: roteador, mesh, cabeamento, impressoras e periféricos em rede.",
				url: "https://www.mestredosservicos.com.br/rede-wifi",
				inLanguage: "pt-BR",
				isPartOf: {
					"@type": "WebSite",
					name: "Mestre dos Serviços",
					url: "https://www.mestredosservicos.com.br"
				}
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
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-10 w-10 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: "Configuração de Rede Wi-Fi"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl text-secondary font-semibold mb-4",
										children: "Internet rápida em toda sua casa"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: "Instalação e configuração de redes Wi-Fi para residências e empresas. Roteadores, sistema mesh, repetidores e cabeamento estruturado."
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {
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
						id: "servicos-rede",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
										children: "Nossos Serviços"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										id: "contextos-rede",
										className: "scroll-mt-24 mt-10 grid gap-4 md:grid-cols-2",
										children: [{
											t: "Em casa ou home office",
											d: "Uso doméstico e trabalho remoto no mesmo ambiente.",
											items: [
												"Cobertura em quartos, fundos e áreas externas",
												"Quedas durante chamadas e reuniões",
												"Roteador da operadora x roteador próprio",
												"Interferência de vizinhos e de aparelhos",
												"Celulares, TVs e dispositivos conectados"
											],
											to: "#cobertura",
											link: "Ver cobertura, velocidade e operadora"
										}, {
											t: "No escritório ou empresa",
											d: "Vários usuários e equipamentos compartilhados na mesma rede.",
											items: [
												"Uso simultâneo por várias estações",
												"Impressoras e scanners compartilhados em rede",
												"Access points e distribuição de sinal",
												"Cabeamento e organização do rack",
												"Continuidade do trabalho durante mudanças de layout"
											],
											to: "#empresas-rede",
											link: "Ver rede para empresas"
										}].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "rounded-xl border border-border bg-card p-5 shadow-card",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold mb-1",
													children: c.t
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground mb-3",
													children: c.d
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "space-y-1.5 mb-3",
													children: c.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "text-sm text-muted-foreground",
														children: ["• ", i]
													}, i))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: c.to,
													className: "text-sm text-primary underline underline-offset-4",
													children: c.link
												})
											]
										}, c.t))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "cobertura",
										className: "scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
											variant: "verificamos",
											title: "Cobertura não é a mesma coisa que velocidade",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Medimos sinal por ambiente, canal, faixa (2,4 GHz x 5 GHz) e interferência. Ampliar cobertura com mesh, access point ou cabeamento resolve queda e alcance — não aumenta a banda contratada." })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
											variant: "limites",
											title: "O que depende da operadora",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Velocidade contratada, estabilidade do link externo, IP público e falha na rua são responsabilidade do provedor. Nesses casos indicamos a evidência do teste para você abrir o chamado com a operadora." })
										})]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "problemas",
						className: "scroll-mt-24 py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-8",
									children: "Problemas que Resolvemos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 md:grid-cols-3 gap-4",
									children: problems.map((problem, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "bg-card rounded-xl p-4 shadow-card border border-border/50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-medium text-foreground",
											children: problem
										})
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "perifericos",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold mb-3",
										children: "Impressoras e periféricos: suporte como dispositivos em rede"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground mb-8",
										children: [
											"Atendemos impressoras, scanners, câmeras e demais periféricos ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "apenas na camada de rede, driver e configuração" }),
											". Não fazemos reparo mecânico nem eletrônico desses equipamentos."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-4",
										children: dispositivosRede.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-muted/50 rounded-xl p-5 border border-border/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-1",
												children: d.t
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: d.d
											})]
										}, d.t))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-3",
											children: "O que não fazemos"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2",
											children: limitesRede.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "text-sm text-muted-foreground",
												children: ["• ", l]
											}, l))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground mt-6",
										children: [
											"Precisa de suporte para uma empresa?",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/assistencia-tecnica-empresas-curitiba",
												className: "text-primary underline underline-offset-4",
												children: "Veja o hub de assistência técnica para empresas em Curitiba"
											}),
											" ",
											"ou o",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/suporte-tecnico",
												className: "text-primary underline underline-offset-4",
												children: "suporte técnico remoto"
											}),
											"."
										]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "empresas-rede",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto space-y-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wider text-secondary mb-2",
											children: "Rede para empresas"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-2xl md:text-3xl font-bold mb-3",
											children: "Rede corporativa: atendimento avulso ou recorrente"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: "Escritórios, recepções e consultórios dependem da rede para trabalhar. O escopo é o mesmo (cobertura, cabeamento, dispositivos), mas a forma de atendimento muda conforme a operação."
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessTrustStrip, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportModelComparison, {
										models: [{
											title: "Atendimento avulso",
											summary: "Para uma demanda pontual: falha, mudança de layout ou instalação nova.",
											items: [
												"Diagnóstico da rede antes de qualquer execução",
												"Valor informado antes de autorizar o serviço",
												"Registro do que foi medido e alterado"
											]
										}, {
											title: "Atendimento recorrente",
											summary: "Para empresas que preferem revisões combinadas ao longo do tempo.",
											items: [
												"Revisão periódica de cobertura, canais e equipamentos",
												"Histórico das intervenções feitas no ambiente",
												"Escopo e periodicidade definidos por escrito antes de começar"
											]
										}],
										note: "Atendimento recorrente não significa suporte ilimitado: o escopo combinado define o que está incluído em cada visita."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "terceiros-rede",
										className: "scroll-mt-24",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl font-bold mb-4",
											children: "Operadora e sistemas de terceiros"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThirdPartyLimits, {
											canCheck: [
												"Sinal por ambiente, canal e interferência",
												"Configuração do roteador, mesh e access points",
												"Cabeamento, patch panel e pontos de rede",
												"Dispositivos em rede: impressoras, câmeras, TVs"
											],
											vendorDependent: [
												"Velocidade e estabilidade do link contratado",
												"Falha externa na rua ou no equipamento da operadora",
												"Sistemas de gestão e ERP hospedados por terceiros",
												"Firewall ou VPN administrados por outro fornecedor"
											],
											notWithoutAuth: [
												"Alterar configuração de equipamento sob contrato de terceiros",
												"Reparo interno de impressora, scanner ou periférico",
												"Acesso a servidores sem autorização formal da empresa"
											],
											moreTo: "/suporte-tecnico",
											moreLabel: "Ver como funciona o suporte técnico para empresas"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessInlineCTA, {
										title: "Rede instável no seu escritório?",
										description: "Descreva o ambiente e envie fotos ou vídeos pelo WhatsApp — a mídia é obrigatória para iniciar o atendimento.",
										label: "Descrever a necessidade da empresa",
										service: "Redes e Wi-Fi para empresas"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq-rede",
						className: "scroll-mt-24 py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
									children: "Perguntas frequentes sobre redes, impressoras e periféricos"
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
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: "Internet lenta ou instável?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: ["Configuração a partir de ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" })]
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
var SplitComponent = RedeWifi;
//#endregion
export { SplitComponent as component };
