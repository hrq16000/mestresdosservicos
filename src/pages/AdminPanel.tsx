import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SocialProofControl } from "@/components/SocialProofNotifications";
import { Settings, Bell, Info, FileText, LogOut, Loader2, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Session } from "@supabase/supabase-js";

interface TermRecord {
  id: string;
  nome: string;
  telefone: string;
  email: string | null;
  servico: string | null;
  accepted_at: string;
  terms_version: string;
}

const AdminPanel = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [records, setRecords] = useState<TermRecord[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setAuthChecked(true);
    });
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setAuthChecked(true);
      if (!s) navigate("/auth", { replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  const loadRecords = async () => {
    setLoadingRecords(true);
    const { data, error } = await supabase
      .from("terms_acceptance")
      .select("*")
      .order("accepted_at", { ascending: false })
      .limit(200);
    if (!error && data) setRecords(data as TermRecord[]);
    setLoadingRecords(false);
  };

  useEffect(() => {
    if (session) loadRecords();
  }, [session]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <>
      <Helmet>
        <title>Painel de Configurações | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 bg-muted/20">
          <div className="container max-w-5xl">
            <div className="flex items-center justify-between gap-3 mb-8 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Painel Administrativo</h1>
                  <p className="text-muted-foreground text-sm">Logado como {session.user.email}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="h-4 w-4" /> Sair
              </Button>
            </div>

            <div className="space-y-6">
              {/* Registros de Aceite */}
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">
                      Aceites de Termos ({records.length})
                    </h2>
                  </div>
                  <Button variant="outline" size="sm" onClick={loadRecords} disabled={loadingRecords} className="gap-2">
                    <RefreshCw className={`h-4 w-4 ${loadingRecords ? "animate-spin" : ""}`} /> Atualizar
                  </Button>
                </div>

                <div className="overflow-x-auto rounded-lg border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Data/Hora</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Telefone</TableHead>
                        <TableHead>Serviço</TableHead>
                        <TableHead>Versão</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {records.length === 0 && !loadingRecords && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-muted-foreground py-6 text-sm">
                            Nenhum aceite registrado ainda.
                          </TableCell>
                        </TableRow>
                      )}
                      {records.map((r) => (
                        <TableRow key={r.id}>
                          <TableCell className="text-xs whitespace-nowrap">
                            {new Date(r.accepted_at).toLocaleString("pt-BR")}
                          </TableCell>
                          <TableCell className="font-medium">{r.nome}</TableCell>
                          <TableCell className="text-xs">{r.telefone}</TableCell>
                          <TableCell className="text-xs">{r.servico || "—"}</TableCell>
                          <TableCell className="text-xs">{r.terms_version}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Seção de Notificações */}
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">Notificações</h2>
                </div>
                
                <div className="space-y-4">
                  <SocialProofControl />
                  
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground mb-1">Sobre os avisos de atividade</p>
                        <p>
                          Os avisos são exibidos de forma informativa, baseados em dados agregados 
                          de atividade recente. Não utilizam nomes reais de clientes e não fazem 
                          afirmações específicas sobre contratações, em conformidade com o CDC.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informações sobre conformidade */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Conformidade Legal</h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>Linguagem informativa e não enganosa</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>Sem menção a nomes reais de clientes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>Sem afirmações de compras ou contratações específicas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>Dados baseados em volume médio de solicitações</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    <span>Disclaimer visível no rodapé do site</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AdminPanel;
