import { useEffect, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useNavigate } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, LogIn, UserPlus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { signInCustomer, signUpCustomer, isValidPhone } from "@/lib/accountAuth";

const ClienteLogin = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [phone, setPhone] = useState("");
  const [nome, setNome] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/cliente", { replace: true });
    });
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhone(phone)) {
      toast.error("Informe o WhatsApp com DDD, por exemplo (41) 99999-9999.");
      return;
    }
    if (password.length < 6) {
      toast.error("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    setLoading(true);
    const result =
      mode === "signup"
        ? await signUpCustomer(phone, password, nome.trim() || undefined)
        : await signInCustomer(phone, password);
    setLoading(false);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(mode === "signup" ? "Conta criada com sucesso." : "Bem-vindo de volta.");
    navigate("/cliente", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Área do cliente | Mestre dos Serviços</title>
        <meta name="description" content="Entre com seu WhatsApp para acompanhar suas ordens de serviço e triagens." />
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-md px-4 py-10">
        <h1 className="mb-2 text-2xl font-bold">Área do cliente</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Acompanhe suas ordens de serviço sem precisar digitar o protocolo a cada consulta.
        </p>
        <Card className="p-5">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label htmlFor="cliente-phone">Seu WhatsApp</Label>
              <Input
                id="cliente-phone"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(41) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            {mode === "signup" && (
              <div>
                <Label htmlFor="cliente-nome">Seu nome</Label>
                <Input
                  id="cliente-nome"
                  autoComplete="name"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Como devemos chamar você"
                />
              </div>
            )}
            <div>
              <Label htmlFor="cliente-senha">Senha</Label>
              <Input
                id="cliente-senha"
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Mínimo de 6 caracteres. A senha protege seus dados de atendimento.
              </p>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : mode === "signup" ? <UserPlus className="mr-2 h-4 w-4" /> : <LogIn className="mr-2 h-4 w-4" />}
              {mode === "signup" ? "Criar conta" : "Entrar"}
            </Button>
          </form>
          <button
            type="button"
            className="mt-4 w-full text-sm text-primary underline underline-offset-4"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
          >
            {mode === "login" ? "Ainda não tenho conta" : "Já tenho conta"}
          </button>
        </Card>
        <p className="mt-6 flex items-start gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Ao criar a conta com o mesmo WhatsApp usado no atendimento, suas ordens anteriores aparecem automaticamente.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default ClienteLogin;
