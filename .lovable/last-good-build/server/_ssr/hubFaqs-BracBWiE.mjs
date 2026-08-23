import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DTbIrDBg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hubFaqs-BracBWiE.js
var import_jsx_runtime = require_jsx_runtime();
/** Seção de FAQ reutilizável com JSON-LD FAQPage correspondente 1:1 ao visível. */
var HubFAQSection = ({ faqs, title = "Perguntas frequentes", subtitle, id = "faq" }) => {
	if (faqs.length === 0) return null;
	const schema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "py-12 md:py-16 bg-muted/30 scroll-mt-20",
		"aria-labelledby": `${id}-heading`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schema)
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: `${id}-heading`,
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
					children: title
				}),
				subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground mb-8",
					children: subtitle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
					type: "single",
					collapsible: true,
					className: "bg-card rounded-2xl border border-border/50 px-4 md:px-6",
					children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: `faq-${i}`,
						className: "border-border/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
							className: "text-left font-display font-semibold text-base md:text-lg",
							children: f.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "text-muted-foreground text-sm md:text-base leading-relaxed",
							children: f.a
						})]
					}, f.q))
				})
			]
		})]
	});
};
var HUB_FAQS = {
	eletronicos: [
		{
			q: "Quais eletrônicos vocês consertam em Curitiba?",
			a: "TV LED e OLED, monitores, notebooks, desktops, placas de vídeo, videogames, som e home theater, além de placas eletrônicas de eletrodomésticos. O reparo é feito em bancada com estação de retrabalho, microscópio e fonte de bancada."
		},
		{
			q: "Vale a pena consertar ou é melhor comprar um aparelho novo?",
			a: "Nossa régua é objetiva: quando o reparo passa de 60% do valor de um equipamento equivalente novo, recomendamos a troca e informamos isso no orçamento. Você decide com o custo, o prazo e a garantia na mão, sem pressão de venda."
		},
		{
			q: "Quanto tempo leva um reparo de placa eletrônica?",
			a: "O diagnóstico em bancada sai em até 48h úteis. O reparo em si leva de 2 a 5 dias úteis, dependendo da disponibilidade do componente. Placas com corrosão por líquido podem levar mais tempo por exigirem limpeza ultrassônica antes do teste."
		},
		{
			q: "Preciso levar o aparelho até vocês?",
			a: "Eletrônicos portáteis (notebook, monitor, videogame, placa) vão para bancada — podemos combinar retirada. Equipamentos grandes, como TVs acima de 55\", são avaliados em domicílio primeiro para evitar transporte desnecessário."
		}
	],
	construcao: [
		{
			q: "Vocês fazem reforma completa ou só serviços pontuais?",
			a: "Os dois. Executamos serviços pontuais (um ponto elétrico, um reparo de alvenaria) e obras completas com cronograma, etapas definidas e responsável técnico. Em obras acima de 30 dias entregamos cronograma físico-financeiro por escrito."
		},
		{
			q: "O material de construção está incluso no orçamento?",
			a: "Por padrão o orçamento cobre mão de obra. O material pode ser fornecido por você ou cotado por nós em lista separada, com nota fiscal. Deixamos as duas colunas explícitas no orçamento para você comparar."
		},
		{
			q: "Quem responde tecnicamente pela obra?",
			a: "Serviços que exigem responsabilidade técnica (estrutura, elétrica de quadro, projeto hidráulico) são acompanhados por profissional habilitado, com emissão de ART/RRT quando aplicável — orçada à parte e informada antes do início."
		},
		{
			q: "Como funciona o pagamento em obras longas?",
			a: "Trabalhamos por etapas medidas: cada etapa concluída é vistoriada, registrada em foto e só então faturada. Não pedimos adiantamento integral e não cobramos etapa não executada."
		}
	],
	tecnicos: [
		{
			q: "Os técnicos são funcionários ou terceirizados?",
			a: "A equipe é própria em Curitiba e região metropolitana. Em demandas de pico ou especialidades raras acionamos parceiros cadastrados, sempre identificados e sob a mesma garantia contratual do Mestre dos Serviços."
		},
		{
			q: "Como sei que o técnico que chegou é o certo?",
			a: "Antes da visita enviamos o nome do profissional pelo WhatsApp. Ele chega uniformizado e com crachá. Se algo divergir, não autorize a entrada e nos avise imediatamente pelo mesmo contato."
		},
		{
			q: "Existe cobrança se o técnico for e não executar o serviço?",
			a: "Se o impedimento for nosso (falta de peça, atraso, avaliação errada), não há cobrança. Se for por parte do cliente (ausência no horário combinado, local inacessível), é cobrada a taxa de deslocamento informada no orçamento."
		},
		{
			q: "Posso pedir o mesmo técnico em um novo atendimento?",
			a: "Sim. Informe o número da OS anterior no WhatsApp e alocamos o mesmo profissional sempre que a agenda permitir — útil em manutenções recorrentes e contratos de condomínio."
		}
	],
	servicos: [
		{
			q: "Qual serviço eu escolho quando não sei o que está com defeito?",
			a: "Escolha o serviço mais próximo do sintoma e envie foto ou vídeo na triagem do WhatsApp. Nossa equipe reclassifica o chamado sem custo se o problema for de outra especialidade — você não paga por diagnóstico errado de categoria."
		},
		{
			q: "Posso contratar mais de um serviço na mesma visita?",
			a: "Sim, e é o formato mais econômico. Combinando serviços (por exemplo elétrica + montagem de móveis) você paga um único deslocamento e o tempo é somado em blocos de 30 minutos."
		},
		{
			q: "Vocês atendem empresas e condomínios?",
			a: "Sim. Para CNPJ oferecemos contrato de manutenção com SLA, relatórios de atendimento e faturamento mensal. A abertura de chamados pode ser feita por WhatsApp corporativo ou pelo formulário de facilities."
		},
		{
			q: "Qual o prazo médio para agendar?",
			a: "Serviços rápidos em Curitiba costumam ser agendados para o mesmo dia ou o dia seguinte. Obras e instalações com material dependem da cotação de peças — o prazo real vai escrito no orçamento antes da aprovação."
		}
	],
	precos: [
		{
			q: "Por que o preço mínimo é R$ 99,99?",
			a: "Esse valor cobre o deslocamento até o endereço e os primeiros 30 minutos de mão de obra. Ele existe para que serviços rápidos tenham preço fechado e previsível, sem a surpresa de orçamento aberto por hora."
		},
		{
			q: "O que faz o preço subir além da tabela?",
			a: "Três fatores: tempo adicional além da faixa contratada, peças e materiais, e condições especiais (altura, área técnica, atendimento fora do horário comercial). Todos são apresentados no orçamento antes da execução."
		},
		{
			q: "A taxa de diagnóstico é abatida do conserto?",
			a: "Sim, quando o orçamento é aprovado. Diagnóstico em bancada (R$ 99,99) e visita técnica (R$ 299,00) são descontados do valor final do reparo. Se você não aprovar, paga apenas o diagnóstico."
		},
		{
			q: "Quais formas de pagamento vocês aceitam?",
			a: "Pix, dinheiro, cartão de débito e crédito. Para CNPJ emitimos nota fiscal com faturamento a prazo mediante cadastro. O pagamento é feito após a conclusão e a conferência do serviço."
		}
	]
};
//#endregion
export { HubFAQSection as n, HUB_FAQS as t };
