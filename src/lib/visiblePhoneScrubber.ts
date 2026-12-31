// Variações do número que devem ser ocultadas globalmente do DOM visível.
// International forms must precede the domestic form, or 55 can remain visible.
const PHONE_PATTERNS: RegExp[] = [
  /\+?55\s*\(?41\)?\s*9?\s*9745[-\s.]?2053/g,
  /5541997452053/g,
  /\(?41\)?\s*9?\s*9745[-\s.]?2053/g,
];

// Rótulos órfãos que ficam pendurados após remover o número.
const ORPHAN_LABEL = /(?:^|\s)(telefone|tel\.?|fone|ligar|ligue|whatsapp|wpp|zap|whats)\s*[:\-–]?\s*$/gi;


const PHONE_LINK_SELECTOR = 'a[href^="tel:"], a[href*="wa.me"], a[href*="api.whatsapp.com"]';

function scrubText(node: Text): void {
  const parent = node.parentElement;
  if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return;
  const text = node.nodeValue || "";
  if (!text.trim()) return;
  if (!PHONE_PATTERNS.some((rx) => { rx.lastIndex = 0; return rx.test(text); })) return;
  let value = text;
  PHONE_PATTERNS.forEach((rx) => { value = value.replace(rx, ""); });
  value = value
    .replace(/\s{2,}/g, " ")
    .replace(ORPHAN_LABEL, "")
    .replace(/[•·|–\-,/]\s*$/g, "")
    .replace(/^\s*[•·|–\-,/]\s*/g, "")
    .trim();
  if (node.nodeValue !== value) node.nodeValue = value;
}

function repairLink(link: Element | null): void {
  if (!link) return;
  const text = (link.textContent || "").replace(/\s+/g, "").trim();
  if (!text && !link.hasAttribute("aria-label")) {
    link.setAttribute("aria-label", "Solicitar atendimento via quiz");
  }
}

export function scrubVisiblePhones(root: Node): void {
  try {
    if (root.nodeType === Node.TEXT_NODE) {
      scrubText(root as Text);
    } else {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        scrubText(node as Text);
        node = walker.nextNode();
      }
    }
    // Include the root itself (if it is a link) and ancestors of changed text.
    const element = root.nodeType === Node.ELEMENT_NODE ? root as Element : root.parentElement;
    repairLink(element?.closest(PHONE_LINK_SELECTOR) ?? null);
    (root as Element).querySelectorAll?.(PHONE_LINK_SELECTOR).forEach(repairLink);
  } catch {
    // Keep the legacy scrubber resilient to disconnected/unsupported nodes.
  }
}

/**
 * Process only inserted subtrees and changed text. Removal can leave an
 * existing phone link without a label, so repair the nearest link too.
 * A page/route change still gets the full initial scan.
 */
export function scrubPhoneMutations(records: MutationRecord[], body: HTMLElement): void {
  const roots = new Set<Node>();
  const links = new Set<Element>();
  const collect = (node: Node) => {
    if (body.contains(node)) roots.add(node);
  };
  for (const record of records) {
    if (record.type === "characterData") collect(record.target);
    if (record.type !== "childList") continue;
    record.addedNodes.forEach(collect);
    const target = record.target.nodeType === Node.ELEMENT_NODE
      ? record.target as Element : record.target.parentElement;
    const link = target?.closest(PHONE_LINK_SELECTOR);
    if (link && body.contains(link)) links.add(link);
  }
  // If a newly-added ancestor already contains the changed node, avoid
  // traversing that subtree more than once in the same observer delivery.
  for (const root of roots) {
    let ancestor = root.parentNode;
    while (ancestor && ancestor !== body && !roots.has(ancestor)) ancestor = ancestor.parentNode;
    if (ancestor && roots.has(ancestor)) continue;
    scrubVisiblePhones(root);
  }
  links.forEach(repairLink);
}
