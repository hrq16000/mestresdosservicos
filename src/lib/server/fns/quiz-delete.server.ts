import { createClient } from '@supabase/supabase-js'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

/**
 * Deleta um objeto do bucket privado `quiz-photos` e grava um registro de
 * auditoria em `storage_audit_log`. Requer JWT de usuário com role admin.
 */
const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const respond = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })

  try {
    if (req.method !== 'POST') return respond({ error: 'method_not_allowed' }, 405)

    const authHeader = req.headers.get('Authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return respond({ error: 'unauthorized' }, 401)
    }

    const url = process.env['SUPABASE_URL']!
    const anonKey = process.env['SUPABASE_ANON_KEY']!
    const serviceKey = process.env['SUPABASE_SERVICE_ROLE_KEY']!

    const authed = createClient(url, anonKey, {
      global: { headers: { Authorization: authHeader } },
    })
    const token = authHeader.replace('Bearer ', '')
    const { data: claims, error: claimsErr } = await authed.auth.getClaims(token)
    if (claimsErr || !claims?.claims?.sub) return respond({ error: 'unauthorized' }, 401)

    const admin = createClient(url, serviceKey)
    const { data: hasRole } = await admin.rpc('has_role', {
      _user_id: claims.claims.sub,
      _role: 'admin',
    })
    if (!hasRole) return respond({ error: 'forbidden' }, 403)

    const body = await req.json().catch(() => null) as { path?: string; reason?: string } | null
    const path: string | undefined = body?.path
    if (!path || typeof path !== 'string' || path.length > 500) {
      return respond({ error: 'invalid_path' }, 400)
    }

    const { error: delErr } = await admin.storage.from('quiz-photos').remove([path])
    if (delErr) return respond({ error: `delete_failed: ${delErr.message}` }, 500)

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('cf-connecting-ip') ||
      null
    await admin.from('storage_audit_log').insert({
      bucket: 'quiz-photos',
      object_path: path,
      action: 'delete',
      actor_role: 'admin',
      actor_id: claims.claims.sub,
      ip_address: ip,
      user_agent: req.headers.get('user-agent')?.slice(0, 500) || null,
      metadata: { reason: body?.reason ?? null },
    })

    return respond({ ok: true, path })
  } catch (e) {
    console.error('[quiz-delete] error:', e)
    return respond({ error: (e as Error).message || 'internal_error' }, 500)
  }
}

export default handler
