//#region node_modules/.nitro/vite/services/ssr/assets/whatsappB2B-w_TG_OsH.js
var B2B_NUMBER = "5541997452053";
var SEG_LABEL = {
	condominio: "Condomínio",
	imobiliaria: "Imobiliária",
	alto_padrao: "Alto padrão",
	empresa: "Empresa / Clínica",
	garantia: "Garantia estendida",
	lead_magnet_pmoc: "Checklist PMOC"
};
var SEG_INTRO = {
	condominio: "Sou síndico(a) ou administradora e quero uma proposta de manutenção predial (PMOC, elétrica, hidráulica, plantão 24h, SLA mensal).",
	imobiliaria: "Sou de imobiliária e preciso de vistoria, laudo fotográfico e reparos pré-locação com NFS-e.",
	alto_padrao: "Preciso de atendimento de alto padrão (sigilo, profissionais selecionados, garantia estendida).",
	empresa: "Tenho uma empresa / clínica e quero contrato de manutenção preventiva e corretiva.",
	garantia: "Tenho dúvidas sobre garantia estendida (15 ou 30 anos) e contrato de manutenção preventiva.",
	lead_magnet_pmoc: "Quero o checklist de PMOC + orçamento rápido para meu condomínio."
};
var buildB2BWhatsAppLink = ({ segment, city, organization, extra }) => {
	const lines = [`[B2B • ${SEG_LABEL[segment]}] Olá, vim do site Mestre dos Serviços.`, SEG_INTRO[segment]];
	if (organization) lines.push(`Organização: ${organization}`);
	if (city) lines.push(`Cidade/bairro: ${city}`);
	if (extra) lines.push(extra);
	lines.push("Aceito os Termos e a Política de Privacidade (LGPD) e autorizo o contato.");
	return `https://wa.me/${B2B_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
};
//#endregion
export { buildB2BWhatsAppLink as t };
