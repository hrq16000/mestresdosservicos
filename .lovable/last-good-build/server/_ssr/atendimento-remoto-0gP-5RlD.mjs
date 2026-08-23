import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { H as SearchCheck, Lt as ListChecks, P as ShieldCheck, Ut as KeyRound, g as UserCheck, it as PlugZap, o as Wifi, tt as Power, yt as MonitorSmartphone } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EnterpriseHero } from "./EnterpriseHero-BhoqsD5R.mjs";
import { t as BusinessTrustStrip } from "./BusinessTrustStrip-Ca6WGO2E.mjs";
import { t as BusinessInlineCTA } from "./BusinessInlineCTA-qu9zm3Vs.mjs";
import { t as EnterpriseSchemas } from "./EnterpriseSchemas-BLc5_vc6.mjs";
import { t as BusinessScopeIndicators } from "./BusinessScopeIndicators-_xGdVA88.mjs";
import { t as ThirdPartyLimits } from "./ThirdPartyLimits-BavaQzL9.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/atendimento-remoto-0gP-5RlD.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Indicadores de elegibilidade: condições que precisam existir para que
* a modalidade seja aplicável. Não descreve plano, prazo nem cobertura.
*/
var EligibilityIndicators = ({ items, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	className: cn("grid gap-4 sm:grid-cols-2", className),
	children: items.map((item) => {
		const Icon = item.icon;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "rounded-xl border border-border bg-card p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-4 w-4 shrink-0 text-secondary",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-semibold",
					children: item.title
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: item.description
			})]
		}, item.title);
	})
});
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/atendimento-remoto";
var ESCOPO = [
	{
		icon: MonitorSmartphone,
		label: "Sessão iniciada e encerrada por você"
	},
	{
		icon: Wifi,
		label: "Uso residencial ou em empresa"
	},
	{
		icon: ListChecks,
		label: "Escopo confirmado antes de executar"
	},
	{
		icon: ShieldCheck,
		label: "Sem acesso permanente ao equipamento"
	}
];
var TOC = [
	{
		id: "elegibilidade",
		label: "Requisitos"
	},
	{
		id: "quando-funciona",
		label: "Quando o remoto resolve"
	},
	{
		id: "quando-nao-funciona",
		label: "Quando não resolve"
	},
	{
		id: "como-e-a-sessao",
		label: "Como é a sessão"
	},
	{
		id: "seguranca",
		label: "Segurança do acesso"
	},
	{
		id: "contextos",
		label: "Em casa e na empresa"
	},
	{
		id: "terceiros",
		label: "Sistemas de terceiros"
	},
	{
		id: "valores",
		label: "Valores e autorização"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
/** Condições que precisam existir para a modalidade ser aplicável. */
var ELEGIBILIDADE = [
	{
		icon: Power,
		title: "O computador inicia",
		description: "O equipamento precisa ligar e permitir acesso ao sistema. Máquina que não dá imagem ou não chega à área de trabalho não abre sessão."
	},
	{
		icon: Wifi,
		title: "Há conexão com a internet",
		description: "A sessão depende da rede do próprio equipamento. A estabilidade da conexão influencia diretamente o que dá para executar."
	},
	{
		icon: UserCheck,
		title: "O usuário pode autorizar",
		description: "A pessoa responsável precisa acompanhar ou autorizar o acesso. Sem alguém presente para iniciar, a sessão não começa."
	},
	{
		icon: SearchCheck,
		title: "O problema é compatível",
		description: "Falha física, energia, tela sem imagem e equipamento que não liga podem exigir atendimento presencial ou bancada."
	}
];
var RESOLVE = [
	"Computador lento por acúmulo de programas em segundo plano",
	"Erro do sistema operacional, atualização travada ou perfil corrompido",
	"Programa que não abre, não instala ou perdeu configuração",
	"E-mail desconfigurado, sincronização e assinatura",
	"Impressora que sumiu da rede ou parou de responder no computador",
	"Configuração de compartilhamento de pastas entre máquinas",
	"Suspeita de vírus e verificação do que está em execução",
	"Orientação de uso e verificação de rotina de cópia de arquivos"
];
var NAO_RESOLVE = [
	"Falha física: fonte, tela, teclado, bateria, disco com defeito ou placa danificada",
	"Equipamento que não liga ou não chega ao sistema operacional",
	"Troca de peça, limpeza interna e substituição de pasta térmica",
	"Cabeamento, ponto de rede, posicionamento de roteador e cobertura de Wi-Fi no ambiente",
	"Recuperação de dados em disco com defeito físico",
	"Instalação de câmeras, energia e qualquer intervenção em infraestrutura"
];
var SESSAO = [
	"Você envia fotos e vídeos do erro pelo WhatsApp — obrigatório para iniciar qualquer atendimento.",
	"Fazemos a triagem do relato e confirmamos se o caso é resolvível à distância.",
	"Se for, enviamos o link da ferramenta de acesso; se não for, indicamos atendimento presencial ou bancada.",
	"Você executa o programa e informa o código exibido na tela. Nada é instalado de forma permanente.",
	"O escopo do que será feito é confirmado com você antes da execução.",
	"Você acompanha a tela durante toda a sessão e pode encerrar o acesso a qualquer momento.",
	"Ao final, registramos o que foi verificado, o que foi alterado e a orientação seguinte."
];
var SEGURANCA = [
	{
		t: "Você inicia o acesso",
		d: "A sessão só existe enquanto o programa está aberto na sua máquina. Fechou, o acesso acaba."
	},
	{
		t: "Senha digitada por você",
		d: "Não pedimos senha por mensagem e não armazenamos credenciais. Quando é preciso autenticar, quem digita é você."
	},
	{
		t: "Sem código de duas etapas por mensagem",
		d: "Nunca solicitamos código de verificação de banco, e-mail ou rede social. Se alguém pedir, não é a nossa equipe."
	},
	{
		t: "Registro do atendimento",
		d: "O que foi verificado e alterado fica registrado e é enviado a você no mesmo WhatsApp do atendimento."
	}
];
var FAQ = [
	{
		q: "O atendimento remoto substitui a visita técnica?",
		a: "Não. O acesso remoto resolve o que depende de sistema operacional, configuração, programas e contas. Falha física, equipamento que não liga, troca de peça e problemas de cabeamento continuam exigindo atendimento presencial ou bancada."
	},
	{
		q: "Preciso enviar fotos e vídeos mesmo sendo atendimento à distância?",
		a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento, inclusive remoto. É o que permite confirmar se o caso é resolvível à distância antes de abrir a sessão."
	},
	{
		q: "Vocês ficam com acesso ao meu computador depois?",
		a: "Não. Não mantemos acesso permanente. A sessão é iniciada por você, acompanhada por você na tela e encerrada ao final do atendimento."
	},
	{
		q: "Vocês pedem minha senha ou o código de verificação?",
		a: "Não. A credencial é digitada por você durante a sessão e não é armazenada. Nunca pedimos código de autenticação em duas etapas por mensagem — se alguém pedir, não é a nossa equipe."
	},
	{
		q: "Funciona para empresa com vários usuários?",
		a: "Funciona para o que é feito em cada estação: sistema, programas, impressão e configuração do usuário. O que envolve ambiente — cabeamento, cobertura de Wi-Fi, servidor físico e energia — é avaliado presencialmente."
	},
	{
		q: "E se o problema não for resolvido remotamente?",
		a: "Se durante a triagem ou a sessão ficar claro que a causa é física ou de ambiente, interrompemos e indicamos o caminho correto: atendimento presencial ou bancada. O que foi verificado é registrado e aproveitado no atendimento seguinte."
	}
];
var AtendimentoRemoto = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Atendimento Remoto de Informática em Curitiba | Suporte à Distância" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Atendimento remoto de informática em Curitiba e região: sistema, programas, e-mail, impressão e configuração resolvidos à distância, com sessão iniciada e encerrada por você."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: `${SITE}${PATH}`
		})
	] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseSchemas, {
		path: PATH,
		name: "Atendimento remoto de informática em Curitiba",
		description: "Modalidade de atendimento à distância para sistema operacional, programas, e-mail, impressão e configuração, com escopo confirmado antes da execução.",
		breadcrumbs: [
			{
				name: "Serviços",
				path: "/servicos"
			},
			{
				name: "Suporte Técnico",
				path: "/suporte-tecnico"
			},
			{ name: "Atendimento Remoto" }
		],
		faq: FAQ
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseHero, {
						icon: MonitorSmartphone,
						eyebrow: "Modalidade de atendimento · Curitiba e região",
						title: "Atendimento remoto de informática",
						ctaService: "Atendimento remoto",
						ctaLabel: "Verificar se o atendimento remoto é adequado",
						breadcrumbs: [
							{
								label: "Início",
								to: "/"
							},
							{
								label: "Serviços",
								to: "/servicos"
							},
							{
								label: "Suporte Técnico",
								to: "/suporte-tecnico"
							},
							{ label: "Atendimento Remoto" }
						],
						summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Modalidade à distância do nosso ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/suporte-tecnico",
								className: "underline",
								children: "suporte técnico"
							}),
							": usada quando a causa está no sistema, nos programas, nas contas ou na configuração da máquina."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A sessão é iniciada e encerrada por você, o escopo é confirmado antes da execução e o envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar o atendimento." })] }),
						trust: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessTrustStrip, { tone: "onDark" }),
						footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessScopeIndicators, {
							indicators: ESCOPO,
							tone: "onDark"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl pt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "elegibilidade",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Requisitos para o atendimento remoto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Quatro condições definem se o caso pode ser tratado à distância. A triagem confere todas antes de abrir qualquer sessão."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EligibilityIndicators, { items: ELEGIBILIDADE }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
									variant: "limites",
									title: "Nem todo problema resolve à distância",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nem todo problema pode ser resolvido remotamente. Quando há suspeita de falha física, ausência de imagem, falta de energia ou risco para os dados, pode ser necessário atendimento presencial, coleta ou bancada." })
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "quando-funciona",
									className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
									children: "Quando o atendimento remoto resolve"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid gap-3 sm:grid-cols-2",
									children: RESOLVE.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "rounded-xl border border-border bg-card p-4 text-sm text-foreground",
										children: i
									}, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
									variant: "verificamos",
									title: "Quando o remoto é adequado",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A modalidade é indicada quando a causa está no sistema operacional, nos programas, nas contas ou na configuração da máquina — e o equipamento continua ligando e conectado. Suporte a sistemas de terceiros acontece dentro dos limites descritos mais abaixo: verificamos o acesso do computador ao serviço, não corrigimos o software do fornecedor." })
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "quando-nao-funciona",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Quando o remoto não resolve"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Nestes casos a sessão à distância não é aberta — indicamos atendimento presencial ou bancada logo na triagem, para você não pagar por uma tentativa que já se sabe insuficiente."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid gap-3 sm:grid-cols-2",
									children: NAO_RESOLVE.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground",
										children: i
									}, i))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "como-e-a-sessao",
									className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
									children: "Como é a sessão, passo a passo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "space-y-3",
									children: SESSAO.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-4 rounded-xl border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 h-8 shrink-0 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center",
											children: i + 1
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-foreground pt-1.5",
											children: s
										})]
									}, s))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
									variant: "autorizar",
									title: "Como funciona a autorização",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O acesso existe apenas durante a sessão, com código temporário informado por você e escopo confirmado antes da execução. A autorização pode ser revogada a qualquer momento fechando o programa. Não mantemos acesso permanente ao equipamento sem contratação e autorização específicas." })
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "seguranca",
									className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
									children: "Segurança do acesso"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: SEGURANCA.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border border-border bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 mb-3 rounded-lg bg-secondary/15 flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
													className: "h-4 w-4 text-primary",
													"aria-hidden": true
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-1",
												children: s.t
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: s.d
											})
										]
									}, s.t))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 text-sm text-muted-foreground",
									children: [
										"Boas práticas de proteção de arquivos e cópias estão reunidas em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/seguranca-dos-dados",
											className: "text-primary underline underline-offset-4",
											children: "segurança dos dados"
										}),
										"."
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "contextos",
								className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
								children: "Em casa e na empresa"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-semibold mb-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlugZap, {
											className: "h-4 w-4 text-secondary",
											"aria-hidden": true
										}), " Uso residencial e home office"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [
											"Um equipamento, um usuário. A sessão costuma tratar sistema, programas, e-mail e impressão. Quando a causa é o ambiente — sinal, roteador, cabeamento — o caminho é",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/rede-wifi",
												className: "text-primary underline underline-offset-4",
												children: "rede e Wi-Fi"
											}),
											"."
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-semibold mb-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
											className: "h-4 w-4 text-secondary",
											"aria-hidden": true
										}), " Estações de empresa"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [
											"Várias estações, impressão compartilhada e acesso a sistemas externos. O remoto atua na estação; a leitura do conjunto é feita em",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/suporte-tecnico",
												className: "text-primary underline underline-offset-4",
												children: "suporte técnico"
											}),
											" ",
											"e em",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/servicos/manutencao-preventiva-empresas",
												className: "text-primary underline underline-offset-4",
												children: "manutenção preventiva"
											}),
											"."
										]
									})]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "terceiros",
								className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
								children: "Sistemas de terceiros"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThirdPartyLimits, {
								canCheck: [
									"Instalação e atualização do cliente do sistema na máquina",
									"Conexão, porta, DNS e acesso do computador ao serviço",
									"Impressão, exportação de arquivo e integração local",
									"Mensagem de erro exibida e registro do que aparece na tela"
								],
								vendorDependent: [
									"Erro interno do software e falha no servidor do fornecedor",
									"Licença, renovação, bloqueio de conta e limite de usuários",
									"Parametrização fiscal, contábil e regras internas do sistema"
								],
								notWithoutAuth: [
									"Alterar configuração de sistema de terceiro sem autorização do responsável",
									"Instalar software sem licença comprovada",
									"Acessar contas com credencial repassada por mensagem"
								],
								moreTo: "/suporte-tecnico",
								moreLabel: "Ver o serviço completo de suporte técnico"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessInlineCTA, {
								title: "Não sabe se o seu caso resolve à distância?",
								description: "Descreva o que acontece e envie fotos e vídeos do erro. A triagem responde se é remoto, presencial ou bancada antes de qualquer cobrança.",
								label: "Enviar o caso pelo WhatsApp",
								service: "Atendimento remoto"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "valores",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Valores e autorização"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-4",
									children: "O atendimento remoto segue a mesma tabela dos demais serviços: o diagnóstico é cobrado à parte e qualquer execução é autorizada por você antes de começar. Nenhum valor é lançado depois da sessão sem aprovação prévia."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"• Valores por serviço e tempo estimado na",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/tabela-de-precos",
												className: "text-primary underline underline-offset-4",
												children: "tabela de preços"
											}),
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"• Regras de peças, garantia e responsabilidade na",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/politica-pecas-do-cliente",
												className: "text-primary underline underline-offset-4",
												children: "política de peças do cliente"
											}),
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"• Etapas e prazos do atendimento em",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/servicos/montagem-de-pc/como-funciona",
												className: "text-primary underline underline-offset-4",
												children: "como funciona o atendimento"
											}),
											"."
										] })
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "faq",
								className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
								children: "Perguntas frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border bg-card p-5",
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
									children: "Comece pela triagem"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: "Fotos e vídeos são obrigatórios para iniciar o atendimento, inclusive no remoto."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									size: "xl",
									label: "Falar no WhatsApp",
									defaultService: "Atendimento remoto",
									defaultCity: "Curitiba"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})
] });
var SplitComponent = AtendimentoRemoto;
//#endregion
export { SplitComponent as component };
