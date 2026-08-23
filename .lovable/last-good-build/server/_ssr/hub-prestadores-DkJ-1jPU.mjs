import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { A as trackWhatsApp } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Hn as CircleCheck, O as Star, Ot as MapPin, P as ShieldCheck, ar as Building2, f as Users, l as Wallet, mn as FileText, nn as Hammer, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { t as CAPITAIS_POR_REGIAO } from "./capitaisBrasil-Nrr5mipR.mjs";
import { n as RadioGroupItem, t as RadioGroup } from "./radio-group-Ce3SBk7X.mjs";
import { n as markRateLimit, r as validateAttempt, t as honeypotStyle } from "./antiSpam-CvQCGK3I.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hub-prestadores-BwvBNx6c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SERVICES = [
	"Elétrica",
	"Hidráulica",
	"Pintura",
	"Marido de Aluguel",
	"Montagem de Móveis",
	"TI / Informática",
	"Assistência Técnica (eletrodomésticos)",
	"Reparo MacBook / iPhone / Placa de Vídeo",
	"CFTV / Câmeras",
	"Reformas / Pequenas obras",
	"Empreitada / Mestre de obras",
	"Projeto comercial / industrial",
	"Outro"
];
var PAYMENTS = [
	"Pix",
	"Cartão",
	"Boleto",
	"Faturado (corporativo)",
	"Combinar com o prestador"
];
var ALL_CITIES = CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais.map((c) => `${c.nome} (${c.uf})`));
var onlyDigits = (s) => s.replace(/\D/g, "");
var HubQuoteForm = ({ defaultService = "", className = "" }) => {
	const [service, setService] = (0, import_react.useState)(defaultService);
	const [city, setCity] = (0, import_react.useState)("");
	const [neighborhood, setNeighborhood] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [docType, setDocType] = (0, import_react.useState)("cpf");
	const [doc, setDoc] = (0, import_react.useState)("");
	const [needNF, setNeedNF] = (0, import_react.useState)("tanto-faz");
	const [payment, setPayment] = (0, import_react.useState)("Combinar com o prestador");
	const [details, setDetails] = (0, import_react.useState)("");
	const [accept, setAccept] = (0, import_react.useState)(false);
	const [hp, setHp] = (0, import_react.useState)("");
	const mountedAt = (0, import_react.useRef)(Date.now());
	const [blocked, setBlocked] = (0, import_react.useState)(null);
	const message = (0, import_react.useMemo)(() => {
		const lines = [];
		lines.push("Olá! Vim pelo *Hub Nacional de Prestadores* do site.");
		if (name) lines.push(`*Nome:* ${name}`);
		if (phone) lines.push(`*Telefone:* ${phone}`);
		if (service) lines.push(`*Serviço:* ${service}`);
		if (city) lines.push(`*Cidade:* ${city}${neighborhood ? ` — ${neighborhood}` : ""}`);
		if (docType !== "na" && doc) lines.push(`*${docType.toUpperCase()}:* ${doc}`);
		else if (docType === "na") lines.push(`*Cadastro:* sem CPF/CNPJ informado`);
		lines.push(`*Nota fiscal:* ${needNF === "sim" ? "Sim, preciso de NF" : needNF === "nao" ? "Não preciso" : "Tanto faz"}`);
		lines.push(`*Pagamento preferido:* ${payment}`);
		if (details) lines.push(`\n*Detalhes:* ${details}`);
		lines.push("\n_Entendi que valores, prazos, emissão de NF e condições variam conforme escopo, deslocamento, cidade e prestador parceiro, e que vou receber orçamento pré-aprovado antes de qualquer execução._");
		return lines.join("\n");
	}, [
		name,
		phone,
		service,
		city,
		neighborhood,
		docType,
		doc,
		needNF,
		payment,
		details
	]);
	const canSend = service.trim().length > 0 && city.trim().length > 0 && name.trim().length >= 2 && onlyDigits(phone).length >= 8 && accept;
	const waUrl = `https://wa.me/5541997452053?text=${encodeURIComponent(message)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: `p-5 md:p-6 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
				step: "contato",
				className: "mb-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-primary/10 rounded-xl p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-6 w-6 text-primary" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-bold text-foreground",
					children: "Solicitar orçamento — Hub Nacional"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Preencha os campos. A mensagem do WhatsApp será gerada automaticamente."
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						style: honeypotStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Não preencher", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							tabIndex: -1,
							autoComplete: "off",
							value: hp,
							onChange: (e) => setHp(e.target.value)
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Serviço *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: service,
						onChange: (e) => setService(e.target.value),
						className: "mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Selecione o serviço"
						}), SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: s,
							children: s
						}, s))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs uppercase tracking-wide text-muted-foreground",
							children: "Cidade / UF *"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							list: "hub-cities",
							value: city,
							onChange: (e) => setCity(e.target.value),
							placeholder: "Ex.: São Paulo (SP)",
							className: "mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
							id: "hub-cities",
							children: ALL_CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c }, c))
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Bairro (opcional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: neighborhood,
						onChange: (e) => setNeighborhood(e.target.value),
						placeholder: "Bairro / referência",
						maxLength: 120
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "Nome *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Seu nome",
						maxLength: 120
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						className: "text-xs uppercase tracking-wide text-muted-foreground",
						children: "WhatsApp *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "tel",
						inputMode: "tel",
						value: phone,
						onChange: (e) => setPhone(e.target.value),
						placeholder: "(DDD) 9xxxx-xxxx",
						maxLength: 20
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							className: "text-xs uppercase tracking-wide text-muted-foreground",
							children: "Cadastro"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
							value: docType,
							onValueChange: (v) => setDocType(v),
							className: "flex flex-wrap gap-3 mt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
										value: "cpf",
										id: "hub-cpf"
									}), " CPF"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
										value: "cnpj",
										id: "hub-cnpj"
									}), " CNPJ"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
										value: "na",
										id: "hub-na"
									}), " Não informar agora"]
								})
							]
						}),
						docType !== "na" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "mt-2",
							value: doc,
							onChange: (e) => setDoc(e.target.value),
							placeholder: docType === "cpf" ? "000.000.000-00" : "00.000.000/0000-00",
							maxLength: 20
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "text-xs uppercase tracking-wide text-muted-foreground",
					children: "Precisa de Nota Fiscal?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
					value: needNF,
					onValueChange: (v) => setNeedNF(v),
					className: "flex flex-wrap gap-3 mt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
								value: "sim",
								id: "hub-nf-sim"
							}), " Sim"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
								value: "nao",
								id: "hub-nf-nao"
							}), " Não"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
								value: "tanto-faz",
								id: "hub-nf-tf"
							}), " Tanto faz"]
						})
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "text-xs uppercase tracking-wide text-muted-foreground",
					children: "Forma de pagamento (opcional)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: payment,
					onChange: (e) => setPayment(e.target.value),
					className: "mt-1 w-full h-10 rounded-md border border-input bg-background px-3 text-sm",
					children: PAYMENTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: p,
						children: p
					}, p))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					className: "text-xs uppercase tracking-wide text-muted-foreground",
					children: "Detalhes do serviço"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					value: details,
					onChange: (e) => setDetails(e.target.value),
					placeholder: "Descreva o que precisa, quantidade, prazo, equipamento, marca/modelo, etc.",
					maxLength: 1500,
					rows: 4,
					className: "mt-1"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-lg bg-muted/40 border border-border/40 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-muted-foreground mb-1",
					children: "Prévia da mensagem"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "text-xs whitespace-pre-wrap font-sans text-foreground/90",
					children: message
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-2 mt-4 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					checked: accept,
					onCheckedChange: (v) => setAccept(v === true),
					className: "mt-0.5"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Li e aceito os",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/termos-orcamento-pre-aprovado",
						target: "_blank",
						rel: "noopener",
						className: "underline font-medium",
						children: "Termos"
					}),
					". Entendo que valores, prazos e emissão de NF dependem do escopo, cidade e prestador parceiro, e que receberei orçamento pré-aprovado antes de qualquer execução."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: canSend ? waUrl : void 0,
				target: "_blank",
				rel: "noopener noreferrer",
				"aria-disabled": !canSend,
				onClick: (e) => {
					if (!canSend) {
						e.preventDefault();
						return;
					}
					const v = validateAttempt({
						honeypot: hp,
						mountedAt: mountedAt.current,
						scope: "hub_form",
						intervalMs: 15e3
					});
					if (!v.ok) {
						e.preventDefault();
						if (v.reason === "rate_limited") setBlocked(`Aguarde ${Math.ceil((v.waitMs ?? 0) / 1e3)}s antes de reenviar.`);
						else setBlocked("Não foi possível enviar agora. Recarregue a página e tente novamente.");
						return;
					}
					markRateLimit("hub_form");
					setBlocked(null);
					trackWhatsApp({
						surface: "hub_form",
						service,
						city,
						label: "hub_quote_submit"
					});
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					size: "lg",
					variant: "whatsapp",
					disabled: !canSend,
					className: "cta-shine w-full mt-4 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Enviar para o WhatsApp"]
				})
			}),
			!canSend && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-muted-foreground text-center mt-2",
				children: "Preencha serviço, cidade, nome, WhatsApp e aceite os Termos para liberar o envio."
			}),
			blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-destructive text-center mt-2",
				role: "alert",
				children: blocked
			})
		]
	});
};
var URL = "https://www.mestredosservicos.com.br/hub-prestadores";
var PILARES = [
	{
		icon: ShieldCheck,
		title: "Todo tipo de serviço",
		desc: "Reparo rápido, manutenção, reformas, obras, projetos comerciais e industriais — do simples ao complexo."
	},
	{
		icon: MapPin,
		title: "Todo o Brasil",
		desc: "Capitais, regiões metropolitanas e cidades do interior, via rede de prestadores parceiros credenciados."
	},
	{
		icon: FileText,
		title: "CPF, CNPJ — com ou sem NF",
		desc: "Atendemos pessoa física, comércios, condomínios e empresas. Nota fiscal sob demanda conforme o parceiro."
	},
	{
		icon: Wallet,
		title: "À vista ou faturado",
		desc: "Pix, cartão, boleto e faturamento corporativo (mediante análise). Combine com o prestador no orçamento."
	}
];
var SEGMENTOS = [
	{
		icon: Wrench,
		title: "Residencial",
		desc: "Casas e apartamentos: reparos, manutenções e pequenas reformas."
	},
	{
		icon: Building2,
		title: "Comercial e condomínios",
		desc: "Lojas, escritórios, salões e áreas comuns de condomínios."
	},
	{
		icon: Hammer,
		title: "Obras e empreitada",
		desc: "Pedreiros, mestres de obras, equipes para reforma completa ou construção."
	},
	{
		icon: Users,
		title: "Corporativo / Industrial",
		desc: "Manutenção predial, projetos elétricos, hidráulicos e CFTV em escala."
	}
];
var DEPOIMENTOS = [
	{
		nome: "Carla M.",
		cidade: "São Paulo / SP",
		nota: 5,
		texto: "Precisava de um eletricista urgente em SP e em poucas horas o parceiro chegou com NF. Recomendo demais."
	},
	{
		nome: "Rodrigo A.",
		cidade: "Belo Horizonte / MG",
		nota: 5,
		texto: "Fizemos uma reforma do banheiro pelo Hub. Mestre de obras apresentou orçamento detalhado e cumpriu o prazo."
	},
	{
		nome: "Bruna T.",
		cidade: "Recife / PE",
		nota: 5,
		texto: "Atendimento corporativo para condomínio: faturado em boleto, com NF e equipe credenciada. Excelente."
	}
];
var FAQ = [
	{
		q: "Em quais cidades vocês atendem?",
		a: "Atendimento próprio em Curitiba e Região Metropolitana. Nas demais cidades do Brasil — capitais, RMs e interior — o serviço é executado por prestadores parceiros credenciados."
	},
	{
		q: "Vocês emitem nota fiscal?",
		a: "Sim, sob demanda. A emissão de NF e o regime tributário variam conforme o prestador parceiro e o porte do serviço. Você indica no formulário se precisa de NF e isso entra na cotação."
	},
	{
		q: "Aceitam CNPJ e faturamento corporativo?",
		a: "Sim. Aceitamos CPF e CNPJ. Pagamento à vista (Pix, cartão, boleto) ou faturado para empresas e condomínios mediante análise."
	},
	{
		q: "Como funciona o orçamento?",
		a: "Você envia a solicitação pelo formulário/WhatsApp. Um parceiro credenciado retorna com orçamento pré-aprovado por escrito antes de qualquer execução. Sem surpresas."
	},
	{
		q: "Que tipos de serviço vocês cobrem?",
		a: "Do reparo rápido (elétrica, hidráulica, marido de aluguel, montagem) à obra completa (pedreiro, drywall, telhado, pintura), passando por TI/CFTV, assistência técnica e projetos comerciais/industriais."
	}
];
var HubPrestadores = () => {
	const title = "Hub Nacional de Prestadores | Serviços em todo o Brasil — Mestre dos Serviços";
	const description = "Hub de prestadores credenciados para todo tipo de serviço, em todas as cidades do Brasil. CPF/CNPJ, com ou sem NF, à vista ou faturado. Orçamento pré-aprovado por WhatsApp.";
	const schemas = [
		{
			"@context": "https://schema.org",
			"@type": "Organization",
			name: "Mestre dos Serviços — Hub Nacional de Prestadores",
			url: URL,
			logo: "https://www.mestredosservicos.com.br/logo.jpg",
			description,
			telephone: "+5541997452053",
			areaServed: {
				"@type": "Country",
				name: "Brasil"
			},
			sameAs: ["https://www.mestredosservicos.com.br"],
			contactPoint: [{
				"@type": "ContactPoint",
				telephone: "+5541997452053",
				contactType: "customer service",
				areaServed: "BR",
				availableLanguage: ["Portuguese"]
			}]
		},
		{
			"@context": "https://schema.org",
			"@type": "Service",
			name: "Hub Nacional de Prestadores",
			serviceType: [
				"Elétrica",
				"Hidráulica",
				"Pintura",
				"Marido de Aluguel",
				"Montagem de Móveis",
				"Informática",
				"CFTV",
				"Assistência Técnica",
				"Reformas",
				"Empreitada",
				"Projetos comerciais e industriais"
			],
			provider: {
				"@type": "Organization",
				name: "Mestre dos Serviços",
				url: "https://www.mestredosservicos.com.br",
				telephone: "+5541997452053"
			},
			areaServed: {
				"@type": "Country",
				name: "Brasil"
			},
			offers: {
				"@type": "AggregateOffer",
				priceCurrency: "BRL",
				lowPrice: "99.99",
				description: "A partir de R$ 99,99 por até 30 minutos. Atendimento via prestadores parceiros credenciados; valor final depende de serviço, deslocamento, cidade, prestador e atividade."
			},
			disambiguatingDescription: "Atendimento via prestadores parceiros credenciados em todo o Brasil. Atendemos CPF e CNPJ, com ou sem nota fiscal, à vista ou faturado."
		},
		{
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
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br/"
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Hub Nacional",
				item: URL
			}]
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		schemas.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(s)
		}, i))
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-12 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-3.5 w-3.5" }), " Hub Nacional de Prestadores"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold mb-4 leading-tight",
									children: ["Todo tipo de serviço, em ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary",
										children: "todo o Brasil"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-base md:text-lg opacity-90 max-w-3xl",
									children: [
										"Do reparo rápido ao projeto completo: técnicos, eletricistas, encanadores, pintores, montadores, empreiteiros, mestres de obras e equipes credenciadas em ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "todas as cidades" }),
										". Atendimento para CPF e CNPJ — com ou sem NF, à vista ou faturado."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-3 mt-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), " A partir de R$ 99,99 — até 30 min"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Garantia 90 dias (CDC)"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " NF sob demanda"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Outro",
										size: "lg",
										label: "Falar agora no WhatsApp"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#solicitar",
										className: "inline-flex items-center gap-2 bg-background text-primary font-semibold rounded-xl px-5 py-3 hover:bg-background/90 transition",
										children: "Preencher orçamento detalhado"
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-6xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
								children: "Por que o Hub Nacional?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
								children: PILARES.map((p) => {
									const Icon = p.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6 text-primary mb-3" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-foreground mb-1",
												children: p.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: p.desc
											})
										]
									}, p.title);
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 md:py-16 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-6xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
									children: "Atendemos do simples à obra completa"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
									children: SEGMENTOS.map((s) => {
										const Icon = s.icon;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-card border border-border p-5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6 text-primary mb-3" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold text-foreground mb-1",
													children: s.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground",
													children: s.desc
												})
											]
										}, s.title);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl mx-auto text-sm text-foreground",
									children: [
										"Elétrica, hidráulica, pintura, gesso, drywall, telhado",
										"Reformas, empreitada e mestre de obras",
										"TI, redes, CFTV e infra estrutura",
										"Assistência técnica de eletrodomésticos",
										"Reparo MacBook, iPhone e placas de vídeo",
										"Montagem de móveis e marido de aluguel"
									].map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary mt-0.5 shrink-0" }),
											" ",
											it
										]
									}, it))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "solicitar",
						className: "py-12 md:py-16 scroll-mt-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-2 text-center",
									children: "Solicite um orçamento"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-muted-foreground mb-8 max-w-2xl mx-auto",
									children: "Preenchendo o formulário, sua mensagem chega ao WhatsApp já formatada com serviço, cidade, dados de cadastro, NF e forma de pagamento."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HubQuoteForm, {})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 md:py-16 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
								children: "Quem usou o Hub recomenda"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4",
								children: DEPOIMENTOS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-card border border-border p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1 text-amber-500 mb-2",
											children: Array.from({ length: d.nota }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-current" }, i))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-foreground/90 mb-3",
											children: [
												"\"",
												d.texto,
												"\""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground font-medium",
											children: [
												d.nome,
												" — ",
												d.cidade
											]
										})
									]
								}, d.nome))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
									children: "Perguntas frequentes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										className: "group rounded-xl border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
											className: "cursor-pointer font-semibold text-foreground flex justify-between items-center",
											children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-primary group-open:rotate-180 transition-transform",
												children: "▾"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mt-2",
											children: f.a
										})]
									}, f.q))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground text-center mt-6",
									children: [
										"* Valores, prazos, emissão de NF e condições de pagamento variam conforme escopo, deslocamento, cidade e prestador parceiro. Confirmação no orçamento pré-aprovado. Veja os ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-orcamento-pre-aprovado",
											className: "underline",
											children: "Termos"
										}),
										"."
									]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = HubPrestadores;
//#endregion
export { SplitComponent as component };
