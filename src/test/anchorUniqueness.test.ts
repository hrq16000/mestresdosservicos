import { describe, it, expect } from "vitest";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Para evitar IDs duplicados (que quebram a navegação por âncora e o aria-controls),
 * cada template/page que usa #servicos-no-bairro ou #atendemos-este-bairro deve
 * declarar o id no MÁXIMO uma vez.
 */
const TARGET_IDS = ["servicos-no-bairro", "atendemos-este-bairro"];
const FILES = [
  "src/components/NeighborhoodPageTemplate.tsx",
  "src/components/FurnitureAssemblyPageTemplate.tsx",
  "src/components/BairroServicoPage.tsx",
];

describe("Âncoras de bairro/serviço — unicidade por arquivo", () => {
  it.each(FILES)("%s — cada id declarado no máx. 1x", async (file) => {
    const content = await fs.readFile(path.resolve(file), "utf8");
    for (const id of TARGET_IDS) {
      const re = new RegExp(`id=["']${id}["']`, "g");
      const matches = content.match(re) || [];
      expect(matches.length, `#${id} aparece ${matches.length}x em ${file}`).toBeLessThanOrEqual(1);
    }
  });
});