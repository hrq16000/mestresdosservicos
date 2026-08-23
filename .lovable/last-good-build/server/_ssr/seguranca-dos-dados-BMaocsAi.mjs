import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { $t as HardDrive, P as ShieldCheck, Rt as LifeBuoy, Ut as KeyRound, X as RefreshCcw, Yt as House, ar as Building2, h as UserCog, or as Bug, r as Wrench, yt as MonitorSmartphone, z as Server } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EnterpriseHero } from "./EnterpriseHero-BhoqsD5R.mjs";
import { t as BusinessContinuityPillars } from "./BusinessContinuityPillars-Dofk3Ibn.mjs";
import { t as BusinessInlineCTA } from "./BusinessInlineCTA-qu9zm3Vs.mjs";
import { t as EnterpriseSchemas } from "./EnterpriseSchemas-BLc5_vc6.mjs";
import { t as BusinessScopeIndicators } from "./BusinessScopeIndicators-_xGdVA88.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seguranca-dos-dados-BMaocsAi.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Matriz de responsabilidades tripartida.
* Renderiza como lista linear no mobile e em colunas no desktop, sem tabela,
* para manter leitura sequencial em leitor de tela.
*/
var ResponsibilityMatrix = ({ columns, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("grid gap-4 md:grid-cols-3", className),
	children: columns.map((col) => {
		const Icon = col.icon;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-xl border border-border bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "h-4 w-4 text-secondary",
							"aria-hidden": true
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold",
						children: col.party
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted-foreground",
					children: col.scope
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5 text-sm text-foreground",
					children: col.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "text-secondary",
							children: "•"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
					}, i))
				})
			]
		}, col.party);
	})
});
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/seguranca-dos-dados";
var ESCOPO = [
	{
		icon: HardDrive,
		label: "Arquivos, cópias e restauração"
	},
	{
		icon: House,
		label: "Uso residencial e empresarial"
	},
	{
		icon: RefreshCcw,
		label: "Verificação antes de confiar na cópia"
	},
	{
		icon: ShieldCheck,
		label: "Escopo autorizado antes da execução"
	}
];
var TOC = [
	{
		id: "responsabilidades",
		label: "Responsabilidades"
	},
	{
		id: "riscos",
		label: "Como os dados se perdem"
	},
	{
		id: "camadas",
		label: "As quatro camadas"
	},
	{
		id: "credenciais",
		label: "Credenciais"
	},
	{
		id: "sincronizacao",
		label: "Sincronizar não é copiar"
	},
	{
		id: "acesso-remoto",
		label: "Acesso remoto"
	},
	{
		id: "contextos",
		label: "Em casa e na empresa"
	},
	{
		id: "checklist",
		label: "Checklist de verificação"
	},
	{
		id: "limites",
		label: "Limites e responsabilidades"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
/** Matriz tripartida: nenhuma coluna assume o papel da outra. */
var RESPONSABILIDADES = [
	{
		icon: UserCog,
		party: "Cliente",
		scope: "Decide o que é crítico e mantém o acesso de recuperação sob seu controle.",
		items: [
			"Indicar quem responde pelo equipamento e pelos dados",
			"Informar restrições de acesso e horários",
			"Manter os acessos de recuperação das contas",
			"Preservar códigos e senhas fora do equipamento",
			"Comunicar quais arquivos não podem ser perdidos",
			"Manter a rotina de cópia em funcionamento"
		]
	},
	{
		icon: Wrench,
		party: "Técnico",
		scope: "Executa o que foi autorizado, com o menor acesso necessário e registro do que foi feito.",
		items: [
			"Solicitar apenas o acesso necessário ao procedimento",
			"Explicar o que será feito antes de executar",
			"Não armazenar credencial sem necessidade",
			"Encerrar as sessões ao final do atendimento",
			"Respeitar o escopo autorizado",
			"Registrar limitações e o que não foi possível verificar"
		]
	},
	{
		icon: Server,
		party: "Fornecedor do sistema",
		scope: "Responde pelo produto que vende — nada disso está sob controle do atendimento técnico local.",
		items: [
			"Licença e renovação",
			"Conta, usuários e autenticação",
			"Servidor e infraestrutura do serviço",
			"Correção de falha interna do software",
			"Disponibilidade da plataforma",
			"Recuperação de dados guardados na própria plataforma"
		]
	}
];
/** Alta visibilidade: nunca por mensagem, em nenhuma hipótese. */
var NUNCA_ENVIAR = [
	"Senha de banco ou de aplicativo financeiro",
	"Código de verificação em duas etapas",
	"Token de acesso ou chave de API",
	"Chave privada de assinatura ou certificado",
	"Credencial de carteira digital e frase de recuperação",
	"Código de recuperação de conta",
	"Arquivo confidencial sem necessidade e sem autorização"
];
var RISCOS = [
	{
		t: "Falha do disco",
		d: "SSD e HD falham sem aviso. Quando o equipamento é o único lugar onde o arquivo existe, a falha do disco é a perda do arquivo."
	},
	{
		t: "Apagou ou sobrescreveu",
		d: "Erro humano é a causa mais comum. Sem uma cópia anterior guardada, a versão certa desaparece junto com a errada."
	},
	{
		t: "Vírus e sequestro de arquivos",
		d: "Arquivo criptografado por malware não é recuperado por antivírus. O que salva é ter cópia isolada do equipamento infectado."
	},
	{
		t: "Furto, queda e líquido",
		d: "O equipamento pode simplesmente sumir ou parar. A cópia precisa estar fora dele para o dado sobreviver."
	},
	{
		t: "Conta perdida",
		d: "Serviço na nuvem depende de acesso: senha esquecida, conta bloqueada ou assinatura vencida também tiram o arquivo do alcance."
	},
	{
		t: "Cópia que nunca foi testada",
		d: "Backup configurado e nunca restaurado é uma suposição. Só vira segurança depois de um teste de restauração."
	}
];
var PILARES = [
	{
		icon: HardDrive,
		title: "Cópia de arquivos (backup)",
		items: [
			"Definição do que precisa de cópia",
			"Onde a cópia fica e com que frequência",
			"Verificação de que a cópia abre"
		],
		to: "/backup-dados",
		linkLabel: "Ver backup e cópia de dados"
	},
	{
		icon: LifeBuoy,
		title: "Recuperação após a perda",
		items: [
			"Avaliação antes de qualquer procedimento",
			"Disco com falha lógica ou física",
			"Sem promessa de recuperação total"
		],
		to: "/recuperacao-dados",
		linkLabel: "Ver recuperação de dados"
	},
	{
		icon: Bug,
		title: "Contaminação e comportamento suspeito",
		items: [
			"Verificação do que está em execução",
			"Remoção e limpeza do sistema",
			"Orientação para não repetir"
		],
		to: "/limpeza-virus",
		linkLabel: "Ver limpeza de vírus"
	},
	{
		icon: RefreshCcw,
		title: "Rotina que se sustenta",
		items: [
			"Levantamento periódico do que mudou",
			"Registro do que foi verificado",
			"Ajuste quando o uso muda"
		],
		to: "/servicos/manutencao-preventiva-empresas",
		linkLabel: "Ver manutenção preventiva"
	}
];
var CHECKLIST = [
	"Você sabe listar, hoje, quais arquivos não podem ser perdidos.",
	"Existe pelo menos uma cópia fora do equipamento que gera o arquivo.",
	"A cópia mais recente é de um período aceitável para o seu uso.",
	"Alguém já abriu um arquivo restaurado da cópia e confirmou que ele funciona.",
	"O acesso à conta que guarda a cópia está com senha conhecida e recuperável.",
	"Se o equipamento sumisse agora, você saberia em quanto tempo voltaria a trabalhar."
];
var LIMITES = [
	"Nenhuma configuração elimina o risco de perda: o objetivo é reduzir o impacto e encurtar o tempo de retomada.",
	"Não recuperamos dados sem avaliação prévia do disco — o procedimento errado pode inviabilizar a recuperação.",
	"Não assumimos a operação de contas e serviços de nuvem do cliente; configuramos e orientamos o que foi autorizado.",
	"Não damos suporte funcional a sistemas de terceiros: licença, servidor e parametrização são do fornecedor.",
	"A rotina de conferência da cópia depende de quem usa o equipamento no dia a dia."
];
var FAQ = [
	{
		q: "Sincronizar arquivos na nuvem é o mesmo que ter backup?",
		a: "Não. Sincronização replica o estado atual: se o arquivo é apagado, corrompido ou criptografado, a alteração é replicada para a nuvem. Backup guarda versões anteriores, separadas, que podem ser recuperadas depois do erro."
	},
	{
		q: "Antivírus resolve o problema de segurança dos dados?",
		a: "Ajuda a reduzir contaminação, mas não substitui cópia. Arquivo já criptografado por malware não é revertido pelo antivírus — o que traz o dado de volta é a cópia isolada do equipamento afetado."
	},
	{
		q: "Como saber se meu backup realmente funciona?",
		a: "Restaurando. Um backup só está comprovado quando um arquivo é recuperado da cópia e aberto normalmente. Sem esse teste, existe configuração, não segurança."
	},
	{
		q: "Dá para recuperar arquivos de um disco que parou?",
		a: "Depende da causa. Falha lógica costuma ter mais chance do que dano físico. A avaliação é feita antes de qualquer procedimento e não trabalhamos com promessa de recuperação total."
	},
	{
		q: "O que muda entre uso residencial e empresa?",
		a: "Em casa o foco costuma ser documentos, fotos e histórico pessoal, com poucos equipamentos. Na empresa entram arquivos compartilhados, sistemas de terceiros, mais usuários e o impacto da parada na operação — o levantamento é mais amplo, mas o princípio é o mesmo."
	},
	{
		q: "Vocês assumem a guarda dos meus arquivos?",
		a: "Não. Configuramos e orientamos a rotina no ambiente e nas contas do cliente. A guarda e o acesso permanecem com você."
	}
];
var SegurancaDosDados = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Segurança dos Dados em Curitiba | Backup, Recuperação e Prevenção" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Como proteger arquivos em casa e na empresa: diferença entre sincronizar e copiar, teste de restauração, contaminação por vírus e recuperação após a perda. Curitiba e região."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: `${SITE}${PATH}`
		})
	] }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseSchemas, {
		path: PATH,
		name: "Segurança dos dados em Curitiba",
		description: "Orientação prática sobre proteção de arquivos: cópias, teste de restauração, contaminação e recuperação, para uso residencial e empresarial.",
		breadcrumbs: [
			{
				name: "Serviços",
				path: "/servicos"
			},
			{
				name: "Informática Curitiba",
				path: "/informatica"
			},
			{ name: "Segurança dos Dados" }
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
						icon: ShieldCheck,
						eyebrow: "Página institucional · Práticas, limites e responsabilidades",
						title: "Segurança dos dados",
						showActions: false,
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
								label: "Informática Curitiba",
								to: "/informatica"
							},
							{ label: "Segurança dos Dados" }
						],
						summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Reunimos aqui o que realmente reduz o risco de perder arquivos — em casa ou na empresa: onde a cópia fica, com que frequência é feita e como confirmar que ela funciona antes de precisar dela." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nenhum procedimento técnico elimina totalmente o risco de perda. Backup, autorização, acesso mínimo e comunicação clara reduzem riscos, mas não substituem avaliação e responsabilidade compartilhada." })] }),
						aside: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "Navegação por responsabilidades",
							className: "flex flex-wrap gap-2",
							children: [
								{
									to: "#responsabilidades",
									label: "Quem responde por quê"
								},
								{
									to: "#credenciais",
									label: "O que nunca enviar"
								},
								{
									to: "#acesso-remoto",
									label: "Acesso remoto"
								},
								{
									to: "#limites",
									label: "Limites"
								}
							].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: l.to,
								className: "rounded-full border border-primary-foreground/30 px-4 py-2 text-sm text-primary-foreground/90 hover:bg-primary-foreground/10",
								children: l.label
							}, l.to))
						}),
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
									id: "responsabilidades",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Quem responde por quê"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "A maior parte das perdas acontece na fronteira entre esses três papéis. Deixar cada um explícito evita que uma etapa fique sem dono."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsibilityMatrix, { columns: RESPONSABILIDADES }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
									variant: "limites",
									title: "Quando o fornecedor do sistema precisa ser acionado",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Erro interno do software, conta bloqueada, licença vencida, indisponibilidade do serviço e recuperação de dados guardados dentro da plataforma são resolvidos pelo fornecedor. Podemos verificar o acesso do computador ao serviço e registrar a mensagem de erro, mas não corrigimos o sistema de terceiro nem respondemos pela disponibilidade dele." })
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "riscos",
								className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
								children: "Como os dados se perdem na prática"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: RISCOS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-1",
										children: r.t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: r.d
									})]
								}, r.t))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "camadas",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "As quatro camadas da proteção"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Cada camada resolve um problema diferente. Nenhuma substitui a outra, e cada uma tem uma página própria com escopo e limites."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessContinuityPillars, { pillars: PILARES }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 text-sm text-muted-foreground",
									children: [
										"Para ambiente de empresa, o levantamento das cópias está em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/servicos/backup-para-empresas",
											className: "text-primary underline underline-offset-4",
											children: "backup para empresas"
										}),
										" ",
										"e a leitura do conjunto em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/suporte-tecnico",
											className: "text-primary underline underline-offset-4",
											children: "suporte técnico"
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
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "credenciais",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Credenciais: o que nunca deve ser enviado por mensagem"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Vale para qualquer canal e para qualquer prestador, inclusive nós. Nenhum atendimento legítimo precisa dos itens abaixo por mensagem."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid gap-3 sm:grid-cols-2",
									children: NUNCA_ENVIAR.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-3 rounded-xl border-2 border-destructive/40 bg-destructive/5 p-4 text-sm font-medium text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
											className: "mt-0.5 h-4 w-4 shrink-0 text-destructive",
											"aria-hidden": true
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c })]
									}, c))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
									variant: "autorizar",
									title: "Acesso mínimo necessário",
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quando um procedimento exige autenticação, quem digita a senha é você, na sua tela, durante a sessão. O acesso é limitado ao que o procedimento exige, dura o tempo do atendimento e é encerrado no final. Credencial não é armazenada." })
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
									id: "sincronizacao",
									className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
									children: "Sincronizar não é copiar"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border border-border bg-card p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Sincronização"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Espelha o estado atual entre equipamento e nuvem. Prático para acesso em vários aparelhos — e é exatamente por isso que replica também o apagamento, a sobrescrita e a criptografia por malware."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border border-secondary/40 bg-secondary/10 p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Backup"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Guarda versões anteriores separadas do equipamento de origem. É o que permite voltar ao arquivo de ontem depois de um erro cometido hoje."
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 text-sm text-muted-foreground",
									children: [
										"O detalhamento operacional das cópias está em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/backup-dados",
											className: "text-primary underline underline-offset-4",
											children: "backup e cópia de dados"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: "Armazenamento em nuvem"
										}), " é onde o arquivo fica. Depende de conta, senha e assinatura ativa — perder o acesso é perder o arquivo."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: "Recuperação de dados"
											}),
											" é a tentativa depois da falha, com avaliação prévia e sem promessa de resultado. Detalhes em",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/recuperacao-dados",
												className: "text-primary underline underline-offset-4",
												children: "recuperação de dados"
											}),
											"."
										]
									})]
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
									id: "acesso-remoto",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Acesso remoto e autorização"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Boa parte do atendimento de informática acontece à distância. O que protege os seus dados nesse formato é o modo como o acesso é autorizado, não a ferramenta usada."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid gap-3 sm:grid-cols-2",
									children: [
										["Autorização", "O acesso começa por uma autorização explícita de quem responde pelo equipamento."],
										["Sessão temporária", "A sessão existe enquanto o programa está aberto na sua máquina."],
										["Acompanhamento", "Você vê a tela durante todo o procedimento."],
										["Encerramento e revogação", "O acesso termina no final e pode ser revogado a qualquer momento por você."]
									].map(([t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-xl border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mb-1 flex items-center gap-2 font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitorSmartphone, {
													className: "h-4 w-4 text-secondary",
													"aria-hidden": true
												}),
												" ",
												t
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: d
										})]
									}, t))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 text-sm text-muted-foreground",
									children: [
										"O funcionamento completo da modalidade está em",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/atendimento-remoto",
											className: "text-primary underline underline-offset-4",
											children: "atendimento remoto"
										}),
										". Valores e regras de autorização na",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/tabela-de-precos",
											className: "text-primary underline underline-offset-4",
											children: "tabela de preços"
										}),
										"."
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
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
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {
											className: "h-4 w-4 text-secondary",
											"aria-hidden": true
										}), " Uso residencial"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-1.5 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Documentos, fotos e histórico pessoal insubstituíveis" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Poucos equipamentos, geralmente um por pessoa" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Cópia simples, fora do equipamento, com conferência periódica" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Atenção ao acesso da conta: senha recuperável e verificação em duas etapas ativa" })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-semibold mb-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
											className: "h-4 w-4 text-secondary",
											"aria-hidden": true
										}), " Empresa e escritório"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-1.5 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Arquivos compartilhados entre usuários e estações" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Dependência de sistemas de terceiros e do que eles guardam" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Impacto da parada na operação e no atendimento ao cliente" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Registro do que foi verificado, para revisão periódica" })
										]
									})]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "checklist",
									className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
									children: "Checklist de verificação"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6",
									children: "Se você não conseguir responder “sim” a algum dos itens abaixo, aquele ponto é o seu risco atual."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-3",
									children: CHECKLIST.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
											className: "h-4 w-4 mt-0.5 shrink-0 text-secondary",
											"aria-hidden": true
										}), c]
									}, c))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessInlineCTA, {
								title: "Quer saber onde está o seu risco maior?",
								description: "Descreva quais arquivos não podem ser perdidos, onde eles estão hoje e envie fotos ou vídeos do cenário. A leitura é feita antes de qualquer execução.",
								label: "Enviar o cenário pelo WhatsApp",
								service: "Segurança dos dados"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "limites",
								className: "font-display text-2xl md:text-3xl font-bold mb-6 scroll-mt-24",
								children: "Limites e responsabilidades"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-3",
								children: LIMITES.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground",
									children: l
								}, l))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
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
									children: "Revise a sua situação antes da próxima falha"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: "Fotos e vídeos do cenário são obrigatórios para iniciar o atendimento."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									size: "xl",
									label: "Falar no WhatsApp",
									defaultService: "Segurança dos dados",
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
var SplitComponent = SegurancaDosDados;
//#endregion
export { SplitComponent as component };
