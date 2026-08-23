//#region node_modules/.nitro/vite/services/ssr/assets/osStatusPdf-BZbMOOiS.js
/**
* Comprovante de acompanhamento da OS (/status-os): timeline, prazos, histórico
* e as fotos autorizadas pelo cliente. jsPDF (~415 KB) carregado sob demanda.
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
var fmt = (iso) => iso ? new Date(iso).toLocaleString("pt-BR") : "—";
/** Baixa a imagem e converte para dataURL; retorna null em falha/timeout. */
var toDataUrl = async (url, timeoutMs = 8e3) => {
	try {
		const ctrl = new AbortController();
		const t = setTimeout(() => ctrl.abort(), timeoutMs);
		const res = await fetch(url, { signal: ctrl.signal });
		clearTimeout(t);
		if (!res.ok) return null;
		const blob = await res.blob();
		if (!blob.type.startsWith("image/")) return null;
		return await new Promise((resolve) => {
			const fr = new FileReader();
			fr.onload = () => resolve(typeof fr.result === "string" ? fr.result : null);
			fr.onerror = () => resolve(null);
			fr.readAsDataURL(blob);
		});
	} catch {
		return null;
	}
};
var generateOsStatusPdf = async (input) => {
	const doc = new (await (loadJsPDF()))({
		unit: "mm",
		format: "a4"
	});
	const W = doc.internal.pageSize.getWidth();
	const H = doc.internal.pageSize.getHeight();
	const M = 14;
	doc.setFillColor(...AZUL);
	doc.rect(0, 0, W, 26, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(15);
	doc.text("Acompanhamento da Ordem de Serviço", M, 12);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text("Mestre dos Serviços • Curitiba e Região Metropolitana • WhatsApp", M, 19);
	let y = 36;
	const line = (label, value) => {
		if (y > H - 24) {
			doc.addPage();
			y = 20;
		}
		doc.setTextColor(...CINZA);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(9);
		doc.text(label, M, y);
		doc.setTextColor(30, 30, 30);
		doc.setFont("helvetica", "normal");
		const wrapped = doc.splitTextToSize(value, W - 28 - 42);
		doc.text(wrapped, 56, y);
		y += Math.max(6, wrapped.length * 5);
	};
	doc.setTextColor(...AZUL);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(13);
	doc.text(`Protocolo ${input.protocol}`, M, y);
	y += 8;
	line("Status atual", `${input.statusLabel} (${input.progress}%)`);
	line("Aberta em", fmt(input.createdAt));
	line("Última atualização", fmt(input.statusUpdatedAt));
	line("Previsão da etapa", input.eta ? fmt(input.eta) : "a confirmar");
	if (input.slaState === "late") line("Alerta", "Etapa acima do prazo previsto — fale conosco no WhatsApp.");
	if (input.address) line("Endereço", input.address);
	if (input.description) line("Sintomas", input.description);
	if (input.adminNotes) line("Observações", input.adminNotes);
	y += 4;
	doc.setTextColor(...AZUL);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(12);
	doc.text("Timeline do atendimento", M, y);
	y += 7;
	doc.setFontSize(10);
	input.steps.forEach((s, i) => {
		if (y > H - 24) {
			doc.addPage();
			y = 20;
		}
		doc.setTextColor(...s.done ? AZUL : CINZA);
		doc.setFont("helvetica", s.current ? "bold" : "normal");
		doc.text(`${s.done ? "[x]" : "[ ]"} ${i + 1}. ${s.label}${s.current ? "  ← etapa atual" : ""}`, M, y);
		y += 6;
	});
	const photos = (input.photos ?? []).slice(0, 8);
	if (photos.length) {
		y += 4;
		doc.setTextColor(...AZUL);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(12);
		if (y > H - 40) {
			doc.addPage();
			y = 20;
		}
		doc.text("Fotos autorizadas pelo cliente", M, y);
		y += 6;
		const cell = (W - 28 - 6) / 2;
		let col = 0;
		for (const url of photos) {
			const data = await toDataUrl(url);
			if (!data) continue;
			if (y + cell * .75 > H - 18) {
				doc.addPage();
				y = 20;
				col = 0;
			}
			const x = M + col * (cell + 6);
			try {
				doc.addImage(data, "JPEG", x, y, cell, cell * .75, void 0, "FAST");
			} catch {
				continue;
			}
			col += 1;
			if (col === 2) {
				col = 0;
				y += cell * .75 + 5;
			}
		}
		if (col === 1) y += cell * .75 + 5;
	}
	if (y > H - 26) {
		doc.addPage();
		y = 20;
	}
	doc.setTextColor(...CINZA);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8);
	doc.text(doc.splitTextToSize("Documento gerado automaticamente em " + (/* @__PURE__ */ new Date()).toLocaleString("pt-BR") + ". Prazos são estimativas por etapa e podem variar conforme diagnóstico e disponibilidade de peças. As imagens deste PDF foram enviadas pelo próprio cliente e reproduzidas mediante consentimento na consulta pública.", W - 28), M, H - 16);
	doc.save(`OS-${input.protocol}.pdf`);
};
//#endregion
export { generateOsStatusPdf };
