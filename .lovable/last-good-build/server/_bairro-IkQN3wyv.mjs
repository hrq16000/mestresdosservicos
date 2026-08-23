import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { t as NotFound } from "./_ssr/NotFound-BExdg6E4.mjs";
import { t as constructionCategories } from "./_ssr/constructionCategories-CrkoQ4l8.mjs";
import { t as constructionBairros } from "./_ssr/constructionBairros-CzgSFf2y.mjs";
import { t as ConstructionPageTemplate } from "./_ssr/ConstructionPageTemplate-oIT0cA2x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_bairro-IkQN3wyv.js
var import_jsx_runtime = require_jsx_runtime();
var ConstrucaoCategoriaBairro = () => {
	const { slug, bairro } = useParams();
	const cat = constructionCategories.find((c) => c.slug === slug);
	const b = constructionBairros.find((x) => x.slug === bairro);
	if (!cat || !b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const localH1 = `${cat.serviceName} no ${b.bairro}, ${b.cidade}`;
	const localTitle = `${cat.serviceName} ${b.bairro} ${b.cidade} | Mestre dos Serviços`;
	const localDesc = `${cat.serviceName} no bairro ${b.bairro}, ${b.cidade}: orçamento rápido pelo WhatsApp, equipe local, atendimento em domicílio com garantia. ${cat.metaDescription.slice(0, 100)}`;
	const localSubtitle = `Atendimento técnico no bairro ${b.bairro} e adjacências em ${b.cidade}.`;
	const localDescription = `Equipe de ${cat.serviceName.toLowerCase()} atendendo ${b.bairro} e bairros vizinhos em ${b.cidade}. ${cat.description}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConstructionPageTemplate, {
		title: localTitle,
		h1: localH1,
		subtitle: localSubtitle,
		description: localDescription,
		slug: `/construcao/${cat.slug}/${b.slug}`,
		heroImage: cat.heroImage,
		galleryImages: cat.galleryImages,
		services: cat.services,
		faqs: [
			{
				q: `Vocês atendem no bairro ${b.bairro} em ${b.cidade}?`,
				a: `Sim. Temos cobertura direta no ${b.bairro} e bairros próximos de ${b.cidade}, com deslocamento rápido e orçamento sem compromisso pelo WhatsApp.`
			},
			{
				q: `Quanto custa o serviço de ${cat.serviceName.toLowerCase()} no ${b.bairro}?`,
				a: `O orçamento é gratuito. Trabalhos curtos começam em R$ 99,99 (até 30 min). Para obras maiores, fechamos o valor após visita técnica no ${b.bairro}.`
			},
			...cat.faqs
		],
		serviceName: cat.serviceName,
		metaDescription: localDesc,
		cidade: b.cidade,
		bairro: b.bairro,
		currentSlug: cat.slug
	});
};
var SplitComponent = ConstrucaoCategoriaBairro;
//#endregion
export { SplitComponent as component };
