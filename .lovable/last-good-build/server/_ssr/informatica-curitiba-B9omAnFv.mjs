import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { _t as Monitor } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as InformaticaClusterLinks } from "./InformaticaClusterLinks-CvVqrENb.mjs";
import { t as ServiceAreaMapCuritiba } from "./ServiceAreaMapCuritiba-Y_ouhD_i.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/informatica-curitiba-B9omAnFv.js
var import_jsx_runtime = require_jsx_runtime();
/** FAQ específica da landing de informática em Curitiba (vira FAQPage via template). */
var FAQS_CURITIBA = [
	{
		q: "Quanto custa um atendimento de informática em Curitiba?",
		a: "Serviços rápidos em domicílio partem de R$ 99,99 por até 30 minutos. Formatação com backup, upgrades de SSD/RAM e reparos de bancada são orçados após triagem por fotos e vídeos, sempre com autorização antes da execução."
	},
	{
		q: "Vocês atendem em domicílio em todos os bairros de Curitiba?",
		a: "Sim. O atendimento cobre Curitiba inteira e a região metropolitana. O deslocamento médio é de 25 a 40 minutos no centro e pericentro, 40 a 60 minutos no anel intermediário e 60 a 90 minutos nas bordas e cidades vizinhas."
	},
	{
		q: "Meu notebook não liga. Dá para resolver na visita?",
		a: "Boa parte dos casos de notebook que não liga se resolve na própria visita (fonte, bateria, contato ou memória). Falhas de placa exigem bancada, com coleta, diagnóstico e retorno do orçamento por escrito."
	},
	{
		q: "A formatação apaga meus arquivos?",
		a: "Não, quando há espaço e disco saudável: o backup é feito e conferido antes de qualquer instalação. Se o disco apresentar falha física, o caminho passa a ser recuperação de dados antes da formatação."
	},
	{
		q: "Vocês atendem empresas e condomínios em Curitiba?",
		a: "Sim. Há atendimento recorrente para escritórios, condomínios e administradoras, com manutenção preventiva, backup, redes Wi-Fi e emissão de ordem de serviço rastreável."
	},
	{
		q: "Como faço para agilizar o orçamento?",
		a: "Envie fotos e um vídeo curto do problema pelo WhatsApp, junto com bairro e modelo do equipamento. A triagem com mídia reduz o tempo de diagnóstico e evita visita perdida."
	}
];
var InformaticaCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica em Informática Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em informática em Curitiba. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/informatica-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Assistência Técnica em Informática",
		serviceSlug: "informatica",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Monitor,
		description: "Assistência técnica em informática em Curitiba. Formatação, upgrades, manutenção, redes Wi-Fi.",
		services: services.informatica.services,
		neighborhoods: locations.curitiba.neighborhoods,
		extraFaqs: FAQS_CURITIBA,
		extraContent: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceAreaMapCuritiba, {
			className: "bg-muted/30",
			service: "Assistência Técnica em Informática"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InformaticaClusterLinks, {
			currentPath: "/informatica-curitiba",
			title: "Serviços de informática relacionados em Curitiba",
			subtitle: "Escolha o serviço adequado ao seu caso — atendimento em domicílio na capital e região metropolitana, com triagem por fotos e vídeos."
		})] })
	})] });
};
var SplitComponent = InformaticaCuritiba;
//#endregion
export { SplitComponent as component };
