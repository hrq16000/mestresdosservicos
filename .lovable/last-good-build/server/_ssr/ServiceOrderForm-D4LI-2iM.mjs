import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { D as trackReviewRequest } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ft as LoaderCircle, Hn as CircleCheck, P as ShieldCheck, Qn as Camera, S as Trash2, _ as Upload, b as Truck, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as MediaRequiredNotice } from "./MediaRequiredNotice-9rGkr82_.mjs";
import { t as uploadQuizMedia } from "./quizUpload-YrdR95Wr.mjs";
import { t as CtaQrCode } from "./CtaQrCode-BFFfSVIq.mjs";
import { a as buildReviewWhatsAppText, i as buildReviewUrl } from "./reviewLink-BIPCL-1g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ServiceOrderForm-D4LI-2iM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TERMS_VERSION = "os-2026-07-18";
var genProtocol = () => {
	const d = /* @__PURE__ */ new Date();
	return `OS-${`${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
};
var detectDevice = () => {
	if (typeof navigator === "undefined") return "unknown";
	const ua = navigator.userAgent;
	if (/mobile/i.test(ua)) return "mobile";
	if (/tablet|ipad/i.test(ua)) return "tablet";
	return "desktop";
};
var fetchIp = async () => {
	try {
		return (await (await fetch("https://api.ipify.org?format=json", { cache: "no-store" })).json())?.ip ?? null;
	} catch {
		return null;
	}
};
var fetchGeo = () => new Promise((resolve) => {
	if (typeof navigator === "undefined" || !navigator.geolocation) return resolve(null);
	const timeout = setTimeout(() => resolve(null), 4e3);
	navigator.geolocation.getCurrentPosition((pos) => {
		clearTimeout(timeout);
		resolve(pos);
	}, () => {
		clearTimeout(timeout);
		resolve(null);
	}, {
		enableHighAccuracy: false,
		timeout: 3500,
		maximumAge: 6e4
	});
});
var submitServiceOrder = async (payload) => {
	if (!payload.acceptedTerms || !payload.acceptedNoRefund) throw new Error("Aceite obrigatório dos termos e da política pós-24h.");
	const [ip, geoPos] = await Promise.all([fetchIp(), fetchGeo()]);
	const protocol = genProtocol();
	const row = {
		protocol,
		name: payload.name.trim().slice(0, 120),
		whatsapp: payload.whatsapp.replace(/\D/g, "").slice(0, 20),
		address: payload.address?.trim().slice(0, 500) ?? null,
		description: payload.description?.trim().slice(0, 2e3) ?? null,
		media_refs: payload.mediaRefs ?? [],
		ip_address: ip,
		geo: geoPos ? {
			lat: geoPos.coords.latitude,
			lng: geoPos.coords.longitude,
			accuracy: geoPos.coords.accuracy
		} : null,
		user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 500) : null,
		device: detectDevice(),
		viewport: typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : null,
		route: typeof window !== "undefined" ? window.location.pathname : null,
		terms_version: TERMS_VERSION,
		accepted_terms: payload.acceptedTerms,
		accepted_no_refund: payload.acceptedNoRefund
	};
	const { error } = await supabase.from("service_orders").insert([row]);
	if (error) throw error;
	return { protocol };
};
var PHONE = "5541997452053";
var ALLOWED_TYPES = [
	"image/jpeg",
	"image/png",
	"image/webp",
	"image/heic",
	"image/heif",
	"video/mp4",
	"video/quicktime",
	"video/webm"
];
var MAX_IMG_BYTES = 10485760;
var MAX_VID_BYTES = 52428800;
var humanSize = (b) => `${(b / 1024 / 1024).toFixed(1)} MB`;
var validateFile = (file) => {
	if (!ALLOWED_TYPES.includes(file.type)) return `Formato "${file.type || "desconhecido"}" não suportado. Aceitos: JPG, PNG, WebP, HEIC, MP4, MOV, WebM.`;
	const isVideo = file.type.startsWith("video/");
	const limit = isVideo ? MAX_VID_BYTES : MAX_IMG_BYTES;
	if (file.size > limit) return `${file.name} tem ${humanSize(file.size)} — acima do limite de ${humanSize(limit)} para ${isVideo ? "vídeos" : "imagens"}.`;
	if (file.size < 5120) return `${file.name} parece corrompido (menos de 5 KB).`;
	return null;
};
/**
* Formulário de Ordem de Serviço formal.
* Cinco etapas: dados → foto obrigatória do equipamento → ciência de valores + logística
* → aceite/assinatura → confirmação.
* Grava em `service_orders` (IP, geo, device, rota, versão dos termos).
*/
var ServiceOrderForm = ({ onCompleted }) => {
	const [step, setStep] = (0, import_react.useState)(1);
	const [name, setName] = (0, import_react.useState)("");
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [media, setMedia] = (0, import_react.useState)([]);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [acceptedValues, setAcceptedValues] = (0, import_react.useState)(false);
	const [acceptedNoRefund, setAcceptedNoRefund] = (0, import_react.useState)(false);
	const [declaredValue, setDeclaredValue] = (0, import_react.useState)("");
	const [acceptedDepreciation, setAcceptedDepreciation] = (0, import_react.useState)(false);
	const [acceptedTerms, setAcceptedTerms] = (0, import_react.useState)(false);
	const [acceptedTelemetry, setAcceptedTelemetry] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [protocol, setProtocol] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const goNext = () => setStep((s) => Math.min(5, s + 1));
	const goBack = () => setStep((s) => Math.max(1, s - 1));
	const canStep1 = name.trim().length >= 3 && whatsapp.replace(/\D/g, "").length >= 10;
	const canStep2 = media.length >= 1 && description.trim().length >= 10;
	const declaredValueNumber = Number(declaredValue.replace(/[^\d,]/g, "").replace(",", "."));
	const hasDeclaredValue = declaredValue.trim().length > 0 && declaredValueNumber > 0;
	const canStep3 = acceptedValues && acceptedNoRefund && hasDeclaredValue && acceptedDepreciation;
	const canStep4 = acceptedTerms && acceptedTelemetry;
	const handleFiles = async (files) => {
		if (!files || files.length === 0) return;
		setUploading(true);
		try {
			for (const file of Array.from(files).slice(0, 6)) {
				const err = validateFile(file);
				if (err) {
					toast.error(err);
					continue;
				}
				let uploaded;
				try {
					uploaded = await uploadQuizMedia(file);
				} catch (e) {
					toast.error(e.message || `Falha ao enviar ${file.name}`);
					continue;
				}
				const previewUrl = file.type.startsWith("image/") ? URL.createObjectURL(file) : void 0;
				setMedia((prev) => [...prev, {
					url: uploaded.url,
					path: uploaded.path ?? uploaded.url,
					name: file.name,
					type: file.type,
					size: file.size,
					previewUrl
				}]);
				toast.success(`${file.name} enviado (${humanSize(file.size)})`);
			}
		} finally {
			setUploading(false);
			if (fileInputRef.current) fileInputRef.current.value = "";
		}
	};
	const removeMedia = (path) => setMedia((prev) => {
		const item = prev.find((m) => m.path === path);
		if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl);
		return prev.filter((m) => m.path !== path);
	});
	const submit = async () => {
		setSubmitting(true);
		try {
			const valueLine = hasDeclaredValue ? `\n\n[Valor declarado do equipamento: R$ ${declaredValueNumber.toFixed(2)} — cliente ciente de que, em sinistro, dano ou venda no estado, o valor apurado pode ser inferior a 1/3 do declarado.]` : "";
			const { protocol } = await submitServiceOrder({
				name,
				whatsapp,
				address,
				description: `${description}${valueLine}`,
				mediaRefs: media,
				acceptedTerms: acceptedTerms && acceptedValues,
				acceptedNoRefund
			});
			setProtocol(protocol);
			setStep(5);
			onCompleted?.(protocol);
		} catch (e) {
			console.error(e);
			toast.error("Não foi possível registrar a Ordem de Serviço. Tente novamente.");
		} finally {
			setSubmitting(false);
		}
	};
	const waLink = protocol ? `https://wa.me/${PHONE}?text=${encodeURIComponent(`Olá! Confirmo a Ordem de Serviço *${protocol}*. Cliente: ${name}. Segue descrição e mídias em anexo.`)}` : `https://wa.me/${PHONE}`;
	const reviewUrl = buildReviewUrl({
		protocol: protocol || void 0,
		nome: name,
		source: "os_confirmacao"
	});
	const reviewWaLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(buildReviewWhatsAppText({
		protocol: protocol || void 0,
		nome: name,
		source: "os_confirmacao"
	}))}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Etapa ",
					step,
					" de 5"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1.5 flex-1 mx-3 rounded-full bg-muted overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-primary transition-all",
						style: { width: `${step / 5 * 100}%` }
					})
				})]
			}),
			step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Seus dados"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "os-name",
						children: "Nome completo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "os-name",
						value: name,
						onChange: (e) => setName(e.target.value),
						maxLength: 120,
						placeholder: "Como devemos te chamar"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "os-wpp",
						children: "WhatsApp (com DDD)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "os-wpp",
						value: whatsapp,
						onChange: (e) => setWhatsapp(e.target.value),
						maxLength: 20,
						placeholder: "(41) 99999-9999",
						inputMode: "tel"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "os-addr",
						children: "Endereço para coleta (opcional se for atendimento presencial)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "os-addr",
						value: address,
						onChange: (e) => setAddress(e.target.value),
						maxLength: 200,
						placeholder: "Rua, número, bairro, cidade"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: !canStep1,
							onClick: goNext,
							children: "Continuar"
						})
					})
				]
			}),
			step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Foto do equipamento + descrição"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaRequiredNotice, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "os-desc",
							children: "Descreva o problema"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "os-desc",
							value: description,
							onChange: (e) => setDescription(e.target.value),
							maxLength: 2e3,
							rows: 4,
							placeholder: "O que está acontecendo? Marca, modelo, quando começou…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground mt-1",
							children: "Mínimo 10 caracteres."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-dashed border-primary/40 bg-primary/5 p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4 mt-0.5 text-primary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "leading-snug",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Anexe pelo menos 1 foto do equipamento" }), " (obrigatório). A imagem serve como termo de responsabilidade — registra o estado do bem no momento da abertura da OS."]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "image/*,video/*",
								multiple: true,
								className: "hidden",
								onChange: (e) => handleFiles(e.target.files)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								disabled: uploading,
								onClick: () => fileInputRef.current?.click(),
								children: [uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4 mr-2" }), media.length === 0 ? "Anexar foto/vídeo" : "Anexar mais"]
							}),
							media.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid grid-cols-3 gap-2",
								children: media.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "relative aspect-square rounded-md overflow-hidden border border-border bg-muted group",
									children: [
										m.previewUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: m.previewUrl,
											alt: m.name,
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full h-full flex flex-col items-center justify-center p-1 text-[10px] text-center text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-5 w-5 mb-1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate w-full",
												children: m.name
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] px-1 py-0.5 truncate",
											children: humanSize(m.size)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => removeMedia(m.path),
											className: "absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-90 hover:opacity-100",
											"aria-label": `Remover ${m.name}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
										})
									]
								}, m.path))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-muted-foreground",
								children: "Aceitos: JPG, PNG, WebP, HEIC, MP4, MOV, WebM. Máx. 10 MB por imagem, 50 MB por vídeo. Até 6 arquivos."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: goBack,
							children: "Voltar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: !canStep2,
							onClick: goNext,
							children: "Continuar"
						})]
					})
				]
			}),
			step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Ciência de valores e logística"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-900 dark:text-amber-100 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
									" cobre ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "apenas" }),
									" coleta OU diagnóstico OU entrega, isoladamente — ou visita técnica presencial até 30 min. Válido para cancelamento em até ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "24 horas após a coleta" }),
									"."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Após 24h da coleta, o valor mínimo é ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 299,99" }),
									" — diagnóstico + coleta + tentativa de reparo compatível + entrega inclusos. Peças ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "não" }),
									" inclusas."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Conversar e pedir orçamento pelo ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "WhatsApp é 100% gratuito" }),
									" — nenhum valor é cobrado só para tirar dúvidas."
								] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm text-foreground space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4 w-4 mt-0.5 text-primary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Logística nacional:" }),
								" não temos unidade única. Trabalhamos com uma ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "rede de mais de 5 mil prestadores parceiros" }),
								" em todo o Brasil."
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4 w-4 mt-0.5 text-primary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Dependendo do defeito e da disponibilidade técnica, o equipamento pode ser ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "enviado para outra cidade ou estado" }),
								" do parceiro responsável pelo diagnóstico e reparo. O rastreio é informado por WhatsApp."
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-lg border border-border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "os-values",
								checked: acceptedValues,
								onCheckedChange: (v) => setAcceptedValues(v === true)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "os-values",
								className: "text-sm leading-snug",
								children: "Li e concordo com a tabela de valores e com a política de logística nacional descritas acima."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-lg border border-border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "os-nr",
								checked: acceptedNoRefund,
								onCheckedChange: (v) => setAcceptedNoRefund(v === true)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "os-nr",
								className: "text-sm leading-snug",
								children: [
									"Estou ciente de que, ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "a partir de 24h após a coleta" }),
									", o valor mínimo cobrado passa a ser ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 299,99" }),
									", mesmo em caso de desistência posterior — isso remunera o diagnóstico, a coleta e a tentativa de reparo já executados."
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-border p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-semibold text-sm text-foreground",
								children: "Declaração de valor do equipamento"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Para eletrônicos, informática, som, placas e componentes eletrônicos, informe quanto você considera que o equipamento vale hoje. Serve como referência para transporte, seguro e eventual sinistro."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "os-valor",
								children: "Valor declarado (R$)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "os-valor",
								value: declaredValue,
								onChange: (e) => setDeclaredValue(e.target.value),
								inputMode: "decimal",
								maxLength: 12,
								placeholder: "Ex.: 3500,00"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									id: "os-depr",
									checked: acceptedDepreciation,
									onCheckedChange: (v) => setAcceptedDepreciation(v === true)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									htmlFor: "os-depr",
									className: "text-sm leading-snug text-amber-900 dark:text-amber-100",
									children: [
										"Entendo, aceito e concordo, estando ciente de que em caso de eventual ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "sinistro, dano ou venda do equipamento no estado" }),
										", o valor pago pela seguradora ou apurado em avaliação técnica",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "poderá ser inferior a 1/3 do valor declarado" }),
										", conforme idade, desgaste e cotação de mercado do bem usado."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: [
									"Regras completas na",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-pecas-do-cliente",
										target: "_blank",
										rel: "noopener",
										className: "underline text-primary",
										children: "política de peças e valoração"
									}),
									" ",
									"e nos",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-eletronicos-e-informatica",
										target: "_blank",
										rel: "noopener",
										className: "underline text-primary",
										children: "termos para eletrônicos e informática"
									}),
									"."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: goBack,
							children: "Voltar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: !canStep3,
							onClick: goNext,
							children: "Continuar"
						})]
					})
				]
			}),
			step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Assinatura da Ordem de Serviço"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Ao confirmar, você declara aceite formal dos",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/termos-orcamento-pre-aprovado",
								target: "_blank",
								rel: "noopener",
								className: "underline text-primary",
								children: "Termos, Condições, Valores e Prazos"
							}),
							" ",
							"e autoriza, com base no seu consentimento (LGPD, art. 7º, I), o registro dos dados abaixo, usados",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " exclusivamente" }),
							" para: (i) comprovar o local de coleta declarado, (ii) prevenir fraude e uso indevido, (iii) rastrear e auditar esta Ordem de Serviço."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Dados coletados" }), " (você pode revogar o consentimento a qualquer momento pelo WhatsApp):"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "• Endereço IP público (comprovação do local de coleta e prevenção a fraude)" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["• Geolocalização aproximada — ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "somente se autorizada pelo navegador" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "• Dispositivo, viewport e navegador (user-agent) — auditoria da OS" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "• Rota atual do site e versão dos termos aceitos" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "• Data/hora do aceite" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-lg border border-border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "os-terms",
								checked: acceptedTerms,
								onCheckedChange: (v) => setAcceptedTerms(v === true)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "os-terms",
								className: "text-sm leading-snug",
								children: [
									"Li e aceito os ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Termos, Condições, Valores e Prazos" }),
									" e assino esta Ordem de Serviço."
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-lg border border-border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "os-tel",
								checked: acceptedTelemetry,
								onCheckedChange: (v) => setAcceptedTelemetry(v === true)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "os-tel",
								className: "text-sm leading-snug",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Consinto" }), " com a coleta e o registro dos dados listados acima para as finalidades descritas (comprovação de local, prevenção a fraude e rastreabilidade da OS)."]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: goBack,
							disabled: submitting,
							children: "Voltar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "hero",
							disabled: !canStep4 || submitting,
							onClick: submit,
							children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 mr-2" }), "Confirmar Ordem de Serviço"]
						})]
					})
				]
			}),
			step === 5 && protocol && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 text-center py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-12 w-12 text-primary mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Sua Ordem de Serviço foi registrada"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-bold text-primary tracking-wide",
						children: protocol
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground max-w-md mx-auto",
						children: "Envie agora as fotos e vídeos pelo WhatsApp mencionando o número da OS. Sem as mídias o atendimento não pode ser iniciado."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "whatsapp",
						size: "lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: waLink,
							target: "_blank",
							rel: "noopener",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Continuar no WhatsApp"]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-md rounded-lg border border-border bg-muted/40 p-4 text-left space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-foreground",
								children: "Depois do atendimento: avaliação em estrelas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Ao finalizar o serviço, enviamos este link pelo WhatsApp para você dar a nota e decidir se autoriza a publicação do depoimento no site. Ele já vem com o protocolo ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: protocol }),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "min-h-11 flex-1",
									onClick: () => trackReviewRequest({
										label: protocol,
										surface: "os_confirmacao"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: reviewWaLink,
										target: "_blank",
										rel: "noopener",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mr-2" }), " Enviar link de avaliação"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CtaQrCode, {
									value: reviewUrl,
									kind: "avaliacao",
									label: "QR code da avaliação",
									surface: "os_confirmacao"
								})]
							})
						]
					})
				]
			})
		]
	});
};
//#endregion
export { ServiceOrderForm as t };
