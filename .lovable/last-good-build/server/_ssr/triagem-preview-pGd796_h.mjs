import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as Navigate$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { A as trackWhatsApp, o as trackClick } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Hn as CircleCheck, K as RotateCcw, Nn as Copy, P as ShieldCheck, S as Trash2, Yn as Check, _ as Upload, b as Truck, d as Video, k as Sparkles, vr as ArrowRight, x as TriangleAlert, yr as ArrowLeft, zn as CircleX } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as useToast } from "./use-toast-Cz7vrhyL.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import { n as CardContent, t as Card } from "./card-C1lk71_d.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { n as isTriageEnabled } from "./featureFlags-BF4xn3f9.mjs";
import { a as hashTriagemPayload, i as clearTriagemDraft, o as loadTriagemDraft, r as buildTriagemMessage, s as saveTriagemDraft, t as TERMS_VERSION } from "./triagemMessage-BIMtbUni.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/triagem-preview-pGd796_h.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Mostra ao cliente a mensagem EXATA que será enviada ao WhatsApp,
* incluindo nome, telefone, equipamento, defeito, prazo e mídias.
* Acessível: heading h3, foco visível em botão de copiar.
*/
var WhatsAppMessagePreview = ({ built, mediaCount }) => {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(built.text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "wa-preview-title",
		className: "rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 mb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					id: "wa-preview-title",
					className: "inline-flex items-center gap-2 text-sm font-semibold text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
						className: "h-4 w-4 text-emerald-600",
						"aria-hidden": "true"
					}), "Prévia da mensagem do WhatsApp"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: "outline",
					onClick: handleCopy,
					"aria-label": "Copiar prévia da mensagem",
					className: "h-8",
					children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 mr-1" }), " Copiado"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5 mr-1" }), " Copiar"] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground mb-2",
				children: [
					"Esta é exatamente a mensagem que abrirá no WhatsApp (",
					mediaCount,
					" ",
					mediaCount === 1 ? "mídia anexada" : "mídias anexadas",
					")."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "whitespace-pre-wrap text-xs leading-relaxed text-foreground bg-background/70 rounded-lg p-3 max-h-72 overflow-auto border border-border/50",
				tabIndex: 0,
				"aria-label": "Conteúdo da mensagem do WhatsApp",
				children: built.text
			})
		]
	});
};
/**
* Fluxo de triagem premium:
* 1. Gate de Coleta (R$ 300–500, modalidade coleta e entrega)
* 2a. Aceito → Instruções de Upload de Mídia (com aviso vermelho)
* 2b. Recusou → Tela de Abandono
* 3. Dados + 3 checkboxes obrigatórios (persistidos em terms_acceptance)
* 4. Redirecionamento WhatsApp com mensagem estruturada
*/
var MAX_MEDIA = 4;
var MAX_MEDIA_BYTES = 52428800;
var ALLOWED_MEDIA = [
	"image/jpeg",
	"image/png",
	"image/webp",
	"image/heic",
	"image/heif",
	"video/mp4",
	"video/quicktime",
	"video/webm",
	"video/3gpp"
];
var triageSchema = objectType({
	nome: stringType().trim().min(2, "Informe seu nome").max(120),
	telefone: stringType().trim().min(8, "Telefone inválido").max(30, "Telefone inválido"),
	equipamento: stringType().trim().min(2, "Informe o equipamento").max(120),
	defeito: stringType().trim().min(10, "Descreva o defeito (mín. 10 caracteres)").max(800)
});
var StepBadge = ({ step, total }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "flex items-center gap-1.5",
	"aria-label": `Etapa ${step} de ${total}`,
	children: Array.from({ length: total }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1.5 rounded-full transition-all duration-500 ${i + 1 === step ? "w-8 bg-primary" : i + 1 < step ? "w-4 bg-primary/60" : "w-4 bg-border"}` }, i))
});
var StepShell = ({ children, step, total, eyebrow }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "animate-in fade-in slide-in-from-bottom-2 duration-500",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between mb-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-primary" }),
				" ",
				eyebrow
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBadge, {
			step,
			total
		})]
	}), children]
}, step);
var TriagemFlow = () => {
	const { toast } = useToast();
	const initial = (0, import_react.useMemo)(() => loadTriagemDraft(), []);
	const [step, setStep] = (0, import_react.useState)(initial.step);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)(initial.form);
	const [accept1, setAccept1] = (0, import_react.useState)(initial.accept1);
	const [accept2, setAccept2] = (0, import_react.useState)(initial.accept2);
	const [accept3, setAccept3] = (0, import_react.useState)(initial.accept3);
	const [accept4, setAccept4] = (0, import_react.useState)(initial.accept4);
	const [media, setMedia] = (0, import_react.useState)(initial.media);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [resumed, setResumed] = (0, import_react.useState)(initial.updatedAt > 0 && initial.step !== "gate");
	const topRef = (0, import_react.useRef)(null);
	const fileRef = (0, import_react.useRef)(null);
	const allAccepted = accept1 && accept2 && accept3 && accept4;
	const livePreview = (0, import_react.useMemo)(() => buildTriagemMessage({
		nome: form.nome,
		telefone: form.telefone,
		equipamento: form.equipamento,
		defeito: form.defeito,
		media
	}), [form, media]);
	(0, import_react.useEffect)(() => {
		topRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		trackClick({
			event: "triagem_step",
			category: "triage",
			label: step,
			surface: "triagem_preview"
		});
	}, [step]);
	(0, import_react.useEffect)(() => {
		const t = window.setTimeout(() => {
			saveTriagemDraft({
				step,
				form,
				accept1,
				accept2,
				accept3,
				accept4,
				media
			});
		}, 250);
		return () => window.clearTimeout(t);
	}, [
		step,
		form,
		accept1,
		accept2,
		accept3,
		accept4,
		media
	]);
	const restart = () => {
		clearTriagemDraft();
		setStep("gate");
		setForm({
			nome: "",
			telefone: "",
			equipamento: "",
			defeito: ""
		});
		setAccept1(false);
		setAccept2(false);
		setAccept3(false);
		setAccept4(false);
		setMedia([]);
		setResumed(false);
	};
	const handleAbandono = () => {
		trackClick({
			event: "triagem_exit",
			category: "triage",
			surface: "triagem_preview"
		});
		setStep("abandono");
	};
	const handleFiles = async (files) => {
		if (!files || files.length === 0) return;
		const pending = Array.from(files);
		if (media.length + pending.length > MAX_MEDIA) {
			toast({
				title: `Máximo de ${MAX_MEDIA} arquivos`,
				description: "Remova algum arquivo antes de enviar outro.",
				variant: "destructive"
			});
			return;
		}
		setUploading(true);
		try {
			for (const file of pending) {
				if (!ALLOWED_MEDIA.includes(file.type)) {
					toast({
						title: "Formato não suportado",
						description: `"${file.name}" — envie vídeo (MP4/MOV/WebM) ou imagem (JPG/PNG/WebP/HEIC).`,
						variant: "destructive"
					});
					continue;
				}
				if (file.size > MAX_MEDIA_BYTES) {
					toast({
						title: "Arquivo muito grande",
						description: `"${file.name}" excede 50 MB. Reduza o vídeo e tente novamente.`,
						variant: "destructive"
					});
					continue;
				}
				const fd = new FormData();
				fd.append("file", file);
				const { data, error } = await invokeFunction("quiz-upload", { body: fd });
				const serverMsg = (data && typeof data === "object" && "error" in data ? String(data.error ?? "") : "") || error?.message;
				if (error || !data?.url) {
					toast({
						title: "Falha no upload",
						description: serverMsg || `"${file.name}" não pôde ser enviado. Tente novamente em instantes.`,
						variant: "destructive"
					});
					continue;
				}
				setMedia((m) => [...m, {
					url: data.url,
					path: data.path,
					name: file.name,
					size: file.size,
					type: file.type
				}]);
			}
		} finally {
			setUploading(false);
			if (fileRef.current) fileRef.current.value = "";
		}
	};
	const removeMedia = (url) => setMedia((m) => m.filter((x) => x.url !== url));
	const handleSubmit = async () => {
		const parsed = triageSchema.safeParse(form);
		if (!parsed.success) {
			toast({
				title: "Verifique os dados",
				description: parsed.error.errors[0]?.message ?? "Campos inválidos.",
				variant: "destructive"
			});
			return;
		}
		if (!allAccepted) {
			toast({
				title: "Aceite os 3 termos para continuar",
				variant: "destructive"
			});
			return;
		}
		setSubmitting(true);
		setStep("enviando");
		try {
			const { data: inserted, error } = await supabase.from("terms_acceptance").insert({
				nome: parsed.data.nome,
				telefone: parsed.data.telefone,
				servico: `[TRIAGEM] ${parsed.data.equipamento} — ${parsed.data.defeito.slice(0, 200)}`,
				equipamento: parsed.data.equipamento,
				defeito: parsed.data.defeito,
				step_reached: "ok",
				media_urls: media.map((m) => m.url),
				terms_version: TERMS_VERSION
			}).select("id").single();
			if (error) throw error;
			trackClick({
				event: "triagem_submit",
				category: "conversion",
				surface: "triagem_preview",
				service: parsed.data.equipamento
			});
			const built = buildTriagemMessage({
				nome: parsed.data.nome,
				telefone: parsed.data.telefone,
				equipamento: parsed.data.equipamento,
				defeito: parsed.data.defeito,
				media
			});
			const payloadHash = await hashTriagemPayload(built.text);
			trackWhatsApp({
				surface: "triagem_preview",
				service: parsed.data.equipamento,
				label: "triagem_complete"
			});
			setStep("ok");
			if (inserted?.id) supabase.rpc("finalize_triage_whatsapp", {
				_id: inserted.id,
				_payload_hash: payloadHash,
				_payload_length: built.text.length
			}).then(() => void 0);
			clearTriagemDraft();
			setTimeout(() => {
				window.open(built.url, "_blank", "noopener,noreferrer");
			}, 600);
		} catch (e) {
			console.error("[triagem] submit failed", e);
			toast({
				title: "Não foi possível registrar agora",
				description: "Tente novamente ou fale direto pelo WhatsApp.",
				variant: "destructive"
			});
			setStep("aceite");
		} finally {
			setSubmitting(false);
		}
	};
	const totalSteps = 5;
	const stepIndex = (0, import_react.useMemo)(() => {
		switch (step) {
			case "gate": return 1;
			case "dados": return 2;
			case "upload": return 3;
			case "aceite":
			case "enviando": return 4;
			case "ok": return 5;
			default: return 1;
		}
	}, [step]);
	const dadosValidos = (0, import_react.useMemo)(() => {
		return form.nome.trim().length >= 2 && form.telefone.trim().length >= 8 && form.equipamento.trim().length >= 2 && form.defeito.trim().length >= 10;
	}, [form]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: topRef,
		className: "w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10",
		children: [
			resumed && step !== "gate" && step !== "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "mb-4 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4 text-primary mt-0.5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-foreground",
							children: "Retomamos seu progresso"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: "Continue de onde parou ou recomece do zero."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: restart,
						children: "Recomeçar"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden border-border/60 shadow-xl shadow-primary/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "p-5 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {
							step: "quiz",
							className: "mb-5"
						}),
						step === "gate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
							step: stepIndex,
							total: totalSteps,
							eyebrow: "Diagnóstico Premium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), " Análise em laboratório"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-2xl sm:text-3xl font-bold leading-tight text-foreground",
										children: "Diagnóstico Transparente: Foco na Solução."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm sm:text-base text-muted-foreground leading-relaxed",
										children: [
											"Identificamos que o sintoma do seu equipamento requer",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: "análise profunda em laboratório"
											}),
											". Não trabalhamos com especulações rápidas ou achismos que não resolvem o problema.",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: "Nosso compromisso é entregar o equipamento funcionando."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-primary/30 bg-primary/5 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4 w-4" }), " Modalidade exclusiva"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-foreground",
												children: "Coleta e Entrega"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Orçamento pré-aprovado"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-semibold text-foreground",
													children: "R$ 300 a R$ 500"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground mt-0.5",
													children: "Só cobramos o reparo se houver solução."
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 text-sm leading-relaxed",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-foreground mb-1",
											children: "💬 Orçamento por WhatsApp é 100% grátis"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted-foreground",
											children: [
												"A ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "visita técnica presencial"
												}),
												" ",
												"tem taxa fixa de ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "R$ 99,99"
												}),
												" (até 30 min). Esse valor é",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: "100% abatido"
												}),
												" do orçamento final se você aprovar o serviço — ou seja, fechando conosco a visita sai de graça."
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-3 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "lg",
											className: "w-full h-14 text-base font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20",
											onClick: () => setStep("dados"),
											children: ["Entendi, quero uma solução definitiva", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-5 w-5" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "lg",
											className: "w-full h-12 text-muted-foreground hover:text-foreground",
											onClick: handleAbandono,
											children: "Não tenho interesse no momento"
										})]
									})
								]
							})
						}),
						step === "abandono" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
							step: 1,
							total: totalSteps,
							eyebrow: "Até breve",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5 text-center sm:text-left",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mx-auto sm:mx-0 inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-6 w-6 text-muted-foreground" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-2xl sm:text-3xl font-bold text-foreground",
										children: "Agradecemos o seu tempo."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm sm:text-base text-muted-foreground leading-relaxed",
										children: [
											"Nosso foco é oferecer um serviço técnico",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: "definitivo, transparente e de altíssima qualidade"
											}),
											". Entendemos que este pode não ser o seu momento. Sempre que pensar",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "\"preciso de uma solução\"" }),
											" altamente qualificado para resolver problemas sem dor de cabeça, acesse:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "https://www.mestredosservicos.com.br",
												className: "text-primary font-semibold underline-offset-4 hover:underline",
												children: "www.mestredosservicos.com.br"
											}),
											". Estaremos de portas abertas."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										className: "w-full sm:w-auto",
										onClick: () => setStep("gate"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Voltar"]
									})
								]
							})
						}),
						step === "dados" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
							step: stepIndex,
							total: totalSteps,
							eyebrow: "Seus dados",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Etapa rápida (1 min)"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl sm:text-2xl font-bold text-foreground",
										children: "Conte sobre você e o equipamento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Com esses dados o técnico já chega na próxima etapa com o contexto certo para você gravar o vídeo correto."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid sm:grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "dados-nome",
												children: "Nome completo"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "dados-nome",
												autoComplete: "name",
												value: form.nome,
												onChange: (e) => setForm((f) => ({
													...f,
													nome: e.target.value
												})),
												placeholder: "Como podemos te chamar"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "dados-telefone",
												children: "WhatsApp"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "dados-telefone",
												type: "tel",
												inputMode: "tel",
												autoComplete: "tel",
												value: form.telefone,
												onChange: (e) => setForm((f) => ({
													...f,
													telefone: e.target.value
												})),
												placeholder: "(41) 9 9999-9999"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "dados-equip",
											children: "Equipamento"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "dados-equip",
											value: form.equipamento,
											onChange: (e) => setForm((f) => ({
												...f,
												equipamento: e.target.value
											})),
											placeholder: "Ex.: TV Samsung 55'' QN90A"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "dados-defeito",
											children: "Descrição do defeito (apenas texto)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											id: "dados-defeito",
											rows: 4,
											value: form.defeito,
											onChange: (e) => setForm((f) => ({
												...f,
												defeito: e.target.value
											})),
											placeholder: "Descreva quando começou, o que acontece e se já tentou algo."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-3 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "lg",
											onClick: () => setStep("gate"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Voltar"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "lg",
											className: "flex-1 h-14 text-base font-semibold",
											onClick: () => setStep("upload"),
											disabled: !dadosValidos,
											"aria-disabled": !dadosValidos,
											children: ["Continuar para o vídeo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-5 w-5" })]
										})]
									})
								]
							})
						}),
						step === "upload" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
							step: stepIndex,
							total: totalSteps,
							eyebrow: "Envio de mídia",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }), " Vídeo obrigatório"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl sm:text-2xl font-bold text-foreground",
										children: "Como gravar o vídeo de diagnóstico"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border-2 border-destructive/40 bg-destructive/5 p-4 sm:p-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-destructive flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2 text-sm leading-relaxed",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-bold text-destructive uppercase tracking-wide",
													children: "⚠️ Atenção"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-foreground",
													children: [
														"Faça um vídeo nítido mostrando o aparelho por completo, o dano e a",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "etiqueta traseira" }),
														". Não envie vídeos com barulho de fundo.",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-destructive",
															children: "ÁUDIOS SERÃO IGNORADOS E O ATENDIMENTO CANCELADO."
														}),
														" ",
														"Relate o problema apenas por escrito na próxima etapa."
													]
												})]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2 text-sm text-muted-foreground",
										children: [
											"Boa iluminação — evite contraluz",
											"Foco no defeito (tela, conector, marca de queda)",
											"Plano fechado na etiqueta com modelo e número de série",
											"Vídeo de até 60 segundos é suficiente"
										].map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-primary flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tip })]
										}, tip))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-xl border border-dashed border-border bg-muted/30 p-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "triagem-media",
												className: "flex flex-col items-center justify-center gap-2 cursor-pointer text-center py-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
														className: "h-6 w-6 text-primary",
														"aria-hidden": "true"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-semibold text-foreground",
														children: uploading ? "Enviando..." : "Anexar vídeo ou foto (opcional)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs text-muted-foreground",
														children: [
															"MP4, MOV, WebM ou JPG/PNG/HEIC — até 50 MB, máximo ",
															MAX_MEDIA,
															" arquivos"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "triagem-media",
														ref: fileRef,
														type: "file",
														accept: "video/*,image/*",
														multiple: true,
														className: "sr-only",
														disabled: uploading || media.length >= MAX_MEDIA,
														onChange: (e) => handleFiles(e.target.files)
													})
												]
											})
										}), media.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2",
											"aria-label": "Mídias anexadas",
											children: media.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-center gap-3 rounded-lg border border-border bg-background p-2.5",
												children: [
													m.type.startsWith("video") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, {
														className: "h-4 w-4 text-primary",
														"aria-hidden": "true"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "h-4 w-4 text-emerald-600",
														"aria-hidden": "true"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex-1 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "truncate text-sm font-medium text-foreground",
															children: m.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-xs text-muted-foreground",
															children: [(m.size / 1024 / 1024).toFixed(2), " MB"]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														size: "icon",
														variant: "ghost",
														"aria-label": `Remover ${m.name}`,
														onClick: () => removeMedia(m.url),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
													})
												]
											}, m.url))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-3 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "lg",
											className: "sm:w-auto",
											onClick: () => setStep("dados"),
											disabled: uploading,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Voltar"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "lg",
											className: "flex-1 h-14 text-base font-semibold",
											onClick: () => setStep("aceite"),
											disabled: uploading,
											children: [media.length > 0 ? "Continuar" : "Já vou gravar — continuar", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-5 w-5" })]
										})]
									})
								]
							})
						}),
						(step === "aceite" || step === "enviando") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
							step: stepIndex,
							total: totalSteps,
							eyebrow: "Confirmação final",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl sm:text-2xl font-bold text-foreground",
										children: "Revise e confirme os termos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 bg-muted/30 p-4 space-y-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs uppercase tracking-wide text-muted-foreground",
												children: "Resumo da solicitação"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setStep("dados"),
												className: "text-xs font-semibold text-primary underline-offset-4 hover:underline rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
												"aria-label": "Editar dados da solicitação",
												children: "Editar dados"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
											className: "grid sm:grid-cols-2 gap-x-4 gap-y-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-xs text-muted-foreground",
													children: "Nome"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "font-medium text-foreground",
													children: form.nome || "—"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-xs text-muted-foreground",
													children: "WhatsApp"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "font-medium text-foreground",
													children: form.telefone || "—"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
														className: "text-xs text-muted-foreground",
														children: "Equipamento"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
														className: "font-medium text-foreground",
														children: form.equipamento || "—"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
														className: "text-xs text-muted-foreground",
														children: "Defeito"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
														className: "text-foreground whitespace-pre-line",
														children: form.defeito || "—"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
														className: "text-xs text-muted-foreground",
														children: "Mídias anexadas"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
														className: "text-foreground",
														children: media.length === 0 ? "Nenhuma (enviarei pelo WhatsApp)" : `${media.length} arquivo(s)`
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3 rounded-xl bg-muted/40 border border-border/60 p-4",
										children: [
											{
												id: "c1",
												checked: accept1,
												set: setAccept1,
												text: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"Estou ciente de que o ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "atendimento presencial sem compromisso" }),
													" ",
													"possui uma taxa de ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 90 (bancada)" }),
													" ou",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99 (visita técnica com laudo em até 30 min)" }),
													"."
												] })
											},
											{
												id: "c2",
												checked: accept2,
												set: setAccept2,
												text: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"Compreendo e aceito os ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "prazos técnicos" }),
													" estipulados para a solução definitiva: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1 a 3 dias úteis" }),
													" para celulares e",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "15 a 60 dias úteis" }),
													" para TVs, Som ou Placas."
												] })
											},
											{
												id: "c3",
												checked: accept3,
												set: setAccept3,
												text: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"Li e concordo com os",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: "/termos-orcamento",
														target: "_blank",
														rel: "noopener",
														className: "text-primary underline-offset-4 hover:underline font-medium",
														children: "Termos e Condições de Serviço e Garantia"
													}),
													"."
												] })
											},
											{
												id: "c4",
												checked: accept4,
												set: setAccept4,
												text: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"Entendi que o ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "orçamento por WhatsApp é gratuito" }),
													" e que a ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "visita técnica presencial custa R$ 99,99" }),
													", valor",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "100% abatido" }),
													" do serviço caso eu aprove a execução."
												] })
											}
										].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: c.id,
											className: "flex items-start gap-3 cursor-pointer group",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												id: c.id,
												checked: c.checked,
												onCheckedChange: (v) => c.set(Boolean(v)),
												className: "mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm leading-relaxed text-foreground/90 group-hover:text-foreground",
												children: c.text
											})]
										}, c.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppMessagePreview, {
										built: livePreview,
										mediaCount: media.length
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-3 pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "lg",
											onClick: () => setStep("upload"),
											disabled: submitting,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 h-4 w-4" }), " Voltar"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "lg",
											className: "flex-1 h-14 text-base font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20",
											onClick: handleSubmit,
											disabled: submitting || !allAccepted,
											"aria-busy": submitting,
											children: submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-5 w-5 animate-spin" }), " Registrando…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Confirmar e abrir WhatsApp", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-5 w-5" })] })
										})]
									})
								]
							})
						}),
						step === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
							step: 4,
							total: totalSteps,
							eyebrow: "Pronto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-5 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-8 w-8 text-emerald-600" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl sm:text-3xl font-bold text-foreground",
										children: "Triagem registrada com sucesso"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm sm:text-base text-muted-foreground",
										children: [
											"Estamos abrindo o WhatsApp com sua solicitação pré-preenchida. Se não abrir automaticamente,",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => {
													window.open(`https://wa.me/5541997452053`, "_blank", "noopener,noreferrer");
												},
												className: "text-primary font-semibold underline-offset-4 hover:underline rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
												children: "toque aqui"
											}),
											"."
										]
									})
								]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-center text-xs text-muted-foreground mt-4",
				children: [
					"Atendimento conforme CDC. Termos versão",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "text-[10px]",
						children: TERMS_VERSION
					}),
					"."
				]
			})
		]
	});
};
var TriagemPreview = () => {
	if (!isTriageEnabled({ previewRoute: true })) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/",
		replace: true
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Triagem Premium — Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "noindex,nofollow"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Fluxo de triagem premium com diagnóstico em laboratório, coleta e entrega, orçamento pré-aprovado de R$ 300 a R$ 500."
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		id: "main-content",
		className: "min-h-screen bg-gradient-to-b from-background via-background to-muted/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriagemFlow, {})
	})] });
};
var SplitComponent = TriagemPreview;
//#endregion
export { SplitComponent as component };
