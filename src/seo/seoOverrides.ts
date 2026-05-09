import { z } from "zod";

/**
 * Schema da tabela `seo_overrides` no Supabase.
 * Mantenha em sincronia com a migration correspondente.
 */
export const SeoOverrideSchema = z.object({
  path: z.string().min(1),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  keywords: z.string().nullable().optional(),
  og_image: z.string().nullable().optional(),
});

export const SeoOverridesArraySchema = z.array(SeoOverrideSchema);

export type SeoOverride = z.infer<typeof SeoOverrideSchema>;

export interface FetchOverridesOptions {
  url?: string;
  key?: string;
  /** Se true, lança erro quando a resposta não bate com o schema. Default: true. */
  strict?: boolean;
  /** Logger injetável para testes. Default: console. */
  logger?: Pick<Console, "warn" | "error" | "info">;
}

export interface FetchOverridesResult {
  overrides: SeoOverride[];
  source: "api" | "offline" | "empty";
  warning?: string;
}

const DEFAULT_URL = "https://vylpjfshosvsyntqwbmc.supabase.co";
const DEFAULT_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k";

/**
 * Busca os SEO overrides do Supabase, valida com Zod e retorna SeoOverride[]
 * de forma garantida (sem casts no chamador).
 *
 * Em modo `strict: true` (default), uma resposta inválida lança erro com
 * mensagem acionável — útil para falhar a build cedo no CI.
 * Em `strict: false`, registra warning e retorna lista vazia (modo offline).
 */
export async function fetchSeoOverrides(
  opts: FetchOverridesOptions = {},
): Promise<FetchOverridesResult> {
  const url = opts.url ?? process.env.VITE_SUPABASE_URL ?? DEFAULT_URL;
  const key = opts.key ?? process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? DEFAULT_KEY;
  const strict = opts.strict ?? true;
  const log = opts.logger ?? console;

  const endpoint = `${url}/rest/v1/seo_overrides?select=path,title,description,keywords,og_image`;

  let raw: unknown;
  try {
    const r = await fetch(endpoint, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!r.ok) {
      const msg = `[seo-overrides] API respondeu ${r.status} ${r.statusText} em ${endpoint}`;
      if (strict) throw new Error(msg);
      log.warn(`${msg} — usando lista vazia (offline mode).`);
      return { overrides: [], source: "empty", warning: msg };
    }
    raw = await r.json();
  } catch (err) {
    const msg = `[seo-overrides] Falha de rede ao buscar overrides: ${
      err instanceof Error ? err.message : String(err)
    }`;
    if (strict) throw new Error(msg);
    log.warn(`${msg} — seguindo em modo offline.`);
    return { overrides: [], source: "offline", warning: msg };
  }

  const parsed = SeoOverridesArraySchema.safeParse(raw);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .slice(0, 5)
      .map((i) => `  • ${i.path.join(".") || "<root>"}: ${i.message}`)
      .join("\n");
    const msg =
      `[seo-overrides] Resposta inválida da API — schema SeoOverride[] não bate.\n` +
      `Endpoint: ${endpoint}\nProblemas:\n${issues}`;
    if (strict) throw new Error(msg);
    log.error(msg);
    return { overrides: [], source: "empty", warning: msg };
  }

  return { overrides: parsed.data, source: "api" };
}

/** Conveniência: retorna um Map<path, SeoOverride>. */
export async function fetchSeoOverridesMap(
  opts: FetchOverridesOptions = {},
): Promise<Map<string, SeoOverride>> {
  const { overrides } = await fetchSeoOverrides(opts);
  const map = new Map<string, SeoOverride>();
  for (const o of overrides) map.set(o.path, o);
  return map;
}