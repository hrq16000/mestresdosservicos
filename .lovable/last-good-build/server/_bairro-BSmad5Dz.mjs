import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, n as Navigate$1 } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { v as Tv } from "./_libs/lucide-react.mjs";
import { a as TV_SMART_BAIRROS_POR_CIDADE, d as findCidade, i as TV_BRANDS, m as waMessageFor, o as TV_SMART_GALLERY, p as tvSmartFaqsFor, r as TVServicePageTemplate, s as TV_SMART_PRICES, u as bairroLabel } from "./_ssr/tvServicoContent-CtqH0Tb6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_bairro-BiaBoCd5.js
var import_jsx_runtime = require_jsx_runtime();
function ConsertoTVSmartBairro() {
	const { cidade, bairro } = useParams();
	const info = findCidade(cidade);
	const bairros = info ? TV_SMART_BAIRROS_POR_CIDADE[info.slug] ?? [] : [];
	if (!info || !bairro || !bairros.includes(bairro)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: info ? `/conserto-tv-smart-${info.slug}` : "/conserto-tv-smart-curitiba",
		replace: true
	});
	const bairroName = bairroLabel(bairro);
	const nearby = bairros.filter((b) => b !== bairro).slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVServicePageTemplate, {
		slug: `conserto-tv-smart-${bairro}-${info.slug}`,
		serviceType: "Conserto de TV Smart",
		serviceTitle: `Conserto de TV Smart em ${bairroName}, ${info.name}`,
		metaTitle: `Conserto de TV Smart no ${bairroName} (${info.name}) | Diagnóstico R$ 99,99`,
		metaDescription: `Assistência técnica de TV Smart em ${bairroName}, ${info.name}. Samsung, LG, Sony, TCL. Domicílio no mesmo dia. Mão de obra a partir de R$ 299,99. Garantia 90 dias.`,
		city: info.name,
		neighborhood: bairroName,
		icon: Tv,
		heroHighlight: "Domicílio no mesmo dia — diagnóstico R$ 99,99",
		heroSubtitle: `Técnico próprio atendendo ${bairroName} e bairros vizinhos em ${info.name}. TV Smart LED, QLED, OLED e Mini-LED até 85". Envie foto/vídeo do defeito pelo WhatsApp para parecer técnico gratuito antes da visita.`,
		priceTable: TV_SMART_PRICES,
		priceFootnote: "Peças orçadas à parte conforme modelo. Sem conserto viável, você paga apenas os R$ 99,99 do diagnóstico.",
		faqs: tvSmartFaqsFor(bairroName, info.name),
		brands: TV_BRANDS,
		breadcrumbParentName: `Conserto de TV Smart em ${info.name}`,
		breadcrumbParentUrl: `/conserto-tv-smart-${info.slug}`,
		waMessage: waMessageFor("conserto de TV Smart", info.name, bairroName),
		gallery: TV_SMART_GALLERY,
		aggregate: {
			rating: "4.9",
			count: "48"
		},
		relatedLinks: nearby.map((b) => ({
			label: `TV Smart em ${bairroLabel(b)}`,
			to: `/conserto-tv-smart-bairro/${info.slug}/${b}`
		})),
		finalCtaTitle: `Técnico em ${bairroName} hoje mesmo`
	});
}
var SplitComponent = ConsertoTVSmartBairro;
//#endregion
export { SplitComponent as component };
