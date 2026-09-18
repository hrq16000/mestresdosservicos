import { supabase } from "@/integrations/supabase/client";

/**
 * Contas de cliente usam o número do WhatsApp como identificador.
 * O Supabase Auth exige um e-mail, então derivamos um endereço determinístico
 * a partir do telefone normalizado — o cliente nunca o vê nem o digita.
 */
const CLIENT_EMAIL_DOMAIN = "clientes.mestredosservicos.com.br";

/** Só dígitos, sempre com DDI 55 quando o número vier no formato nacional. */
export function normalizePhone(raw: string): string {
  const digits = (raw || "").replace(/\D/g, "");
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return digits;
}

export function isValidPhone(raw: string): boolean {
  const n = normalizePhone(raw);
  return n.length >= 12 && n.length <= 13 && n.startsWith("55");
}

export function phoneToEmail(raw: string): string {
  return `${normalizePhone(raw)}@${CLIENT_EMAIL_DOMAIN}`;
}

export function formatPhone(raw: string): string {
  const n = normalizePhone(raw).replace(/^55/, "");
  if (n.length === 11) return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
  if (n.length === 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  return raw;
}

export type AccountResult = { ok: true } | { ok: false; message: string };

function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "WhatsApp ou senha incorretos.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "Já existe uma conta com este WhatsApp. Use a opção de entrar.";
  if (m.includes("password") && m.includes("6")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (m.includes("pwned") || m.includes("compromised"))
    return "Essa senha já apareceu em vazamentos. Escolha outra.";
  return message || "Não foi possível concluir. Tente novamente.";
}

/** Cria a conta do cliente e o perfil com o WhatsApp vinculado. */
export async function signUpCustomer(phone: string, password: string, nome?: string): Promise<AccountResult> {
  if (!isValidPhone(phone)) return { ok: false, message: "Informe um WhatsApp válido com DDD." };
  const { data, error } = await supabase.auth.signUp({
    email: phoneToEmail(phone),
    password,
    options: { data: { whatsapp: normalizePhone(phone), nome: nome ?? null } },
  });
  if (error) return { ok: false, message: friendlyError(error.message) };

  // Sem sessão imediata não dá para gravar o perfil (RLS exige auth.uid()).
  if (!data.session) {
    const signIn = await supabase.auth.signInWithPassword({
      email: phoneToEmail(phone),
      password,
    });
    if (signIn.error) return { ok: false, message: friendlyError(signIn.error.message) };
  }
  return ensureCustomerProfile(nome);
}

export async function signInCustomer(phone: string, password: string): Promise<AccountResult> {
  if (!isValidPhone(phone)) return { ok: false, message: "Informe um WhatsApp válido com DDD." };
  const { error } = await supabase.auth.signInWithPassword({
    email: phoneToEmail(phone),
    password,
  });
  if (error) return { ok: false, message: friendlyError(error.message) };
  return ensureCustomerProfile();
}

/**
 * Garante que existe o perfil do cliente. O gatilho do banco usa esse registro
 * para vincular as ordens de serviço abertas antes da criação da conta.
 */
export async function ensureCustomerProfile(nome?: string): Promise<AccountResult> {
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) return { ok: false, message: "Sessão não encontrada. Entre novamente." };

  const whatsapp = String(user.user_metadata?.["whatsapp"] ?? "") || normalizePhone(user.email?.split("@")[0] ?? "");
  if (!whatsapp) return { ok: false, message: "Não foi possível identificar seu WhatsApp." };

  const { data: existing } = await supabase
    .from("customer_profiles")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (existing) return { ok: true };

  const { error } = await supabase
    .from("customer_profiles")
    .insert({ user_id: user.id, whatsapp, nome: nome ?? (user.user_metadata?.["nome"] as string | null) ?? null });
  if (error) return { ok: false, message: friendlyError(error.message) };
  return { ok: true };
}

export async function signOutAccount() {
  await supabase.auth.signOut();
}
