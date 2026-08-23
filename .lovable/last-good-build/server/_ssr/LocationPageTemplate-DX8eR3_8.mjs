import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as useLocation$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Fn as Clock, Kn as ChevronRight, O as Star, Ot as MapPin, P as ShieldCheck, Qn as Camera, Tn as Droplets, Yn as Check, _t as Monitor, dt as PaintBucket, mr as BadgeCheck, r as Wrench, t as Zap, xr as Armchair } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { n as getLocalFaqs, t as buildLocalFaqSchema } from "./localFaqs-BJ4iUVnT.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LocationPageTemplate-DX8eR3_8.js
var import_jsx_runtime = require_jsx_runtime();
var COMMON_SERVICES = (slug) => [
	{
		title: "Eletricista 24h",
		href: "/eletrica",
		from: "R$ 99,99",
		note: "diagnóstico, troca de disjuntor, fiação e tomadas"
	},
	{
		title: "Encanador / Hidráulica",
		href: "/hidraulica",
		from: "R$ 99,99",
		note: "vazamentos, desentupimento, troca de registros"
	},
	{
		title: "Marido de Aluguel",
		href: "/marido-de-aluguel",
		from: "R$ 99,99",
		note: "pequenos reparos, fixações, prateleiras, suportes"
	},
	{
		title: "Montagem de Móveis",
		href: `/montagem-moveis-${slug}`,
		from: "R$ 99,99",
		note: "guarda-roupas, cozinhas planejadas, escritório"
	},
	{
		title: "Pintura residencial",
		href: "/pintura",
		from: "Sob orçamento",
		note: "ambientes, fachadas, reparos finos"
	},
	{
		title: "TI & Informática",
		href: "/informatica",
		from: "R$ 99,99",
		note: "redes, formatação, backup e impressoras"
	},
	{
		title: "CFTV & Câmeras",
		href: "/cftv",
		from: "R$ 250,00 + equipamento",
		note: "instalação, manutenção e visualização remota"
	},
	{
		title: "Conserto de Eletrônicos",
		href: "/eletronicos",
		from: "R$ 99,99 (diagnóstico)",
		note: "TV, placas, fontes, áudio, vídeo"
	}
];
var NEARBY_ALL = [
	{
		city: "Curitiba",
		href: "/curitiba",
		slug: "curitiba"
	},
	{
		city: "São José dos Pinhais",
		href: "/sao-jose-dos-pinhais",
		slug: "sao-jose-dos-pinhais"
	},
	{
		city: "Pinhais",
		href: "/pinhais",
		slug: "pinhais"
	},
	{
		city: "Colombo",
		href: "/colombo",
		slug: "colombo"
	},
	{
		city: "Araucária",
		href: "/araucaria",
		slug: "araucaria"
	},
	{
		city: "Campo Largo",
		href: "/campo-largo",
		slug: "campo-largo"
	},
	{
		city: "Piraquara",
		href: "/piraquara",
		slug: "piraquara"
	}
];
var nearbyFor = (slug) => NEARBY_ALL.filter((n) => n.slug !== slug).slice(0, 6).map(({ city, href }) => ({
	city,
	href
}));
var baseFAQ = (city) => [
	{
		q: `Qual o preço de um marido de aluguel em ${city}?`,
		a: `O serviço começa em R$ 99,99 para reparos rápidos de até 30 minutos. Acima disso, calculamos por hora ou pacote, sempre com orçamento aprovado antes da execução. Em caso de visita técnica, o diagnóstico é R$ 99,99 — abatido do total se o serviço for aprovado.`
	},
	{
		q: `Vocês atendem em ${city} no mesmo dia?`,
		a: `Sim, na maior parte dos bairros conseguimos agendar para o mesmo dia ou em até 24 horas, dependendo da demanda e da urgência. Atendimentos emergenciais (vazamento, queda de energia, porta travada) têm prioridade.`
	},
	{
		q: `Trabalham com nota fiscal em ${city}?`,
		a: `Sim. Emitimos nota fiscal eletrônica para pessoa física ou jurídica, com possibilidade de faturamento corporativo mediante análise. Atendemos condomínios, imobiliárias, comércios e indústrias.`
	},
	{
		q: `Qual a garantia dos serviços executados em ${city}?`,
		a: `Toda mão-de-obra tem garantia mínima de 90 dias contra defeito de execução, conforme o Código de Defesa do Consumidor. Peças e equipamentos seguem a garantia do fabricante.`
	},
	{
		q: `Como funciona o pagamento?`,
		a: `Aceitamos PIX, cartão (à vista ou parcelado), dinheiro e boleto/faturado para empresas. O pagamento só é cobrado após a conclusão e aprovação do serviço.`
	},
	{
		q: `Atendem condomínios e empresas em ${city}?`,
		a: `Sim. Temos rotina com síndicos, administradoras e gestores prediais — manutenção preventiva, plantão, contrato anual e atendimento sob demanda. Solicite um plano sob medida pelo WhatsApp.`
	}
];
var CITY_PROFILES = {
	curitiba: {
		city: "Curitiba",
		slug: "curitiba",
		state: "Paraná",
		uf: "PR",
		population: "~1,8 milhão",
		introTitle: "Marido de Aluguel e técnicos profissionais em Curitiba — atendimento desde 1999",
		introBody: [
			"Curitiba é a capital onde tudo começou para o Mestre dos Serviços. Há mais de duas décadas atendemos famílias, condomínios, comércios e indústrias da capital paranaense — do Centro ao Tatuquara, do Batel ao CIC, da Santa Felicidade ao Boqueirão. Nossa equipe própria conhece o trânsito, a topografia, os padrões construtivos dos bairros e as exigências da Copel, da Sanepar e da Prefeitura.",
			"Resolvemos pequenos reparos do dia a dia (a clássica torneira pingando, a tomada que parou, a porta que travou) e também serviços técnicos avançados: instalação de quadros elétricos, projeto e instalação de CFTV em condomínios, montagem de cozinhas planejadas, manutenção de ar-condicionado, suporte de TI corporativo e conserto de eletrônicos premium. Tudo com orçamento prévio, garantia mínima de 90 dias e nota fiscal.",
			"Bairros nobres como Batel, Ecoville, Champagnat, Bigorrilho, Juvevê e Cabral exigem acabamento impecável e respeito a regras de condomínio — algo que treinamos diariamente. Já em bairros de alta densidade como Sítio Cercado, CIC, Pinheirinho, Cajuru e Boqueirão, focamos em rapidez no diagnóstico e custo justo. Onde o cliente estiver em Curitiba, o Mestre dos Serviços chega."
		],
		highlights: [
			{
				label: "Atendimento desde",
				value: "1999"
			},
			{
				label: "Bairros cobertos",
				value: "75 bairros oficiais"
			},
			{
				label: "Tempo médio de chegada",
				value: "60–120 min em emergências"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("curitiba"),
		testimonials: [
			{
				name: "Ana C.",
				neighborhood: "Batel",
				service: "Marido de aluguel",
				quote: "Chegaram no horário, instalaram 4 prateleiras e ainda revisaram a fiação do escritório. Pagamento por PIX e nota fiscal na hora."
			},
			{
				name: "Roberto M.",
				neighborhood: "Santa Felicidade",
				service: "Eletricista",
				quote: "Quadro elétrico antigo, disjuntores desarmando todo dia. Trocaram tudo, organizaram e me explicaram como evitar sobrecarga. Profissionalismo."
			},
			{
				name: "Síndico — Cond. Champagnat",
				neighborhood: "Bigorrilho",
				service: "CFTV",
				quote: "Instalação de 12 câmeras com acesso remoto e plano de manutenção. Atendem chamados em até 24h."
			}
		],
		faq: [
			...baseFAQ("Curitiba"),
			{
				q: "Atendem o Centro de Curitiba e região comercial?",
				a: "Sim. Temos rotina com lojas, escritórios e prédios comerciais do Centro, Rebouças, São Francisco, Alto da XV e Batel. Plantão noturno mediante agendamento."
			},
			{
				q: "Fazem instalação de ar-condicionado split em apartamentos no Ecoville e Bigorrilho?",
				a: "Sim, com infraestrutura, suporte, vácuo e PMOC para condomínios. Trabalhamos com as principais marcas (LG, Samsung, Midea, Daikin, Fujitsu)."
			}
		],
		nearby: nearbyFor("curitiba")
	},
	"sao-jose-dos-pinhais": {
		city: "São José dos Pinhais",
		slug: "sao-jose-dos-pinhais",
		state: "Paraná",
		uf: "PR",
		population: "~330 mil",
		introTitle: "Mestre dos Serviços em São José dos Pinhais (SJP) — equipe própria na RM de Curitiba",
		introBody: [
			"São José dos Pinhais é a segunda maior cidade da Região Metropolitana de Curitiba e uma das que mais cresce em loteamentos residenciais, condomínios horizontais e parques industriais. Atendemos a cidade inteira — do Centro à Afonso Pena, do Aristocrata ao Boneca do Iguaçu, passando por Pedro Moro, Cidade Jardim, Cruzeiro e os bairros próximos ao Aeroporto Afonso Pena.",
			"Em SJP, o nosso forte é a velocidade de chegada e a rotina com condomínios e empresas das áreas industriais (Renault, Audi, BRF e fornecedores). Para o público residencial, somos referência em marido de aluguel, instalação elétrica nova (loteamentos), troca de chuveiros, instalação de cozinhas planejadas e segurança eletrônica — câmeras, alarmes e cercas elétricas.",
			"A cidade tem características próprias: muito imóvel novo (acabamentos delicados), bairros consolidados com fiação antiga (atenção redobrada à NBR 5410) e regiões industriais com demandas específicas (energia trifásica, automação básica, manutenção predial). Adaptamos nosso atendimento para cada perfil."
		],
		highlights: [
			{
				label: "Cobertura",
				value: "Centro, Afonso Pena, Aristocrata, Pedro Moro, Boneca do Iguaçu +28"
			},
			{
				label: "Especialidade local",
				value: "Condomínios, indústria leve e novos loteamentos"
			},
			{
				label: "Tempo médio de chegada",
				value: "60–90 min em bairros centrais"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("sao-jose-dos-pinhais"),
		testimonials: [
			{
				name: "Carla S.",
				neighborhood: "Afonso Pena",
				service: "Hidráulica",
				quote: "Vazamento atrás da pia da cozinha, vieram no mesmo dia. Resolveram em 40 minutos e trocaram um registro que estava ruim. Cobrança justa."
			},
			{
				name: "Marcos T.",
				neighborhood: "Aristocrata",
				service: "Marido de aluguel",
				quote: "Lista grande de pendências do apartamento novo. Combinaram tudo por WhatsApp, vieram com as ferramentas certas e fizeram em uma manhã."
			},
			{
				name: "Eduardo P.",
				neighborhood: "Pedro Moro",
				service: "CFTV",
				quote: "4 câmeras instaladas com acesso pelo celular. Explicaram tudo direitinho."
			}
		],
		faq: [
			...baseFAQ("São José dos Pinhais"),
			{
				q: "Atendem na região do Aeroporto Afonso Pena e bairros próximos?",
				a: "Sim. Trabalhamos em Águas Belas, Costeira, Cidade Jardim e bairros vizinhos ao aeroporto, incluindo hotéis e empresas do entorno."
			},
			{
				q: "Fazem manutenção predial em condomínios de SJP?",
				a: "Sim. Manutenção elétrica, hidráulica, pintura de áreas comuns, CFTV e interfonia, com plano mensal ou sob demanda. Solicite um orçamento personalizado."
			}
		],
		nearby: nearbyFor("sao-jose-dos-pinhais")
	},
	pinhais: {
		city: "Pinhais",
		slug: "pinhais",
		state: "Paraná",
		uf: "PR",
		population: "~135 mil",
		introTitle: "Marido de Aluguel e técnicos em Pinhais — RM de Curitiba",
		introBody: [
			"Pinhais é a menor cidade em extensão do Paraná, mas uma das mais densas — o que torna o atendimento rápido e eficiente. Cobrimos todo o município: Centro, Estância Pinhais, Vargem Grande, Emiliano Perneta, Weissópolis, Maria Antonieta e Vila Tarumã. Para o cliente, isso significa profissional disponível em poucos minutos para emergências de elétrica e hidráulica.",
			"A cidade combina um perfil residencial consolidado (casas e sobrados das décadas de 80/90 que pedem revisão de fiação, troca de quadros e atualização hidráulica) com edifícios novos no Centro e na Estância. Nossa equipe está acostumada com os dois mundos: troca segura em padrões antigos e acabamento fino em apartamentos novos.",
			"Atendemos também o comércio e pequenas indústrias da região da BR-116 e da Rodovia João Leopoldo Jacomel. Plano de manutenção mensal disponível para condomínios, escolas, comércios e clínicas."
		],
		highlights: [
			{
				label: "Cobertura",
				value: "100% do município"
			},
			{
				label: "Tempo médio de chegada",
				value: "30–60 min em emergências"
			},
			{
				label: "Especialidade local",
				value: "Atualização elétrica em casas antigas + obras novas"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("pinhais"),
		testimonials: [{
			name: "Patrícia L.",
			neighborhood: "Estância Pinhais",
			service: "Eletricista",
			quote: "Quadro novo, fiação revisada e tomadas trocadas. Tudo organizado, identificado e com garantia. Recomendo."
		}, {
			name: "João V.",
			neighborhood: "Centro",
			service: "Marido de aluguel",
			quote: "Instalação de TV, suporte, prateleiras e ajuste em portas. Em 2 horas resolveram tudo."
		}],
		faq: [...baseFAQ("Pinhais"), {
			q: "Vocês atendem casas antigas em Pinhais que precisam reformar a parte elétrica?",
			a: "Sim. Fazemos vistoria, projeto, troca de quadro de distribuição, redimensionamento de circuitos e atualização para a NBR 5410, com ART quando necessário."
		}],
		nearby: nearbyFor("pinhais")
	},
	colombo: {
		city: "Colombo",
		slug: "colombo",
		state: "Paraná",
		uf: "PR",
		population: "~250 mil",
		introTitle: "Mestre dos Serviços em Colombo — atendimento em todos os bairros",
		introBody: [
			"Colombo está colada à divisa norte de Curitiba e tem uma característica única: é a 4ª cidade mais populosa do Paraná, com bairros muito heterogêneos — do Centro tradicional aos loteamentos novos do Maracanã, Roça Grande, Atuba, Osasco e Palmital. Atendemos toda a cidade, incluindo o Alto Maracanã e Guaraituba.",
			"Em Colombo, demanda alta de marido de aluguel para acabamentos em casas novas (montagem de móveis, fixação de prateleiras, instalação de chuveiros e suportes). Também há rotina forte de elétrica predial em ruas que ainda têm padrões antigos da Copel — fazemos a atualização completa, segura e dentro da norma.",
			"Para o público comercial, atendemos pequenos comércios da Avenida Paraná e da Rua XV de Novembro, com instalação e manutenção de iluminação, tomadas e CFTV."
		],
		highlights: [
			{
				label: "Cobertura",
				value: "Centro, Maracanã, Roça Grande, Atuba, Osasco +"
			},
			{
				label: "Especialidade local",
				value: "Acabamentos residenciais e atualização elétrica"
			},
			{
				label: "Tempo médio de chegada",
				value: "60–90 min"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("colombo"),
		testimonials: [{
			name: "Sandra M.",
			neighborhood: "Maracanã",
			service: "Montagem de móveis",
			quote: "Cozinha planejada montada em uma tarde, sem deixar arranhão. Excelente."
		}, {
			name: "Felipe R.",
			neighborhood: "Atuba",
			service: "Marido de aluguel",
			quote: "Fizeram tudo o que pedi e ainda apontaram um problema na descarga que eu nem tinha notado. Honesto."
		}],
		faq: [...baseFAQ("Colombo"), {
			q: "Atendem em loteamentos novos de Colombo (Roça Grande, Maracanã)?",
			a: "Sim. Temos rotina com casas novas, incluindo instalação de pontos elétricos extras, suportes, persianas, iluminação decorativa e câmeras."
		}],
		nearby: nearbyFor("colombo")
	},
	araucaria: {
		city: "Araucária",
		slug: "araucaria",
		state: "Paraná",
		uf: "PR",
		population: "~145 mil",
		introTitle: "Marido de Aluguel e elétrica industrial em Araucária",
		introBody: [
			"Araucária é o principal polo industrial da Região Metropolitana de Curitiba, com refinaria, parques industriais e dezenas de empresas químicas e metalúrgicas. Isso impacta o tipo de serviço que mais nos pedem: além das demandas residenciais clássicas (Centro, Costeira, Chapada, Iguaçu, Thomaz Coelho), temos forte rotina com manutenção predial corporativa.",
			"Para o público residencial, marido de aluguel, eletricista, encanador e montagem de móveis estão entre os mais procurados. As casas mais antigas da Costeira e Chapada costumam pedir atualização hidráulica e elétrica; as novas, no Iguaçu e Thomaz Coelho, pedem acabamento e instalação de equipamentos.",
			"Para empresas, oferecemos manutenção elétrica preventiva, CFTV industrial, alarmes, cercas elétricas e atendimento sob contrato."
		],
		highlights: [
			{
				label: "Cobertura",
				value: "Centro, Costeira, Chapada, Iguaçu, Thomaz Coelho +"
			},
			{
				label: "Especialidade local",
				value: "Residencial + manutenção predial industrial leve"
			},
			{
				label: "Tempo médio de chegada",
				value: "60–120 min"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("araucaria"),
		testimonials: [{
			name: "Luciana B.",
			neighborhood: "Iguaçu",
			service: "Eletricista",
			quote: "Atendimento rápido, identificaram o disjuntor que estava aquecendo e trocaram. Sem enrolação."
		}, {
			name: "Empresa do CIA-Sul",
			neighborhood: "Centro Industrial",
			service: "Manutenção predial",
			quote: "Plano mensal com elétrica, hidráulica e câmeras. Atendem chamado em até 4 horas úteis."
		}],
		faq: [...baseFAQ("Araucária"), {
			q: "Atendem empresas no CIA-Sul e parques industriais de Araucária?",
			a: "Sim. Temos contratos de manutenção preventiva e corretiva para empresas, com plantão acordado em SLA (Acordo de Nível de Serviço)."
		}],
		nearby: nearbyFor("araucaria")
	},
	"campo-largo": {
		city: "Campo Largo",
		slug: "campo-largo",
		state: "Paraná",
		uf: "PR",
		population: "~130 mil",
		introTitle: "Mestre dos Serviços em Campo Largo — atendimento na RM oeste",
		introBody: [
			"Campo Largo é a porta de entrada da Região Metropolitana oeste de Curitiba, conhecida pela tradição da cerâmica e da erva-mate. Atendemos toda a cidade: Centro, Ferraria, Rondinha, São Silvestre, Jardim Bom Pastor e Vila Solene. A cidade tem perfil residencial misto, com bairros consolidados, condomínios horizontais novos e o setor industrial ao longo da BR-277.",
			"As demandas mais frequentes são marido de aluguel, eletricista, encanador, montagem de móveis e instalação de chuveiro/aquecedor. Em casas mais antigas, fazemos a revisão completa de elétrica e hidráulica, com troca de quadros, tomadas e registros.",
			"Plano de manutenção mensal disponível para comércios, condomínios e pequenas indústrias."
		],
		highlights: [
			{
				label: "Cobertura",
				value: "Centro, Ferraria, Rondinha, São Silvestre +"
			},
			{
				label: "Especialidade local",
				value: "Residencial e pequenos comércios na BR-277"
			},
			{
				label: "Tempo médio de chegada",
				value: "90–120 min (cidade extensa)"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("campo-largo"),
		testimonials: [{
			name: "Diego S.",
			neighborhood: "Ferraria",
			service: "Marido de aluguel",
			quote: "Pendências de uma reforma. Vieram com tudo, fizeram numa tarde, deixaram limpo."
		}, {
			name: "Mariana O.",
			neighborhood: "Centro",
			service: "Hidráulica",
			quote: "Vazamento no banheiro identificado sem quebrar o piso. Excelente diagnóstico."
		}],
		faq: [...baseFAQ("Campo Largo"), {
			q: "Atendem distritos de Campo Largo (São Silvestre, Bateias)?",
			a: "Sim, atendemos distritos rurais com agendamento e taxa de deslocamento informada antes."
		}],
		nearby: nearbyFor("campo-largo")
	},
	piraquara: {
		city: "Piraquara",
		slug: "piraquara",
		state: "Paraná",
		uf: "PR",
		population: "~115 mil",
		introTitle: "Marido de Aluguel e técnicos em Piraquara",
		introBody: [
			"Piraquara fica no leste da Região Metropolitana de Curitiba, em região de mananciais — o que dá à cidade um perfil residencial mais espalhado, com muitas casas e chácaras. Atendemos do Centro às áreas mais afastadas, com agendamento prévio e taxa de deslocamento clara.",
			"As demandas mais comuns são marido de aluguel, instalação e troca de chuveiros/aquecedores, manutenção elétrica em casas e instalação de poços/bombas (parceria). Também atendemos condomínios horizontais que cresceram na cidade.",
			"Para reduzir custo de deslocamento, oferecemos pacote 'visita única' com várias pendências resolvidas no mesmo atendimento."
		],
		highlights: [
			{
				label: "Cobertura",
				value: "Centro e bairros consolidados + agendado em áreas afastadas"
			},
			{
				label: "Especialidade local",
				value: "Residencial, casas e condomínios horizontais"
			},
			{
				label: "Tempo médio de chegada",
				value: "Agendado (cidade extensa)"
			},
			{
				label: "Garantia mão-de-obra",
				value: "90 dias (CDC)"
			}
		],
		topServices: COMMON_SERVICES("piraquara"),
		testimonials: [{
			name: "Renato F.",
			neighborhood: "Centro",
			service: "Eletricista",
			quote: "Padrão antigo trocado e quadro novo organizado. Recomendo."
		}],
		faq: [...baseFAQ("Piraquara"), {
			q: "Vocês cobram taxa de deslocamento em Piraquara?",
			a: "Em bairros consolidados, não. Em chácaras e áreas afastadas, informamos a taxa antes do agendamento."
		}],
		nearby: nearbyFor("piraquara")
	}
};
var getCityProfile = (city) => {
	return CITY_PROFILES[city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")] || null;
};
var LocationPageTemplate = ({ city, neighborhoods }) => {
	const { pathname } = useLocation$1();
	const citySlug = city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
	const profile = getCityProfile(city);
	const allNiches = [
		"eletrica",
		"hidraulica",
		"pintura",
		"marido-aluguel",
		"informatica",
		"cftv",
		"seguranca",
		"interfonia",
		"alarmes",
		"eletronicos",
		"climatizacao"
	];
	const services = [
		{
			icon: Zap,
			title: "Elétrica",
			href: "/eletrica"
		},
		{
			icon: Droplets,
			title: "Hidráulica",
			href: "/hidraulica"
		},
		{
			icon: PaintBucket,
			title: "Pintura",
			href: "/pintura"
		},
		{
			icon: Wrench,
			title: "Marido de Aluguel",
			href: "/marido-de-aluguel"
		},
		{
			icon: Monitor,
			title: "TI & Informática",
			href: "/informatica"
		},
		{
			icon: Camera,
			title: "CFTV & Segurança",
			href: "/cftv"
		}
	];
	const cityMontagemLinks = {
		"Curitiba": [
			{
				name: "Centro",
				href: "/montagem-moveis-centro-curitiba"
			},
			{
				name: "Batel",
				href: "/montagem-moveis-batel-curitiba"
			},
			{
				name: "Água Verde",
				href: "/montagem-moveis-agua-verde-curitiba"
			},
			{
				name: "Portão",
				href: "/montagem-moveis-portao-curitiba"
			},
			{
				name: "Santa Felicidade",
				href: "/montagem-moveis-santa-felicidade-curitiba"
			},
			{
				name: "Boqueirão",
				href: "/montagem-moveis-boqueirao-curitiba"
			},
			{
				name: "Xaxim",
				href: "/montagem-moveis-xaxim-curitiba"
			},
			{
				name: "Cajuru",
				href: "/montagem-moveis-cajuru-curitiba"
			},
			{
				name: "Boa Vista",
				href: "/montagem-moveis-boa-vista-curitiba"
			},
			{
				name: "Bacacheri",
				href: "/montagem-moveis-bacacheri-curitiba"
			},
			{
				name: "Novo Mundo",
				href: "/montagem-moveis-novo-mundo-curitiba"
			},
			{
				name: "Pinheirinho",
				href: "/montagem-moveis-pinheirinho-curitiba"
			},
			{
				name: "Capão Raso",
				href: "/montagem-moveis-capao-raso-curitiba"
			},
			{
				name: "Sítio Cercado",
				href: "/montagem-moveis-sitio-cercado-curitiba"
			},
			{
				name: "CIC",
				href: "/montagem-moveis-cic-curitiba"
			},
			{
				name: "Tatuquara",
				href: "/montagem-moveis-tatuquara-curitiba"
			},
			{
				name: "Uberaba",
				href: "/montagem-moveis-uberaba-curitiba"
			},
			{
				name: "Bigorrilho",
				href: "/montagem-moveis-bigorrilho-curitiba"
			},
			{
				name: "Cristo Rei",
				href: "/montagem-moveis-cristo-rei-curitiba"
			},
			{
				name: "Mercês",
				href: "/montagem-moveis-merces-curitiba"
			},
			{
				name: "Jardim Botânico",
				href: "/montagem-moveis-jardim-botanico-curitiba"
			},
			{
				name: "Cabral",
				href: "/montagem-moveis-cabral-curitiba"
			},
			{
				name: "Juvevê",
				href: "/montagem-moveis-juveve-curitiba"
			}
		],
		"São José dos Pinhais": [
			{
				name: "Centro",
				href: "/montagem-moveis-centro-sao-jose-dos-pinhais"
			},
			{
				name: "Afonso Pena",
				href: "/montagem-moveis-afonso-pena-sao-jose"
			},
			{
				name: "Guatupê",
				href: "/montagem-moveis-guatupe-sao-jose"
			},
			{
				name: "Cidade Jardim",
				href: "/montagem-moveis-cidade-jardim-sao-jose"
			},
			{
				name: "Boqueirão",
				href: "/montagem-moveis-boqueirao-sao-jose"
			},
			{
				name: "Cruzeiro",
				href: "/montagem-moveis-cruzeiro-sao-jose"
			},
			{
				name: "Pedro Moro",
				href: "/montagem-moveis-pedro-moro-sao-jose"
			},
			{
				name: "Ipê",
				href: "/montagem-moveis-ipe-sao-jose"
			},
			{
				name: "Colônia Rio Grande",
				href: "/montagem-moveis-colonia-rio-grande-sao-jose"
			},
			{
				name: "Aristocrata",
				href: "/montagem-moveis-aristocrata-sao-jose"
			}
		],
		"Colombo": [
			{
				name: "Centro",
				href: "/montagem-moveis-centro-colombo"
			},
			{
				name: "Maracanã",
				href: "/montagem-moveis-maracana-colombo"
			},
			{
				name: "Atuba",
				href: "/montagem-moveis-atuba-colombo"
			},
			{
				name: "Roça Grande",
				href: "/montagem-moveis-roca-grande-colombo"
			},
			{
				name: "Osasco",
				href: "/montagem-moveis-osasco-colombo"
			},
			{
				name: "Palmital",
				href: "/montagem-moveis-palmital-colombo"
			},
			{
				name: "Guaraituba",
				href: "/montagem-moveis-guaraituba-colombo"
			},
			{
				name: "Alto Maracanã",
				href: "/montagem-moveis-alto-maracana-colombo"
			}
		],
		"Pinhais": [
			{
				name: "Centro",
				href: "/montagem-moveis-centro-pinhais"
			},
			{
				name: "Vargem Grande",
				href: "/montagem-moveis-vargem-grande-pinhais"
			},
			{
				name: "Weissópolis",
				href: "/montagem-moveis-weissopolis-pinhais"
			},
			{
				name: "Emiliano Perneta",
				href: "/montagem-moveis-emiliano-perneta-pinhais"
			},
			{
				name: "Estância Pinhais",
				href: "/montagem-moveis-estancia-pinhais"
			},
			{
				name: "Maria Antonieta",
				href: "/montagem-moveis-maria-antonieta-pinhais"
			},
			{
				name: "Vila Tarumã",
				href: "/montagem-moveis-vila-taruma-pinhais"
			}
		],
		"Araucária": [
			{
				name: "Centro",
				href: "/montagem-moveis-centro-araucaria"
			},
			{
				name: "Chapada",
				href: "/montagem-moveis-chapada-araucaria"
			},
			{
				name: "Iguaçu",
				href: "/montagem-moveis-iguacu-araucaria"
			},
			{
				name: "Costeira",
				href: "/montagem-moveis-costeira-araucaria"
			},
			{
				name: "Thomaz Coelho",
				href: "/montagem-moveis-thomaz-coelho-araucaria"
			},
			{
				name: "Cachoeira",
				href: "/montagem-moveis-cachoeira-araucaria"
			}
		],
		"Campo Largo": [
			{
				name: "Centro",
				href: "/montagem-moveis-centro-campo-largo"
			},
			{
				name: "Ferraria",
				href: "/montagem-moveis-ferraria-campo-largo"
			},
			{
				name: "Rondinha",
				href: "/montagem-moveis-rondinha-campo-largo"
			},
			{
				name: "São Silvestre",
				href: "/montagem-moveis-sao-silvestre-campo-largo"
			},
			{
				name: "Jardim Bom Pastor",
				href: "/montagem-moveis-jardim-bom-pastor-campo-largo"
			}
		]
	}[city] || [];
	const bairroSlug = (b) => b.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
	const canonical = `https://www.mestredosservicos.com.br/${citySlug}`;
	const breadcrumbLd = {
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
				name: "Cobertura",
				item: "https://www.mestredosservicos.com.br/locais"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: city,
				item: canonical
			}
		]
	};
	const profileFaq = profile?.faq ?? [];
	const faqs = [...profileFaq, ...getLocalFaqs({ city }).filter((g) => !profileFaq.some((p) => p.q === g.q))];
	const faqLd = buildLocalFaqSchema(faqs);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: canonical
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: canonical
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(breadcrumbLd)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(faqLd)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `Mestre dos Serviços em ${city}`,
				description: `Serviços de elétrica, hidráulica, pintura, marido de aluguel, informática, CFTV, alarmes e interfonia em ${city} e região metropolitana de Curitiba.`,
				city,
				url: `https://www.mestredosservicos.com.br/${citySlug}`,
				niches: allNiches
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Breadcrumb",
						className: "container pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "flex items-center gap-1.5 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/",
									className: "hover:underline",
									children: "Início"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/locais",
									className: "hover:underline",
									children: "Cobertura"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "text-foreground font-medium",
									children: city
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-12 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-8 w-8 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: profile?.introTitle || `Marido de Aluguel em ${city}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-secondary text-xl font-semibold mb-4",
										children: "Mestre dos Serviços — atendimento desde 1999"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary-foreground/80 text-base md:text-lg mb-6",
										children: [
											"Eletricista, encanador, pintor, montagem de móveis, CFTV, TI e conserto de eletrônicos em ",
											city,
											" e bairros vizinhos. A partir de ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
											", com nota fiscal e garantia mínima de 90 dias."
										]
									}),
									profile?.highlights && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 md:grid-cols-4 gap-2 mb-6 text-left",
										children: profile.highlights.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg bg-primary-foreground/10 border border-primary-foreground/15 p-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] uppercase tracking-wide text-secondary font-semibold",
												children: h.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-bold text-primary-foreground leading-tight",
												children: h.value
											})]
										}, h.label))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultCity: city,
											placement: "hero",
											variant: "hero",
											size: "lg",
											noticeClassName: "text-primary-foreground/70"
										})
									})
								]
							})
						})
					}),
					profile?.introBody && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 md:py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "prose prose-neutral dark:prose-invert max-w-none",
								children: profile.introBody.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/85 leading-relaxed mb-4 text-[15px] md:text-base",
									children: p
								}, i))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-3 gap-3 mt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-muted/40 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary mb-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: "Garantia 90 dias"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Conforme CDC, em toda mão-de-obra."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-muted/40 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-5 w-5 text-primary mb-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: "Mesmo dia ou 24h"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Conforme demanda e localização."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-muted/40 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-5 w-5 text-primary mb-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold",
												children: "Nota fiscal"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "PF, PJ e faturamento corporativo."
											})
										]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: ["Serviços Disponíveis em ", city]
							}), profile?.topServices ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto",
								children: profile.topServices.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: s.href,
									className: "bg-muted/40 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:shadow-card transition-all flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-semibold text-foreground mb-1",
											children: s.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground mb-2 flex-1",
											children: s.note
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-bold text-primary",
											children: ["a partir de ", s.from]
										})
									]
								}, s.href + s.title))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto",
								children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: service.href,
									className: "flex flex-col items-center gap-3 bg-muted/50 rounded-xl p-6 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(service.icon, { className: "h-8 w-8 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-foreground",
										children: service.title
									})]
								}, service.href))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: ["Como funciona o atendimento em ", city]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
								children: [
									{
										n: 1,
										t: "Conte pelo WhatsApp",
										d: "Descreva o problema com fotos. Respondemos em minutos com a faixa de preço."
									},
									{
										n: 2,
										t: "Agende ou peça emergência",
										d: "Para o mesmo dia ou data combinada. Visita técnica R$ 90 (abatido se aprovado)."
									},
									{
										n: 3,
										t: "Orçamento aprovado",
										d: "Diagnóstico no local, escopo e preço fechado. Você aprova antes de começar."
									},
									{
										n: 4,
										t: "Execução e garantia",
										d: "Serviço concluído, recibo/NF, 90 dias de garantia em mão-de-obra."
									}
								].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl bg-card border border-border p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center mb-2",
											children: s.n
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-foreground text-sm mb-1",
											children: s.t
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground leading-relaxed",
											children: s.d
										})
									]
								}, s.n))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: ["Bairros Atendidos em ", city]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-sm text-muted-foreground max-w-2xl mx-auto mb-6",
									children: "Toque no bairro para ver o eletricista, encanador, marido de aluguel e mais perto de você."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-2 max-w-5xl mx-auto",
									children: neighborhoods.map((neighborhood, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: `/tecnicos/marido-de-aluguel/${bairroSlug(neighborhood)}`,
										className: "flex items-center gap-1.5 bg-card rounded-full px-3 py-1.5 border border-border hover:border-primary hover:bg-primary/5 transition-colors text-xs font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: neighborhood
										})]
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-10 flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultCity: city,
										placement: "mid",
										variant: "hero",
										size: "lg",
										showNotice: false
									})
								})
							]
						})
					}),
					profile?.testimonials && profile.testimonials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
									children: ["O que dizem nossos clientes em ", city]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-1 mb-8 text-secondary",
									children: [[
										1,
										2,
										3,
										4,
										5
									].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-current" }, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground ml-2",
										children: "Avaliação média 4,9/5"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
									children: profile.testimonials.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
										className: "rounded-xl border border-border bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex gap-0.5 mb-2 text-secondary",
												children: [
													1,
													2,
													3,
													4,
													5
												].map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-current" }, j))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
												className: "text-sm text-foreground/85 leading-relaxed",
												children: [
													"\"",
													t.quote,
													"\""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
												className: "mt-3 text-xs text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-foreground",
														children: t.name
													}),
													" — ",
													t.neighborhood,
													" · ",
													t.service
												]
											})
										]
									}, i))
								})
							]
						})
					}),
					cityMontagemLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-center gap-3 mb-8",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Armchair, { className: "h-8 w-8 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "font-display text-2xl md:text-3xl font-bold text-center",
											children: ["Montagem de Móveis em ", city]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground text-center mb-8",
										children: ["Montador de móveis profissional nos principais bairros de ", city]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 md:grid-cols-3 gap-4",
										children: cityMontagemLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: link.href,
											className: "flex items-center gap-2 bg-muted/50 rounded-lg px-4 py-3 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Armchair, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium text-foreground",
												children: link.name
											})]
										}, link.href))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-center mt-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/montagem-moveis",
											className: "text-primary hover:text-primary/80 font-medium underline underline-offset-4",
											children: "Ver todos os serviços de montagem de móveis →"
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, { city }),
					faqs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: ["Perguntas frequentes — ", city]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group rounded-xl border border-border bg-card p-4 open:shadow-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "font-semibold text-foreground cursor-pointer text-sm md:text-base flex items-center justify-between gap-2",
										children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-muted-foreground transition-transform group-open:rotate-90" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-foreground/80 leading-relaxed",
										children: f.a
									})]
								}, i))
							})]
						})
					}),
					profile?.nearby && profile.nearby.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl md:text-2xl font-bold text-center mb-6",
								children: "Atendemos também na Região Metropolitana"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: profile.nearby.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: n.href,
									className: "inline-flex items-center gap-1.5 bg-muted/50 rounded-full px-4 py-2 border border-border hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 text-primary" }), n.city]
								}, n.href))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: [
										"Precisa de um serviço em ",
										city,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: [
										"Serviços a partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" (até 30 minutos)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultCity: city,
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: pathname }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
//#endregion
export { LocationPageTemplate as t };
