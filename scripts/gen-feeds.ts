/**
 * Gerador de feeds (RSS 2.0 + Atom 1.0) a partir de src/data/blogArticles.ts.
 *
 * Datas: usa exclusivamente `publishedAt`/`updatedAt` reais do artigo.
 * Nenhuma data de build é usada como sinal de atualização — `lastBuildDate`
 * e `<updated>` refletem a data mais recente de conteúdo publicado/revisado.
 */
import fs from "node:fs";
import path from "node:path";
import { ARTICLES, getArticleDates, getArticleCover, buildCoverSrc } from "../src/data/blogArticles";

const SITE = "https://www.mestredosservicos.com.br";
const ROOT = path.resolve(process.cwd(), "public");

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const toDate = (iso: string) => new Date(`${iso}T11:00:00Z`);
const rfc822 = (iso: string) => toDate(iso).toUTCString();
const rfc3339 = (iso: string) => toDate(iso).toISOString();

const items = ARTICLES.map((a) => {
  const { published, modified } = getArticleDates(a);
  const url = `${SITE}/blog/${a.slug}`;
  const coverRaw = getArticleCover(a);
  const cover = buildCoverSrc(coverRaw, 1200, 800);
  const image = cover.startsWith("http") ? cover : `${SITE}${cover.startsWith("/") ? "" : "/"}${cover}`;
  return { ...a, url, published, modified, image };
}).sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

const latest = items.reduce((acc, i) => (i.modified > acc ? i.modified : acc), items[0]?.published ?? "");

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog Mestre dos Serviços</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Guias e dicas práticas sobre serviços técnicos, reparos e manutenção residencial em Curitiba e região metropolitana.</description>
    <language>pt-BR</language>
    <lastBuildDate>${rfc822(latest)}</lastBuildDate>
${items
  .map(
    (i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${i.url}</link>
      <guid isPermaLink="true">${i.url}</guid>
      <pubDate>${rfc822(i.published)}</pubDate>
      <category>${esc(i.category)}</category>
      <description>${esc(i.excerpt)}</description>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="pt-BR">
  <title>Blog Mestre dos Serviços</title>
  <subtitle>Guias e dicas práticas sobre serviços técnicos, reparos e manutenção residencial em Curitiba e região metropolitana.</subtitle>
  <id>${SITE}/blog</id>
  <link rel="alternate" type="text/html" href="${SITE}/blog" />
  <link rel="self" type="application/atom+xml" href="${SITE}/atom.xml" />
  <updated>${rfc3339(latest)}</updated>
  <author><name>Mestre dos Serviços</name><uri>${SITE}</uri></author>
${items
  .map(
    (i) => `  <entry>
    <title>${esc(i.title)}</title>
    <id>${i.url}</id>
    <link rel="alternate" type="text/html" href="${i.url}" />
    <published>${rfc3339(i.published)}</published>
    <updated>${rfc3339(i.modified)}</updated>
    <category term="${esc(i.category)}" />
    <summary type="text">${esc(i.excerpt)}</summary>
    <link rel="enclosure" type="image/jpeg" href="${esc(i.image)}" />
  </entry>`,
  )
  .join("\n")}
</feed>
`;

fs.writeFileSync(path.join(ROOT, "rss.xml"), rss);
fs.writeFileSync(path.join(ROOT, "atom.xml"), atom);
console.log(`feeds: rss.xml + atom.xml gerados (${items.length} itens, updated=${latest})`);