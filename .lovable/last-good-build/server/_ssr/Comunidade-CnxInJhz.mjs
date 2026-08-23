import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { s as trackCommunity } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ot as MapPin, P as ShieldCheck, en as Handshake, f as Users, k as Sparkles, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DTbIrDBg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Comunidade-CnxInJhz.js
var import_jsx_runtime = require_jsx_runtime();
var COMMUNITY_URL = "https://chat.whatsapp.com/Kfhxluk8mb7BRGNIuMoLdt";
var FAQ = [
	{
		q: "Como funcionam os prestadores parceiros pelo Brasil?",
		a: "Em Curitiba e Região Metropolitana o atendimento é direto pela nossa equipe. Em outras cidades acionamos um prestador parceiro avaliado da nossa rede, que te atende com o mesmo padrão de qualidade."
	},
	{
		q: "Os valores são iguais em todas as cidades?",
		a: "Não. Em Curitiba e RM os preços partem de R$ 99,99 (até 30 minutos). Fora dessa região, os valores variam conforme o parceiro local, custo de deslocamento e complexidade do serviço — você sempre recebe o orçamento antes de aprovar."
	},
	{
		q: "Qual o prazo de atendimento?",
		a: "Em Curitiba/RM atendemos no mesmo dia para urgências (sujeito à agenda). Em outras cidades, o prazo depende da disponibilidade do parceiro local — normalmente entre 24h e 72h."
	},
	{
		q: "Como é garantida a qualidade do parceiro?",
		a: "Cada parceiro passa por validação de cadastro e é avaliado pelos clientes. Se o serviço não for entregue conforme combinado, abrimos uma mediação direta no grupo de suporte."
	},
	{
		q: "Como entro na comunidade?",
		a: "Basta clicar no botão acima — você será direcionado ao grupo do WhatsApp. Não compartilhamos seu número fora do grupo."
	},
	{
		q: "Quero ser prestador parceiro. Como funciona?",
		a: "Faça o cadastro rápido em /cadastro-prestador (3 etapas). Após enviar, o link da comunidade é liberado. Importante: sair da comunidade encerra automaticamente a parceria."
	}
];
var Comunidade = () => {
	const handleJoin = (surface) => trackCommunity({
		surface,
		label: "join_whatsapp_group"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		id: "main-content",
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Faça Parte da Nossa Comunidade | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Entre na comunidade do Mestre dos Serviços no WhatsApp. Clientes, prestadores parceiros em todo o Brasil, dicas, ofertas e atendimento rápido."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: "https://www.mestredosservicos.com.br/comunidade"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container py-12 md:py-16 max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }), " Comunidade"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-5xl font-bold text-foreground mb-4",
								children: "Faça parte da nossa comunidade"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground text-base md:text-lg",
								children: [
									"Clientes e prestadores parceiros em ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "todo o Brasil" }),
									". Receba dicas, promoções e atendimento direto pelo WhatsApp."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid sm:grid-cols-3 gap-3 mb-8",
						children: [
							{
								icon: Sparkles,
								title: "Ofertas exclusivas",
								desc: "Promoções e descontos para membros."
							},
							{
								icon: MapPin,
								title: "Cobertura nacional",
								desc: "Curitiba/RM + parceiros pelo Brasil."
							},
							{
								icon: ShieldCheck,
								title: "Atendimento confiável",
								desc: "Profissionais avaliados, Termos claros."
							}
						].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border/60 bg-card p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-primary mb-2" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-sm mb-1",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: desc
								})
							]
						}, title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border/60 bg-muted/40 p-4 md:p-5 mb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display font-bold text-foreground text-base",
									children: "Termos e regras de uso do grupo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Ao entrar no grupo você concorda com as regras abaixo."
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "text-sm text-muted-foreground space-y-1.5 list-disc pl-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: "Atendimento:"
									}), " dúvidas e orçamentos rápidos. Solicitações urgentes pelo nosso WhatsApp oficial."] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: "Responsabilidade:"
									}), " serviços fora de Curitiba/RM são executados por parceiros locais — valores e prazos variam conforme a região e a disponibilidade do prestador."] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: "Privacidade:"
									}), " não compartilhamos seu número fora do grupo."] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: "Conduta:"
									}), " proibido spam, ofensas ou divulgação de serviços de terceiros sem autorização."] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: [
									"Leia os",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-orcamento-pre-aprovado",
										className: "underline text-primary",
										children: "Termos e Condições completos"
									}),
									"."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "whatsapp",
							size: "lg",
							className: "gap-2 cta-shine",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: COMMUNITY_URL,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: () => handleJoin("comunidade_hero"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Entrar na comunidade no WhatsApp"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground text-center max-w-md",
							children: [
								"Ao entrar você confirma a leitura das regras acima e dos",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									className: "underline",
									children: "Termos"
								}),
								"."
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-muted/30 border-y border-border/50 py-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "h-4 w-4" }), " Para profissionais"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-2",
									children: "Quero ser parceiro"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-sm md:text-base",
									children: "Cadastre-se para análise de cobertura na sua cidade. Sem mensalidade — comissão por serviço executado."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 mb-5 flex items-start gap-2 text-sm text-amber-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Atenção:" }), " sair da comunidade no WhatsApp encerra automaticamente a parceria."] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									className: "gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/cadastro-prestador",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "h-5 w-5" }), " Quero ser parceiro — fazer cadastro"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground max-w-md mx-auto",
									children: "Quiz rápido em 3 etapas. Após enviar, o link da comunidade é liberado."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-2",
									children: [
										"Já é parceiro?",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/meu-cadastro-prestador",
											className: "underline text-primary",
											children: "Ver status e atualizar meus dados"
										}),
										"."
									]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "container py-12 max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-2 text-center",
						children: "Perguntas frequentes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm text-center mb-6",
						children: "Tudo sobre comunidade, parceiros e cobertura nacional."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
						type: "single",
						collapsible: true,
						className: "bg-card border border-border rounded-2xl px-2",
						children: FAQ.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
							value: `q-${i}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
								className: "text-left text-sm md:text-base px-3",
								children: item.q
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
								className: "text-sm text-muted-foreground px-3",
								children: item.a
							})]
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "whatsapp",
							size: "lg",
							className: "gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: COMMUNITY_URL,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: () => handleJoin("comunidade_faq"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Entrar na comunidade"]
							})
						})
					})
				]
			})
		]
	});
};
//#endregion
export { Comunidade as default };
