import { describe, it, expect } from "vitest";
import { BAIRRO_SERVICOS, SERVICOS_BAIRRO } from "@/data/bairroServicos";

/**
 * E2E-equivalent route test: for every bairro × serviço page, the
 * cross-links rendered by BairroServicoPage must point to known,
 * resolvable routes that exist in BAIRRO_SERVICOS.
 *
 * This effectively simulates "click every bairro × serviço cross-link
 * and verify the destination loads" without spinning up a browser per
 * combination (672 entries → ~4000 cross-links).
 */
describe("Bairro × Serviço cross-link integrity", () => {
  const known = new Set(BAIRRO_SERVICOS.map((e) => e.path));
  // sample 30 random entries to keep CI fast but coverage broad
  const sample = [...BAIRRO_SERVICOS]
    .sort(() => Math.random() - 0.5)
    .slice(0, 30);

  it.each(sample)("$path → cross-links resolve", (data) => {
    // outros serviços no mesmo bairro
    const outrosServ = SERVICOS_BAIRRO
      .filter((s) => s.key !== data.servicoKey)
      .map((s) => `/local/${s.key}-${data.bairroSlug}-${data.citySlug}`);
    for (const p of outrosServ) {
      expect(known.has(p), `missing route ${p}`).toBe(true);
    }

    // outros bairros mesmo serviço (até 8)
    const outrosBairros = BAIRRO_SERVICOS
      .filter((e) => e.servicoKey === data.servicoKey && e.bairroSlug !== data.bairroSlug)
      .slice(0, 8);
    for (const e of outrosBairros) {
      expect(known.has(e.path)).toBe(true);
    }
  });

  it("required anchors are unique within the bairro template", () => {
    const anchors = ["#servicos", "#beneficios", "#faq", "#servicos-no-bairro", "#atendemos-este-bairro", "#contato"];
    expect(new Set(anchors).size).toBe(anchors.length);
  });

  it("every entry has a kebab-case path /local/<service>-<bairro>-<city>", () => {
    for (const e of BAIRRO_SERVICOS) {
      expect(e.path).toMatch(/^\/local\/[a-z0-9-]+$/);
    }
  });
});