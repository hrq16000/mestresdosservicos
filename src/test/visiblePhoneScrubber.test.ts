import { afterEach, describe, expect, it, vi } from "vitest";
import { scrubPhoneMutations, scrubVisiblePhones } from "@/lib/visiblePhoneScrubber";

describe("visible phone scrubber", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("performs an initial scan without touching contact hrefs or JSON-LD", () => {
    document.body.innerHTML = '<a href="tel:5541997452053">Telefone: (41) 99745-2053</a><script type="application/ld+json">{"telephone":"5541997452053"}</script>';
    scrubVisiblePhones(document.body);
    const link = document.querySelector("a")!;
    expect(link.textContent).toBe("");
    expect(link.getAttribute("href")).toBe("tel:5541997452053");
    expect(link.getAttribute("aria-label")).toBe("Solicitar atendimento via quiz");
    expect(document.querySelector("script")?.textContent).toContain("5541997452053");
  });

  it("scans only changed subtrees/text, preserves labels after removal and skips disconnected nodes", () => {
    document.body.innerHTML = '<main id="existing"></main><div id="target"></div><a id="remove" href="tel:5541997452053"><span>Contato</span></a>';
    const existing = document.querySelector("#existing")!;
    for (let i = 0; i < 1000; i++) {
      const paragraph = document.createElement("p");
      paragraph.textContent = "Texto regular " + i;
      existing.append(paragraph);
    }
    scrubVisiblePhones(document.body);
    const walker = vi.spyOn(document, "createTreeWalker");
    const observer = new MutationObserver(() => {});
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    try {
      const changed = document.createElement("div");
      changed.innerHTML = '<a href="tel:5541997452053">Telefone: (41) 99745-2053</a>';
      document.querySelector("#target")!.append(changed);
      existing.firstChild!.firstChild!.nodeValue = "Tel: 5541997452053";
      document.querySelector("#remove")!.firstChild!.remove();
      const detached = document.createElement("p");
      detached.textContent = "Telefone: (41) 99745-2053";
      existing.append(detached);
      detached.remove();

      scrubPhoneMutations(observer.takeRecords(), document.body);
      expect(walker).toHaveBeenCalledTimes(1);
      expect(walker.mock.calls[0][0]).toBe(changed);
      expect(existing.firstChild?.textContent).toBe("");
      expect(changed.querySelector("a")?.textContent).toBe("");
      expect(changed.querySelector("a")?.getAttribute("aria-label")).toBe("Solicitar atendimento via quiz");
      expect(document.querySelector("#remove")?.getAttribute("aria-label")).toBe("Solicitar atendimento via quiz");
      expect(detached.textContent).toBe("Telefone: (41) 99745-2053");
    } finally {
      observer.disconnect();
    }
  });
});
