//#region node_modules/.nitro/vite/services/ssr/assets/localFaqs-BJ4iUVnT.js
var WHATSAPP = "WhatsApp";
function getLocalFaqs({ city, neighborhood, uf, service, partnerNetwork = false }) {
	const where = neighborhood ? `${neighborhood}, ${city}` : uf ? `${city}/${uf}` : city;
	const svc = service ? service.toLowerCase() : "elétrica, hidráulica, pintura, marido de aluguel, informática e CFTV";
	const svcTitle = service || "serviço";
	return [
		{
			q: `Vocês atendem em ${where}?`,
			a: partnerNetwork ? `Sim. Em ${where} o atendimento é feito por prestadores parceiros credenciados, com orçamento enviado por WhatsApp antes de qualquer execução.` : `Sim. ${where} faz parte da nossa área de cobertura, com equipe própria e agenda para o mesmo dia sempre que houver disponibilidade.`
		},
		{
			q: `Quais serviços estão disponíveis em ${where}?`,
			a: `Em ${where} atendemos ${svc}. Todos com diagnóstico documentado, orçamento por escrito e execução somente após a sua aprovação.`
		},
		{
			q: `Quanto custa um ${svcTitle.toLowerCase()} em ${where}?`,
			a: `O atendimento começa em R$ 99,99, cobrindo a visita e até 30 minutos de mão de obra. Peças e tempo adicional são orçados antes da execução, conforme o Código de Defesa do Consumidor.${partnerNetwork ? " O valor final varia conforme o parceiro local, o deslocamento e a atividade." : ""}`
		},
		{
			q: `Qual o prazo de atendimento em ${where}?`,
			a: `Para urgências em ${where} conseguimos, na maior parte dos casos, enviar profissional no mesmo dia. Serviços agendados costumam ser atendidos em até 24 a 48 horas, conforme a agenda.`
		},
		{
			q: `Preciso enviar fotos ou vídeos antes do atendimento em ${where}?`,
			a: `Sim. Pedimos fotos ou vídeos do problema pelo WhatsApp ${WHATSAPP}. Isso permite estimar o escopo, levar as peças certas e reduzir o tempo de execução em ${where}.`
		},
		{
			q: `Vocês emitem nota fiscal e dão garantia em ${where}?`,
			a: `Sim. Emitimos nota fiscal eletrônica e damos garantia mínima de 90 dias na mão de obra (Art. 26 do CDC). As peças seguem a garantia do fabricante.`
		}
	];
}
/** JSON-LD FAQPage gerado a partir da MESMA lista renderizada na página. */
function buildLocalFaqSchema(faqs) {
	return {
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
}
//#endregion
export { getLocalFaqs as n, buildLocalFaqSchema as t };
