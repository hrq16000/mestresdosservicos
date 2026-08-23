import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as Navigate$1, r as useLocation$1 } from "./router-compat-CKnoI-jC.mjs";
import { v as Tv } from "../_libs/lucide-react.mjs";
import { a as TV_SMART_BAIRROS_POR_CIDADE, d as findCidade, i as TV_BRANDS, m as waMessageFor, o as TV_SMART_GALLERY, p as tvSmartFaqsFor, r as TVServicePageTemplate, s as TV_SMART_PRICES, u as bairroLabel } from "./tvServicoContent-BkG10neV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConsertoTVSmartCidade-C0Pd0X9-.js
var import_jsx_runtime = require_jsx_runtime();
function ConsertoTVSmartCidade() {
	const { pathname } = useLocation$1();
	const slug = pathname.replace(/^\/conserto-tv-smart-/, "").replace(/\/$/, "");
	const info = findCidade(slug);
	if (!info || info.slug === "curitiba") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/conserto-tv-smart-curitiba",
		replace: true
	});
	const bairros = TV_SMART_BAIRROS_POR_CIDADE[info.slug] ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVServicePageTemplate, {
		slug: `conserto-tv-smart-${info.slug}`,
		serviceType: "Conserto de TV Smart",
		serviceTitle: `Conserto de TV Smart em ${info.name}`,
		metaTitle: `Conserto de TV Smart em ${info.name} | Domicílio | A partir de R$ 99,99`,
		metaDescription: `Assistência técnica de TV Smart em ${info.name}: Samsung, LG, Sony, TCL. Diagnóstico R$ 99,99 (até 30 min). Mão de obra a partir de R$ 299,99. Garantia 90 dias. WhatsApp.`,
		city: info.name,
		icon: Tv,
		heroHighlight: "Diagnóstico em domicílio a partir de R$ 99,99",
		heroSubtitle: `Assistência técnica multimarca em ${info.regionDescription} para TV Smart LED, QLED, OLED e Mini-LED até 85". Envie foto/vídeo do defeito pelo WhatsApp e receba parecer técnico antes da visita.`,
		priceTable: TV_SMART_PRICES,
		priceFootnote: "Peças (display, fonte, T-CON, placa principal) orçadas à parte conforme modelo. Sem conserto viável, você paga apenas os R$ 99,99 do diagnóstico.",
		faqs: tvSmartFaqsFor(info.name),
		brands: TV_BRANDS,
		breadcrumbParentName: "Assistência Técnica",
		breadcrumbParentUrl: "/assistencia-tecnica-curitiba",
		waMessage: waMessageFor("conserto de TV Smart", info.name),
		gallery: TV_SMART_GALLERY,
		aggregate: {
			rating: "4.9",
			count: "128"
		},
		relatedLinks: bairros.slice(0, 8).map((b) => ({
			label: `TV Smart em ${bairroLabel(b)}`,
			to: `/conserto-tv-smart-bairro/${info.slug}/${b}`
		}))
	});
}
//#endregion
export { ConsertoTVSmartCidade as t };
