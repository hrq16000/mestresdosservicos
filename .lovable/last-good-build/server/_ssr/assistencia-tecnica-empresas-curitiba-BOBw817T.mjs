import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Dt as Map, F as ShieldAlert, Ln as ClipboardCheck, Lt as ListChecks, P as ShieldCheck, Zt as Headphones, ar as Building2, bt as MonitorCog, er as CalendarClock, f as Users, ln as FolderLock, o as Wifi, q as Repeat, vr as ArrowRight, yt as MonitorSmartphone } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EnterpriseHero } from "./EnterpriseHero-BhoqsD5R.mjs";
import { t as BusinessTrustStrip } from "./BusinessTrustStrip-Ca6WGO2E.mjs";
import { t as BusinessContinuityPillars } from "./BusinessContinuityPillars-Dofk3Ibn.mjs";
import { t as BusinessInlineCTA } from "./BusinessInlineCTA-qu9zm3Vs.mjs";
import { t as SupportModelComparison } from "./SupportModelComparison-BLHQL5_L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistencia-tecnica-empresas-curitiba-CAPJDfeS.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Mapa de serviços empresariais: no máximo sete entradas, sem preço,
* sem plano e sempre apontando para rota canônica existente.
*/
var BusinessServiceMap = ({ entries, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	className: cn("grid grid-cols-1 md:grid-cols-2 gap-3", className),
	children: entries.slice(0, 7).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
		to: e.to,
		className: "group flex items-start gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
			className: "h-4 w-4 mt-1 shrink-0 text-secondary",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block font-semibold text-foreground group-hover:underline underline-offset-4",
			children: e.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-sm text-muted-foreground",
			children: e.description
		})] })]
	}) }, e.to))
});
var PILARES = [
	{
		icon: MonitorSmartphone,
		title: "Computadores e usuários",
		items: [
			"Lentidão e travamentos no expediente",
			"Falhas e configurações de estações",
			"Suporte ao usuário no dia a dia"
		],
		to: "/suporte-tecnico",
		linkLabel: "Ver suporte técnico"
	},
	{
		icon: Wifi,
		title: "Redes e conectividade",
		items: [
			"Wi-Fi e estabilidade da conexão",
			"Impressoras em rede e compartilhamento",
			"Comunicação entre estações"
		],
		to: "/rede-wifi",
		linkLabel: "Ver redes e Wi-Fi"
	},
	{
		icon: ShieldCheck,
		title: "Prevenção e continuidade",
		items: [
			"Verificação de backup e riscos",
			"Manutenção preventiva do parque",
			"Organização e recomendações"
		],
		to: "/backup-dados",
		linkLabel: "Ver backup de dados"
	},
	{
		icon: Headphones,
		title: "Atendimento remoto e presencial",
		items: [
			"Triagem com fotos e vídeos",
			"Escolha da modalidade conforme o caso",
			"Limites informados antes da execução"
		],
		to: "/suporte-tecnico",
		linkLabel: "Ver como funciona o atendimento"
	}
];
var MAPA_SERVICOS = [
	{
		to: "/suporte-tecnico",
		label: "Suporte técnico",
		description: "Chamados de computador, sistema, rede e impressão."
	},
	{
		to: "/manutencao-notebook",
		label: "Manutenção de computadores",
		description: "Limpeza, troca de peças e reinstalação do parque."
	},
	{
		to: "/backup-dados",
		label: "Backup de dados",
		description: "Verificação de rotina e organização de arquivos."
	},
	{
		to: "/rede-wifi",
		label: "Redes e Wi-Fi",
		description: "Rede, impressoras e periféricos compartilhados."
	},
	{
		to: "/upgrade-hardware",
		label: "Upgrade de SSD e memória",
		description: "Ganho de desempenho em máquinas antigas."
	},
	{
		to: "/servicos/montagem-de-pc",
		label: "Montagem de workstation",
		description: "Máquina dimensionada pelo requisito do programa."
	},
	{
		to: "/facilities",
		label: "Facilities e manutenção predial",
		description: "Demandas prediais além da informática."
	}
];
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/assistencia-tecnica-empresas-curitiba`;
var trilhas = [
	{
		icon: FolderLock,
		t: "Escritórios que trabalham com arquivos sensíveis",
		d: "Estações de trabalho, digitalização, organização e backup de arquivos, múltiplos monitores, rede estável para reuniões e videoconferências, atendimento remoto e continuidade em períodos com prazos importantes.",
		limites: "Não prestamos suporte funcional a sistemas ou portais mantidos por terceiros. Certificado digital já emitido pode ser instalado e configurado; emissão, renovação e validação são da autoridade certificadora contratada por você."
	},
	{
		icon: Users,
		t: "Recepções e postos de atendimento ao público",
		d: "Computador da recepção, impressora em rede, Wi-Fi, acesso a arquivos compartilhados, câmera e áudio para chamadas, acesso a sistemas de terceiros e continuidade do posto de atendimento.",
		limites: "O suporte de informática não inclui manutenção de equipamentos médicos, laboratoriais ou outros dispositivos especializados."
	},
	{
		icon: CalendarClock,
		t: "Operações com períodos de fechamento e prazos",
		d: "Aumento temporário de uso, vários programas abertos ao mesmo tempo, impressão em volume, armazenamento, revisão de backup, estações mais rápidas, acesso remoto e planejamento preventivo antes do pico.",
		limites: "Não prometemos suporte especializado a software contábil, fiscal ou de gestão. Atuamos em máquina, sistema operacional, rede, impressão e backup — o erro interno do sistema é do fornecedor."
	},
	{
		icon: MonitorCog,
		t: "Profissionais que usam arquivos e programas exigentes",
		d: "Estações de trabalho dimensionadas por requisito, memória, armazenamento, múltiplos monitores, refrigeração adequada, rede para arquivos grandes e montagem de workstation.",
		limites: "Não citamos desempenho garantido em software específico. A configuração parte do requisito oficial publicado pelo fabricante do programa e do tipo de projeto."
	}
];
var registrarAntes = [
	"Equipamento afetado (identificação ou local)",
	"Usuário afetado e quantas pessoas estão paradas",
	"Horário aproximado em que o problema começou",
	"Mensagem de erro exata (foto da tela ajuda)",
	"Programa ou serviço envolvido",
	"Alteração recente: atualização, troca de peça, mudança de rede",
	"Impacto na operação e se há prazo em risco",
	"Se o acesso remoto é possível no momento",
	"Se existe backup e quando foi verificado pela última vez",
	"Quem autoriza alterações no equipamento",
	"Contato do fornecedor do sistema, quando o erro for dele"
];
var naoEnviar = [
	"Senha de qualquer sistema",
	"Código de autenticação em duas etapas",
	"Dados bancários",
	"Arquivos confidenciais de clientes",
	"Documento pessoal",
	"Acesso administrativo sem necessidade comprovada"
];
var responsabilidades = [
	{
		t: "Responsabilidade da empresa",
		itens: [
			"Possuir licença legítima dos sistemas usados",
			"Indicar quem autoriza alterações",
			"Manter acesso ao e-mail de recuperação",
			"Preservar os códigos de autenticação",
			"Conhecer e acionar o fornecedor do sistema",
			"Informar restrições internas e políticas de acesso",
			"Manter backup e não compartilhar senha sem necessidade"
		]
	},
	{
		t: "Responsabilidade do técnico",
		itens: [
			"Solicitar apenas o acesso necessário",
			"Explicar o procedimento antes de executar",
			"Evitar armazenar credenciais",
			"Encerrar as sessões ao fim do atendimento",
			"Não alterar configuração além do autorizado",
			"Registrar limitações encontradas",
			"Orientar o contato com o fornecedor quando o problema for externo"
		]
	},
	{
		t: "Responsabilidade do fornecedor externo",
		itens: [
			"Licença e disponibilidade da plataforma",
			"Servidor, atualização e correção de erro interno",
			"Recuperação de conta e regras de autenticação",
			"Suporte funcional ao próprio sistema",
			"Integrações e documentação oficial"
		]
	}
];
var contextos = [
	"Máquina lenta ou travando durante o expediente",
	"Internet e Wi-Fi instáveis em sala de reunião ou recepção",
	"Impressora ou multifuncional saindo da rede",
	"Backup inexistente ou nunca testado",
	"Computador novo para configurar e migrar dados",
	"Upgrade de SSD/RAM em parque antigo",
	"Cabeamento desorganizado e pontos de rede faltando",
	"Suporte remoto rápido para travas do dia a dia"
];
var modelos = [{
	t: "Atendimento avulso",
	como: "Você abre o chamado pelo WhatsApp com fotos e vídeos, recebemos, diagnosticamos e informamos o orçamento antes de executar.",
	inclui: [
		"Diagnóstico padrão de R$ 99,99 (até 30 min)",
		"Valor mínimo de serviço de R$ 300,00",
		"Orçamento aprovado antes de qualquer execução",
		"Relatório simples do que foi feito"
	]
}, {
	t: "Atendimento recorrente",
	como: "Rotina combinada de visitas e suporte remoto, com prioridade de fila e histórico do parque de equipamentos.",
	inclui: [
		"Janela de atendimento acordada em contrato",
		"Verificação periódica de backup, rede e máquinas",
		"Histórico por equipamento e por chamado",
		"Escopo e valores fechados por escrito antes do início"
	]
}];
var limites = [
	"Não prometemos disponibilidade 24/7 nem SLA que não esteja escrito no contrato.",
	"Não damos suporte funcional a sistemas de terceiros (ERP, prontuário, sistema fiscal, plataformas na nuvem).",
	"Não instalamos software sem licença comprovada.",
	"Não fazemos reparo eletrônico em nível de componente no local — esse serviço vai para bancada especializada.",
	"Não realizamos reparo mecânico de impressoras e periféricos; atendemos esses aparelhos como dispositivos em rede.",
	"Não assumimos responsabilidade por dados sem rotina de backup validada previamente com você."
];
var terceiros = [
	{
		t: "Acesso remoto",
		d: "Só acessamos com autorização explícita, em sessão iniciada por você e com ferramenta acordada. A sessão é encerrada ao fim do atendimento e não mantemos acesso permanente sem contrato que preveja isso."
	},
	{
		t: "Contas e sistemas de terceiros",
		d: "Quando o atendimento exige entrar em um sistema seu ou de fornecedor, a credencial é digitada por você ou por um responsável da empresa. Não armazenamos senhas e não criamos usuários em seu nome."
	},
	{
		t: "Certificados digitais",
		d: "Instalamos e configuramos certificado A1/A3 já emitido, além de leitor e token. Emissão, renovação e validação são feitas pela autoridade certificadora contratada por você."
	},
	{
		t: "Dados e sigilo",
		d: "Trabalhamos com o mínimo de acesso necessário. Arquivos de cliente não são copiados para fora do ambiente da empresa, salvo migração autorizada por escrito."
	}
];
var faq = [
	{
		q: "Quais informações devo registrar antes de pedir suporte?",
		a: "Equipamento e usuário afetados, horário do início do problema, mensagem de erro, programa envolvido, alteração recente, impacto na operação, se o acesso remoto é possível, se existe backup e quem autoriza alterações. Senhas e códigos de autenticação não devem ser enviados por mensagem."
	},
	{
		q: "Vocês atendem escritórios de diferentes segmentos?",
		a: "Sim, atendemos empresas de segmentos variados com suporte de infraestrutura: computadores, rede, impressão, arquivos e backup. Não nos apresentamos como especialistas setoriais — o segmento aparece apenas como contexto operacional do atendimento."
	},
	{
		q: "Vocês prestam suporte a qualquer sistema empresarial?",
		a: "Não. Atuamos no computador, na conectividade, na instalação do cliente do sistema e no registro do erro. Correção de código, liberação de licença, redefinição de credencial de terceiro e indisponibilidade da plataforma são do fornecedor responsável."
	},
	{
		q: "O técnico precisa conhecer minha senha?",
		a: "Não. A credencial é digitada por você ou por um responsável da empresa. Não armazenamos senhas e o acesso ao computador não garante acesso ou correção de sistemas mantidos por terceiros."
	},
	{
		q: "Vocês emitem ou renovam certificado digital?",
		a: "Não. Emissão, renovação e validação de certificado digital são feitas pela autoridade certificadora que você contrata. Nós instalamos e configuramos o certificado A1/A3 já emitido, o leitor, o token e o acesso aos portais."
	},
	{
		q: "Vocês dão suporte ao meu ERP, prontuário ou sistema fiscal?",
		a: "Damos suporte de infraestrutura: máquina, sistema operacional, rede, impressão, backup e instalação do cliente do sistema. Dúvida funcional, erro interno do software e parametrização são do fornecedor do sistema."
	},
	{
		q: "Como funciona o acesso remoto?",
		a: "A sessão é sempre iniciada por você, com ferramenta combinada e autorização explícita. Não mantemos acesso permanente sem contrato que preveja isso, e a sessão é encerrada no fim do atendimento."
	},
	{
		q: "Quem digita as senhas dos sistemas?",
		a: "Você ou um responsável da empresa. Não armazenamos credenciais e não criamos usuários em nome da empresa."
	},
	{
		q: "Qual a diferença entre avulso e recorrente?",
		a: "No avulso você abre um chamado por vez, com diagnóstico de R$ 99,99 e valor mínimo de serviço de R$ 300,00. No recorrente há rotina combinada, prioridade de fila, histórico do parque e escopo fechado por contrato."
	},
	{
		q: "Preciso enviar fotos e vídeos antes?",
		a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento, inclusive empresarial. É o que permite avaliar o cenário antes do deslocamento."
	}
];
var faqSchema = {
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
var breadcrumbSchema = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: `${SITE}/`
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Serviços",
			item: `${SITE}/servicos`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Informática Curitiba",
			item: `${SITE}/informatica`
		},
		{
			"@type": "ListItem",
			position: 4,
			name: "Assistência Técnica para Empresas",
			item: URL
		}
	]
};
var serviceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Assistência técnica de informática para empresas em Curitiba",
	serviceType: "Suporte técnico empresarial",
	areaServed: [
		"Curitiba",
		"São José dos Pinhais",
		"Pinhais",
		"Colombo",
		"Araucária",
		"Campo Largo"
	],
	url: URL,
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		telephone: "+5541997452053",
		areaServed: "Curitiba e Região Metropolitana"
	},
	offers: {
		"@type": "Offer",
		price: "99.99",
		priceCurrency: "BRL",
		description: "Diagnóstico padrão de até 30 minutos"
	}
};
var TOC = [
	{
		id: "contextos-operacionais",
		label: "Contextos que precisam de suporte"
	},
	{
		id: "pilares",
		label: "Pilares operacionais"
	},
	{
		id: "contextos-atendidos",
		label: "Contextos atendidos"
	},
	{
		id: "antes-de-solicitar",
		label: "O que registrar antes"
	},
	{
		id: "modelos",
		label: "Avulso ou recorrente"
	},
	{
		id: "mapa-servicos",
		label: "Mapa de serviços empresariais"
	},
	{
		id: "limites",
		label: "Limites por contexto"
	},
	{
		id: "terceiros",
		label: "Credenciais e terceiros"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
var AssistenciaTecnicaEmpresas = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica para Empresas em Curitiba | Suporte de TI" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Suporte técnico empresarial em Curitiba: rede, backup, estações de trabalho e impressoras em rede, com escopo e limites por escrito. Diagnóstico R$ 99,99."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: URL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Assistência Técnica para Empresas em Curitiba"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:description",
		content: "Suporte de TI para empresas em Curitiba, por contexto operacional, com escopo e limites explícitos."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:type",
		content: "website"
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
		children: JSON.stringify(serviceSchema)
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseHero, {
					icon: Building2,
					eyebrow: "Empresas e escritórios · Curitiba e região",
					title: "Assistência técnica para empresas em Curitiba",
					ctaService: "Suporte técnico empresarial",
					ctaLabel: "Descrever a necessidade da empresa",
					trust: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessTrustStrip, {
						tone: "onDark",
						className: "mt-8 text-left"
					}),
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
						{ label: "Empresas" }
					],
					summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Suporte de infraestrutura para empresas, escritórios e postos de atendimento em Curitiba e região. Escopo por escrito, limites explícitos e orçamento aprovado antes de qualquer execução." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Diagnóstico padrão de ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
						" (até 30 min) e valor mínimo de serviço de",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 300,00" }),
						". O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar o atendimento."
					] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-6 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-5xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "contextos-operacionais",
					className: "scroll-mt-24 py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-3",
								children: "Contextos empresariais que podem precisar de suporte"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-8 max-w-3xl",
								children: "Descrevemos contextos de operação, não especialização por profissão. O que define o atendimento é o equipamento, a rede e o impacto no dia a dia — não o setor da empresa."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-5",
								children: trilhas.map(({ icon: Icon, ...t }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border/50 bg-card p-6 shadow-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6 text-primary mb-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-lg mb-2",
											children: t.t
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mb-3",
											children: t.d
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground border-t border-border/50 pt-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Limite:" }),
												" ",
												t.limites
											]
										})
									]
								}, t.t))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "contextos-atendidos",
					className: "scroll-mt-24 py-14 bg-muted/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl mb-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "pilares",
							className: "scroll-mt-24 font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Pilares operacionais do atendimento empresarial"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessContinuityPillars, { pillars: PILARES })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Contextos atendidos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: contextos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg bg-card border border-border/50 p-4 text-sm",
								children: c
							}, c))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "antes-de-solicitar",
					className: "scroll-mt-24 py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-3 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "h-6 w-6 text-primary" }), " O que registrar antes de solicitar suporte"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6 max-w-3xl",
								children: "Informações objetivas sobre o equipamento, o erro e o impacto ajudam a direcionar a triagem. Senhas e códigos de autenticação não devem ser enviados por mensagem."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/50 bg-card p-6 shadow-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-3",
										children: "Anote antes de abrir o chamado"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1.5",
										children: registrarAntes.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "text-sm text-muted-foreground",
											children: ["• ", i]
										}, i))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-destructive/30 bg-destructive/5 p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-3",
										children: "Nunca envie por mensagem"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1.5",
										children: naoEnviar.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "text-sm text-muted-foreground",
											children: ["• ", i]
										}, i))
									})]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "modelos",
					className: "scroll-mt-24 py-14 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-8 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "h-6 w-6 text-primary" }), " Avulso ou recorrente"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportModelComparison, {
							models: [{
								title: modelos[0].t,
								summary: modelos[0].como,
								items: modelos[0].inclui
							}, {
								title: modelos[1].t,
								summary: modelos[1].como,
								items: modelos[1].inclui
							}],
							note: "O atendimento recorrente não significa suporte ilimitado. Frequência, prioridade, modalidades e responsabilidades precisam ser definidas no escopo contratado."
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "mapa-servicos",
					className: "scroll-mt-24 py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-3 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map, {
									className: "h-6 w-6 text-primary",
									"aria-hidden": true
								}), " Mapa de serviços empresariais"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6 max-w-3xl",
								children: "Cada caminho leva à página do serviço, com escopo e limites próprios. O valor é sempre informado antes da execução autorizada."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessServiceMap, { entries: MAPA_SERVICOS }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessInlineCTA, {
								className: "mt-8",
								title: "Não sabe por onde começar?",
								description: "Descreva a necessidade da empresa com fotos e vídeos do cenário. A triagem indica o caminho e o que precisa ser avaliado antes.",
								label: "Descrever a necessidade da empresa",
								service: "Suporte técnico empresarial"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "limites",
					className: "scroll-mt-24 py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-6 w-6 text-primary" }), " Limites por contexto"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-destructive/30 bg-destructive/5 p-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: limites.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm text-muted-foreground",
									children: ["• ", l]
								}, l))
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "terceiros",
					className: "scroll-mt-24 py-14 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "h-6 w-6 text-primary" }), " Sistemas, credenciais e acessos de terceiros"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6",
								children: "O acesso ao computador não garante acesso ou correção de sistemas mantidos por terceiros. Quando o problema pertence ao sistema externo, pode ser necessário acionar o fornecedor responsável."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: terceiros.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-muted/50 border border-border/50 p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-1",
										children: t.t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: t.d
									})]
								}, t.t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4 mt-6",
								children: responsabilidades.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-card border border-border/50 p-5 shadow-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: r.t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1.5",
										children: r.itens.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "text-sm text-muted-foreground",
											children: ["• ", i]
										}, i))
									})]
								}, r.t))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "faq",
					className: "scroll-mt-24 py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
							children: "Perguntas frequentes"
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
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold mb-4",
							children: "Serviços relacionados"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/suporte-tecnico",
									className: "text-primary underline underline-offset-4",
									children: "Suporte técnico remoto"
								}), " — resolução rápida sem deslocamento"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/rede-wifi",
									className: "text-primary underline underline-offset-4",
									children: "Redes e Wi-Fi"
								}), " — rede, impressoras e periféricos em rede"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/servicos/montagem-de-pc",
									className: "text-primary underline underline-offset-4",
									children: "Montagem de PC e workstation"
								}), " — máquinas para uso pesado"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/upgrade-hardware",
									className: "text-primary underline underline-offset-4",
									children: "Upgrade de SSD e memória"
								}), " — ganho rápido no parque antigo"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/manutencao-notebook",
									className: "text-primary underline underline-offset-4",
									children: "Manutenção de computadores"
								}), " — limpeza, troca de peças e reinstalação"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities",
									className: "text-primary underline underline-offset-4",
									children: "Facilities B2B"
								}), " — manutenção predial e contratos"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/guias/organizacao-de-ti-para-pequenos-escritorios",
									className: "text-primary underline underline-offset-4",
									children: "Organização de TI para pequenos escritórios"
								}), " — guia com rede, backup, contas e inventário"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/guias/como-escolher-uma-workstation",
									className: "text-primary underline underline-offset-4",
									children: "Como escolher uma workstation"
								}), " — checklist de requisitos e limites operacionais"] })
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: "Precisa de suporte para sua empresa hoje?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-6",
								children: "Envie fotos e vídeos do cenário pelo WhatsApp — é obrigatório para iniciar o atendimento."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "final",
								variant: "default",
								size: "xl",
								noticeClassName: "text-secondary-foreground/80",
								defaultService: "Suporte técnico empresarial",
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
})] });
var SplitComponent = AssistenciaTecnicaEmpresas;
//#endregion
export { SplitComponent as component };
