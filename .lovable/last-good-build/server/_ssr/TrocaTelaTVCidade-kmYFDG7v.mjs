import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as Navigate$1, r as useLocation$1 } from "./router-compat-CKnoI-jC.mjs";
import { _t as Monitor } from "../_libs/lucide-react.mjs";
import { d as findCidade, f as trocaTelaFaqsFor, m as waMessageFor, n as TROCA_TELA_PRICES, r as TVServicePageTemplate, t as TROCA_TELA_GALLERY } from "./tvServicoContent-CtqH0Tb6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TrocaTelaTVCidade-BpQ3nxpR.js
var import_jsx_runtime = require_jsx_runtime();
function TrocaTelaTVCidade() {
	const { pathname } = useLocation$1();
	const slug = pathname.replace(/^\/troca-tela-tv-/, "").replace(/\/$/, "");
	const info = findCidade(slug);
	if (!info || info.slug === "curitiba") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/troca-tela-tv-curitiba",
		replace: true
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVServicePageTemplate, {
		slug: `troca-tela-tv-${info.slug}`,
		serviceType: "Troca de tela de TV",
		serviceTitle: `Troca de Tela de TV em ${info.name}`,
		metaTitle: `Troca de Tela de TV em ${info.name} | Mão de obra a partir de R$ 399,99`,
		metaDescription: `Substituição de display (tela) de TV LED, QLED e OLED em ${info.name}. Mão de obra a partir de R$ 399,99. Peça orçada por modelo. Parecer técnico por WhatsApp. Garantia 90 dias.`,
		city: info.name,
		icon: Monitor,
		heroHighlight: "Mão de obra a partir de R$ 399,99",
		heroSubtitle: `Substituição de display para TVs LED, QLED e OLED de 32" a 85" em ${info.regionDescription}. Envie foto do defeito e o modelo pelo WhatsApp — enviamos cotação da peça e comparativo com TV nova antes de agendar.`,
		priceTable: TROCA_TELA_PRICES,
		priceFootnote: "A peça (display) é orçada à parte por modelo. Cotação em até 24h.",
		faqs: trocaTelaFaqsFor(info.name),
		breadcrumbParentName: "Assistência Técnica",
		breadcrumbParentUrl: "/assistencia-tecnica-curitiba",
		waMessage: waMessageFor("troca de tela de TV", info.name),
		gallery: TROCA_TELA_GALLERY,
		aggregate: {
			rating: "4.9",
			count: "84"
		},
		finalCtaTitle: "Cotação da peça em até 24h",
		finalCtaSubtitle: "Envie modelo + foto do defeito pelo WhatsApp."
	});
}
//#endregion
export { TrocaTelaTVCidade as t };
