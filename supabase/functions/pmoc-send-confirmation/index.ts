import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';

/**
 * Envia o e-mail de confirmação (double opt-in) do checklist PMOC.
 *
 * Estratégia:
 *  1) Se a infraestrutura de e-mails Lovable estiver pronta (template
 *     `pmoc-optin-confirmation` registrado), delega para
 *     `send-transactional-email`.
 *  2) Caso contrário, registra no `b2b_events` que ficou pendente
 *     (status `pmoc_email_pending`) e devolve 202. O usuário ainda
 *     consegue confirmar manualmente via link exibido na tela de sucesso
 *     do pré-cadastro.
 *
 * A função NUNCA quebra a UX — qualquer erro vira "pendente".
 */

const SITE = 'https://www.mestredosservicos.com.br';

interface Payload {
  email: string;
  nome: string;
  token: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  let payload: Payload;
  try {
    payload = await req.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  const { email, nome, token } = payload ?? {};
  if (!email || !token || !nome) return json({ error: 'missing_fields' }, 400);

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  const confirmUrl = `${SITE}/pmoc/verificar?token=${encodeURIComponent(token)}`;

  // Tenta enviar via send-transactional-email (Lovable Emails).
  try {
    const { error } = await supabase.functions.invoke('send-transactional-email', {
      body: {
        templateName: 'pmoc-optin-confirmation',
        recipientEmail: email,
        idempotencyKey: `pmoc-optin-${token}`,
        templateData: { nome, confirmUrl },
      },
    });
    if (error) throw error;
    await supabase.from('b2b_events').insert([
      {
        event_name: 'pmoc_email_sent',
        page_path: '/facilities/checklist-pmoc',
        metadata: { email, token_prefix: token.slice(0, 8) },
      },
    ]);
    return json({ ok: true, channel: 'email' });
  } catch (err) {
    // Fallback: registra como pendente. O usuário usa o link manual mostrado
    // na página de sucesso. Quando o e-mail estiver configurado, este caminho
    // some sozinho.
    await supabase.from('b2b_events').insert([
      {
        event_name: 'pmoc_email_pending',
        page_path: '/facilities/checklist-pmoc',
        metadata: { email, token_prefix: token.slice(0, 8), reason: String(err).slice(0, 200) },
      },
    ]);
    return json({ ok: true, channel: 'manual_link', confirmUrl }, 202);
  }
});