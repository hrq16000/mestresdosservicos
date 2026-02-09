import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SocialProofControl } from "@/components/SocialProofNotifications";
import { Settings, Bell, Info } from "lucide-react";

const AdminPanel = () => {
  return (
    <>
      <Helmet>
        <title>Painel de Configurações | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 bg-muted/20">
          <div className="container max-w-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Settings className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
                <p className="text-muted-foreground">Gerencie as preferências do site</p>
              </div>
            </div>

            <div className="space-y-6">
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
