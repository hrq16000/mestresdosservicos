import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DTbIrDBg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HomeFAQ-LgaVJA79.js
var import_jsx_runtime = require_jsx_runtime();
var faqs = [
	{
		q: "Quanto custa o serviço a partir de R$ 99,99?",
		a: "R$ 99,99 cobre a visita + até 30 minutos de mão de obra em Curitiba e Região Metropolitana. Peças e tempo extra são orçados antes, com aprovação por escrito (CDC). Em outras cidades do Brasil, atendemos via parceiros locais — valores podem variar conforme a região."
	},
	{
		q: "O que cabe nos 30 minutos?",
		a: "Tomada/interruptor, torneira pingando, prateleira, montagem simples ou diagnóstico rápido. Se passar dos 30 min, paramos e enviamos orçamento antes de continuar."
	},
	{
		q: "Atendem meu bairro?",
		a: "Atendimento presencial em todos os bairros de Curitiba (Batel, Portão, Água Verde, Santa Felicidade, Boqueirão, CIC, Cajuru…), São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo — normalmente no mesmo dia. Demais cidades do Brasil: rede de parceiros e suporte remoto (TI, eletrônicos), com preços ajustados à região."
	},
	{
		q: "Tem garantia? E posso desistir?",
		a: "Sim — garantia de mão de obra em todo serviço executado, conforme o CDC. A taxa de diagnóstico só é cobrada quando aplicável e está descrita nos Termos de Orçamento Pré-Aprovado, sempre informada antes do atendimento."
	}
];
var HomeFAQ = () => {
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
		id: "faq",
		className: "py-12 md:py-20 bg-muted/30 scroll-mt-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schema)
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-3",
						children: "Dúvidas Frequentes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-4xl font-bold text-foreground mb-2",
						children: "Perguntas Comuns sobre Preços e Atendimento"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm md:text-base",
						children: "Tudo o que você precisa saber sobre os R$ 99,99 e o atendimento de até 30 minutos."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
				type: "single",
				collapsible: true,
				className: "bg-card rounded-2xl border border-border/50 px-4 md:px-6",
				children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
					value: `item-${i}`,
					className: "border-border/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
						className: "text-left font-display font-semibold text-base md:text-lg",
						children: f.q
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
						className: "text-muted-foreground text-sm md:text-base leading-relaxed",
						children: f.a
					})]
				}, i))
			})]
		})]
	});
};
//#endregion
export { HomeFAQ as default };
