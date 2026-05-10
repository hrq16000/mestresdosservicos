const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE = "https://www.mestredosservicos.com.br";
const HOST = "www.mestredosservicos.com.br";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const { paths } = (await req.json().catch(() => ({}))) as { paths?: string[] };
    const key = (Deno.env.get("INDEXNOW_KEY") || "").trim();
    if (!key) {
      return new Response(
        JSON.stringify({ ok: false, skipped: true, reason: "INDEXNOW_KEY not configured" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const list = (paths?.length ? paths : ["/"]).slice(0, 50);
    const urlList = list.map((p) => `${SITE}${p === "/" ? "" : p}`);
    const body = { host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList };
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await r.text().catch(() => "");
    console.log("indexnow response", r.status, text.slice(0, 300));
    return new Response(
      JSON.stringify({ ok: r.ok, status: r.status, count: urlList.length, body: text.slice(0, 300) }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});