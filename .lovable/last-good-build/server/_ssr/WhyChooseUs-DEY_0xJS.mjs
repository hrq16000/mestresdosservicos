import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as ThumbsUp, Fn as Clock, N as Shield, O as Star, f as Users, mr as BadgeCheck, r as Wrench, vr as ArrowRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WhyChooseUs-DEY_0xJS.js
var import_jsx_runtime = require_jsx_runtime();
var WhyChooseUs = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "por-que-escolher",
		className: "py-8 md:py-12 bg-background scroll-mt-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-5 md:mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2",
						children: "Diferenciais"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl md:text-3xl font-bold text-foreground mb-2",
						children: "Por Que Escolher a Mestre dos Serviços?"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col divide-y divide-border/40 bg-card border border-border/50 rounded-2xl overflow-hidden",
					children: [
						{
							icon: BadgeCheck,
							title: "Profissionais Especializados",
							description: "Equipe qualificada e avaliada para cada tipo de serviço"
						},
						{
							icon: Clock,
							title: "Atendimento Rápido",
							description: "Agilidade no agendamento e execução dos serviços"
						},
						{
							icon: Shield,
							title: "Garantia no Serviço",
							description: "Todos os trabalhos com garantia de qualidade"
						},
						{
							icon: ThumbsUp,
							title: "Preço Justo",
							description: "Valores competitivos a partir de R$ 99,99"
						},
						{
							icon: Wrench,
							title: "Equipamentos Profissionais",
							description: "Ferramentas adequadas e boas práticas de segurança"
						},
						{
							icon: Users,
							title: "Atendimento Humanizado",
							description: "Comunicação clara, organizada e de confiança"
						}
					].map((feature, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "shrink-0 w-9 h-9 bg-secondary/10 rounded-lg flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(feature.icon, { className: "h-5 w-5 text-primary" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display font-semibold text-sm md:text-base text-foreground leading-tight",
								children: feature.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-xs md:text-sm leading-snug",
								children: feature.description
							})]
						})]
					}, index))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-2 mt-4 text-xs md:text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex",
						children: [...Array(5)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-secondary text-secondary" }, i))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-foreground",
						children: "4.9"
					}), " · 500+ avaliações verificadas"] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#avaliacoes",
						className: "inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 bg-primary/5 hover:bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 transition-colors",
						children: ["Ver mais avaliações ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				})
			]
		})
	});
};
//#endregion
export { WhyChooseUs as default };
