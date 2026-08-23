import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as Navigate$1, r as useLocation$1 } from "./router-compat-CKnoI-jC.mjs";
import { o as Wifi } from "../_libs/lucide-react.mjs";
import { c as WIFI_GALLERY, d as findCidade, h as wifiFaqsFor, l as WIFI_PRICES, m as waMessageFor, r as TVServicePageTemplate } from "./tvServicoContent-CtqH0Tb6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConfiguracaoWifiCidade-CN047jfZ.js
var import_jsx_runtime = require_jsx_runtime();
function ConfiguracaoWifiCidade() {
	const { pathname } = useLocation$1();
	const slug = pathname.replace(/^\/configuracao-wifi-/, "").replace(/\/$/, "");
	const info = findCidade(slug);
	if (!info || info.slug === "curitiba") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/configuracao-wifi-curitiba",
		replace: true
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TVServicePageTemplate, {
		slug: `configuracao-wifi-${info.slug}`,
		serviceType: "Configuração de Wi-Fi",
		serviceTitle: `Configuração de Wi-Fi em ${info.name}`,
		metaTitle: `Configuração de Wi-Fi em ${info.name} | Roteador, Mesh e Cabeamento | R$ 99,99`,
		metaDescription: `Instalação e configuração de Wi-Fi em ${info.name}: roteador, mesh, repetidor e cabeamento estruturado. Corrige internet lenta e Smart TV sem conexão. A partir de R$ 99,99. WhatsApp.`,
		city: info.name,
		icon: Wifi,
		heroHighlight: "Roteador, mesh e cabeamento — a partir de R$ 99,99",
		heroSubtitle: `Corrigimos internet lenta, Wi-Fi que não alcança cômodos, Smart TV que não conecta e apps travando em ${info.regionDescription}. Medimos sinal em cada ambiente antes de propor solução.`,
		priceTable: WIFI_PRICES,
		priceFootnote: "Equipamentos (roteador, mesh, cabo, patch panel) orçados à parte ou fornecidos pelo cliente.",
		faqs: wifiFaqsFor(info.name),
		breadcrumbParentName: "Informática",
		breadcrumbParentUrl: "/informatica-curitiba",
		waMessage: waMessageFor("configuração de Wi-Fi", info.name),
		gallery: WIFI_GALLERY,
		showNetworkPeripherals: true,
		aggregate: {
			rating: "4.9",
			count: "96"
		},
		finalCtaTitle: `Atendimento no mesmo dia em ${info.name}`
	});
}
//#endregion
export { ConfiguracaoWifiCidade as t };
