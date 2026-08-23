import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { s as setUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { u as trackLocation } from "./track-BM69EJCD.mjs";
import { B as Send, Fn as Clock, Ot as MapPin, P as ShieldCheck, wn as Earth } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/outra-cidade-Bu8Gjtsb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var URL = "https://www.mestredosservicos.com.br/outra-cidade";
var OutraCidade = () => {
	const [city, setCity] = (0, import_react.useState)("");
	const [state, setState] = (0, import_react.useState)("");
	const [service, setService] = (0, import_react.useState)("");
	const [details, setDetails] = (0, import_react.useState)("");
	const submit = () => {
		if (!city.trim()) {
			toast.error("Informe a cidade.");
			return;
		}
		setUserLocation({
			city: city.trim(),
			region: state.trim() || void 0,
			source: "manual"
		});
		trackLocation("manual_set", {
			city: city.trim(),
			surface: "outra_cidade"
		});
		const msg = `Olá! Estou em ${city}${state ? "/" + state : ""}. Preciso de ${service || "um serviço"}. ${details}`.trim();
		const wa = `https://wa.me/5541997452053?text=${encodeURIComponent(msg)}`;
		window.location.href = wa;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Atendimento em outra cidade do Brasil | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Está fora de Curitiba e Região Metropolitana? Solicite atendimento via Hub Nacional Mestre dos Serviços com prestadores parceiros pelo Brasil."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: URL
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: "Atendimento em outra cidade — Mestre dos Serviços"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:description",
					content: "Hub Nacional para atendimento fora de Curitiba e RM."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: URL
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:type",
					content: "website"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-12 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "h-3 w-3" }), " Cobertura Nacional"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
									children: "Você está em outra cidade?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 text-base md:text-lg",
									children: [
										"Atendemos diretamente em Curitiba e Região Metropolitana. Para outras cidades do Brasil, acionamos o ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Hub Nacional" }),
										" com prestadores parceiros pré-qualificados."
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-2xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card border border-border/60 rounded-2xl p-6 md:p-8 shadow-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl font-bold mb-2",
										children: "Solicitar atendimento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foreground/70 mb-6",
										children: "Preencha os dados e enviamos sua solicitação ao parceiro mais próximo. Sem custo de cadastro."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "oc-city",
														children: "Cidade *"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "oc-city",
														value: city,
														onChange: (e) => setCity(e.target.value),
														placeholder: "Ex.: Florianópolis"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "oc-state",
													children: "UF"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "oc-state",
													value: state,
													onChange: (e) => setState(e.target.value.toUpperCase().slice(0, 2)),
													placeholder: "SC"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "oc-svc",
												children: "Serviço desejado"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "oc-svc",
												value: service,
												onChange: (e) => setService(e.target.value),
												placeholder: "Ex.: Conserto de interfone, montagem de móveis…"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "oc-det",
												children: "Detalhes"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												id: "oc-det",
												value: details,
												onChange: (e) => setDetails(e.target.value),
												rows: 4,
												placeholder: "Descreva o que precisa, melhor horário e endereço aproximado…"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												onClick: submit,
												variant: "whatsapp",
												size: "lg",
												className: "w-full gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), "Enviar pelo WhatsApp"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-foreground/60 text-center",
												children: [
													"Ao prosseguir você aceita os",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
														to: "/termos-orcamento-pre-aprovado",
														className: "underline",
														children: "Termos"
													}),
													"."
												]
											})
										]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: "Como funciona o Hub Nacional"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-3 gap-4",
									children: [
										{
											icon: MapPin,
											title: "Localizamos parceiros",
											text: "Buscamos profissionais validados na sua cidade ou região mais próxima."
										},
										{
											icon: Clock,
											title: "Resposta rápida",
											text: "Em geral respondemos em até 1 hora útil com a estimativa do parceiro."
										},
										{
											icon: ShieldCheck,
											title: "Garantia & nota",
											text: "Parceiros emitem nota fiscal e respeitam o CDC para mão de obra e peças."
										}
									].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-card border border-border/50 rounded-xl p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center mb-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "h-5 w-5 text-secondary" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-1",
												children: b.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-foreground/70",
												children: b.text
											})
										]
									}, b.title))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/hub-prestadores",
										className: "underline text-sm text-foreground/80 font-medium",
										children: "Conheça o Hub de Prestadores →"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-2xl text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: "Prefere falar direto no WhatsApp?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									surface: "outra_cidade_final",
									label: "Falar no WhatsApp",
									variant: "default",
									size: "xl",
									placement: "final",
									noticeClassName: "text-secondary-foreground/80"
								})
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var SplitComponent = OutraCidade;
//#endregion
export { SplitComponent as component };
