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
test("furo unitário: subtotal de R$ 20, sem desconto automático", () => {
  assert.equal(estimateInstallation({ ...original, items: [{ item: "smallPicture", quantity: 1 }] }).cents, 2000);
});
test("concreto, drywall, outros ou parede desconhecida exigem avaliação", () => {
  for (const surface of ["concrete", "drywall", "other", "unknown"])
    assert.equal(estimateInstallation({ ...original, surface }).reason, "unpriced-surface");
});
test("tempo: blocos completos/iniciados; sem cobrança de furos cumulativa", () => {
  for (const [minutes, blocks] of [[1,1],[20,1],[21,2],[40,2],[60,3],[90,5]]) {
    const r = estimateInstallation({ mode: "time", minutes, items: original.items });
    assert.equal(r.blocks, blocks);
    assert.equal(r.cents, blocks * 10000);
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
