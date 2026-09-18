import { useCallback, useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Loader2, ShieldAlert, UserPlus, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useAccount } from "@/hooks/useAccount";
import { invokeFunction } from "@/lib/invokeFunction";

interface Staff {
  user_id: string;
  nome: string;
  whatsapp: string | null;
  ativo: boolean;
  created_at: string;
}

const AtendentesPanel = () => {
  const { session, ready, isAdmin, roles } = useAccount();
  const navigate = useNavigate();
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", password: "", whatsapp: "" });

  useEffect(() => {
    if (ready && !session) navigate("/auth?next=/admin/atendentes", { replace: true });
  }, [ready, session, navigate]);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await invokeFunction<{ staff: Staff[] }>("staff-admin", { body: { action: "list" } });
    if (error) toast.error("Não foi possível carregar os atendentes.");
    setStaff(data?.staff ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isAdmin) void load();
  }, [isAdmin, load]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await invokeFunction("staff-admin", { body: { action: "create", ...form } });
    setSaving(false);
    if (error) {
      toast.error(
        error.message === "senha_curta"
          ? "A senha precisa ter pelo menos 8 caracteres."
          : error.message === "email_invalido"
            ? "Informe um e-mail válido."
            : "Não foi possível criar o acesso.",
      );
      return;
    }
    toast.success("Atendente cadastrado. Envie o acesso a ele.");
    setForm({ nome: "", email: "", password: "", whatsapp: "" });
    void load();
  };

  const toggle = async (s: Staff, ativo: boolean) => {
    const { error } = await invokeFunction("staff-admin", { body: { action: "toggle", userId: s.user_id, ativo } });
    if (error) {
      toast.error("Não foi possível alterar.");
      return;
    }
    setStaff((prev) => prev.map((x) => (x.user_id === s.user_id ? { ...x, ativo } : x)));
  };

  if (!ready || (session && roles.length === 0 && loading)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-label="Carregando" />
      </div>
    );
  }
  if (!session) return null;
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main id="main-content" className="mx-auto max-w-md px-4 py-16 text-center">
          <ShieldAlert className="mx-auto mb-3 h-8 w-8 text-destructive" aria-hidden="true" />
          <h1 className="text-xl font-bold">Acesso restrito</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Atendentes | Painel</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Atendentes</h1>
          <Button variant="outline" size="sm" onClick={() => void load()}>
            <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
            Atualizar
          </Button>
        </div>

        <Card className="mb-8 p-5">
          <h2 className="mb-4 text-lg font-semibold">Novo acesso</h2>
          <form onSubmit={create} className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="staff-nome">Nome</Label>
              <Input id="staff-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="staff-email">E-mail de acesso</Label>
              <Input id="staff-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="staff-senha">Senha inicial</Label>
              <Input id="staff-senha" type="text" minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="staff-wpp">WhatsApp (opcional)</Label>
              <Input id="staff-wpp" inputMode="tel" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
                Cadastrar atendente
              </Button>
            </div>
          </form>
        </Card>

        {staff.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum atendente cadastrado ainda.</p>
        ) : (
          <ul className="space-y-3">
            {staff.map((s) => (
              <li key={s.user_id}>
                <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="font-medium">{s.nome}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.whatsapp ? `${s.whatsapp} · ` : ""}desde {new Date(s.created_at).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`ativo-${s.user_id}`} className="text-sm">
                      {s.ativo ? "Ativo" : "Inativo"}
                    </Label>
                    <Switch id={`ativo-${s.user_id}`} checked={s.ativo} onCheckedChange={(v) => void toggle(s, v)} />
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default AtendentesPanel;
