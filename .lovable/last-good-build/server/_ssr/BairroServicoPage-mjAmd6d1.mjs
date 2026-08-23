import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, n as Navigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Fn as Clock, N as Shield, O as Star, Ot as MapPin, Yn as Check } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { n as getLocalFaqs } from "./localFaqs-BJ4iUVnT.mjs";
import { t as NAP } from "./nap-CofUWAM9.mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as Testimonials } from "./Testimonials-nC8sRX7t.mjs";
import { a as getOutrosBairrosMesmoServico, i as getBairroEntry, n as BAIRRO_SERVICOS, r as SERVICOS_BAIRRO } from "./bairroServicos-C8VwjGf5.mjs";
import { i as warmRoute } from "./warmRoute-BxWv2D1C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BairroServicoPage-C44AWk7V.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Vizinhança geográfica de bairros (SEO local).
*
* O dataset BAIRRO_SERVICOS só guarda coordenadas da cidade, não do bairro.
* Para gerar links internos entre bairros REALMENTE próximos (e não apenas
* "outros bairros da mesma cidade"), mapeamos cada slug para a sua regional /
* setor. Bairros da mesma regional são tratados como vizinhos.
*
* Fallback: quando o bairro não está mapeado, usamos a própria cidade como
* agrupamento (comportamento anterior), então nada quebra.
*/
var REGIAO_LABEL = {
	"curitiba-centro": "região central de Curitiba",
	"curitiba-norte": "região norte de Curitiba",
	"curitiba-leste": "região leste de Curitiba",
	"curitiba-sul": "região sul de Curitiba",
	"curitiba-oeste": "região oeste de Curitiba",
	"sjp-central": "região central de São José dos Pinhais",
	"sjp-expansao": "região de expansão de São José dos Pinhais",
	pinhais: "Pinhais",
	colombo: "Colombo",
	araucaria: "Araucária",
	"campo-largo": "Campo Largo"
};
var grupo = (regiao, slugs) => slugs.map((s) => [s, regiao]);
var BAIRRO_REGIAO = Object.fromEntries([
	...grupo("curitiba-centro", [
		"centro",
		"centro-civico",
		"alto-da-gloria",
		"alto-da-xv",
		"sao-francisco",
		"merces",
		"reboucas",
		"prado-velho",
		"batel",
		"bigorrilho",
		"mossungue",
		"agua-verde",
		"vila-izabel",
		"cristo-rei",
		"juveve",
		"hugo-lange",
		"jardim-social",
		"cabral"
	]),
	...grupo("curitiba-norte", [
		"santa-candida",
		"boa-vista",
		"bacacheri",
		"bairro-alto",
		"tingui",
		"abranches",
		"atuba",
		"barreirinha",
		"cachoeira",
		"pilarzinho",
		"sao-lourenco",
		"taruma",
		"vista-alegre",
		"lamenha-pequena",
		"lamenha-grande"
	]),
	...grupo("curitiba-leste", [
		"cajuru",
		"capao-da-imbuia",
		"guabirotuba",
		"jardim-botanico",
		"jardim-das-americas",
		"uberaba"
	]),
	...grupo("curitiba-sul", [
		"boqueirao",
		"alto-boqueirao",
		"xaxim",
		"hauer",
		"pinheirinho",
		"capao-raso",
		"sitio-cercado",
		"tatuquara",
		"umbara",
		"ganchinho",
		"fanny",
		"novo-mundo",
		"portao",
		"guaira",
		"lindoia",
		"santa-quiteria",
		"parolin",
		"campo-de-santana",
		"caximba",
		"campo-largo-da-roseira",
		"riacho-doce"
	]),
	...grupo("curitiba-oeste", [
		"santa-felicidade",
		"campo-comprido",
		"cidade-industrial",
		"orleans",
		"santo-inacio",
		"sao-joao",
		"sao-miguel",
		"butiatuvinha",
		"riviera",
		"augusta",
		"caiua",
		"sao-braz",
		"pompeia",
		"campina-do-siqueirao"
	]),
	...grupo("sjp-central", [
		"centro-sjp",
		"afonso-pena-sjp",
		"aviacao-sjp",
		"aristocrata-sjp",
		"bom-jesus-sjp",
		"boqueirao-sjp",
		"cidade-jardim-sjp",
		"costeira-sjp",
		"cristal-sjp",
		"cruzeiro-sjp",
		"del-rey-sjp",
		"dom-rodrigo-sjp",
		"guatupe-sjp",
		"independencia-sjp",
		"ipe-sjp",
		"jardim-italia-sjp",
		"ouro-fino-sjp",
		"pedro-moro-sjp",
		"san-pietro-sjp",
		"sao-cristovao-sjp",
		"sao-marcos-sjp",
		"sao-pedro-sjp"
	]),
	...grupo("sjp-expansao", [
		"aguas-belas-sjp",
		"borda-do-campo-sjp",
		"braga-sjp",
		"campo-largo-da-roseira-sjp",
		"colonia-rio-grande-sjp",
		"miringuava-sjp",
		"quissisana-sjp",
		"riacho-doce-sjp",
		"rio-pequeno-sjp",
		"sitio-cercado-sjp",
		"zacarias-sjp"
	])
]);
/** Regional do bairro; `null` quando não mapeado. */
var getRegiao = (bairroSlug) => BAIRRO_REGIAO[bairroSlug] ?? null;
/**
* Bairros vizinhos (mesma regional) com o mesmo serviço.
* Completa com bairros da mesma cidade quando a regional tem poucos itens.
*/
function getBairrosVizinhos(servicoKey, bairroSlug, citySlug, limit = 8) {
	const regiao = getRegiao(bairroSlug);
	const mesmoServico = BAIRRO_SERVICOS.filter((e) => e.servicoKey === servicoKey && e.bairroSlug !== bairroSlug);
	const vizinhos = regiao ? mesmoServico.filter((e) => getRegiao(e.bairroSlug) === regiao) : [];
	if (vizinhos.length >= limit) return vizinhos.slice(0, limit);
	const jaIncluido = new Set(vizinhos.map((e) => e.bairroSlug));
	const complemento = mesmoServico.filter((e) => e.citySlug === citySlug && !jaIncluido.has(e.bairroSlug));
	return [...vizinhos, ...complemento].slice(0, limit);
}
var SITE = "https://www.mestredosservicos.com.br";
var SERVICO_CONTEUDO = {
	eletricista: {
		intro: "Atendimento elétrico residencial e comercial com profissional NR-10. Diagnóstico, instalação de tomadas, troca de disjuntor, fiação e quadro de luz.",
		itens: [
			"Troca de disjuntor e DR",
			"Instalação de tomadas e interruptores",
			"Diagnóstico de curto-circuito",
			"Quadro de distribuição",
			"Aterramento e SPDA"
		],
		faq: [{
			q: "Quanto custa um eletricista?",
			a: "A partir de R$ 99,99 para serviços de até 30 minutos. Visita técnica e orçamento gratuitos."
		}, {
			q: "Atendem urgência elétrica?",
			a: "Sim, atendimento rápido em até 90 minutos no bairro pelo WhatsApp."
		}]
	},
	encanador: {
		intro: "Encanador para vazamentos, desentupimento, troca de registro e instalação hidráulica residencial e predial com garantia escrita.",
		itens: [
			"Localização de vazamento sem quebra",
			"Desentupimento de pia, vaso e ralo",
			"Troca de registro e válvula",
			"Instalação de chuveiro/torneira",
			"Conserto de descarga"
		],
		faq: [{
			q: "Detectam vazamento sem quebrar parede?",
			a: "Sim, usamos geofone eletrônico e câmera para localizar o vazamento sem destruição."
		}, {
			q: "Atendem desentupimento urgente?",
			a: "Sim, equipamento de hidrojato disponível para casos urgentes no bairro."
		}]
	},
	pintor: {
		intro: "Pintura interna e externa, textura, grafiato e acabamentos premium. Massa nivelada, tinta lavável e proteção de móveis incluídos.",
		itens: [
			"Pintura de paredes e teto",
			"Massa corrida e gesso",
			"Textura, grafiato e efeitos",
			"Pintura externa e fachada",
			"Esmalte em portas e portões"
		],
		faq: [{
			q: "A tinta está incluída no preço?",
			a: "Cobramos mão de obra e a tinta pode ser fornecida ou comprada conosco com desconto."
		}, {
			q: "Quantos dias leva uma pintura?",
			a: "Apartamento de 2 quartos: 2 a 4 dias úteis dependendo do estado das paredes."
		}]
	},
	marido: {
		intro: "Pequenos reparos, fixações, montagem de móveis simples e manutenções rápidas a partir de R$ 99,99 (até 30 minutos).",
		itens: [
			"Fixação de prateleiras e quadros",
			"Instalação de varal e suporte de TV",
			"Troca de fechadura e maçaneta",
			"Montagem de móveis simples",
			"Pequenos reparos hidráulicos e elétricos"
		],
		faq: [{
			q: "Quanto custa o marido de aluguel?",
			a: "R$ 99,99 nos primeiros 30 minutos. Depois R$ 60 por hora adicional."
		}, {
			q: "Vocês trazem ferramentas?",
			a: "Sim, trazemos parafusadeira, furadeira, bucha, parafuso e nível."
		}]
	},
	informatica: {
		intro: "Suporte técnico de informática residencial e empresarial: formatação, redes Wi-Fi, vírus e configuração de impressora e roteador.",
		itens: [
			"Formatação Windows e macOS",
			"Configuração de Wi-Fi e roteador",
			"Remoção de vírus e malware",
			"Backup e recuperação de dados",
			"Upgrade de SSD e memória"
		],
		faq: [{
			q: "Atendem em domicílio?",
			a: "Sim, atendimento técnico no local do cliente em todo o bairro."
		}, {
			q: "Dão garantia no serviço?",
			a: "Sim, 90 dias de garantia em formatação e instalação."
		}]
	},
	cftv: {
		intro: "Instalação e manutenção de câmeras CFTV, DVR, IP e monitoramento remoto via celular para residências, comércios e condomínios.",
		itens: [
			"Câmeras IP e analógicas Full HD",
			"DVR/NVR com acesso remoto",
			"Cabeamento estruturado",
			"Manutenção de sistemas existentes",
			"Configuração de visão noturna"
		],
		faq: [{
			q: "Posso ver as câmeras pelo celular?",
			a: "Sim, configuramos acesso remoto com aplicativo gratuito."
		}, {
			q: "Qual a garantia das câmeras?",
			a: "1 ano para equipamentos e 90 dias para mão de obra."
		}]
	}
};
var localBusinessSchema = (data) => ({
	"@context": "https://schema.org",
	"@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
	"@id": `${SITE}${data.path}#business`,
	name: `Mestre dos Serviços - ${data.servicoLabel} ${data.bairro}`,
	url: `${SITE}${data.path}`,
	telephone: NAP.telephone,
	priceRange: NAP.priceRange,
	image: `${SITE}/og-image.jpg`,
	address: {
		"@type": "PostalAddress",
		addressLocality: data.cidade,
		addressRegion: "PR",
		addressCountry: "BR",
		streetAddress: `Atendimento em domicílio - ${data.bairro}`
	},
	geo: {
		"@type": "GeoCoordinates",
		latitude: data.cityLat,
		longitude: data.cityLng
	},
	areaServed: [{
		"@type": "Place",
		name: `${data.bairro}, ${data.cidade}`
	}, {
		"@type": "City",
		name: data.cidade,
		address: {
			"@type": "PostalAddress",
			addressRegion: "PR",
			addressCountry: "BR"
		}
	}],
	openingHoursSpecification: [{
		"@type": "OpeningHoursSpecification",
		dayOfWeek: [
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday",
			"Sunday"
		],
		opens: "07:00",
		closes: "22:00"
	}],
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.9",
		reviewCount: "127"
	}
});
var serviceSchema = (data) => ({
	"@context": "https://schema.org",
	"@type": "Service",
	"@id": `${SITE}${data.path}#service`,
	name: `${data.servicoLabel} no ${data.bairro}, ${data.cidade}`,
	serviceType: data.servicoLabel,
	url: `${SITE}${data.path}`,
	provider: { "@id": `${SITE}${data.path}#business` },
	areaServed: [
		{
			"@type": "Place",
			name: `${data.bairro}, ${data.cidade}`
		},
		{
			"@type": "City",
			name: data.cidade
		},
		{
			"@type": "AdministrativeArea",
			name: "Paraná"
		}
	],
	offers: {
		"@type": "Offer",
		price: "99.99",
		priceCurrency: "BRL",
		description: "A partir de R$ 99,99 por até 30 minutos"
	}
});
var BairroServicoPage = ({ data: dataProp } = {}) => {
	const params = useParams();
	const data = dataProp ?? getBairroEntry(params.slug ?? "");
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/404",
		replace: true
	});
	const c = SERVICO_CONTEUDO[data.servicoKey];
	const title = `${data.servicoLabel} no ${data.bairro} - ${data.cidade} | Mestre dos Serviços`;
	const description = `${data.servicoLabel} no bairro ${data.bairro}, ${data.cidade}: ${c.intro.slice(0, 100)} A partir de R$ 99,99.`;
	const url = `${SITE}${data.path}`;
	`${data.servicoLabel}${data.bairro}`, `${data.servicoLabel}${data.bairro}`, `${data.servicoLabel}${data.bairro}`, `${data.servicoLabel}${data.bairro}`;
	const ctaLabel = data.cidade === "São José dos Pinhais" ? `Orçamento agora no WhatsApp — ${data.bairro} / SJP` : data.cidade === "Curitiba" ? `Falar agora — ${data.servicoLabel} no ${data.bairro}` : `Orçamento rápido no WhatsApp — ${data.bairro}`;
	const vizinhos = getBairrosVizinhos(data.servicoKey, data.bairroSlug, data.citySlug, 8);
	const regiaoKey = getRegiao(data.bairroSlug);
	const regiaoLabel = regiaoKey ? REGIAO_LABEL[regiaoKey] : data.cidade;
	const vizinhosNomes = vizinhos.slice(0, 4).map((b) => b.bairro).join(", ");
	const faqLocal = [
		{
			q: `Vocês atendem ${data.servicoLabel.toLowerCase()} em todo o bairro ${data.bairro}?`,
			a: `Sim. Cobrimos todo o bairro ${data.bairro} em ${data.cidade} e ruas vizinhas, sem custo extra de deslocamento dentro da região.`
		},
		{
			q: `Qual o prazo de atendimento de ${data.servicoLabel.toLowerCase()} no ${data.bairro}?`,
			a: `Para emergências no ${data.bairro} (${data.cidade}), conseguimos enviar profissional em até 90 minutos. Para serviços agendados, normalmente no mesmo dia ou no dia seguinte.`
		},
		{
			q: `Aceitam pagamento no Pix e cartão no ${data.bairro}?`,
			a: `Sim. Aceitamos Pix, dinheiro e cartão de débito/crédito (até 3x sem juros) direto com o profissional no ${data.bairro}, ${data.cidade}.`
		},
		{
			q: `Vocês emitem nota fiscal e dão garantia em ${data.cidade}?`,
			a: `Sim. Emitimos nota fiscal eletrônica e oferecemos garantia escrita de 90 dias em mão de obra, conforme o Código de Defesa do Consumidor.`
		}
	];
	if (vizinhosNomes) faqLocal.push({
		q: `Quais bairros vizinhos ao ${data.bairro} vocês também atendem?`,
		a: `Na mesma rota do ${data.bairro} (${regiaoLabel}) atendemos também ${vizinhosNomes}. Como os deslocamentos são curtos dentro da região, o encaixe no mesmo dia costuma ser mais fácil.`
	});
	const faqBase = [...c.faq, ...faqLocal];
	const faqAll = [...faqBase, ...getLocalFaqs({
		city: data.cidade,
		neighborhood: data.bairro,
		service: data.servicoLabel
	}).filter((g) => !faqBase.some((f) => f.q === g.q))];
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqAll.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	const breadcrumb = {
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
				name: data.cidade,
				item: `${SITE}/${data.citySlug}`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: `${data.servicoLabel} - ${data.bairro}`,
				item: url
			}
		]
	};
	const outrosServicosNoBairro = SERVICOS_BAIRRO.filter((s) => s.key !== data.servicoKey).map((s) => ({
		label: s.label,
		path: `/local/${s.key}-${data.bairroSlug}-${data.citySlug}`
	}));
	const outrosBairrosMesmoServico = vizinhos.length ? vizinhos : getOutrosBairrosMesmoServico(data.servicoKey, data.bairroSlug, data.citySlug, 8);
	const prefetchBairro = (path) => {
		warmRoute(path);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: description.slice(0, 160)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: url
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:title",
				content: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:description",
				content: description.slice(0, 160)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:url",
				content: url
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org",
					"@graph": [
						localBusinessSchema(data),
						serviceSchema(data),
						faqSchema,
						breadcrumb
					].map(({ "@context": _ctx, ...node }) => node)
				})
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-hero py-12 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-medium",
									children: [
										data.bairro,
										", ",
										data.cidade
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
								children: [
									data.servicoLabel,
									" no ",
									data.bairro
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto",
								children: c.intro
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									defaultService: data.servicoLabel,
									defaultCity: data.cidade,
									defaultNeighborhood: data.bairro,
									label: ctaLabel,
									placement: "hero",
									variant: "hero",
									size: "lg",
									noticeClassName: "text-primary-foreground/70"
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "bg-muted/30 py-3 border-b",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/",
								className: "hover:text-primary",
								children: "Início"
							}),
							" /",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: `/${data.citySlug}`,
								className: "hover:text-primary",
								children: data.cidade
							}),
							" /",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-foreground",
								children: [
									data.servicoLabel,
									" - ",
									data.bairro
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {
					service: data.servicoLabel,
					city: data.cidade,
					neighborhood: data.bairro,
					surface: "bairro_servico_price_cta",
					heading: `${data.servicoLabel} no ${data.bairro} — orçamento agora`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": `Navegação ${data.servicoLabel} ${data.bairro}`,
					className: "sticky top-0 z-30 bg-background/95 backdrop-blur border-b",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex gap-2 py-2 text-sm whitespace-nowrap",
							children: [
								{
									href: "#servicos",
									label: `O que fazemos no ${data.bairro}`
								},
								{
									href: "#beneficios",
									label: "Por que nos contratar"
								},
								{
									href: "#faq",
									label: "Perguntas frequentes"
								},
								{
									href: "#servicos-no-bairro",
									label: "Serviços no bairro"
								},
								{
									href: "#atendemos-este-bairro",
									label: "Atendemos este bairro"
								},
								{
									href: "#contato",
									label: "Falar agora"
								}
							].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: a.href,
								onClick: () => trackClick({
									event: "anchor_click",
									surface: "bairro_anchor_nav",
									label: a.label,
									neighborhood: data.bairro,
									city: data.cidade
								}),
								className: "inline-block px-3 py-1.5 rounded-full bg-muted hover:bg-secondary/30 transition-colors",
								children: a.label
							}) }, a.href))
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "servicos",
					className: "py-12 bg-background scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: ["O que fazemos no ", data.bairro]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: c.itens.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 p-4 bg-muted/50 rounded-xl border card-lift",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
							}, item))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "beneficios",
					className: "py-12 bg-muted/30 scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold",
											children: "Atendimento rápido"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-muted-foreground",
											children: [
												"Profissional no ",
												data.bairro,
												" em até 90 minutos"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold",
											children: "Garantia escrita"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "90 dias em mão de obra, conforme CDC"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold",
											children: "4,9/5 estrelas"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "+500 avaliações em Curitiba e região"
										})
									]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
					city: data.cidade,
					neighborhood: data.bairro,
					count: 4,
					title: `${data.servicoLabel} em ${data.bairro}: fotos de atendimentos`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "faq",
					className: "py-12 bg-background scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: ["Perguntas frequentes — ", data.bairro]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: faqAll.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "border rounded-xl p-4 bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "font-semibold cursor-pointer",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-muted-foreground text-sm",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "servicos-no-bairro",
					className: "py-12 bg-muted/30 scroll-mt-20",
					"aria-labelledby": "servicos-no-bairro-titulo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "servicos-no-bairro-titulo",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-3",
								children: ["Serviços no bairro ", data.bairro]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-center text-muted-foreground mb-8 max-w-2xl mx-auto",
								children: [
									"Além de ",
									data.servicoLabel.toLowerCase(),
									", atendemos outros serviços no ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.bairro }),
									", em ",
									data.cidade,
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-3 gap-3",
								children: outrosServicosNoBairro.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: s.path,
									title: `${s.label} no ${data.bairro}, ${data.cidade}`,
									onClick: () => trackClick({
										event: "bairro_cross_service_click",
										surface: "bairro_servicos_no_bairro",
										label: s.label,
										neighborhood: data.bairro,
										city: data.cidade
									}),
									className: "flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm",
										children: [
											s.label,
											" no ",
											data.bairro
										]
									})]
								}, s.path))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "atendemos-este-bairro",
					className: "py-12 bg-background border-t border-border/40 scroll-mt-20",
					"aria-labelledby": "atendemos-este-bairro-titulo",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "atendemos-este-bairro-titulo",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-3",
								children: [
									"Atendemos este bairro: ",
									data.bairro,
									", ",
									data.cidade
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-center text-muted-foreground mb-8",
								children: [
									"Cobrimos todo o ",
									data.bairro,
									" e os bairros vizinhos da ",
									regiaoLabel,
									". Como as rotas da região são curtas, o mesmo profissional costuma atender ",
									data.bairro,
									" e os bairros ao lado no mesmo turno. Veja ",
									data.servicoLabel.toLowerCase(),
									" nos bairros próximos:"
								]
							}),
							outrosBairrosMesmoServico.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-4 gap-3",
								children: outrosBairrosMesmoServico.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: b.path,
									title: `${data.servicoLabel} no ${b.bairro}, ${b.cidade}`,
									onPointerEnter: () => prefetchBairro(b.path),
									onFocus: () => prefetchBairro(b.path),
									onClick: () => trackClick({
										event: "bairro_cross_neighborhood_click",
										surface: "bairro_atendemos_este_bairro",
										label: b.bairro,
										service: data.servicoLabel,
										city: b.cidade,
										neighborhood: b.bairro
									}),
									className: "flex items-center gap-2 bg-card rounded-xl p-3 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-secondary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm",
										children: [
											data.servicoLabel,
											" no ",
											b.bairro
										]
									})]
								}, b.path))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${data.citySlug}`,
									className: "text-primary hover:underline font-medium",
									children: [
										"Ver todos os bairros atendidos em ",
										data.cidade,
										" →"
									]
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
					service: data.servicoLabel,
					city: data.cidade,
					neighborhood: data.bairro
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {
					cidade: data.cidade,
					bairroSlug: data.bairroSlug,
					title: `O que dizem clientes de ${data.bairro}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "contato",
					className: "py-12 bg-secondary scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: [
									"Precisa de ",
									data.servicoLabel.toLowerCase(),
									" no ",
									data.bairro,
									" agora?"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-5",
								children: "A partir de R$ 99,99 (até 30 minutos)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									defaultService: data.servicoLabel,
									defaultCity: data.cidade,
									defaultNeighborhood: data.bairro,
									label: ctaLabel,
									placement: "final",
									variant: "default",
									size: "xl",
									noticeClassName: "text-secondary-foreground/80"
								})
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
//#endregion
export { BairroServicoPage as default };
