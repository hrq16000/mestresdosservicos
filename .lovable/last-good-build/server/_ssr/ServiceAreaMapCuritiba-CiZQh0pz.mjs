import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Fn as Clock, Ot as MapPin, V as Search } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-BIgaEeSE.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { n as normalizeBairro } from "./bairroMatch-rxIsStPw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ServiceAreaMapCuritiba-CiZQh0pz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RINGS = [
	{
		id: "centro",
		nome: "Centro e pericentro",
		eta: "25 a 40 min",
		raio: 34,
		bairros: [
			"Centro",
			"Batel",
			"Água Verde",
			"Rebouças",
			"Bigorrilho",
			"Juvevê"
		]
	},
	{
		id: "intermediario",
		nome: "Anel intermediário",
		eta: "40 a 60 min",
		raio: 62,
		bairros: [
			"Portão",
			"Boa Vista",
			"Cajuru",
			"Santa Felicidade",
			"Xaxim",
			"Pinheirinho"
		]
	},
	{
		id: "bordas",
		nome: "Bordas e região metropolitana",
		eta: "60 a 90 min",
		raio: 92,
		bairros: [
			"CIC",
			"Tatuquara",
			"São José dos Pinhais",
			"Pinhais",
			"Colombo",
			"Araucária",
			"Campo Largo"
		]
	}
];
var ServiceAreaMapCuritiba = ({ className, title = "Área de atendimento em Curitiba e tempo estimado de deslocamento", service }) => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(null);
	/** Bairro digitado → anel correspondente (match normalizado, sem inventar dado). */
	const match = (0, import_react.useMemo)(() => {
		const q = normalizeBairro(query);
		if (!q || q.length < 3) return null;
		for (const r of RINGS) {
			const hit = r.bairros.find((b) => {
				const n = normalizeBairro(b);
				if (!n || n.length < 3) return b.toLowerCase() === query.trim().toLowerCase();
				return n === q || n.includes(q) || q.includes(n);
			});
			if (hit) return {
				ring: r,
				bairro: hit
			};
		}
		return null;
	}, [query]);
	const activeRing = match?.ring ?? RINGS.find((r) => r.id === selected) ?? null;
	const handleSelect = (r) => {
		const next = selected === r.id ? null : r.id;
		setSelected(next);
		if (next) trackClick({
			event: "service_area_zone_select",
			surface: "service_area_map",
			label: r.nome,
			service,
			city: "Curitiba",
			eta: r.eta
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("py-10", className),
		"aria-labelledby": "mapa-cobertura",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "mapa-cobertura",
					className: "font-display text-2xl md:text-3xl font-bold mb-2",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-foreground/80 max-w-[70ch] mb-6",
					children: "Estimativas médias de deslocamento a partir da base de atendimento, em horário comercial. O prazo exato é confirmado na triagem por WhatsApp, junto com fotos e vídeos do problema."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md mb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "busca-bairro-cobertura",
							className: "text-sm font-medium mb-1.5 block",
							children: "Consulte seu bairro"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "busca-bairro-cobertura",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								onBlur: () => {
									if (query.trim().length >= 3) trackClick({
										event: "service_area_search",
										surface: "service_area_map",
										label: query.trim().slice(0, 60),
										service,
										city: "Curitiba",
										neighborhood: match?.bairro,
										matched: Boolean(match)
									});
								},
								placeholder: "Ex.: Batel, Portão, Colombo…",
								className: "pl-9",
								autoComplete: "off"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm mt-2 min-h-5",
							role: "status",
							"aria-live": "polite",
							children: match ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: match.bairro }),
									" está em ",
									match.ring.nome.toLowerCase(),
									" — deslocamento estimado de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: match.ring.eta }),
									"."
								]
							}) : query.trim().length >= 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/75",
								children: "Não encontramos esse bairro na lista de referência. Atendemos Curitiba inteira e região — confirme o prazo na triagem por WhatsApp."
							}) : null
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 md:grid-cols-[minmax(0,320px)_1fr] items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-border bg-card p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 220 220",
							role: "img",
							"aria-label": "Mapa esquemático de anéis de cobertura em Curitiba com tempos estimados de deslocamento",
							className: "w-full h-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Anéis de cobertura em Curitiba" }),
								[...RINGS].reverse().map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "110",
									cy: "110",
									r: r.raio,
									className: "fill-secondary",
									fillOpacity: activeRing?.id === r.id ? .35 : .08 + i * .07,
									stroke: "currentColor",
									strokeOpacity: activeRing?.id === r.id ? .7 : .25,
									strokeDasharray: "4 4"
								}, r.nome)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "110",
									cy: "110",
									r: "5",
									className: "fill-secondary"
								}),
								RINGS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: "110",
									y: 110 - r.raio + 12,
									textAnchor: "middle",
									className: "fill-foreground",
									fontSize: "9",
									children: r.eta
								}, r.nome))
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-3",
						children: RINGS.map((r) => {
							const isActive = activeRing?.id === r.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": isActive,
								onClick: () => handleSelect(r),
								className: cn("w-full text-left rounded-xl border bg-card p-4 transition-colors", isActive ? "border-secondary ring-1 ring-secondary/40" : "border-border hover:border-secondary/60"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-wrap items-center gap-x-3 gap-y-1 mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 font-semibold text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											className: "h-4 w-4 text-secondary",
											"aria-hidden": "true"
										}), r.nome]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-sm font-semibold text-secondary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), r.eta]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm text-foreground/80",
									children: r.bairros.join(" • ")
								})]
							}) }, r.nome);
						})
					})]
				}),
				activeRing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-xl border border-secondary/40 bg-secondary/5 p-4 flex flex-col items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-foreground",
						children: [
							"Deslocamento estimado para ",
							match?.bairro ?? activeRing.nome,
							":",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: activeRing.eta }),
							". Envie fotos e um vídeo curto na triagem para confirmar horário e orçamento."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
						placement: "mid",
						surface: "service_area_map",
						defaultService: service,
						defaultCity: "Curitiba",
						defaultNeighborhood: match?.bairro,
						label: "Confirmar horário pelo WhatsApp",
						showNotice: true,
						containerClassName: "items-start"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-foreground/75 mt-4",
					children: [
						"Veja a lista completa em",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/areas-atendidas",
							className: "underline text-secondary",
							children: "áreas atendidas"
						}),
						" ",
						"ou consulte a",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/bairros-atendidos",
							className: "underline text-secondary",
							children: "cobertura por bairro"
						}),
						"."
					]
				})
			]
		})
	});
};
//#endregion
export { ServiceAreaMapCuritiba as t };
