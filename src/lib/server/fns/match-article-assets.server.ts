import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const BUCKET = "article-assets";

// Slugs aceitáveis vêm do client (lista de posts conhecida) ou são inferidos de pasta.
interface ReqBody {
  slugs: string[]; // lista de slugs válidos (ex.: posts de Informática)
  prefix?: string; // pasta opcional dentro do bucket
  dryRun?: boolean;
  /** Score mínimo para aceitar um match (default 40). */
  threshold?: number;
  /** Margem mínima entre o melhor e o segundo melhor score (default 10). */
  minMargin?: number;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const tokens = (s: string) => norm(s).split("-").filter((t) => t.length >= 3);

const score = (fileName: string, folder: string, slug: string): number => {
  const fn = norm(fileName.replace(/\.[a-z0-9]+$/i, ""));
  const fo = norm(folder);
  const sl = norm(slug);
  if (!sl) return 0;
  let s = 0;
  if (fn === sl) s += 100;
  if (fn.includes(sl)) s += 60;
  if (fo === sl || fo.endsWith(`/${sl}`)) s += 80;
  if (fo.includes(sl)) s += 30;
  // overlap por tokens
  const fnT = new Set(tokens(fn));
  const foT = new Set(tokens(fo));
  const slT = tokens(sl);
  let overlap = 0;
  for (const t of slT) if (fnT.has(t) || foT.has(t)) overlap++;
  if (slT.length) s += (overlap / slT.length) * 40;
  return Math.round(s * 100) / 100;
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabaseUrl = process.env['SUPABASE_URL']!;
    const serviceKey = process.env['SUPABASE_SERVICE_ROLE_KEY']!;
    const authHeader = req.headers.get("Authorization") || "";
    if (!authHeader.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Verificar admin via cliente do usuário
    const userClient = createClient(supabaseUrl, process.env['SUPABASE_ANON_KEY']!, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) {
      return new Response(JSON.stringify({ error: "unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { data: isAdmin } = await userClient.rpc("has_role", { _user_id: user.id, _role: "admin" });
    if (!isAdmin) {
      return new Response(JSON.stringify({ error: "forbidden" }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = (await req.json()) as ReqBody;
    const slugs = Array.isArray(body.slugs) ? body.slugs.filter(Boolean) : [];
    if (slugs.length === 0) {
      return new Response(JSON.stringify({ error: "slugs vazio" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const admin = createClient(supabaseUrl, serviceKey);

    const threshold = typeof body.threshold === "number" ? body.threshold : 40;
    const minMargin = typeof body.minMargin === "number" ? body.minMargin : 10;

    // Lista recursiva do bucket
    const visited: string[] = [];
    const queue: string[] = [body.prefix || ""];
    type Obj = { name: string; metadata: { size?: number } | null; folder: string };
    const objects: Obj[] = [];
    while (queue.length) {
      const path = queue.shift()!;
      const { data, error } = await admin.storage.from(BUCKET).list(path, { limit: 1000 });
      if (error) throw error;
      visited.push(path);
      for (const it of data || []) {
        const full = path ? `${path}/${it.name}` : it.name;
        if (it.id === null && !it.metadata) {
          // pasta
          if (!visited.includes(full)) queue.push(full);
        } else {
          objects.push({ name: it.name, metadata: it.metadata as any, folder: path });
        }
      }
    }

    const results: Array<{ file_path: string; matched_slug: string | null; score: number }> = [];
    for (const o of objects) {
      const file_path = o.folder ? `${o.folder}/${o.name}` : o.name;
      let best: { slug: string | null; sc: number } = { slug: "" as string | null, sc: 0 };
      let second = 0;
      for (const sl of slugs) {
        const sc = score(o.name, o.folder, sl);
        if (sc > best.sc) { second = best.sc; best = { slug: sl, sc }; }
        else if (sc > second) second = sc;
      }
      const margin = best.sc - second;
      const matched = best.sc >= threshold && margin >= minMargin ? best.slug : null;
      results.push({ file_path, matched_slug: matched, score: best.sc });

      if (!body.dryRun) {
        await admin.from("article_assets").upsert({
          file_path,
          file_name: o.name,
          file_size: o.metadata?.size ?? null,
          folder: o.folder,
          matched_slug: matched,
          match_score: best.sc,
          match_method: `name+folder+size t${threshold} m${minMargin}`,
          status: matched ? "matched" : "unmatched",
        }, { onConflict: "file_path" });
      }
    }

    return new Response(JSON.stringify({
      total: objects.length,
      matched: results.filter((r) => r.matched_slug).length,
      threshold,
      minMargin,
      results,
    }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String((e as Error).message || e) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

export default handler;
