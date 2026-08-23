import { createClient } from '@supabase/supabase-js'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const ALLOWED = [
  'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif',
  'video/mp4', 'video/quicktime', 'video/webm', 'video/x-matroska', 'video/3gpp',
]
const MAX_BYTES = 50 * 1024 * 1024 // 50MB (acomoda vídeos curtos da triagem)
const MAX_NAME_LEN = 180
const SIGNED_URL_TTL = 60 * 60 * 24 * 7 // 7 days

type FailCode =
  | 'method_not_allowed'
  | 'missing_file'
  | 'invalid_type'
  | 'file_too_large'
  | 'name_too_long'
  | 'upload_failed'
  | 'internal_error'

const fail = (code: FailCode, message: string, status: number, step: string = 'upload') =>
  new Response(
    JSON.stringify({ error: message, code, step }),
    { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
  )

const humanSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    if (req.method !== 'POST') {
      return fail('method_not_allowed', 'Método não suportado.', 405)
    }

    let form: FormData
    try {
      form = await req.formData()
    } catch {
      return fail('missing_file', 'Não foi possível ler o arquivo enviado.', 400)
    }
    const file = form.get('file')
    if (!(file instanceof File)) {
      return fail('missing_file', 'Anexe um arquivo (vídeo ou imagem) para enviar.', 400)
    }
    if (file.name.length > MAX_NAME_LEN) {
      return fail(
        'name_too_long',
        'Nome do arquivo é muito longo. Renomeie e tente novamente.',
        400,
      )
    }
    if (!ALLOWED.includes(file.type)) {
      return fail(
        'invalid_type',
        `Formato "${file.type || 'desconhecido'}" não suportado. Envie MP4, MOV, WebM, JPG, PNG, WebP ou HEIC.`,
        415,
      )
    }
    if (file.size > MAX_BYTES) {
      return fail(
        'file_too_large',
        `Arquivo de ${humanSize(file.size)} excede o limite de ${humanSize(MAX_BYTES)}. Reduza o vídeo e tente novamente.`,
        413,
      )
    }

    const url = process.env['SUPABASE_URL']!
    const serviceKey = process.env['SUPABASE_SERVICE_ROLE_KEY']!
    const admin = createClient(url, serviceKey)

    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')
    const id = crypto.randomUUID()
    const path = `${new Date().toISOString().slice(0, 10)}/${id}.${ext}`

    const { error: upErr } = await admin.storage
      .from('quiz-photos')
      .upload(path, file, { contentType: file.type, upsert: false })
    if (upErr) {
      return fail('upload_failed', `Falha no envio: ${upErr.message}`, 500)
    }

    // Bucket é privado — geramos URL assinada de longa duração (1 ano) para
    // uso pelos admins que precisam abrir a foto original. O path é armazenado
    // junto para permitir regenerar assinaturas quando expirar.
    const { data: signed, error: signErr } = await admin.storage
      .from('quiz-photos')
      .createSignedUrl(path, 60 * 60 * 24 * 365)
    if (signErr || !signed?.signedUrl) {
      return fail('upload_failed' as FailCode, `Falha ao assinar URL: ${signErr?.message ?? 'desconhecido'}`, 500)
    }
    // Registro de auditoria — best-effort, nunca bloqueia o upload.
    try {
      const ip =
        req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        req.headers.get('cf-connecting-ip') ||
        null
      await admin.from('storage_audit_log').insert({
        bucket: 'quiz-photos',
        object_path: path,
        action: 'upload',
        actor_role: 'service_role',
        ip_address: ip,
        user_agent: req.headers.get('user-agent')?.slice(0, 500) || null,
        metadata: {
          size: file.size,
          type: file.type,
          name: file.name.slice(0, 180),
        },
      })
    } catch (auditErr) {
      console.error('[quiz-upload] audit log failed:', auditErr)
    }
    return new Response(JSON.stringify({ url: signed.signedUrl, path }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (e) {
    return fail('internal_error', (e as Error).message || 'Erro interno.', 500)
  }
}

export default handler
