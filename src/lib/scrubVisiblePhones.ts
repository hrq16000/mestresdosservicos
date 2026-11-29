// Variações do número que devem ser ocultadas globalmente do DOM visível.
const PHONE_PATTERNS: RegExp[] = [
  /\(?41\)?\s*9?\s*9745[-\s.]?2053/g,
  /\+?55\s*41\s*9?\s*9745[-\s.]?2053/g,
  /5541997452053/g,
];

// Rótulos órfãos que ficam pendurados após remover o número.
const ORPHAN_LABEL = /(?:^|\s)(telefone|tel\.?|fone|ligar|ligue|whatsapp|wpp|zap|whats)\s*[:\-–]?\s*$/gi;

const LINK_SELECTOR = 'a[href^="tel:"], a[href*="wa.me"], a[href*="api.whatsapp.com"]';

const containsVisiblePhone = (node: Text): boolean => {
  const parent = node.parentElement;
  if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return false;
  const text = node.nodeValue || "";
  if (!text.trim()) return false;
  return PHONE_PATTERNS.some((rx) => {
    rx.lastIndex = 0;
    return rx.test(text);
  });
};

const labelEmptyLink = (el: Element) => {
  if (!(el.textContent || "").replace(/\s+/g, "").trim() && !el.getAttribute("aria-label")) {
    el.setAttribute("aria-label", "Solicitar atendimento via quiz");
  }
};

const closestLink = (node: Node): Element | null =>
  (node.nodeType === Node.ELEMENT_NODE ? node as Element : node.parentElement)?.closest(LINK_SELECTOR) ?? null;

/** Mantém a proteção visível e a semântica dos links; não modifica href nem scripts. */
export const scrubVisiblePhones = (root: Node) => {
  try {
    const matches: Text[] = [];
    if (root.nodeType === Node.TEXT_NODE) {
      if (containsVisiblePhone(root as Text)) matches.push(root as Text);
    } else {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => containsVisiblePhone(n as Text)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT,
      });
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        matches.push(node as Text);
      }
    }
    matches.forEach((t) => {
      let v = t.nodeValue || "";
      PHONE_PATTERNS.forEach((rx) => { v = v.replace(rx, ""); });
      v = v
        .replace(/\s{2,}/g, " ")
        .replace(ORPHAN_LABEL, "")
        .replace(/[•·|–\-,/]\s*$/g, "")
        .replace(/^\s*[•·|–\-,/]\s*/g, "")
        .trim();
      t.nodeValue = v;
    });

    // A raiz também pode ser um link ou um texto dentro dele.
    const ancestor = closestLink(root);
    if (ancestor) labelEmptyLink(ancestor);
    if (root.nodeType === Node.ELEMENT_NODE) {
      (root as Element).querySelectorAll(LINK_SELECTOR).forEach(labelEmptyLink);
    }
  } catch {}
};

/**
 * Varredura inicial completa + apenas subárvores adicionadas e textos alterados.
 * Remoções também podem deixar um link sem nome; reavaliamos o ancestral,
 * sem percorrer novamente o restante da página em cada MutationRecord.
 */
export const observeVisiblePhones = (root: HTMLElement): (() => void) => {
  scrubVisiblePhones(root);
  const observer = new MutationObserver((records) => {
    const changed = new Set<Node>();
    const affectedLinks = new Set<Element>();
    for (const record of records) {
      if (record.type === "characterData") {
        changed.add(record.target);
      } else {
        record.addedNodes.forEach((node) => changed.add(node));
        const link = closestLink(record.target);
        if (link) affectedLinks.add(link);
      }
    }

    for (const node of changed) {
      // Ignora nós removidos no mesmo lote e evita escanear duas vezes um
      // descendente já incluído em uma subárvore adicionada.
      if (!root.contains(node)) continue;
      let covered = false;
      for (let parent = node.parentNode; parent && parent !== root; parent = parent.parentNode) {
        if (changed.has(parent)) {
          covered = true;
          break;
        }
      }
      if (!covered && (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE)) {
        scrubVisiblePhones(node);
      }
    }
    for (const link of affectedLinks) {
      if (root.contains(link)) labelEmptyLink(link);
    }
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true });
  return () => observer.disconnect();
};
