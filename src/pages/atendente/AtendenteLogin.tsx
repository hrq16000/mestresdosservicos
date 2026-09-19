import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useNavigate } from "@/lib/router-compat";
import { BriefcaseBusiness, Loader2, LogIn, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AtendenteLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/atendente", { replace: true });
    });
  }, [navigate]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error || !data.user) {
      setLoading(false);
      toast.error("E-mail ou senha incorretos.");
      return;
    }

    const [{ data: role }, { data: profile }] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "atendente").maybeSingle(),
      supabase.from("staff_profiles").select("ativo").eq("user_id", data.user.id).maybeSingle(),
    ]);
    if (!role || profile?.ativo !== true) {
      await supabase.auth.signOut();
      setLoading(false);
      toast.error("Esta conta não possui acesso ativo de atendente.");
      return;
    }
    navigate("/atendente", { replace: true });
  };

  return (
    <div className="min-h-screen bg-muted/30 px-4 py-10">
      <Helmet>
        <title>Entrada do atendente | Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <main id="main-content" className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md items-center">
        <Card className="w-full p-6 sm:p-8">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <BriefcaseBusiness className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold">Painel do atendente</h1>
            <p className="mt-1 text-sm text-muted-foreground">Acesse somente as ordens atribuídas a você.</p>
          </div>
          <form className="space-y-4" onSubmit={submit}>
            <div>
              <Label htmlFor="staff-login-email">E-mail</Label>
              <Input id="staff-login-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div>
              <Label htmlFor="staff-login-password">Senha</Label>
              <Input id="staff-login-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} required />
            </div>
            <Button className="h-12 w-full text-base" type="submit" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <LogIn className="mr-2 h-5 w-5" />}
              {loading ? "Entrando…" : "Entrar nas ordens"}
            </Button>
          </form>
          <p className="mt-5 flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            O acesso é criado e pode ser desativado pela administração.
          </p>
        </Card>
      </main>
    </div>
  );
}