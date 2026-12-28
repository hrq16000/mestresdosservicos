import test from "node:test";
import assert from "node:assert/strict";
import { estimateInstallation, INSTALLATION_PRICING, formatInstallationCents } from "../src/lib/installationQuote.ts";

const original = { mode: "holes", surface: "masonry", items: [
  { item: "rod", quantity: 3 }, { item: "smallPicture", quantity: 10 }, { item: "largePicture", quantity: 1 },
] };
test("3 varões, 10 quadros pequenos e 1 grande = 24 furos / R$ 480", () => {
  assert.deepEqual(estimateInstallation(original), { status: "estimate", mode: "holes", holes: 24, cents: 48000, version: INSTALLATION_PRICING.version });
});
test("suporte central e furos extras confirmados", () => {
  const result = estimateInstallation({ ...original, items: [{ item: "rod", quantity: 3, holesPerItem: 6 }], extraHoles: 2 });
  assert.equal(result.holes, 20);
  assert.equal(result.cents, 40000);
});
test("furo unitário: mínimo/visita incluída, total R$ 99,99 (correção 28/12/2026)", () => {
  assert.equal(estimateInstallation({ ...original, items: [{ item: "smallPicture", quantity: 1 }] }).cents, 9999);
  // varão 4 furos também fica no mínimo
  assert.equal(estimateInstallation({ ...original, items: [{ item: "rod", quantity: 1 }] }).cents, 9999);
});
test("concreto, drywall, outros ou parede desconhecida exigem avaliação", () => {
  for (const surface of ["concrete", "drywall", "other", "unknown"])
    assert.equal(estimateInstallation({ ...original, surface }).reason, "unpriced-surface");
});
test("tempo: blocos completos/iniciados; sem cobrança de furos cumulativa", () => {
  for (const [minutes, blocks] of [[1,1],[20,1],[21,2],[40,2],[60,3],[90,5]]) {
    const r = estimateInstallation({ mode: "time", minutes, items: original.items });
    assert.equal(r.blocks, blocks);
    assert.equal(r.cents, blocks === 1 ? 9999 : blocks * 10000);
  }
});
test("escopo vazio nunca gera orçamento zero", () => {
  assert.equal(estimateInstallation({ ...original, items: [] }).reason, "empty-scope");
  assert.equal(estimateInstallation({ mode: "time", minutes: 0 }).reason, "empty-scope");
});
test("quantidades inválidas rejeitadas, sem arredondar silenciosamente", () => {
  for (const quantity of [-1, 0.5, NaN, Infinity, 1001]) {
    assert.equal(estimateInstallation({ ...original, items: [{ item: "rod", quantity }] }).reason, "invalid-scope");
    assert.equal(estimateInstallation({ mode: "time", minutes: quantity < 0 ? quantity : (quantity === 1001 ? 1441 : quantity) }).reason, "invalid-scope");
  }
  assert.equal(estimateInstallation({ ...original, items: [{ item: "rod", quantity: 1, holesPerItem: 0 }] }).reason, "invalid-scope");
  assert.equal(estimateInstallation({ ...original, items: [{ item: "invalid", quantity: 1 }] }).reason, "invalid-scope");
  assert.equal(estimateInstallation({ ...original, extraHoles: -1 }).reason, "invalid-scope");
});
test("valores em centavos: formatação BRL", () => {
  assert.match(formatInstallationCents(48000), /480,00/);
});

import { newInstallationDraft, restoreInstallationDraft, draftEstimate, validInstallationScope, installationDescription, installationSummary, installationRequestDescription } from "../src/lib/installationQuoteDraft.ts";
import { SERVICE_PRICE_CATALOG, applyPriceOverrides } from "../src/config/servicePriceCatalog.ts";
const example = () => ({ ...newInstallationDraft(), mode: "holes", surface: "masonry", quantities: { rod: 3, smallPicture: 10, largePicture: 1 } });
test("a revisão do funil conserva escopo e valor sem desconto", () => {
  const draft = example();
  assert.equal(draftEstimate(draft).cents, 48000);
  assert.match(installationSummary(draft), /24 furos/);
  assert.match(installationSummary(draft), /480,00/);
  assert.match(installationRequestDescription(draft, "Apartamento"), /Apartamento \| 3 varões de cortina/);
  assert.ok(validInstallationScope(draft));
});
test("parede desconhecida/concreto: escopo válido sem preço inventado", () => {
  for (const surface of ["unknown", "concrete", "drywall", "other"]) {
    const draft = { ...example(), surface };
    assert.ok(validInstallationScope(draft));
    assert.equal(draftEstimate(draft).status, "manual");
    assert.doesNotMatch(installationSummary(draft), /R\$/);
  }
});
test("troca de modalidade exclui os furos do subtotal; sob orçamento é opcional", () => {
  const draft = { ...example(), mode: "time", minutes: 21 };
  assert.equal(draftEstimate(draft).cents, 20000);
  assert.match(installationSummary(draft), /2 bloco/);
  assert.equal(installationDescription(draft), "");
  assert.equal(installationSummary({ ...draft, mode: "none" }), "");
  assert.equal(draftEstimate({ ...draft, mode: "none" }), null);
});
test("escopo inválido e rascunho corrompido não produzem valores", () => {
  const draft = restoreInstallationDraft({ mode: "hacked", surface: "metal", quantities: { rod: -1, smallPicture: 1.2, largePicture: 1001 }, minutes: "20", holesPerItem: { rod: -1 } });
  assert.deepEqual(draft, newInstallationDraft());
  assert.equal(validInstallationScope({ ...draft, mode: "holes" }), false);
  assert.equal(installationSummary({ ...draft, mode: "holes" }), "");
});
test("tarifas do motor não são substituídas por overrides antigos, demais preços preservados", () => {
  const fixed = SERVICE_PRICE_CATALOG.find(x => x.key === "marido-de-aluguel.prateleira");
  const other = SERVICE_PRICE_CATALOG.find(x => x.key === "marido-de-aluguel.porta-ajuste");
  const result = applyPriceOverrides([fixed, other], { [fixed.key]: { price: "R$ 1,00" }, [other.key]: { price: "R$ 199,99" } });
  assert.equal(result[0].price, "R$ 20,00/furo");
  assert.equal(result[1].price, "R$ 199,99");
});
