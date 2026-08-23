import { createClient } from '@supabase/supabase-js'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

/** Rate limit simples em memória: protege contra enumeração de telefones. */
const HITS = new Map<string, number[]>()
const WINDOW_MS = 60_000
const MAX_HITS = 8
const rateLimited = (ip: string) => {
  const now = Date.now()
  const arr = (HITS.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  arr.push(now)
  HITS.set(ip, arr)
  if (HITS.size > 5000) HITS.clear()
  return arr.length > MAX_HITS
}

const STEP_ORDER = ['recebida', 'em_diagnostico', 'enviada_parceiro', 'concluida'] as const
const STEP_LABEL: Record<string, string> = {
  recebida: 'Recebida',
  em_diagnostico: 'Em diagnóstico',
  enviada_parceiro: 'Enviada ao parceiro',
  concluida: 'Concluída',
  cancelada: 'Cancelada',
}
/** SLA alvo (horas) para sair de cada etapa. */
const STEP_SLA_HOURS: Record<string, number> = {
  recebida: 24,
  em_diagnostico: 48,
  enviada_parceiro: 72,
}

type Media = { url: string; name?: string; type?: string; path?: string }

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Método não suportado.' }, 405)

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('cf-connecting-ip') ||
    'unknown'
  if (rateLimited(ip)) {
    return json({ error: 'Muitas consultas seguidas. Aguarde um minuto e tente novamente.', code: 'rate_limited' }, 429)
  }

  try {
    const startedAt = Date.now()
    const body = (await req.json().catch(() => null)) as { phone?: string; consent?: boolean } | null
    const digits = (body?.phone ?? '').replace(/\D/g, '')
    const local = digits.replace(/^55/, '')
    if (local.length < 10 || local.length > 11) {
      return json({ error: 'Informe o WhatsApp com DDD (10 ou 11 dígitos).', code: 'invalid_phone' }, 400)
    }
    if (body?.consent !== true) {
      return json(
        { error: 'É necessário aceitar o aviso de privacidade para consultar os dados da OS.', code: 'consent_required' },
        400,
      )
    }
    // chave de comparação: DDD + 8 últimos dígitos (ignora o 9 extra)
    const ddd = local.slice(0, 2)
    const last8 = local.slice(-8)

    const admin = createClient(process.env['SUPABASE_URL']!, process.env['SUPABASE_SERVICE_ROLE_KEY']!)

    const { data, error } = await admin
      .from('service_orders')
      .select('protocol,name,whatsapp,description,address,status,created_at,status_updated_at,admin_notes,media_refs')
      .order('created_at', { ascending: false })
      .limit(200)
    if (error) throw error

    const matches = (data ?? []).filter((row) => {
      const d = String(row.whatsapp ?? '').replace(/\D/g, '').replace(/^55/, '')
      return d.slice(0, 2) === ddd && d.slice(-8) === last8
    }).slice(0, 10)

    const orders = await Promise.all(
      matches.map(async (row) => {
        const refs = (Array.isArray(row.media_refs) ? row.media_refs : []) as Media[]
        const media = await Promise.all(
          refs.slice(0, 12).map(async (m) => {
            let url = m?.url ?? ''
            if (m?.path) {
              const { data: signed } = await admin.storage
                .from('quiz-photos')
                .createSignedUrl(m.path, 60 * 60 * 6)
              if (signed?.signedUrl) url = signed.signedUrl
            }
            return { url, name: m?.name ?? 'anexo', type: m?.type ?? 'image/jpeg' }
          }),
        )
        const status = String(row.status)
        const idx = STEP_ORDER.indexOf(status as typeof STEP_ORDER[number])
        const canceled = status === 'cancelada'
        const progress = canceled ? 0 : Math.round((((idx < 0 ? 0 : idx) + 1) / STEP_ORDER.length) * 100)
        const slaHours = STEP_SLA_HOURS[status]
        const since = new Date(row.status_updated_at ?? row.created_at).getTime()
        const elapsedH = (Date.now() - since) / 3_600_000
        const slaRatio = slaHours ? Math.min(elapsedH / slaHours, 2) : null
        const etaISO = slaHours ? new Date(since + slaHours * 3_600_000).toISOString() : null

        return {
          protocol: row.protocol,
          name: String(row.name ?? '').split(' ')[0] ?? '',
          status,
          status_label: STEP_LABEL[status] ?? status,
          created_at: row.created_at,
          status_updated_at: row.status_updated_at,
          description: row.description,
          address: row.address,
          admin_notes: row.admin_notes,
          media,
          progress,
          sla_hours: slaHours ?? null,
          sla_ratio: slaRatio,
          sla_state: slaRatio === null ? 'none' : slaRatio >= 1 ? 'late' : slaRatio >= 0.75 ? 'due_soon' : 'on_track',
          eta: etaISO,
        }
      }),
    )

    // Auditoria de acesso (LGPD): quem consultou, quando, de onde e o que foi exibido.
    const maskedPhone = `(${ddd}) ****-${last8.slice(-4)}`
    const viewedFields = [
      'timeline',
      ...(orders.some((o) => o.description) ? ['sintomas'] : []),
      ...(orders.some((o) => o.media.length > 0) ? ['anexos'] : []),
      ...(orders.some((o) => o.admin_notes) ? ['observacoes'] : []),
    ]
    await admin.from('os_lookup_audit').insert({
      phone_masked: maskedPhone,
      ip_address: ip,
      user_agent: req.headers.get('user-agent'),
      protocols: orders.map((o) => o.protocol),
      results_count: orders.length,
      viewed_fields: viewedFields,
      consent: true,
      outcome: orders.length ? 'ok' : 'not_found',
      duration_ms: Date.now() - startedAt,
    }).then(({ error: auditError }) => {
      if (auditError) console.error('[os-status-lookup] audit', auditError)
    })

    return json({ orders, count: orders.length })
  } catch (err) {
    console.error('[os-status-lookup]', err)
    return json({ error: 'Não foi possível consultar agora. Tente novamente em instantes.', code: 'server_error' }, 500)
  }
}

export default handler
