import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Lock, LogIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";

const Auth = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const rawNext = searchParams.get("next") ?? "";
  const nextPath = /^\/(?!\/)/.test(rawNext) ? rawNext : "/admin";

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        const savedNext = sessionStorage.getItem("mds_oauth_next");
        sessionStorage.removeItem("mds_oauth_next");
        navigate(savedNext && /^\/(?!\/)/.test(savedNext) ? savedNext : nextPath, { replace: true });
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) navigate(nextPath, { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate, nextPath]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      sessionStorage.setItem("mds_oauth_next", nextPath);
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: `${window.location.origin}/auth`,
        extraParams: { prompt: "select_account" },
      });
      if (result.error) throw result.error;
      if (!result.redirected) navigate(nextPath, { replace: true });
    } catch (err: unknown) {
      toast({
        title: "Não foi possível entrar",
        description: err instanceof Error ? err.message : "Tente novamente.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Acesso Restrito | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
        <Card className="w-full max-w-md p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Entrar no painel administrativo</h1>
            <p className="text-sm text-muted-foreground text-center mt-1">
              Área restrita do Mestre dos Serviços
            </p>
          </div>

          <Button type="button" className="w-full gap-2" disabled={loading} onClick={() => void handleGoogleLogin()}>
            <LogIn className="h-4 w-4" />
            {loading ? "Abrindo o Google…" : "Continuar com Google"}
          </Button>

          <p className="mt-4 text-center text-xs text-muted-foreground">Use a conta Google autorizada pela administração.</p>

          <Button asChild variant="outline" className="mt-3 w-full">
            <Link to="/entrar-atendente">Sou atendente</Link>
          </Button>

          <div className="mt-6 text-center">
            <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
              ← Voltar ao site
            </Link>
          </div>
        </Card>
      </div>
    </>
  );
};

export default Auth;