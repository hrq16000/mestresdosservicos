/**
 * Gate CI — imagens das rotas locais.
 * Falha o build quando:
 *  - um asset da galeria local não existe em disco;
 *  - falta crédito/licença no registro src/data/imageCredits.ts;
 *  - a galeria deixa de renderizar o crédito junto da imagem;
 *  - alguma <img> das rotas locais está sem alt, width, height ou loading.
 */
import { existsSync, readFileSync, readdirSync } from "fs";
import { resolve } from "path";
import { IMAGE_CREDITS } from "../src/data/imageCredits";

const ASSETS = resolve("src/assets/services");
const GALLERY = resolve("src/components/LocalServiceGallery.tsx");
const errors: string[] = [];

// 1. Assets existem e têm crédito/licença completos
const galleryFiles = [...readFileSync(GALLERY, "utf8").matchAll(/file:\s*"([^"]+)"/g)].map((m) => m[1]);
if (galleryFiles.length === 0) errors.push("Galeria local sem itens com `file` — registro de crédito impossível.");

for (const file of galleryFiles) {
  if (!existsSync(resolve(ASSETS, file))) errors.push(`Asset ausente (404 em produção): src/assets/services/${file}`);
  const credit = IMAGE_CREDITS.find((c) => c.file === file);
  if (!credit) errors.push(`Sem crédito/licença registrado: ${file}`);
  else {
    for (const field of ["credit", "license", "licenseUrl", "source"] as const) {
      if (!credit[field]?.trim()) errors.push(`Crédito incompleto (${field} vazio): ${file}`);
    }
    if (!credit.realPhoto) errors.push(`Imagem marcada como não-real (IA?) em rota local: ${file}`);
  }
}

// 2. Registro sem órfãos
for (const c of IMAGE_CREDITS) {
  if (!existsSync(resolve(ASSETS, c.file))) errors.push(`Registro de crédito aponta para arquivo inexistente: ${c.file}`);
}

// 3. Crédito visível na galeria (local correto: dentro do <figcaption>)
const galleryCode = readFileSync(GALLERY, "utf8");
const figcaption = galleryCode.slice(galleryCode.indexOf("<figcaption"), galleryCode.indexOf("</figcaption>"));
if (!/getImageCredit\(item\.file\)\?\.credit/.test(figcaption)) {
  errors.push("Crédito da foto não está renderizado dentro do <figcaption> da galeria local.");
}
if (!/ImageObject/.test(galleryCode)) errors.push("Galeria local sem schema ImageObject (crédito/licença).");

// 4. <img> das rotas locais com alt/width/height/loading
const LOCAL_FILES = [
  "src/components/LocalServiceGallery.tsx",
  "src/components/NeighborhoodPageTemplate.tsx",
  "src/components/BairroServicoPage.tsx",
  "src/components/LocationPageTemplate.tsx",
  "src/components/SiloLocalTemplate.tsx",
  "src/pages/TecnicosBairro.tsx",
  "src/pages/CapitalPage.tsx",
].filter((f) => existsSync(resolve(f)));

for (const f of LOCAL_FILES) {
  const code = readFileSync(resolve(f), "utf8");
  for (const tag of code.match(/<img[\s\S]*?\/>/g) ?? []) {
    const missing = ["alt", "width", "height", "loading"].filter((a) => !new RegExp(`${a}=`).test(tag));
    if (missing.length) errors.push(`${f}: <img> sem ${missing.join(", ")} → risco de CLS/a11y.`);
    if (/alt=\{`[^`]*`\}/.test(tag) === false && /alt="[^"]*"/.test(tag)) {
      errors.push(`${f}: alt estático (não localizado) em <img>.`);
    }
  }
}

const totalAssets = readdirSync(ASSETS).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).length;

if (errors.length) {
  console.error("❌ check:local-images falhou:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✅ check:local-images — ${galleryFiles.length} fotos locais com crédito/licença, ${totalAssets} assets no diretório, 0 problemas.`);
