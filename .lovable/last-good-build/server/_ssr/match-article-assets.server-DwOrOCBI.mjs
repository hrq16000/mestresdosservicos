import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/match-article-assets.server-DwOrOCBI.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type"
};
var BUCKET = "article-assets";
var norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var tokens = (s) => norm(s).split("-").filter((t) => t.length >= 3);
var score = (fileName, folder, slug) => {
	const fn = norm(fileName.replace(/\.[a-z0-9]+$/i, ""));
	const fo = norm(folder);
	const sl = norm(slug);
	if (!sl) return 0;
	let s = 0;
	if (fn === sl) s += 100;
	if (fn.includes(sl)) s += 60;
	if (fo === sl || fo.endsWith(`/${sl}`)) s += 80;
	if (fo.includes(sl)) s += 30;
	const fnT = new Set(tokens(fn));
	const foT = new Set(tokens(fo));
	const slT = tokens(sl);
	let overlap = 0;
	for (const t of slT) if (fnT.has(t) || foT.has(t)) overlap++;
	if (slT.length) s += overlap / slT.length * 40;
	return Math.round(s * 100) / 100;
};
var handler = async (req) => {
	if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
	try {
		const supabaseUrl = processModule.env["SUPABASE_URL"];
		const serviceKey = processModule.env["SUPABASE_SERVICE_ROLE_KEY"];
		const authHeader = req.headers.get("Authorization") || "";
		if (!authHeader.startsWith("Bearer ")) return new Response(JSON.stringify({ error: "unauthorized" }), {
			status: 401,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const userClient = createClient(supabaseUrl, processModule.env["SUPABASE_ANON_KEY"], { global: { headers: { Authorization: authHeader } } });
		const { data: { user } } = await userClient.auth.getUser();
		if (!user) return new Response(JSON.stringify({ error: "unauthorized" }), {
			status: 401,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const { data: isAdmin } = await userClient.rpc("has_role", {
			_user_id: user.id,
			_role: "admin"
		});
		if (!isAdmin) return new Response(JSON.stringify({ error: "forbidden" }), {
			status: 403,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const body = await req.json();
		const slugs = Array.isArray(body.slugs) ? body.slugs.filter(Boolean) : [];
		if (slugs.length === 0) return new Response(JSON.stringify({ error: "slugs vazio" }), {
			status: 400,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const admin = createClient(supabaseUrl, serviceKey);
		const threshold = typeof body.threshold === "number" ? body.threshold : 40;
		const minMargin = typeof body.minMargin === "number" ? body.minMargin : 10;
		const visited = [];
		const queue = [body.prefix || ""];
		const objects = [];
		while (queue.length) {
			const path = queue.shift();
			const { data, error } = await admin.storage.from(BUCKET).list(path, { limit: 1e3 });
			if (error) throw error;
			visited.push(path);
			for (const it of data || []) {
				const full = path ? `${path}/${it.name}` : it.name;
				if (it.id === null && !it.metadata) {
					if (!visited.includes(full)) queue.push(full);
				} else objects.push({
					name: it.name,
					metadata: it.metadata,
					folder: path
				});
			}
		}
		const results = [];
		for (const o of objects) {
			const file_path = o.folder ? `${o.folder}/${o.name}` : o.name;
			let best = {
				slug: "",
				sc: 0
			};
			let second = 0;
			for (const sl of slugs) {
				const sc = score(o.name, o.folder, sl);
				if (sc > best.sc) {
					second = best.sc;
					best = {
						slug: sl,
						sc
					};
				} else if (sc > second) second = sc;
			}
			const margin = best.sc - second;
			const matched = best.sc >= threshold && margin >= minMargin ? best.slug : null;
			results.push({
				file_path,
				matched_slug: matched,
				score: best.sc
			});
			if (!body.dryRun) await admin.from("article_assets").upsert({
				file_path,
				file_name: o.name,
				file_size: o.metadata?.size ?? null,
				folder: o.folder,
				matched_slug: matched,
				match_score: best.sc,
				match_method: `name+folder+size t${threshold} m${minMargin}`,
				status: matched ? "matched" : "unmatched"
			}, { onConflict: "file_path" });
		}
		return new Response(JSON.stringify({
			total: objects.length,
			matched: results.filter((r) => r.matched_slug).length,
			threshold,
			minMargin,
			results
		}), { headers: {
			...corsHeaders,
			"Content-Type": "application/json"
		} });
	} catch (e) {
		return new Response(JSON.stringify({ error: String(e.message || e) }), {
			status: 500,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	}
};
//#endregion
export { handler as default };
