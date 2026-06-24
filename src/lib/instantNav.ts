/**
 * instantNav — pr\u00e9-fetch agressivo por inten\u00e7\u00e3o + intercepta\u00e7\u00e3o de cliques.
 *
 * H\u00edbrido com React Router v6: n\u00e3o substitui o roteador. Apenas:
 *  1. Aquece o chunk da rota em pointerover/pointerdown/focusin/touchstart.
 *  2. Intercepta clicks em `<a href>` internos para esperar o chunk antes
 *     de delegar para o React Router (via `window.__instantNavigate`).
 *
 * Se `__instantNavigate` ainda n\u00e3o estiver dispon\u00edvel (Router n\u00e3o montou),
 * o handler n\u00e3o intercepta — o browser segue navega\u00e7\u00e3o normal.
 */

import { warmRoute, hasWarmer, isWarmed } from "./warmRoute";

type NavigateFn = (to: string) => void;

declare global {
  interface Window {
    __instantNavigate?: NavigateFn;
  }
}

function isInternalHref(a: HTMLAnchorElement): string | null {
  if (!a.href) return null;
  if (a.target && a.target !== "" && a.target !== "_self") return null;
  if (a.hasAttribute("download")) return null;
  if (a.getAttribute("rel")?.includes("external")) return null;
  if (a.dataset.noInstant === "true") return null;
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  return url.pathname + url.search + url.hash;
}

function findAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  let el = target as HTMLElement | null;
  while (el && el.nodeType === 1) {
    if (el.tagName === "A") return el as HTMLAnchorElement;
    el = el.parentElement;
  }
  return null;
}

function onIntent(e: Event): void {
  const a = findAnchor(e.target);
  if (!a) return;
  const path = isInternalHref(a);
  if (!path) return;
  const pathname = path.split("?")[0].split("#")[0];
  if (!hasWarmer(pathname)) return;
  warmRoute(pathname);
}

function onClick(e: MouseEvent): void {
  if (e.defaultPrevented) return;
  if (e.button !== 0) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

  const a = findAnchor(e.target);
  if (!a) return;
  const path = isInternalHref(a);
  if (!path) return;

  const nav = window.__instantNavigate;
  if (!nav) return; // sem bridge \u2192 deixa o browser/Router cuidar

  const pathname = path.split("?")[0].split("#")[0];

  // Mesma rota: deixa o browser/scroll handler agir
  if (window.location.pathname === pathname && !path.includes("#")) return;

  e.preventDefault();

  const doNavigate = () => {
    try {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    nav(path);
  };

  if (isWarmed(pathname)) {
    doNavigate();
    return;
  }

  // Aguarda chunk com timeout de seguran\u00e7a (700ms) para n\u00e3o travar
  let done = false;
  const t = window.setTimeout(() => {
    if (done) return;
    done = true;
    doNavigate();
  }, 700);

  warmRoute(pathname).finally(() => {
    if (done) return;
    done = true;
    clearTimeout(t);
    doNavigate();
  });
}

let installed = false;

export function installInstantNav(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const opts: AddEventListenerOptions = { capture: true, passive: true };
  window.addEventListener("pointerover", onIntent, opts);
  window.addEventListener("pointerdown", onIntent, opts);
  window.addEventListener("focusin", onIntent, opts);
  window.addEventListener("touchstart", onIntent, opts);
  // click precisa ser n\u00e3o-passivo para preventDefault
  window.addEventListener("click", onClick, { capture: true });
}