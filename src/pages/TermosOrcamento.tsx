import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FileText, Truck, Clock, Wrench, XCircle, CheckCircle, AlertTriangle, Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Section = ({ icon: Icon, number, title, children }: { icon: React.ElementType; number: string; title: string; children: React.ReactNode }) => (
  <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50">
    <div className="flex items-start gap-4 mb-6">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <div>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Seção {number}</span>
        <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">{title}</h2>
      </div>
    </div>
    <div className="space-y-4 text-muted-foreground leading-relaxed">{children}</div>
  </div>
);

const HighlightValue = ({ value, label }: { value: string; label: string }) => (
  <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-xl px-4 py-3 my-2">
    <span className="font-display text-2xl md:text-3xl font-bold text-primary">{value}</span>
    <span className="text-sm text-muted-foreground">{label}</span>
  </div>
);

const TermosOrcamento = () => {
  return (
    <>
      <Helmet>
        <title>Termos de Orçamento Pré-Aprovado – Serviços Técnicos</title>
        <meta
          name="description"
          content="Conheça os termos de diagnóstico, orçamento pré-aprovado, prazos de reparo, logística de coleta e política de cancelamento dos serviços técnicos."
        />
        <link rel="canonical" href="https://mestredosservicos.com.br/termos-orcamento-pre-aprovado" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16">
            <div className="container text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <FileText className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                Termos e Condições
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Política de diagnóstico, reparo, prazos e logística de serviços técnicos
              </p>
            </div>
          </section>

          {/* Content */}
          <section className="py-12 md:py-16 bg-muted/50">
            <div className="container max-w-4xl space-y-8">

              {/* 1 - Orçamento Pré-Aprovado */}
              <Section icon={Shield} number="1" title="Política de Orçamento Pré-Aprovado">
                <p>
                  Para agilizar o atendimento e evitar atrasos no processo de diagnóstico técnico, os equipamentos
                  enviados para análise são cadastrados com orçamento pré-aprovado mínimo no valor de:
                </p>
                <HighlightValue value="R$ 300,00" label="orçamento pré-aprovado mínimo" />
                <p>
                  Esse valor representa uma <strong className="text-foreground">autorização inicial</strong> para diagnóstico técnico e possível reparo do equipamento.
                </p>
                <p>
                  Caso o valor final do reparo seja superior ao orçamento pré-aprovado mínimo, o cliente será
                  <strong className="text-foreground"> informado previamente</strong> para aprovação antes da execução do serviço.
                </p>
                <div className="flex items-start gap-3 bg-primary/5 rounded-lg p-4 border border-primary/10">
                  <AlertTriangle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm">
                    <strong className="text-foreground">Importante:</strong> Nenhum reparo adicional será realizado sem confirmação do cliente.
                  </p>
                </div>
              </Section>

              {/* 2 - Logística */}
              <Section icon={Truck} number="2" title="Logística de Coleta e Entrega">
                <p>
                  Para garantir organização e eficiência operacional, os atendimentos seguem um sistema de logística programada.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
                    <h3 className="font-semibold text-foreground mb-2">📦 Coleta de equipamentos</h3>
                    <p className="text-sm">Realizada mediante agendamento prévio</p>
                  </div>
                  <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
                    <h3 className="font-semibold text-foreground mb-2">🚚 Entrega de equipamentos</h3>
                    <p className="text-sm">Realizada mediante agendamento após conclusão do serviço</p>
                  </div>
                </div>
                <p>Essa logística permite:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Melhor organização das rotas</li>
                  <li>Maior segurança no transporte</li>
                  <li>Controle de fluxo de equipamentos no laboratório técnico</li>
                </ul>
              </Section>

              {/* 3 - Prazos */}
              <Section icon={Clock} number="3" title="Prazos de Serviço">
                <p>Os prazos podem variar conforme:</p>
                <ul className="list-disc list-inside space-y-1 ml-2 mb-4">
                  <li>Complexidade do equipamento</li>
                  <li>Disponibilidade de peças</li>
                  <li>Fila de atendimento técnico</li>
                  <li>Necessidade de importação de componentes</li>
                </ul>

                <div className="overflow-hidden rounded-xl border border-border/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-primary/5">
                        <th className="text-left p-4 font-semibold text-foreground">Etapa</th>
                        <th className="text-left p-4 font-semibold text-foreground">Prazo Médio</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-border/50">
                        <td className="p-4 text-foreground font-medium">Diagnóstico técnico</td>
                        <td className="p-4">7 a 15 dias</td>
                      </tr>
                      <tr className="border-t border-border/50 bg-muted/30">
                        <td className="p-4 text-foreground font-medium">Reparo ou manutenção</td>
                        <td className="p-4">20 a 60 dias úteis</td>
                      </tr>
                      <tr className="border-t border-border/50">
                        <td className="p-4 text-foreground font-medium">Entrega após conclusão</td>
                        <td className="p-4">5 a 7 dias úteis</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-muted-foreground italic mt-2">
                  Os prazos informados são estimativas médias e podem sofrer variações dependendo do tipo de equipamento ou complexidade do reparo.
                </p>
              </Section>

              {/* 4 - Compromisso */}
              <Section icon={Wrench} number="4" title="Compromisso com o Serviço">
                <p>
                  Os equipamentos enviados para análise devem ser encaminhados com <strong className="text-foreground">real intenção de reparo</strong>.
                </p>
                <p>Durante o diagnóstico podem ser realizados:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Testes técnicos</li>
                  <li>Desmontagem parcial</li>
                  <li>Análise de componentes</li>
                  <li>Procedimentos de verificação elétrica ou eletrônica</li>
                </ul>
                <p>
                  Esses procedimentos fazem parte do processo técnico necessário para identificar a solução adequada.
                </p>
              </Section>

              {/* 5 - Cancelamento */}
              <Section icon={XCircle} number="5" title="Cancelamento ou Desistência">
                <p>
                  Caso o cliente opte por cancelar o serviço ou desistir do reparo após a realização do diagnóstico, será cobrada uma taxa de diagnóstico no valor de:
                </p>
                <HighlightValue value="R$ 90,00" label="taxa de diagnóstico" />
                <p>Essa taxa cobre os custos técnicos envolvidos em:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Análise técnica</li>
                  <li>Testes realizados</li>
                  <li>Tempo de diagnóstico</li>
                  <li>Manipulação e avaliação do equipamento</li>
                </ul>
              </Section>

              {/* 6 - Aceitação */}
              <Section icon={CheckCircle} number="6" title="Aceitação dos Termos">
                <p>Ao solicitar:</p>
                <ul className="list-disc list-inside space-y-1 ml-2 mb-4">
                  <li>Coleta de equipamento</li>
                  <li>Diagnóstico técnico</li>
                  <li>Envio para análise</li>
                  <li>Orçamento ou reparo</li>
                </ul>
                <p>
                  O cliente declara estar <strong className="text-foreground">ciente e de acordo</strong> com estes Termos e Condições de Serviço.
                </p>
              </Section>

              {/* Última atualização */}
              <div className="text-center text-xs text-muted-foreground pt-4">
                <p>Última atualização: {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</p>
                <p className="mt-1">
                  Dúvidas? Entre em contato pelo{" "}
                  <a
                    href="https://wa.me/5541997452053?text=Olá! Tenho dúvidas sobre os termos de orçamento pré-aprovado."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    WhatsApp (41) 99745-2053
                  </a>
                </p>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default TermosOrcamento;
