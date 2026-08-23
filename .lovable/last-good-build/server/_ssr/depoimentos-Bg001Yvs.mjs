import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, O as Star, Q as Quote } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/depoimentos-dq10PRET.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/depoimentos";
var initials = (n) => n.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase() + ".").join("");
var Depoimentos = () => {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [bairro, setBairro] = (0, import_react.useState)("all");
	const [servico, setServico] = (0, import_react.useState)("all");
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data } = await supabase.from("testimonials").select("id,author_name,photo_url,servico,cidade,bairro,rating,testimonial_text,created_at,protocol").eq("is_approved", true).eq("is_published", true).eq("is_blocked", false).eq("publish_authorized", true).order("display_order", { ascending: true }).order("created_at", { ascending: false }).limit(300);
			setRows(data || []);
			setLoading(false);
		})();
	}, []);
	const bairros = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.bairro).filter(Boolean))).sort(), [rows]);
	const servicos = (0, import_react.useMemo)(() => Array.from(new Set(rows.map((r) => r.servico).filter(Boolean))).sort(), [rows]);
	const filtered = rows.filter((r) => (bairro === "all" || r.bairro === bairro) && (servico === "all" || r.servico === servico));
	const avg = rows.length ? rows.reduce((a, r) => a + r.rating, 0) / rows.length : 0;
	const jsonLd = rows.length ? {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		url: CANONICAL,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: "Curitiba",
			addressRegion: "PR",
			addressCountry: "BR"
		},
		aggregateRating: {
			"@type": "AggregateRating",
			ratingValue: avg.toFixed(1),
			reviewCount: rows.length,
			bestRating: 5,
			worstRating: 1
		},
		review: rows.slice(0, 30).map((r) => ({
			"@type": "Review",
			author: {
				"@type": "Person",
				name: r.author_name
			},
			datePublished: r.created_at.slice(0, 10),
			reviewBody: r.testimonial_text,
			reviewRating: {
				"@type": "Rating",
				ratingValue: r.rating,
				bestRating: 5,
				worstRating: 1
			},
			itemReviewed: {
				"@type": "Service",
				name: r.servico
			}
		}))
	} : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Depoimentos de clientes em Curitiba e Região | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Avaliações reais de clientes atendidos em Curitiba, São José dos Pinhais e região. Filtre por bairro e por serviço e veja notas verificadas por Ordem de Serviço."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: CANONICAL
			}),
			jsonLd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(jsonLd)
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "container py-10 max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl md:text-4xl font-bold",
					children: "Depoimentos de clientes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground mt-2 max-w-2xl",
					children: [
						"Somente avaliações ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "aprovadas" }),
						" e com ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "autorização de publicação" }),
						" do cliente. Cada uma nasce de uma Ordem de Serviço concluída."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3 mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "h-10 rounded-md border border-border bg-background px-3 text-sm",
							value: bairro,
							onChange: (e) => setBairro(e.target.value),
							"aria-label": "Filtrar por bairro",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Todos os bairros"
							}), bairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: b,
								children: b
							}, b))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "h-10 rounded-md border border-border bg-background px-3 text-sm",
							value: servico,
							onChange: (e) => setServico(e.target.value),
							"aria-label": "Filtrar por serviço",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Todos os serviços"
							}), servicos.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s,
								children: s
							}, s))]
						}),
						(bairro !== "all" || servico !== "all") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => {
								setBairro("all");
								setServico("all");
							},
							children: "Limpar filtros"
						})
					]
				}),
				loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-16 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-muted-foreground" })
				}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-16 text-center text-muted-foreground",
					children: "Nenhum depoimento publicado com esses filtros ainda."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 gap-4 mt-8",
					children: filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-border p-5 bg-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [r.photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: r.photo_url,
									alt: `Registro real do atendimento de ${r.servico} feito pela equipe Mestre dos Serviços em Curitiba`,
									width: 44,
									height: 44,
									loading: "lazy",
									className: "h-11 w-11 rounded-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-11 w-11 rounded-full bg-muted grid place-items-center text-sm font-semibold",
									children: initials(r.author_name)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-sm truncate",
										children: r.author_name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground truncate",
										children: [
											[r.bairro, r.cidade].filter(Boolean).join(" · ") || "Curitiba",
											" · ",
											r.servico
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-0.5 mt-3",
								"aria-label": `Nota ${r.rating} de 5`,
								children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `h-4 w-4 ${i < r.rating ? "fill-primary text-primary" : "text-muted-foreground/30"}` }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm mt-3 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "h-3.5 w-3.5 inline mr-1 opacity-50" }), r.testimonial_text]
							}),
							r.protocol && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground/70 mt-3",
								children: [
									"OS ",
									r.protocol,
									" · verificada"
								]
							})
						]
					}, r.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 rounded-xl border border-border p-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: "Foi atendido por nós?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-1",
							children: "Deixe sua nota em estrelas — leva menos de 1 minuto."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 justify-center mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/avaliar",
									children: "Avaliar atendimento"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: "/como-avaliar",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-1.5" }), " Como avaliar"]
								})
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
var SplitComponent = Depoimentos;
//#endregion
export { SplitComponent as component };
