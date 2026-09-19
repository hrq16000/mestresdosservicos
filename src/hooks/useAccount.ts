import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type AccountRole = "admin" | "atendente" | "cliente" | "moderator" | "user";

export interface AccountState {
  session: Session | null;
  /** false enquanto a sessão ainda não foi lida do armazenamento local. */
  ready: boolean;
  roles: AccountRole[];
  isAdmin: boolean;
  isStaff: boolean;
  staffActive: boolean;
  customerPhone: string | null;
}

/**
 * Sessão + perfis do usuário logado. Serve tanto para clientes quanto para
 * atendentes — a separação de dados é garantida pelas regras do banco.
 */
export function useAccount(): AccountState {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [roles, setRoles] = useState<AccountRole[]>([]);
  const [staffActive, setStaffActive] = useState(false);
  const [customerPhone, setCustomerPhone] = useState<string | null>(null);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setRoles([]);
      setStaffActive(false);
      setCustomerPhone(null);
      return;
    }
    let active = true;
    (async () => {
      const [{ data: roleRows }, { data: profile }, { data: staffProfile }] = await Promise.all([
        supabase.from("user_roles").select("role").eq("user_id", session.user.id),
        supabase.from("customer_profiles").select("whatsapp").eq("user_id", session.user.id).maybeSingle(),
        supabase.from("staff_profiles").select("ativo").eq("user_id", session.user.id).maybeSingle(),
      ]);
      if (!active) return;
      setRoles(((roleRows ?? []) as { role: AccountRole }[]).map((r) => r.role));
      setStaffActive(staffProfile?.ativo === true);
      setCustomerPhone(profile?.whatsapp ?? null);
    })();
    return () => {
      active = false;
    };
  }, [session]);

  return {
    session,
    ready,
    roles,
    isAdmin: roles.includes("admin"),
    isStaff: roles.includes("atendente"),
    staffActive,
    customerPhone,
  };
}
