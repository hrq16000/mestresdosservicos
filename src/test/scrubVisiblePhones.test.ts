import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { observeVisiblePhones } from "@/lib/scrubVisiblePhones";

const number = "(41) 99745-2053";
const nextMutations = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe("proteção incremental de telefone visível", () => {
  let root: HTMLDivElement;
  let disconnect: (() => void) | undefined;
  beforeEach(() => {
    root = document.createElement("div");
    document.body.append(root);
  });
  afterEach(() => {
    disconnect?.();
    disconnect = undefined;
    root.remove();
    vi.restoreAllMocks();
  });

  it("preserva a proteção inicial, hrefs e conteúdo não visível", () => {
    root.innerHTML = `<p>Telefone: ${number}</p><a href="tel:5541997452053">${number}</a>
      <a href="https://wa.me/5541997452053" aria-label="Atendimento">${number}</a>
      <script type="application/json">"${number}"</script><style>/* ${number} */</style>
      <noscript>${number}</noscript><p>Atendimento de informática</p>`;
    disconnect = observeVisiblePhones(root);
    const links = root.querySelectorAll("a");
    expect(root.querySelector("p")?.textContent).toBe("");
    expect(links[0].textContent).toBe("");
    expect(links[0].getAttribute("href")).toBe("tel:5541997452053");
    expect(links[0].getAttribute("aria-label")).toBe("Solicitar atendimento via quiz");
    expect(links[1].getAttribute("aria-label")).toBe("Atendimento");
    for (const tag of ["script", "style", "noscript"]) {
      expect(root.querySelector(tag)?.textContent).toContain(number);
    }
    expect(root.lastElementChild?.textContent).toBe("Atendimento de informática");
  });

  it("protege texto novo, mutação de caractere e link esvaziado", async () => {
    root.innerHTML = '<p>Conteúdo anterior</p><a href="tel:5541997452053"><span>Contato</span></a>';
    disconnect = observeVisiblePhones(root);
    const p = root.querySelector("p")!;
    p.firstChild!.nodeValue = number;
    const link = root.querySelector("a")!;
    link.replaceChildren();
    root.append(document.createTextNode(number));
    const newLink = document.createElement("a");
    newLink.href = "https://wa.me/5541997452053";
    newLink.append(document.createTextNode(number));
    root.append(newLink);
    await nextMutations();
    expect(p.textContent).toBe("");
    expect(link.getAttribute("aria-label")).toBe("Solicitar atendimento via quiz");
    expect(root.childNodes[2].textContent).toBe("");
    expect(newLink.textContent).toBe("");
    expect(newLink.getAttribute("aria-label")).toBe("Solicitar atendimento via quiz");
  });

  it("não repete a varredura de toda a página nem de descendentes já cobertos", async () => {
    root.innerHTML = "<section>Notícia</section>".repeat(500);
    const spy = vi.spyOn(document, "createTreeWalker");
    disconnect = observeVisiblePhones(root);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBe(root);
    spy.mockClear();
    const region = document.createElement("section");
    root.append(region);
    const child = document.createElement("p");
    child.textContent = number;
    region.append(child);
    const removed = document.createElement("p");
    removed.textContent = number;
    root.append(removed);
    removed.remove();
    await nextMutations();
    expect(child.textContent).toBe("");
    expect(removed.textContent).toBe(number);
    expect(spy.mock.calls.map(([node]) => node)).toEqual([region]);
    spy.mockClear();
    root.firstElementChild!.firstChild!.nodeValue = "Outro texto";
    await nextMutations();
    expect(spy).not.toHaveBeenCalled();
  });

  it("desconecta o observador sem manter efeitos depois da desmontagem", async () => {
    disconnect = observeVisiblePhones(root);
    disconnect();
    root.append(number);
    await nextMutations();
    expect(root.textContent).toBe(number);
  });
});
