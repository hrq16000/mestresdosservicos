import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as getUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { A as trackWhatsApp, S as trackQuizOpen, T as trackQuizSubmit, _ as trackPdfDownload, d as trackMediaUpload } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Ft as LoaderCircle, Hn as CircleCheck, Ln as ClipboardCheck, Mn as Cpu, P as ShieldCheck, Qn as Camera, Wn as CircleAlert, _n as FileDown, ar as Building2, bt as MonitorCog, n as X, pt as PackageCheck, sn as Gamepad2, sr as Briefcase, vr as ArrowRight, x as TriangleAlert, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-s-1huv4W.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Textarea } from "./textarea-C03-A3RU.mjs";
import { t as Checkbox } from "./checkbox-B00mezr5.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as uploadQuizMedia } from "./quizUpload-DCJXJn0o.mjs";
import { n as locationLine } from "./whatsappTemplates-DNM8ex5g.mjs";
import { t as EnterpriseHero } from "./EnterpriseHero-BhoqsD5R.mjs";
import { t as BusinessScopeIndicators } from "./BusinessScopeIndicators-_xGdVA88.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/montagem-de-pc-D12vbuBI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Checklist final de entrega para PC Gamer / Desktops montados.
* O jsPDF (~415 KB) é carregado sob demanda, só quando o usuário baixa o PDF.
*/
var _JsPDFCtor$1 = null;
var loadJsPDF$1 = async () => {
	if (!_JsPDFCtor$1) _JsPDFCtor$1 = (await import("../_libs/jspdf.mjs").then((n) => n.t)).jsPDF;
	return _JsPDFCtor$1;
};
var AZUL$1 = [
	15,
	52,
	96
];
var CINZA$1 = [
	90,
	96,
	110
];
var PC_CHECKLIST_ITENS = [
	{
		t: "BIOS/UEFI",
		d: "Boot configurado, perfil XMP/EXPO ativo, data/hora e curvas de ventoinha ajustadas."
	},
	{
		t: "Drivers oficiais",
		d: "Chipset, rede, áudio e vídeo instalados a partir do site do fabricante."
	},
	{
		t: "Teste de memória",
		d: "MemTest executado até a conclusão dos ciclos, sem erros registrados."
	},
	{
		t: "Teste de temperatura",
		d: "Temperatura de CPU e GPU sob carga comparada ao limite do fabricante."
	},
	{
		t: "Teste de estabilidade",
		d: "Stress test prolongado, sem travamento, reinício ou desligamento."
	},
	{
		t: "Armazenamento",
		d: "SSD/HDD reconhecidos, saúde S.M.A.R.T. verificada e partições corretas."
	},
	{
		t: "Cabeamento e fluxo de ar",
		d: "Cabos organizados, ventoinhas no sentido correto, sem contato com dissipadores."
	},
	{
		t: "Conferência final",
		d: "Portas USB, áudio, rede e inicialização limpa validados na frente do cliente ou em vídeo."
	}
];
var generatePcChecklistPdf = async (input = {}) => {
	const doc = new (await (loadJsPDF$1()))({
		unit: "mm",
		format: "a4"
	});
	const W = doc.internal.pageSize.getWidth();
	let y = 18;
	doc.setFillColor(...AZUL$1);
	doc.rect(0, 0, W, 26, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(15);
	doc.text("Checklist final de entrega — PC Gamer / Desktop", 14, 12);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text("Mestre dos Serviços • Curitiba e Região Metropolitana • WhatsApp", 14, 19);
	y = 36;
	doc.setTextColor(...CINZA$1);
	doc.setFontSize(9);
	[
		`Cliente: ${input.cliente || "____________________"}`,
		`Cidade: ${input.cidade || "____________________"}`,
		`Uso pretendido: ${input.uso || "____________________"}`,
		`Peças fornecidas pelo cliente: ${input.pecasCliente ? "Sim" : "Não / não informado"}`,
		`Data: ____/____/______`
	].forEach((m) => {
		doc.text(m, 14, y);
		y += 5.5;
	});
	y += 4;
	doc.setDrawColor(220, 224, 230);
	doc.line(14, y, W - 14, y);
	y += 8;
	doc.setTextColor(...AZUL$1);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text("Itens validados antes da entrega", 14, y);
	y += 8;
	PC_CHECKLIST_ITENS.forEach((item, i) => {
		doc.setDrawColor(...AZUL$1);
		doc.rect(14, y - 3.5, 4, 4);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(10);
		doc.setTextColor(20, 24, 32);
		doc.text(`${i + 1}. ${item.t}`, 21, y);
		y += 5;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(9);
		doc.setTextColor(...CINZA$1);
		doc.splitTextToSize(item.d, W - 40).forEach((line) => {
			doc.text(line, 21, y);
			y += 4.5;
		});
		y += 3.5;
	});
	y += 2;
	doc.setDrawColor(220, 224, 230);
	doc.line(14, y, W - 14, y);
	y += 7;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(10);
	doc.setTextColor(...AZUL$1);
	doc.text("Observações importantes", 14, y);
	y += 6;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.setTextColor(...CINZA$1);
	[
		"Não há promessa de FPS, pontuação de benchmark ou desempenho em software específico.",
		"Overclock manual não é executado e não é coberto pela garantia de montagem.",
		"Peça fornecida pelo cliente tem garantia do fornecedor de origem; emitimos laudo técnico para apoiar a troca.",
		"Garantia de mão de obra de montagem e configuração conforme os Termos e Condições publicados no site.",
		"O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento."
	].forEach((o) => {
		doc.splitTextToSize(`• ${o}`, W - 28).forEach((line) => {
			doc.text(line, 14, y);
			y += 4.2;
		});
	});
	y += 8;
	doc.setDrawColor(150, 156, 168);
	doc.line(14, y, 90, y);
	doc.line(W - 90, y, W - 14, y);
	y += 4.5;
	doc.setFontSize(8);
	doc.text("Assinatura do técnico", 14, y);
	doc.text("Assinatura do cliente", W - 90, y);
	doc.save("checklist-entrega-pc-mestre-dos-servicos.pdf");
};
/**
* Pré-Ordem de Serviço de montagem de PC gerada a partir do mini-wizard.
* Serve como comprovante de abertura do atendimento — o cliente baixa no site
* e anexa no WhatsApp junto com as fotos/vídeos obrigatórios.
* jsPDF (~415 KB) é carregado sob demanda.
*/
var _JsPDFCtor = null;
var loadJsPDF = async () => {
	if (!_JsPDFCtor) _JsPDFCtor = (await import("../_libs/jspdf.mjs").then((n) => n.t)).jsPDF;
	return _JsPDFCtor;
};
var AZUL = [
	15,
	52,
	96
];
var CINZA = [
	90,
	96,
	110
];
/** Protocolo local, legível e curto — MP-AAMMDD-XXXX. */
var buildPcProtocol = () => {
	const d = /* @__PURE__ */ new Date();
	const p = (n) => String(n).padStart(2, "0");
	const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `MP-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${rand}`;
};
var generatePcOrderPdf = async (input) => {
	const doc = new (await (loadJsPDF()))({
		unit: "mm",
		format: "a4"
	});
	const W = doc.internal.pageSize.getWidth();
	doc.setFillColor(...AZUL);
	doc.rect(0, 0, W, 26, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(15);
	doc.text("Pré-Ordem de Serviço — Montagem de computador", 14, 12);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text("Mestre dos Serviços • Curitiba e Região Metropolitana • WhatsApp", 14, 19);
	let y = 36;
	doc.setTextColor(...AZUL);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text(`Protocolo: ${input.protocolo}`, 14, y);
	y += 7;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.setTextColor(...CINZA);
	doc.text(`Aberta em: ${(/* @__PURE__ */ new Date()).toLocaleString("pt-BR")}`, 14, y);
	y += 9;
	doc.setDrawColor(220, 224, 230);
	doc.line(14, y, W - 14, y);
	y += 8;
	doc.setTextColor(...AZUL);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text("Dados informados no orçamento", 14, y);
	y += 8;
	const linhas = [
		["Serviço", "Montagem de computador / PC Gamer"],
		["Uso pretendido", input.uso || "não informado"],
		["Configuração / modelo", input.modelo || "a definir com o técnico"],
		["Origem das peças", input.pecas || "não informado"],
		["Lista de peças", input.listaPecas || "—"],
		["Cidade", input.cidade || "não informada"],
		["Bairro", input.bairro || "—"],
		["Aceite de termos", input.aceite ? "Aceito no site (termos, preços e política de peças)" : "Pendente"]
	];
	linhas.push(["Consentimento LGPD", input.lgpd ? "Autorizado no site (tratamento de dados e arquivos para atendimento)" : "Pendente"]);
	linhas.push(["Fotos/vídeos anexados", input.anexos && input.anexos.length ? `${input.anexos.length} arquivo(s) enviados — links abaixo` : "Nenhum arquivo enviado no site"]);
	linhas.forEach(([k, v]) => {
		doc.setFont("helvetica", "bold");
		doc.setFontSize(9.5);
		doc.setTextColor(20, 24, 32);
		doc.text(`${k}:`, 14, y);
		doc.setFont("helvetica", "normal");
		doc.setTextColor(...CINZA);
		const wrapped = doc.splitTextToSize(v, W - 70);
		wrapped.forEach((line, i) => {
			doc.text(line, 55, y + i * 4.6);
		});
		y += Math.max(6.5, wrapped.length * 4.6 + 2);
	});
	y += 2;
	doc.setDrawColor(220, 224, 230);
	doc.line(14, y, W - 14, y);
	y += 8;
	if (input.anexos && input.anexos.length) {
		doc.setFont("helvetica", "bold");
		doc.setFontSize(10);
		doc.setTextColor(...AZUL);
		doc.text("Anexos enviados (fotos/vídeos das peças)", 14, y);
		y += 6;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(7.5);
		doc.setTextColor(...CINZA);
		input.anexos.slice(0, 12).forEach((url, i) => {
			doc.splitTextToSize(`${i + 1}. ${url}`, W - 28).forEach((line) => {
				doc.text(line, 14, y);
				y += 3.8;
			});
		});
		y += 6;
		doc.setDrawColor(220, 224, 230);
		doc.line(14, y, W - 14, y);
		y += 8;
	}
	doc.setFont("helvetica", "bold");
	doc.setFontSize(10);
	doc.setTextColor(...AZUL);
	doc.text("Condições registradas", 14, y);
	y += 6;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.setTextColor(...CINZA);
	[
		"O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento.",
		"Diagnóstico de R$ 99,99 (até 30 minutos). Valor mínimo de serviço de R$ 300,00.",
		"Sem promessa de FPS, benchmark ou desempenho em software específico. Overclock não é executado.",
		"Peça fornecida pelo cliente: garantia do fornecedor. Mão de obra de montagem e configuração é nossa.",
		"Valor declarado do equipamento é referência de mensuração; em sinistro a apuração técnica pode ser inferior a 1/3.",
		"Esta pré-OS confirma a abertura do atendimento; a Ordem de Serviço definitiva é emitida após o diagnóstico.",
		"LGPD: dados e arquivos são usados apenas para orçamento, execução e garantia, armazenados em ambiente restrito e removidos mediante solicitação."
	].forEach((o) => {
		doc.splitTextToSize(`• ${o}`, W - 28).forEach((line) => {
			doc.text(line, 14, y);
			y += 4.2;
		});
	});
	y += 10;
	doc.setDrawColor(150, 156, 168);
	doc.line(14, y, 90, y);
	doc.line(W - 90, y, W - 14, y);
	y += 4.5;
	doc.setFontSize(8);
	doc.text("Assinatura do técnico", 14, y);
	doc.text("Assinatura do cliente", W - 90, y);
	doc.save(`pre-ordem-servico-${input.protocolo}.pdf`);
};
var PHONE = "5541997452053";
var USOS = [
	"Jogos (PC Gamer)",
	"Trabalho / escritório",
	"Edição de vídeo e imagem",
	"Projetos 3D / CAD / workstation",
	"Estudo e uso doméstico"
];
var PECAS_OPCOES = [
	{
		v: "cliente",
		l: "Eu forneço todas as peças"
	},
	{
		v: "parcial",
		l: "Tenho parte das peças"
	},
	{
		v: "orientacao",
		l: "Quero orientação para comprar"
	}
];
var TOTAL_STEPS = 6;
var DONE_STEP = TOTAL_STEPS;
/** Realce pulsante aplicado ao campo pendente quando o usuário tenta avançar. */
var invalidRing = "ring-2 ring-destructive ring-offset-2 ring-offset-background animate-pulse rounded-lg";
/**
* Mini-wizard de orçamento para montagem de PC / PC Gamer.
* Coleta uso, modelo/lista de peças, origem das peças, cidade/bairro e o aceite
* de termos, monta a mensagem já formatada e abre o WhatsApp preenchido.
*/
var PcBuildWizard = ({ triggerClassName, defaultCity, defaultNeighborhood }) => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [step, setStep] = (0, import_react.useState)(0);
	const [pdfLoading, setPdfLoading] = (0, import_react.useState)(false);
	const [showError, setShowError] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const cached = typeof window !== "undefined" ? getUserLocation() : null;
	const [uso, setUso] = (0, import_react.useState)("");
	const [modelo, setModelo] = (0, import_react.useState)("");
	const [pecas, setPecas] = (0, import_react.useState)("");
	const [listaPecas, setListaPecas] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)(defaultCity || cached?.city || "");
	const [neighborhood, setNeighborhood] = (0, import_react.useState)(defaultNeighborhood || cached?.neighborhood || "");
	const [aceite, setAceite] = (0, import_react.useState)(false);
	const [lgpd, setLgpd] = (0, import_react.useState)(false);
	const [anexos, setAnexos] = (0, import_react.useState)([]);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [uploadErro, setUploadErro] = (0, import_react.useState)("");
	const [protocolo, setProtocolo] = (0, import_react.useState)("");
	const [osLoading, setOsLoading] = (0, import_react.useState)(false);
	const pecasLabel = PECAS_OPCOES.find((p) => p.v === pecas)?.l || "";
	const message = (0, import_react.useMemo)(() => {
		const linhas = [
			"Olá! Quero um orçamento de *montagem de computador*.",
			"",
			...protocolo ? [`*Protocolo da pré-OS:* ${protocolo}`, ""] : [],
			`*Uso pretendido:* ${uso || "não informado"}`,
			`*Configuração / modelo desejado:* ${modelo || "a definir com o técnico"}`,
			`*Peças:* ${pecasLabel || "não informado"}`
		];
		if (listaPecas.trim()) linhas.push(`*Lista de peças:* ${listaPecas.trim()}`);
		const loc = locationLine(city, neighborhood || void 0);
		if (loc) linhas.push(loc);
		if (anexos.length) linhas.push("", `*Fotos/vídeos enviados (${anexos.length}):*`, ...anexos.map((u, i) => `${i + 1}. ${u}`));
		linhas.push("", "Li e aceito os Termos e Condições, a tabela de preços e a política de peças do cliente.", "Autorizo o tratamento dos meus dados e arquivos para orçamento, execução e garantia (LGPD).", "Vou enviar fotos e vídeos das peças/equipamento para iniciar o atendimento.");
		return linhas.join("\n");
	}, [
		uso,
		modelo,
		pecasLabel,
		listaPecas,
		city,
		neighborhood,
		protocolo,
		anexos
	]);
	const canAdvance = [
		!!uso,
		modelo.trim().length >= 3,
		!!pecas,
		anexos.length > 0,
		city.trim().length >= 2,
		aceite && lgpd
	][step] === true;
	const pendingMsg = [
		"Escolha uma opção de uso para continuar.",
		"Descreva a configuração desejada (mínimo 3 caracteres).",
		"Selecione quem fornece as peças.",
		"Envie pelo menos 1 foto ou vídeo — é obrigatório para iniciar o atendimento.",
		"Informe a cidade do atendimento.",
		"Marque o aceite dos termos e o consentimento LGPD."
	][step];
	const next = () => {
		if (!canAdvance) {
			setShowError(true);
			return;
		}
		setShowError(false);
		setStep((s) => s + 1);
	};
	const onFiles = async (files) => {
		if (!files?.length) return;
		setUploadErro("");
		setUploading(true);
		try {
			for (const file of Array.from(files).slice(0, 6)) {
				const { url } = await uploadQuizMedia(file);
				setAnexos((a) => a.includes(url) ? a : [...a, url]);
				trackMediaUpload({
					surface: "pc_build_wizard",
					service: "montagem-de-pc",
					label: file.type
				});
			}
			setShowError(false);
		} catch (e) {
			setUploadErro(e instanceof Error ? e.message : "Não foi possível enviar o arquivo. Tente novamente ou envie pelo WhatsApp.");
		} finally {
			setUploading(false);
			if (fileRef.current) fileRef.current.value = "";
		}
	};
	const enviar = () => {
		const proto = protocolo || buildPcProtocol();
		setProtocolo(proto);
		const texto = message.includes("Protocolo da pré-OS") ? message : message.replace("Olá! Quero um orçamento de *montagem de computador*.\n", `Olá! Quero um orçamento de *montagem de computador*.\n\n*Protocolo da pré-OS:* ${proto}\n`);
		trackQuizSubmit({
			surface: "pc_build_wizard",
			service: "montagem-de-pc",
			city,
			neighborhood
		});
		trackWhatsApp({
			surface: "pc_build_wizard",
			label: "Enviar orçamento de montagem",
			service: "montagem-de-pc",
			city,
			neighborhood
		});
		window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
		setStep(DONE_STEP);
	};
	const baixarOs = async () => {
		setOsLoading(true);
		try {
			trackPdfDownload({
				surface: "pc_build_wizard",
				label: "pre_os",
				service: "montagem-de-pc",
				city,
				neighborhood
			});
			await generatePcOrderPdf({
				protocolo: protocolo || buildPcProtocol(),
				uso,
				modelo,
				pecas: pecasLabel,
				listaPecas,
				cidade: city,
				bairro: neighborhood,
				aceite,
				lgpd,
				anexos
			});
		} finally {
			setOsLoading(false);
		}
	};
	const baixarPdf = async () => {
		setPdfLoading(true);
		try {
			trackPdfDownload({
				surface: "pc_build_wizard",
				label: "checklist",
				service: "montagem-de-pc",
				city
			});
			await generatePcChecklistPdf({
				cidade: city || void 0,
				uso: uso || void 0,
				pecasCliente: pecas === "cliente" || pecas === "parcial"
			});
		} finally {
			setPdfLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col sm:flex-row gap-3 justify-center w-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "lg",
			className: `w-full sm:w-auto min-h-11 ${triggerClassName ?? ""}`,
			onClick: () => {
				trackQuizOpen({
					surface: "pc_build_wizard",
					service: "montagem-de-pc"
				});
				setStep(0);
				setShowError(false);
				setOpen(true);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-5 w-5" }), "Montar meu orçamento em 1 minuto"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "lg",
			variant: "outline",
			className: "w-full sm:w-auto min-h-11",
			onClick: baixarPdf,
			disabled: pdfLoading,
			children: [pdfLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-5 w-5" }), "Baixar checklist de entrega (PDF)"]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "w-[calc(100vw-1.5rem)] max-w-lg max-h-[88vh] overflow-y-auto p-4 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-base sm:text-lg",
					children: step === DONE_STEP ? "Pré-Ordem de Serviço aberta" : `Orçamento de montagem — etapa ${step + 1} de ${TOTAL_STEPS}`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-sm",
					children: step === DONE_STEP ? "Baixe o PDF e anexe no WhatsApp junto com as fotos e vídeos." : "Responda em segundos e a mensagem chega no WhatsApp já preenchida."
				})] }),
				step < DONE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1.5 w-full rounded-full bg-muted overflow-hidden",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-primary transition-all",
						style: { width: `${(step + 1) / TOTAL_STEPS * 100}%` }
					})
				}),
				showError && step < DONE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-2.5 text-sm text-destructive",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pendingMsg })]
				}),
				step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `space-y-2 ${showError ? invalidRing : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Para que você vai usar o computador?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						children: USOS.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setUso(u),
							className: `text-left rounded-lg border px-3 py-2.5 text-sm transition-colors ${uso === u ? "border-primary bg-primary/10 font-medium" : "border-border hover:bg-muted"}`,
							children: u
						}, u))
					})]
				}),
				step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "pcw-modelo",
							children: "Modelo ou configuração desejada"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "pcw-modelo",
							value: modelo,
							maxLength: 140,
							onChange: (e) => {
								setModelo(e.target.value);
								if (e.target.value.trim().length >= 3) setShowError(false);
							},
							"aria-invalid": showError,
							className: showError ? invalidRing : "",
							placeholder: "Ex.: Ryzen 5 7600 + RTX 4060 + 32GB"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Não sabe ainda? Escreva o orçamento aproximado e o que pretende rodar."
						})
					]
				}),
				step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "As peças são fornecidas por você?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid gap-2 ${showError ? invalidRing : ""}`,
							children: PECAS_OPCOES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setPecas(p.v);
									setShowError(false);
								},
								className: `text-left rounded-lg border px-3 py-2.5 text-sm transition-colors ${pecas === p.v ? "border-primary bg-primary/10 font-medium" : "border-border hover:bg-muted"}`,
								children: p.l
							}, p.v))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: listaPecas,
							maxLength: 600,
							onChange: (e) => setListaPecas(e.target.value),
							placeholder: "Opcional: cole aqui a lista de peças que já tem.",
							rows: 3
						})
					]
				}),
				step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["Fotos e vídeos das peças / equipamento ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-destructive",
							children: "*"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Obrigatório para iniciar o atendimento. Envie fotos das peças, etiquetas/modelo e vídeo do defeito quando houver. Os arquivos entram na pré-OS e no PDF, evitando retrabalho."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileRef,
							type: "file",
							accept: "image/*,video/*",
							multiple: true,
							capture: "environment",
							className: "sr-only",
							onChange: (e) => onFiles(e.target.files)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							className: `w-full min-h-11 ${showError && !anexos.length ? invalidRing : ""}`,
							disabled: uploading,
							onClick: () => fileRef.current?.click(),
							children: [uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" }), uploading ? "Enviando..." : "Adicionar fotos / vídeos"]
						}),
						uploadErro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-destructive",
							role: "alert",
							children: uploadErro
						}),
						anexos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid grid-cols-3 gap-2",
							children: anexos.map((url, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "relative rounded-lg border border-border overflow-hidden bg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: url,
									alt: `Anexo ${i + 1} das peças enviadas`,
									loading: "lazy",
									width: 120,
									height: 90,
									className: "h-20 w-full object-cover",
									onError: (e) => {
										e.currentTarget.style.display = "none";
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Remover anexo ${i + 1}`,
									onClick: () => setAnexos((a) => a.filter((u) => u !== url)),
									className: "absolute top-1 right-1 rounded-full bg-background/90 p-1 border border-border",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								})]
							}, url))
						})
					]
				}),
				step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "pcw-city",
							children: "Cidade"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "pcw-city",
							value: city,
							maxLength: 60,
							onChange: (e) => {
								setCity(e.target.value);
								if (e.target.value.trim().length >= 2) setShowError(false);
							},
							"aria-invalid": showError,
							className: showError ? invalidRing : "",
							placeholder: "Curitiba"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "pcw-bairro",
							children: "Bairro (opcional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "pcw-bairro",
							value: neighborhood,
							maxLength: 60,
							onChange: (e) => setNeighborhood(e.target.value),
							placeholder: "Batel"
						})]
					})]
				}),
				step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg border border-border bg-muted/40 p-3 text-xs whitespace-pre-wrap max-h-40 overflow-y-auto",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: `flex items-start gap-2 text-sm p-1 ${showError && !aceite ? invalidRing : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: aceite,
								onCheckedChange: (v) => {
									setAceite(v === true);
									if (v === true && lgpd) setShowError(false);
								},
								className: "mt-0.5",
								"aria-label": "Aceitar termos e políticas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Li e aceito os",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "Termos, Condições, Valores e Prazos"
								}),
								", a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/tabela-de-precos",
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "tabela de preços"
								}),
								" ",
								"e a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-pecas-do-cliente",
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "política de peças do cliente"
								}),
								", além dos",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-eletronicos-e-informatica",
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "termos específicos para eletrônicos e informática"
								}),
								", incluindo a regra de valoração do equipamento em caso de seguro ou sinistro (valor pode ser inferior a 1/3 do declarado)."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: `flex items-start gap-2 text-sm p-1 ${showError && !lgpd ? invalidRing : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: lgpd,
								onCheckedChange: (v) => {
									setLgpd(v === true);
									if (v === true && aceite) setShowError(false);
								},
								className: "mt-0.5",
								"aria-label": "Consentimento LGPD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Autorizo, nos termos da LGPD, o tratamento dos meus dados (nome de contato, cidade/bairro, telefone do WhatsApp) e dos arquivos enviados para elaborar o orçamento, executar o serviço e comprovar garantia. Os arquivos ficam em armazenamento restrito e podem ser excluídos a qualquer momento mediante solicitação pelo WhatsApp. Detalhes nos",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "Termos e Condições"
								}),
								" e na ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/politica-de-privacidade",
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "Política de Privacidade e LGPD"
								}),
								"."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento."
						})
					]
				}),
				step === DONE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-lg border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/30 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-emerald-600 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold",
									children: ["Protocolo ", protocolo]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground",
									children: "A mensagem foi aberta no WhatsApp com o protocolo. O PDF abaixo é a prova de abertura do atendimento, com os dados que você informou e as condições aceitas."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "min-h-11",
								onClick: baixarOs,
								disabled: osLoading,
								children: [osLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), "Baixar pré-OS (PDF)"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "min-h-11",
								onClick: baixarPdf,
								disabled: pdfLoading,
								children: [pdfLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), "Checklist de entrega (PDF)"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"Não abriu o WhatsApp?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,
									target: "_blank",
									rel: "noopener",
									className: "underline",
									children: "Reabrir a conversa preenchida"
								}),
								"."
							]
						})
					]
				}),
				step < DONE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						className: "min-h-11",
						onClick: () => {
							setShowError(false);
							setStep((s) => Math.max(0, s - 1));
						},
						disabled: step === 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Voltar"]
					}), step < 5 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						className: "min-h-11 flex-1 sm:flex-none",
						onClick: next,
						children: ["Continuar", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "whatsapp",
						className: "min-h-11 flex-1 sm:flex-none",
						onClick: () => canAdvance ? enviar() : setShowError(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Enviar no WhatsApp"]
					})]
				}),
				step === DONE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end pt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						className: "min-h-11",
						onClick: () => setOpen(false),
						children: "Fechar"
					})
				})
			]
		})
	})] });
};
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/servicos/montagem-de-pc`;
var CITY = "Curitiba";
/** Escopo auditado — apenas o que e executado de fato. Sem promessa de FPS. */
var escopo = [
	"Montagem física completa do desktop ou PC Gamer, a partir das peças escolhidas",
	"Avaliação de compatibilidade entre placa-mãe, processador, memória, armazenamento e placa de vídeo",
	"Dimensionamento de fonte e verificação de consumo do conjunto",
	"Instalação e validação da refrigeração (air cooler ou water cooler) e aplicação de pasta térmica",
	"Organização de cabos e conferência de fluxo de ar do gabinete",
	"Configuração de BIOS/UEFI: ordem de boot, perfil de memória (XMP/EXPO) e curvas de ventoinha",
	"Instalação do sistema operacional e dos drivers oficiais do fabricante",
	"Testes finais de memória, temperatura sob carga e estabilidade antes da entrega"
];
var naoIncluso = [
	"Overclock de processador, memória ou placa de vídeo",
	"Promessa de FPS, pontuação em benchmark ou desempenho em jogo específico",
	"Fornecimento de peças sem orçamento prévio aprovado",
	"Reparo eletrônico em nível de componente (placa-mãe, GPU) — esse atendimento é de assistência especializada"
];
var precoTabela = [
	{
		item: "Avaliação de compatibilidade da lista de peças (remota ou presencial)",
		price: "R$ 99,99",
		duration: "até 30 min"
	},
	{
		item: "Montagem completa de desktop / PC Gamer com testes finais",
		price: "Sob orçamento",
		duration: "3h a 5h"
	},
	{
		item: "Migração de peças de um gabinete para outro",
		price: "Sob orçamento",
		duration: "2h a 4h"
	},
	{
		item: "Instalação de sistema, drivers oficiais e testes (sem montagem)",
		price: "Sob orçamento",
		duration: "1h30 a 3h"
	}
];
var checklistEntrega = [
	{
		t: "BIOS/UEFI",
		d: "Boot configurado, perfil XMP/EXPO da memória ativo, data/hora e curvas de ventoinha ajustadas."
	},
	{
		t: "Drivers oficiais",
		d: "Chipset, rede, áudio e vídeo instalados a partir do site do fabricante — nunca de repositórios de terceiros."
	},
	{
		t: "Teste de memória",
		d: "MemTest executado até a conclusão dos ciclos, sem erros registrados."
	},
	{
		t: "Teste de temperatura",
		d: "Leitura de temperatura de CPU e GPU sob carga, comparada ao limite especificado pelo fabricante."
	},
	{
		t: "Teste de estabilidade",
		d: "Teste de stress prolongado para verificar se o conjunto se mantém estável, sem travamento ou desligamento."
	},
	{
		t: "Conferência final",
		d: "Portas, áudio, rede, armazenamento reconhecido e inicialização limpa validados na sua frente ou em vídeo."
	}
];
var politicaPecas = [
	{
		t: "Compatibilidade",
		d: "Conferimos a lista antes de montar. Se alguma peça for incompatível, avisamos e paramos a montagem — não substituímos nada por conta própria."
	},
	{
		t: "Procedência",
		d: "Aceitamos peças fornecidas por você, novas ou usadas, de qualquer loja. Registramos em foto o estado de cada item recebido."
	},
	{
		t: "Integridade",
		d: "Peça que chegar com dano visível, lacre violado ou defeito de fábrica é fotografada e reportada antes de qualquer instalação."
	},
	{
		t: "Prazo de troca",
		d: "O prazo de troca de peça fornecida por você é o do fornecedor onde comprou. Emitimos laudo técnico descrevendo o defeito para apoiar sua solicitação de troca ou garantia."
	}
];
var serviceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: "Montagem de computador e PC Gamer",
	name: `Montagem de computador e PC Gamer em ${CITY}`,
	description: "Montagem de desktop e PC Gamer em Curitiba: avaliação de compatibilidade, dimensionamento de fonte, refrigeração, BIOS/UEFI, drivers oficiais e testes de memória, temperatura e estabilidade antes da entrega. Aceitamos peças fornecidas pelo cliente.",
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		url: SITE,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: CITY,
			addressRegion: "PR",
			addressCountry: "BR"
		}
	},
	areaServed: {
		"@type": "City",
		name: CITY
	},
	url: URL,
	offers: {
		"@type": "Offer",
		availability: "https://schema.org/InStock",
		priceCurrency: "BRL",
		priceSpecification: {
			"@type": "PriceSpecification",
			priceCurrency: "BRL",
			minPrice: "99.99",
			description: "Avaliação de compatibilidade a partir de R$ 99,99. Montagem completa sob orçamento, pois varia conforme o conjunto de peças."
		}
	}
};
var faqs = [
	{
		q: "Vocês montam workstation para trabalho profissional?",
		a: "Sim. Montamos estações de trabalho para cargas mais exigentes, como desenho técnico, modelagem, renderização, edição, análise de dados e desenvolvimento. A configuração é definida a partir do levantamento de requisitos: programas usados, tamanho dos arquivos, quantidade de aplicações simultâneas, monitores, armazenamento e necessidade de expansão."
	},
	{
		q: "É possível garantir desempenho em um programa específico?",
		a: "Não. A montagem correta não garante desempenho específico em um programa. A configuração deve ser definida a partir dos requisitos da aplicação, do tipo de projeto e do orçamento disponível — sem promessa de FPS, tempo de renderização ou certificação."
	},
	{
		q: "Vocês montam PC Gamer do zero com as peças que eu comprar?",
		a: "Sim. Montamos desktops e PCs Gamer completos a partir das peças escolhidas por você. Antes de montar, conferimos a compatibilidade entre placa-mãe, processador, memória, armazenamento e placa de vídeo, além do dimensionamento da fonte."
	},
	{
		q: "Vocês aceitam peças que eu já tenho ou comprei em outra loja?",
		a: "Aceitamos peças fornecidas pelo cliente, novas ou usadas, de qualquer procedência. Registramos em foto o estado de cada item no recebimento e avisamos antes de montar se algo estiver incompatível ou com dano visível."
	},
	{
		q: "Qual a diferença entre garantia da peça e garantia da mão de obra?",
		a: "Peça fornecida por você: a garantia da peça é do fornecedor onde você comprou; nossa responsabilidade cobre a montagem e a configuração que executamos. Peça adquirida através da Mestre dos Serviços: garantia da peça e da mão de obra ficam conosco."
	},
	{
		q: "Qual o prazo para trocar uma peça que chegou com defeito?",
		a: "O prazo é o do fornecedor onde a peça foi comprada. Assim que identificamos o defeito, emitimos um laudo técnico descrevendo o problema para você acionar a troca ou a garantia junto à loja."
	},
	{
		q: "Quais testes vocês fazem antes de entregar o computador?",
		a: "Executamos teste de memória (MemTest), leitura de temperatura de CPU e GPU sob carga e teste de estabilidade prolongado. Também conferimos BIOS/UEFI, drivers oficiais, portas, áudio, rede e reconhecimento do armazenamento."
	},
	{
		q: "Vocês fazem overclock?",
		a: "Não. Overclock está fora do escopo deste serviço e é uma exclusão expressa da garantia de montagem e configuração. Ativamos apenas o perfil de memória homologado pelo fabricante (XMP/EXPO)."
	},
	{
		q: "Vocês garantem determinado FPS ou pontuação em benchmark?",
		a: "Não trabalhamos com promessa de desempenho. O resultado depende das peças escolhidas, do jogo e das configurações usadas. O que garantimos é a montagem correta, a configuração adequada e a estabilidade comprovada em teste."
	},
	{
		q: "Quanto custa a montagem?",
		a: "A avaliação de compatibilidade da lista de peças parte de R$ 99,99 (até 30 minutos). O valor da montagem completa é sob orçamento, pois varia conforme o conjunto de peças, o tipo de refrigeração e o gabinete. Envie fotos e a lista pelo WhatsApp para receber o valor."
	}
];
var faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: faqs.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.a
		}
	}))
};
var breadcrumb = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: SITE
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Serviços",
			item: `${SITE}/servicos`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Informática em Curitiba",
			item: `${SITE}/informatica-curitiba`
		},
		{
			"@type": "ListItem",
			position: 4,
			name: "Montagem de computador e PC Gamer",
			item: URL
		}
	]
};
/** Indicadores de escopo de execução — não descrevem plano, recorrência ou suporte contínuo. */
var indicadoresEscopo = [
	{
		icon: ClipboardCheck,
		label: "Escopo fechado por montagem"
	},
	{
		icon: PackageCheck,
		label: "Peças do cliente aceitas"
	},
	{
		icon: ShieldCheck,
		label: "Testes conferidos antes da entrega"
	},
	{
		icon: Clock,
		label: "Serviço por execução, sem mensalidade"
	}
];
var TOC = [
	{
		id: "escopo",
		label: "O que está incluso"
	},
	{
		id: "contextos",
		label: "Para quem é indicado"
	},
	{
		id: "compatibilidade",
		label: "Compatibilidade"
	},
	{
		id: "bios",
		label: "BIOS e drivers"
	},
	{
		id: "valores",
		label: "Valores e tempo estimado"
	},
	{
		id: "politica-pecas",
		label: "Peças fornecidas por você"
	},
	{
		id: "garantia",
		label: "Garantia delimitada"
	},
	{
		id: "checklist",
		label: "Checklist antes da entrega"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
/** Contextos de uso — orientam a conversa, não criam página nem configuração fechada. */
var contextosUso = [
	{
		icon: MonitorCog,
		t: "Uso geral",
		d: "Estudo, navegação, trabalho de escritório e multitarefa do dia a dia.",
		itens: [
			"Prioridade em armazenamento rápido e memória suficiente",
			"Refrigeração simples costuma bastar",
			"Gabinete compacto é viável"
		]
	},
	{
		icon: Gamepad2,
		t: "PC Gamer",
		d: "Jogos, com peso maior na placa de vídeo e na dissipação de calor.",
		itens: [
			"Placa de vídeo e fonte dimensionadas juntas",
			"Refrigeração conforme o consumo do conjunto",
			"Espaço para expansão futura no gabinete"
		]
	},
	{
		icon: Briefcase,
		t: "Workstation",
		d: "Arquivos grandes, programas exigentes e várias aplicações abertas.",
		itens: [
			"Memória conforme o tamanho dos projetos",
			"Armazenamento separado para sistema, projetos e cópias",
			"GPU somente quando a aplicação usa aceleração compatível"
		]
	},
	{
		icon: Building2,
		t: "Empresa",
		d: "Estação de trabalho padronizada, com manutenção e cópia previstas desde a montagem.",
		itens: [
			"Configuração repetível entre estações",
			"Suporte a múltiplos monitores",
			"Rotina de manutenção e backup definida"
		]
	}
];
/** Pontos verificados antes de montar. Resumo, não manual técnico. */
var compatibilidade = [
	["Socket e chipset", "A placa-mãe precisa aceitar o processador escolhido, inclusive a geração."],
	["Memória", "Tipo, velocidade e quantidade de módulos suportados pela placa e pelo processador."],
	["Fonte", "Potência e conectores compatíveis com o consumo real do conjunto."],
	["Conectores", "Vídeo, armazenamento, painel frontal e alimentação da placa de vídeo."],
	["Dimensões e gabinete", "Altura do cooler, comprimento da placa de vídeo e espaço para os cabos."],
	["Refrigeração", "Compatível com o socket e com a carga térmica prevista."],
	["Armazenamento", "Interface, formato e quantidade de portas disponíveis."],
	["Firmware", "Versão de BIOS que reconhece o processador e a memória escolhidos."]
];
var webPage = {
	"@context": "https://schema.org",
	"@type": "WebPage",
	name: `Montagem de computador e PC Gamer em ${CITY}`,
	description: "Montagem de desktop e PC Gamer com avaliação de compatibilidade, configuração de BIOS/UEFI, drivers oficiais e testes de memória, temperatura e estabilidade antes da entrega.",
	url: URL,
	inLanguage: "pt-BR",
	isPartOf: {
		"@type": "WebSite",
		name: "Mestre dos Serviços",
		url: SITE
	}
};
var MontagemDePc = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Montagem de PC Gamer e Computador em Curitiba | Testes Antes da Entrega" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Montagem de computador e PC Gamer em Curitiba com avaliação de compatibilidade, BIOS/UEFI, drivers oficiais e testes de memória, temperatura e estabilidade. Aceitamos peças do cliente. WhatsApp."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: URL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(serviceSchema)
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(faqSchema)
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(breadcrumb)
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(webPage)
	})
] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "min-h-screen flex flex-col",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseHero, {
					icon: Cpu,
					eyebrow: "Serviço por execução · Curitiba e região",
					title: "Montagem de computador e PC Gamer em Curitiba",
					ctaService: "Montagem de PC",
					ctaLabel: "Enviar a lista de peças",
					breadcrumbs: [
						{
							label: "Início",
							to: "/"
						},
						{
							label: "Serviços",
							to: "/servicos"
						},
						{
							label: "Informática em Curitiba",
							to: "/informatica-curitiba"
						},
						{ label: "Montagem de PC" }
					],
					summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary font-semibold",
						children: "Montagem, configuração e testes documentados antes da entrega."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Trabalhamos com as peças que você escolher, conferimos a compatibilidade antes de montar e só entregamos depois de validar memória, temperatura e estabilidade. Sem promessa de desempenho: o que combinamos é o procedimento, não o número no benchmark." })] }),
					footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessScopeIndicators, {
						indicators: indicadoresEscopo,
						tone: "onDark"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container max-w-4xl pt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 border-b bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl mx-auto text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold mb-2",
								children: "Mini-orçamento: responda 4 perguntas e a mensagem sai pronta"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-sm md:text-base mb-6",
								children: "Uso pretendido, configuração, origem das peças e cidade/bairro entram automaticamente na mensagem do WhatsApp, com o aceite dos termos registrado antes do envio. Você também pode baixar o checklist de entrega que aplicamos em toda montagem — o mesmo arquivo é enviado no WhatsApp após o atendimento."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PcBuildWizard, { defaultCity: CITY }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-4",
								children: [
									"Ao enviar, geramos uma pré-Ordem de Serviço em PDF com protocolo — prova de abertura do atendimento.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/servicos/montagem-de-pc/como-funciona",
										className: "underline text-primary",
										children: "Veja as etapas e os prazos do atendimento"
									}),
									"."
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl grid md:grid-cols-2 gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "escopo",
								className: "font-display text-xl font-bold mb-4 scroll-mt-24",
								children: "O que está incluso no serviço"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2 text-sm text-muted-foreground",
								children: escopo.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-secondary",
										children: "•"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
								}, i))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold",
									children: "O que não fazemos"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2 text-sm text-muted-foreground",
								children: naoIncluso.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
								}, i))
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "contextos",
								className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
								children: "Para quem é indicado"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6",
								children: "O procedimento é o mesmo em todos os casos; o que muda é onde o orçamento é concentrado. Não existe configuração universal — o conjunto é definido a partir do seu uso."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: contextosUso.map((c) => {
									const Icon = c.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "mb-1 flex items-center gap-2 font-semibold",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
														className: "h-4 w-4 text-secondary",
														"aria-hidden": true
													}),
													" ",
													c.t
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mb-3 text-sm text-muted-foreground",
												children: c.d
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-1.5 text-sm text-muted-foreground",
												children: c.itens.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": true,
														className: "text-secondary",
														children: "•"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i })]
												}, i))
											})
										]
									}, c.t);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
								variant: "limites",
								title: "Desempenho depende do conjunto",
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O resultado final depende das peças escolhidas, do software usado e das configurações aplicadas. A montagem correta garante que o conjunto funcione de forma estável — não um número de FPS, um tempo de renderização ou uma pontuação em benchmark." })
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "compatibilidade",
								className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
								children: "Compatibilidade verificada antes da montagem"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6",
								children: "A conferência acontece com a lista de peças em mãos, antes de qualquer parafuso. Se algo não fecha, avisamos e paramos — nada é substituído por conta própria."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "grid gap-3 sm:grid-cols-2",
								children: compatibilidade.map(([t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-semibold text-sm",
										children: t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-sm text-muted-foreground mt-1",
										children: d
									})]
								}, t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
								variant: "verificamos",
								title: "Compatibilidade antes da compra",
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"A avaliação da lista pode ser feita antes de você comprar as peças, de forma remota ou presencial. É o momento mais barato para descobrir uma incompatibilidade — depois da compra, a troca passa a depender do prazo da loja. Consulte também a",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/tabela-de-precos",
										className: "underline text-primary",
										children: "tabela de preços"
									}),
									" e o",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/servicos/manutencao-de-computador",
										className: "underline text-primary",
										children: "escopo da manutenção de computador"
									}),
									"."
								] })
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "bios",
								className: "font-display text-2xl md:text-3xl font-bold mb-3 scroll-mt-24",
								children: "BIOS e drivers: quando uma atualização pode ser necessária"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6",
								children: "Atualizar firmware não é rotina. Só é feito quando existe motivo técnico e com a sua autorização registrada."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [
									["Compatibilidade", "A placa-mãe saiu de fábrica com uma versão que não reconhece o processador ou a memória escolhidos."],
									["Estabilidade", "Há correção publicada pelo fabricante para um comportamento que aparece no conjunto montado."],
									["Suporte ao componente", "Um componente novo passou a ser suportado apenas a partir de determinada versão."],
									["Versão", "Trabalhamos com a versão indicada pelo fabricante da placa, não com a mais recente por padrão."],
									["Risco", "Atualização de firmware interrompida pode inutilizar a placa. Por isso não é feita sem necessidade."],
									["Autorização", "A decisão é sua, informada do motivo e do risco antes da execução."]
								].map(([t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl border bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-sm",
										children: t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mt-1",
										children: d
									})]
								}, t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: "Os drivers são sempre obtidos no site oficial do fabricante do componente."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "valores",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8 scroll-mt-24",
								children: "Valores e tempo estimado"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border bg-card overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-sm font-semibold",
												children: "Serviço"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-sm font-semibold",
												children: "Valor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-sm font-semibold",
												children: "Tempo estimado"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: precoTabela.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4",
												children: r.item
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4 font-semibold text-primary",
												children: r.price
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4 text-muted-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), r.duration]
												})
											})
										]
									}, r.item)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: "O valor da montagem é sob orçamento e varia conforme o conjunto de peças, o tipo de refrigeração e o gabinete. Peças não estão inclusas. Enviar fotos e a lista de componentes pelo WhatsApp é obrigatório para orçamento."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "politica-pecas",
									className: "font-display text-2xl md:text-3xl font-bold text-center scroll-mt-24",
									children: "Política para peças fornecidas pelo cliente"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-center max-w-2xl mx-auto mb-8",
								children: "Você pode fornecer todas as peças. As regras abaixo valem para qualquer componente que não tenha sido adquirido através da Mestre dos Serviços."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid md:grid-cols-2 gap-4",
								children: politicaPecas.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: p.t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: p.d
									})]
								}, p.t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
								variant: "autorizar",
								title: "Peças fornecidas pelo cliente",
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Conferimos procedência, acessórios e integridade de cada item no recebimento, com registro em foto. Peça usada pode ter defeito prévio não visível, e defeito de fabricação não é de nossa responsabilidade — nesse caso emitimos laudo técnico para você acionar o fornecedor. A garantia da peça continua sendo de quem vendeu; a nossa cobre a montagem e a configuração. Regras completas e prazos de troca na",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/politica-pecas-do-cliente",
										className: "underline text-primary",
										children: "política de peças do cliente"
									}),
									"."
								] })
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2 mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "garantia",
									className: "font-display text-2xl md:text-3xl font-bold text-center scroll-mt-24",
									children: "Garantia delimitada"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border bg-card p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Garantia de montagem"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Cobre encaixe, fixação, cabeamento interno, aplicação de pasta térmica e instalação da refrigeração executados por nós."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border bg-card p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Garantia de configuração"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Cobre BIOS/UEFI, instalação do sistema e drivers oficiais. Reconfiguramos sem custo se algo do que ajustamos deixar de funcionar."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border bg-card p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Garantia da peça"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Peça fornecida por você: garantia do fornecedor onde comprou. Peça adquirida através da Mestre dos Serviços: garantia de peça e de mão de obra conosco."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border bg-card p-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Garantia do fabricante"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Defeito de fabricação é tratado pelo fabricante ou pela loja, no prazo deles. Emitimos laudo técnico descrevendo o defeito para apoiar a solicitação."
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-xl border border-dashed bg-card p-5 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Exclusões:"
								}), " overclock de qualquer componente, uso inadequado, violação de lacre, abertura por terceiros, danos causados por rede elétrica, líquidos ou transporte feito pelo cliente, e desempenho em jogos ou benchmarks."]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2 mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "checklist",
									className: "font-display text-2xl md:text-3xl font-bold text-center scroll-mt-24",
									children: "Checklist final antes da entrega"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "space-y-3",
								children: checklistEntrega.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-4 rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-sm font-bold text-secondary",
										children: i + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: c.t
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: c.d
									})] })]
								}, c.t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: "O checklist é conferido item a item na entrega. Nenhuma etapa mede ou promete FPS."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "faq",
							className: "font-display text-2xl md:text-3xl font-bold text-center mb-8 scroll-mt-24",
							children: "Perguntas frequentes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "bg-card rounded-xl border p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer font-semibold",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-muted-foreground",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-muted/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-3",
								children: "Workstation e estações de trabalho pesadas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground mb-6",
								children: [
									"Montamos também máquinas para uso profissional intenso — edição de vídeo, CAD, modelagem 3D, renderização, contabilidade com múltiplos sistemas abertos e desenvolvimento. O trabalho é o mesmo do PC Gamer: montagem, compatibilidade, refrigeração, BIOS/UEFI, drivers oficiais e testes finais. ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Não prometemos desempenho em software específico" }),
									" — indicamos peças conforme o requisito publicado pelo fabricante do programa."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: "Checklist de requisitos (antes do orçamento)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-1.5 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Quais programas serão usados e a versão de cada um" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Requisito oficial publicado pelo fabricante do software" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Tamanho médio dos arquivos e projetos em uso simultâneo" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Necessidade de placa de vídeo profissional ou de vídeo integrado" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Quantidade de monitores e resolução de cada um" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Volume de armazenamento e política de backup" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Necessidade de rede cabeada e de acesso a pastas compartilhadas" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Horas de uso contínuo por dia (define refrigeração e fonte)" })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Critérios de validação na entrega"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "space-y-1.5 text-sm text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• MemTest concluído sem erro" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Temperatura de CPU e GPU sob carga dentro do limite do fabricante" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Teste de estabilidade prolongado sem travamento ou desligamento" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Drivers oficiais instalados a partir do site do fabricante" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Todos os monitores reconhecidos na resolução nativa" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Armazenamento reconhecido e rede funcionando" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground mt-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Exclusões:" }), " não garantimos tempo de renderização, contagem de FPS, compatibilidade com licença ou plugin de terceiros, nem suporte funcional ao software. Certificação de driver profissional (ex.: ISV) depende do fabricante da placa, não de nós."]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-5 mt-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-card p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold mb-2",
										children: "O que define cada componente"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-1.5 text-sm text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Processador:" }),
												" tipo de carga e duração das tarefas."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Memória:" }),
												" volume de projetos, arquivos e aplicações simultâneas."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Placa de vídeo:" }),
												" relevante só quando a aplicação usa aceleração gráfica compatível."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Armazenamento:" }),
												" sistema, programas, arquivos, cache, projetos e backup."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"• ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fonte e refrigeração:" }),
												" compatíveis com o conjunto e com a carga prevista."
											] })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border bg-muted/40 p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: "Levantamento antes de indicar peças"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Não existe configuração universal. Consideramos programas utilizados, tamanho dos arquivos, aplicações simultâneas, quantidade e resolução dos monitores, uso de CPU, memória e GPU, armazenamento, necessidade de expansão, orçamento, vida útil esperada e compatibilidade entre as peças."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-muted-foreground mt-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "A montagem correta não garante desempenho específico em um programa." }), " A configuração deve ser definida a partir dos requisitos da aplicação, do tipo de projeto e do orçamento disponível."]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground mt-5",
								children: [
									"Máquinas para uso empresarial?",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/assistencia-tecnica-empresas-curitiba",
										className: "text-primary underline underline-offset-4",
										children: "Hub de assistência técnica para empresas em Curitiba"
									}),
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/suporte-tecnico",
										className: "text-primary underline underline-offset-4",
										children: "Suporte técnico remoto"
									}),
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/rede-wifi",
										className: "text-primary underline underline-offset-4",
										children: "Redes e Wi-Fi"
									}),
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/guias/como-escolher-uma-workstation",
										className: "text-primary underline underline-offset-4",
										children: "Guia: como escolher uma workstation"
									}),
									"."
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-2",
								children: "Serviços relacionados"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-5",
								children: "Cada página abaixo trata de uma necessidade diferente — escolha a que corresponde ao seu caso para não pagar por um serviço maior do que o necessário."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-3 gap-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/servicos/manutencao-de-computador",
										className: "rounded-xl border bg-card p-5 hover:border-secondary transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Manutenção de computador"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Para máquina já montada que está lenta, travando, superaquecendo ou não liga. Limpeza, diagnóstico e reparo."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/servicos/upgrade-ssd-ram",
										className: "rounded-xl border bg-card p-5 hover:border-secondary transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Upgrade de SSD e memória RAM"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Para quem quer melhorar o computador atual sem montar outro: troca de HD por SSD, ampliação de RAM e clonagem."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/informatica-curitiba",
										className: "rounded-xl border bg-card p-5 hover:border-secondary transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Informática em Curitiba"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Página-pilar com todo o atendimento de TI: suporte, redes, formatação e assistência a computadores."
										})]
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-14 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-10 w-10 text-secondary-foreground mx-auto mb-3" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2",
								children: "Envie a lista de peças e receba o orçamento"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-6",
								children: "O envio de fotos e vídeos das peças ou do equipamento é obrigatório para iniciar o atendimento."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "final",
								variant: "default",
								size: "xl",
								noticeClassName: "text-secondary-foreground/80"
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
var SplitComponent = MontagemDePc;
//#endregion
export { SplitComponent as component };
