import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { $n as Calendar, B as Send, Ct as MessageCircle, Fn as Clock, Ot as MapPin, Qn as Camera, Tn as Droplets, _t as Monitor, dt as PaintBucket, ot as Phone, r as Wrench, t as Zap } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-D9SeQV2-.mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Contato-VYresqf1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Contato = () => {
	const { toast } = useToast();
	const [formData, setFormData] = (0, import_react.useState)({
		nome: "",
		telefone: "",
		servico: "",
		data: "",
		horario: "",
		mensagem: ""
	});
	const servicos = [
		{
			value: "informatica",
			label: "TI & Informática",
			icon: Monitor
		},
		{
			value: "eletrica",
			label: "Elétrica",
			icon: Zap
		},
		{
			value: "hidraulica",
			label: "Hidráulica",
			icon: Droplets
		},
		{
			value: "pintura",
			label: "Pintura",
			icon: PaintBucket
		},
		{
			value: "marido-aluguel",
			label: "Marido de Aluguel",
			icon: Wrench
		},
		{
			value: "cftv",
			label: "CFTV & Segurança",
			icon: Camera
		}
	];
	const horarios = [
		"08:00",
		"09:00",
		"10:00",
		"11:00",
		"13:00",
		"14:00",
		"15:00",
		"16:00",
		"17:00"
	];
	const handleSubmit = async (e) => {
		e.preventDefault();
		const servicoLabel = servicos.find((s) => s.value === formData.servico)?.label || formData.servico;
		try {
			await supabase.from("terms_acceptance").insert({
				nome: formData.nome.trim().slice(0, 100),
				telefone: formData.telefone.trim().slice(0, 20),
				servico: servicoLabel
			});
		} catch (err) {
			console.error("Erro ao registrar aceite:", err);
		}
		encodeURIComponent(`Olá! Gostaria de agendar um serviço.

📋 *Dados do Agendamento*
👤 Nome: ${formData.nome}\n📞 Telefone: ${formData.telefone}\n🔧 Serviço: ${servicoLabel}\n📅 Data preferencial: ${formData.data}\n⏰ Horário preferencial: ${formData.horario}\n💬 Observações: ${formData.mensagem || "Nenhuma"}`);
		window.dispatchEvent(new CustomEvent("mds-open-quiz"));
		toast({
			title: "Confirme seus dados no quiz",
			description: "Para agendar, finalize as 3 etapas e aceite os termos."
		});
	};
	const handleInputChange = (field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Contato e Agendamento | Mestre dos Serviços Curitiba" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Agende seu serviço com a Mestre dos Serviços. Assistência técnica em informática a partir de R$ 99,99. WhatsApp"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-hero py-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-8 w-8 text-secondary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
								children: "Agende Seu Serviço"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/80 text-lg max-w-2xl mx-auto",
								children: "Preencha o formulário abaixo ou entre em contato diretamente pelo WhatsApp. Retornamos em até 30 minutos!"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-card rounded-2xl p-8 shadow-card border border-border/50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl font-bold text-foreground mb-6",
										children: "Formulário de Agendamento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
										step: "contato",
										className: "mb-5"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleSubmit,
										className: "space-y-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "nome",
													children: "Nome completo *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "nome",
													placeholder: "Seu nome",
													value: formData.nome,
													onChange: (e) => handleInputChange("nome", e.target.value),
													required: true,
													maxLength: 100
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "telefone",
													children: "Telefone / WhatsApp *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "telefone",
													placeholder: "(41) 99999-9999",
													value: formData.telefone,
													onChange: (e) => handleInputChange("telefone", e.target.value),
													required: true,
													maxLength: 20
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "servico",
													children: "Tipo de serviço *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: formData.servico,
													onValueChange: (value) => handleInputChange("servico", value),
													required: true,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Selecione o serviço" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: servicos.map((servico) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
														value: servico.value,
														children: servico.label
													}, servico.value)) })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "data",
														children: "Data preferencial"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "data",
														type: "date",
														value: formData.data,
														onChange: (e) => handleInputChange("data", e.target.value),
														min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "horario",
														children: "Horário preferencial"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
														value: formData.horario,
														onValueChange: (value) => handleInputChange("horario", value),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Horário" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: horarios.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
															value: h,
															children: h
														}, h)) })]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "mensagem",
													children: "Descreva o problema ou serviço"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
													id: "mensagem",
													placeholder: "Ex: Meu computador está lento, preciso de formatação...",
													value: formData.mensagem,
													onChange: (e) => handleInputChange("mensagem", e.target.value),
													rows: 4,
													maxLength: 500
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													id: "aceite-termos",
													required: true,
													className: "mt-1 h-4 w-4 rounded border-border accent-primary"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													htmlFor: "aceite-termos",
													className: "text-sm text-muted-foreground",
													children: [
														"Li e concordo com os",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
															to: "/termos-orcamento-pre-aprovado",
															className: "text-primary underline hover:text-primary/80",
															target: "_blank",
															children: "Termos de Orçamento Pré-Aprovado"
														})
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "submit",
												size: "lg",
												className: "w-full gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-5 w-5" }), "Enviar para WhatsApp"]
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card rounded-2xl p-8 shadow-card border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl font-bold text-foreground mb-6",
										children: "Contato Direto"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "https://wa.me/5541997452053?text=Olá! Gostaria de agendar um serviço.",
												rel: "noopener noreferrer",
												className: "flex items-center gap-4 p-4 bg-[#25D366]/10 rounded-xl hover:bg-[#25D366]/20 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-6 w-6 text-primary-foreground" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-foreground",
													children: "WhatsApp"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: "Solicitar contato (responde em minutos)"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "https://wa.me/5541997452053?text=Olá! Gostaria de agendar um serviço.",
												className: "flex items-center gap-4 p-4 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 bg-primary rounded-full flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-6 w-6 text-primary-foreground" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-foreground",
													children: "Atendimento"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: "Receba contato em poucos minutos"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-4 p-4 bg-muted/50 rounded-xl",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 bg-muted rounded-full flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-6 w-6 text-foreground" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-foreground",
													children: "Região"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: "Curitiba e Região Metropolitana"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-4 p-4 bg-muted/50 rounded-xl",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-12 h-12 bg-muted rounded-full flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-6 w-6 text-foreground" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-foreground",
													children: "Horário"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-muted-foreground",
													children: "Seg-Sáb: 8h às 18h"
												})] })]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-secondary/10 rounded-2xl p-6 border border-secondary/30",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-6 w-6 text-secondary-foreground" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display font-bold text-foreground mb-2",
												children: "Assistência Técnica em Informática"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground text-sm mb-3",
												children: "Visita técnica para computadores, notebooks, redes e suporte de TI."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-lg font-bold text-primary",
												children: ["A partir de R$ 99,99 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-normal text-muted-foreground",
													children: "(até 30 min)"
												})]
											})
										] })]
									})
								})]
							})]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
//#endregion
export { Contato as default };
