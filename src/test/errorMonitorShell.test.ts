import { describe, expect, it } from "vitest";
import { isAppShellEmpty } from "@/lib/errorMonitor";

function shell(markup: string) {
  const doc = document.implementation.createHTMLDocument("SSR shell");
  doc.body.innerHTML = markup;
  return doc;
}

describe("monitor de tela branca — shell SSR", () => {
  it("reconhece conteúdo de TanStack Start sem #root", () => {
    expect(isAppShellEmpty(shell('<header>Menu</header><main><h1>Serviços</h1></main>'))).toBe(false);
  });

  it("não confunde scripts de hidratação, JSON-LD, toast vazio e texto oculto com conteúdo", () => {
    expect(isAppShellEmpty(shell('<script>window.hydrate=true</script><script type="application/ld+json">{"name":"Mestre"}</script><div><div></div></div><div hidden>oculto</div><iframe aria-hidden="true"></iframe>'))).toBe(true);
  });

  it("mantém a detecção no #root legado", () => {
    expect(isAppShellEmpty(shell('<div id="root"></div><script>boot()</script>'))).toBe(true);
    expect(isAppShellEmpty(shell('<div id="root"><main>Conteúdo</main></div>'))).toBe(false);
  });

  it("reconhece páginas com imagem ou formulário sem texto", () => {
    expect(isAppShellEmpty(shell('<main><img alt="Serviço" src="/logo.webp"></main>'))).toBe(false);
    expect(isAppShellEmpty(shell('<main><input aria-label="Busca"></main>'))).toBe(false);
  });
});
