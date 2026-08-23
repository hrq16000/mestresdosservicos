import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { E as trackReviewOpen, O as trackReviewSubmit } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Hn as CircleCheck, O as Star } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { n as markRateLimit, r as validateAttempt, t as honeypotStyle } from "./antiSpam-CvQCGK3I.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/avaliar-C2AH6G53.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHONE = "5541997452053";
/** Guarda local para evitar reenvio duplicado da mesma OS. */
var sentKey = (p) => `avaliacao_enviada_${p || "sem_os"}`;
/**
* Página pública de avaliação pós-atendimento (link enviado pelo WhatsApp / QR code).
* A avaliação entra como pendente e só vai ao ar depois da aprovação no painel.
*/
var Avaliar = () => {
	const [params] = useSearchParams();
	const protocol = params.get("os") || "";
	const servicoParam = params.get("servico") || "";
	const cidadeParam = params.get("cidade") || "";
	const bairroParam = params.get("bairro") || "";
	const [nome, setNome] = (0, import_react.useState)(params.get("nome") || "");
	const [servico, setServico] = (0, import_react.useState)(servicoParam);
	const [cidade, setCidade] = (0, import_react.useState)(cidadeParam);
	const [bairro, setBairro] = (0, import_react.useState)(bairroParam);
	const [rating, setRating] = (0, import_react.useState)(0);
	const [hover, setHover] = (0, import_react.useState)(0);
	const [texto, setTexto] = (0, import_react.useState)("");
	const [autoriza, setAutoriza] = (0, import_react.useState)(false);
	const [enviando, setEnviando] = (0, import_react.useState)(false);
	const [enviado, setEnviado] = (0, import_react.useState)(false);
	const [touched, setTouched] = (0, import_react.useState)(false);
	const [duplicado, setDuplicado] = (0, import_react.useState)(false);
	const [honeypot, setHoneypot] = (0, import_react.useState)("");
	const mountedAt = (0, import_react.useRef)(Date.now());
	(0, import_react.useEffect)(() => {
		try {
			if (localStorage.getItem(sentKey(protocol))) setDuplicado(true);
		} catch {}
		trackReviewOpen({
			label: protocol || "sem_protocolo",
			service: servicoParam || void 0,
			city: cidadeParam || void 0,
			neighborhood: bairroParam || void 0,
			surface: "review_page"
		});
	}, []);
	const erros = (0, import_react.useMemo)(() => {
		const e = [];
		if (rating < 1) e.push("Escolha de 1 a 5 estrelas.");
		if (nome.trim().length < 2) e.push("Informe seu nome.");
		if (texto.trim().length < 10) e.push("Conte em poucas palavras como foi o atendimento (mín. 10 caracteres).");
		return e;
	}, [
		rating,
		nome,
		texto
	]);
	const enviar = async () => {
		setTouched(true);
		if (erros.length) {
			toast.error(erros[0]);
			return;
		}
		if (duplicado) {
			toast.error("Já recebemos uma avaliação para esta Ordem de Serviço.");
			return;
		}
		const guard = validateAttempt({
			honeypot,
			mountedAt: mountedAt.current,
			scope: `avaliar_${protocol || "geral"}`,
			minElapsedMs: 2500,
			intervalMs: 6e4
		});
		if (!guard.ok) {
			toast.error(guard.reason === "rate_limited" ? "Aguarde alguns instantes antes de enviar novamente." : "Não conseguimos validar o envio. Revise os campos e tente de novo.");
			return;
		}
		setEnviando(true);
		try {
			const { error } = await supabase.from("testimonials").insert({
				author_name: nome.trim().slice(0, 80),
				servico: servico.trim() || "Atendimento geral",
				cidade: cidade.trim() || null,
				bairro: bairro.trim() || null,
				rating,
				testimonial_text: texto.trim().slice(0, 1200),
				protocol: protocol || null,
				publish_authorized: autoriza,
				source: "avaliacao_pos_atendimento",
				is_approved: false,
				is_published: false,
				is_blocked: false,
				is_featured: false
			});
			if (error) throw error;
			markRateLimit(`avaliar_${protocol || "geral"}`);
			try {
				localStorage.setItem(sentKey(protocol), (/* @__PURE__ */ new Date()).toISOString());
			} catch {}
			trackReviewSubmit({
				label: `${rating}_estrelas`,
				value: rating,
				service: servico || void 0,
				city: cidade || void 0,
				neighborhood: bairro || void 0,
				surface: "review_page"
			});
			setEnviado(true);
		} catch (err) {
			console.error(err);
			toast.error("Não conseguimos registrar sua avaliação agora. Tente novamente em instantes.");
		} finally {
			setEnviando(false);
		}
	};
	const invalid = (cond) => touched && cond ? "border-destructive ring-2 ring-destructive/40 animate-pulse" : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Avaliar atendimento | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Avalie com estrelas o atendimento da Mestre dos Serviços em Curitiba e região e autorize (ou não) a publicação do seu depoimento no site."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "robots",
					content: "noindex,follow"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: "/avaliar"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "container mx-auto max-w-2xl px-4 py-10",
				children: enviado ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6 text-center space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto h-12 w-12 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold",
							children: "Obrigado pela sua avaliação!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: autoriza ? "Seu depoimento passará por uma conferência rápida antes de aparecer no site." : "Registramos sua nota apenas para uso interno — nada será publicado no site."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2 justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "whatsapp",
								className: "min-h-11",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `https://wa.me/${PHONE}`,
									target: "_blank",
									rel: "noopener",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " Falar no WhatsApp"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								className: "min-h-11",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/",
									children: "Voltar ao início"
								})
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl font-bold text-foreground",
						children: "Como foi o seu atendimento?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: ["Leva menos de 1 minuto. ", protocol && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"Ordem de Serviço ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: protocol }),
							"."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "mt-6 space-y-5 p-5",
						children: [
							duplicado && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-200",
								children: "Já registramos uma avaliação para esta Ordem de Serviço neste dispositivo. Se precisar corrigir algo, fale com a gente pelo WhatsApp."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								tabIndex: -1,
								autoComplete: "off",
								"aria-hidden": "true",
								style: honeypotStyle,
								value: honeypot,
								onChange: (e) => setHoneypot(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Sua nota" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `flex gap-1 rounded-lg p-1 w-fit ${invalid(rating < 1)}`,
									role: "radiogroup",
									"aria-label": "Nota de 1 a 5 estrelas",
									children: [
										1,
										2,
										3,
										4,
										5
									].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "radio",
										"aria-checked": rating === n,
										"aria-label": `${n} estrela${n > 1 ? "s" : ""}`,
										onMouseEnter: () => setHover(n),
										onMouseLeave: () => setHover(0),
										onClick: () => setRating(n),
										className: "min-h-11 min-w-11 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `h-8 w-8 transition-transform ${(hover || rating) >= n ? "fill-primary text-primary scale-110" : "text-muted-foreground"}` })
									}, n))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "av-nome",
									children: "Seu nome"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "av-nome",
									value: nome,
									maxLength: 80,
									onChange: (e) => setNome(e.target.value),
									placeholder: "Ex.: Ana P.",
									className: invalid(nome.trim().length < 2)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "av-servico",
										children: "Serviço realizado"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "av-servico",
										value: servico,
										maxLength: 80,
										onChange: (e) => setServico(e.target.value),
										placeholder: "Ex.: Conserto de TV"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "av-cidade",
										children: "Cidade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "av-cidade",
										value: cidade,
										maxLength: 60,
										onChange: (e) => setCidade(e.target.value),
										placeholder: "Curitiba"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "av-bairro",
									children: "Bairro (opcional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "av-bairro",
									value: bairro,
									maxLength: 60,
									onChange: (e) => setBairro(e.target.value),
									placeholder: "Batel"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "av-texto",
									children: "Sua experiência"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "av-texto",
									value: texto,
									rows: 4,
									maxLength: 1200,
									onChange: (e) => setTexto(e.target.value),
									placeholder: "O que funcionou bem? O que podemos melhorar?",
									className: invalid(texto.trim().length < 10)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: autoriza,
									onCheckedChange: (v) => setAutoriza(v === true),
									className: "mt-0.5",
									"aria-label": "Autorizo a publicação do depoimento no site"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Autorizo a publicação do meu depoimento (nome, cidade/bairro e texto) no site da Mestre dos Serviços. Posso pedir a remoção a qualquer momento pelo WhatsApp." })]
							}),
							touched && erros.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive",
								children: erros.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["• ", e] }, e))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "hero",
								className: "w-full min-h-11",
								onClick: enviar,
								disabled: enviando || duplicado,
								children: [enviando ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4" }), "Enviar avaliação"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Avaliações passam por conferência antes de irem ao ar e apenas as autorizadas são publicadas."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Seus dados são tratados conforme a",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/politica-de-privacidade",
										target: "_blank",
										rel: "noopener",
										className: "underline",
										children: "Política de Privacidade e LGPD"
									}),
									". Você pode revogar a autorização de publicação a qualquer momento."
								]
							})
						]
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = Avaliar;
//#endregion
export { SplitComponent as component };
