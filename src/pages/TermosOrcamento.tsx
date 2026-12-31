import { KITCHEN_PRICE_COPY } from "@/lib/kitchenQuote";
import { INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { FileText, Truck, Clock, Wrench, XCircle, CheckCircle, AlertTriangle, Shield, MessageCircle, Car, FlaskConical, Search, Globe2, FileSignature } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ServiceOrderForm from "@/components/ServiceOrderForm";
import { CITY_MINIMUMS_CENTS, COMMERCIAL_HOURS_COPY, OUT_OF_HOURS_NOTICE } from "@/config/cityMinimums";
import { BENCH_DIAGNOSIS_NOTE, ELECTRICAL_OTHER_MINIMUM_CENTS, ELECTRICAL_QUICK_POINT_CENTS, EMERGENCY_MINIMUM_CENTS, QUICK_SERVICE_MINIMUM_CENTS, TV_MOUNT_OPTIONAL_NOTE } from "@/config/serviceMinimums";
import { formatInstallationCents as money } from "@/lib/installationQuote";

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
        <link rel="canonical" href="https://www.mestredosservicos.com.br/termos-orcamento-pre-aprovado" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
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

              {/* Resumo de preços */}
              <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50">
                <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">Resumo rápido de valores</h2>
                <div className="overflow-hidden rounded-xl border border-border/50">
                  <table className="w-full text-sm">
                    <thead className="bg-primary/5">
                      <tr>
                        <th className="text-left p-3 font-semibold text-foreground">Serviço</th>
                        <th className="text-left p-3 font-semibold text-foreground">Valor</th>
                        <th className="text-left p-3 font-semibold text-foreground">Observação</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr className="border-t border-border/50">
                        <td className="p-3 text-foreground font-medium">Orçamento via WhatsApp</td>
                        <td className="p-3">Gratuito</td>
                        <td className="p-3">Valor estimado, sujeito a diagnóstico</td>
                      </tr>
                      <tr className="border-t border-border/50 bg-muted/30">
                        <td className="p-3 text-foreground font-medium">Diagnóstico técnico (placas, TV, notebook, som, vídeo)</td>
                        <td className="p-3">R$ 99,99</td>
                        <td className="p-3">Cobrado apenas em caso de desistência ou não aprovação do orçamento</td>
                      </tr>
                      <tr className="border-t border-border/50">
                        <td className="p-3 text-foreground font-medium">Reparo pré-aprovado (mínimo)</td>
                        <td className="p-3">R$ 299,99</td>
                        <td className="p-3">Acima disso, informado previamente para aprovação</td>
                      </tr>
                      <tr className="border-t border-border/50 bg-muted/30">
                        <td className="p-3 text-foreground font-medium">Visita técnica de inspeção – São José dos Pinhais</td>
                        <td className="p-3">A partir de R$ 69,99</td>
                        <td className="p-3">Até 15 minutos, sem compromisso</td>
                      </tr>
                      <tr className="border-t border-border/50">
                        <td className="p-3 text-foreground font-medium">Atendimento avulso de informática</td>
                        <td className="p-3">R$ 99,99 / fração de 20 min (até 2h; teto R$ 599,99)</td>
                        <td className="p-3">Pacote previamente combinado: R$ 299,99 fixos por até 2 horas (peças não inclusas)</td>
                      </tr>
                      <tr className="border-t border-border/50 bg-muted/30">
                        <td className="p-3 text-foreground font-medium">Logística + reparo em laboratório</td>
                        <td className="p-3">A partir de R$ 360,00</td>
                        <td className="p-3">Prazo de 7 a 15 dias úteis</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground italic mt-3">
                  Valores podem variar conforme equipamento, complexidade e necessidade de peças. Sempre confirmados antes da execução.
                </p>
              </div>

              {/* 1 - Orçamento via WhatsApp */}
              <Section icon={MessageCircle} number="1" title="Orçamento via WhatsApp (sem custo)">
                <p>
                  O orçamento solicitado pelo WhatsApp é <strong className="text-foreground">gratuito e sem compromisso</strong>.
                  O valor informado nessa etapa é uma <strong className="text-foreground">estimativa preliminar</strong>, baseada na descrição
                  e nas fotos enviadas pelo cliente.
                </p>
                <p>
                  Para serviços que envolvem reparo de placas — som, TV, notebook, computador, placa de vídeo, eletrônicos em geral —
                  o valor final <strong className="text-foreground">só pode ser confirmado após o diagnóstico técnico em bancada</strong>,
                  pois depende dos componentes envolvidos e da extensão do problema.
                </p>
              </Section>

              {/* 2 - Diagnóstico */}
              <Section icon={Search} number="2" title="Diagnóstico técnico">
                <p>
                  Reparos eletrônicos (placas, TV, notebook, som, vídeo, periféricos, eletrodomésticos com placa) passam por
                  diagnóstico em bancada antes de qualquer orçamento definitivo.
                </p>
                <HighlightValue value="R$ 99,99" label="taxa de diagnóstico" />
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Cobrado <strong className="text-foreground">somente</strong> se o cliente desistir ou não aprovar o orçamento.</li>
                  <li>Se o reparo for aprovado, o valor do diagnóstico é <strong className="text-foreground">absorvido</strong> no serviço.</li>
                  <li>Inclui análise técnica, testes, desmontagem parcial e avaliação de componentes.</li>
                </ul>
              </Section>

              {/* 3 - Reparo pré-aprovado */}
              <Section icon={Shield} number="3" title="Reparo com Orçamento Pré-Aprovado">
                <p>
                  Para agilizar o atendimento e evitar atrasos no processo de diagnóstico técnico, os equipamentos
                  enviados para análise são cadastrados com orçamento pré-aprovado mínimo no valor de:
                </p>
                <HighlightValue value="R$ 299,99" label="orçamento pré-aprovado mínimo" />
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

              {/* 4 - Informática avulsa / visita técnica */}
              <Section icon={Wrench} number="4" title="Serviços de Informática – Visita Técnica e Avulso">
                <h3 className="font-semibold text-foreground">Visita técnica de inspeção (São José dos Pinhais)</h3>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Valor a partir de <strong className="text-foreground">R$ 69,99</strong>, até <strong className="text-foreground">15 minutos</strong>.</li>
                  <li>Sem compromisso – ideal para inspeção rápida e indicação do melhor caminho.</li>
                  <li>Disponível somente para <strong className="text-foreground">São José dos Pinhais</strong>.</li>
                </ul>

                <h3 className="font-semibold text-foreground mt-4">Atendimento avulso (em domicílio)</h3>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>{INFORMATICA_LOOSE_COPY}</li>
                  <li>{INFORMATICA_PACKAGE_COPY}</li>
                  <li><strong className="text-foreground">Peças não inclusas</strong> – orçadas separadamente, com aprovação prévia.</li>
                </ul>

                <div className="flex items-start gap-3 bg-primary/5 rounded-lg p-4 border border-primary/10 mt-2">
                  <Car className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p>
                      <strong className="text-foreground">Estacionamento:</strong> é de responsabilidade do cliente.
                      O cliente deve fornecer espaço de garagem, vaga reservada ou arcar com o pagamento de
                      estacionamento próximo, sem ônus para o prestador.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-secondary/10 rounded-lg p-4 border border-secondary/30 mt-2">
                  <FlaskConical className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p>
                      <strong className="text-foreground">Atendimentos acima de 2 horas:</strong> recomendamos o serviço de
                      <strong className="text-foreground"> logística + reparo em laboratório</strong> e devolução posterior.
                      Valor a partir de <strong className="text-foreground">R$ 360,00</strong>, com prazo de
                      <strong className="text-foreground"> 7 a 15 dias úteis</strong>.
                    </p>
                  </div>
                </div>
              </Section>

              {/* 5 - Logística */}
              <Section icon={Truck} number="5" title="Logística de Coleta e Entrega">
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

              {/* 6 - Prazos */}
              <Section icon={Clock} number="6" title="Prazos de Serviço">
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

              {/* 7 - Compromisso */}
              <Section icon={Wrench} number="7" title="Compromisso com o Serviço">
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

              {/* 8 - Cancelamento */}
              <Section icon={XCircle} number="8" title="Cancelamento ou Desistência">
                <p>
                  Caso o cliente opte por cancelar o serviço ou desistir do reparo após a realização do diagnóstico, será cobrada uma taxa de diagnóstico no valor de:
                </p>
                <HighlightValue value="R$ 99,99" label="taxa de diagnóstico" />
                <p>Essa taxa cobre os custos técnicos envolvidos em:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Análise técnica</li>
                  <li>Testes realizados</li>
                  <li>Tempo de diagnóstico</li>
                  <li>Manipulação e avaliação do equipamento</li>
                </ul>
              </Section>

              {/* 9 - Aceitação */}
              <Section icon={CheckCircle} number="9" title="Aceitação dos Termos">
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

              <Section icon={Wrench} number="9.0" title="Cozinha: cálculo simples"><p>{KITCHEN_PRICE_COPY}</p><p>Valor inicial de mão de obra; escopo, materiais e deslocamento confirmados por escrito antes de contratar.</p></Section>
              {/* Mínimos por modalidade, cidade e horário — fonte: src/config */}
              <Section icon={AlertTriangle} number="9.1" title="Mínimos por serviço, cidade e horário">
                <p>O mínimo de um atendimento é sempre o <strong className="text-foreground">maior</strong> entre os mínimos aplicáveis abaixo. A visita é incluída no valor — nunca somada por cima.</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Serviços rápidos (marido de aluguel, fixações, montagem): <strong className="text-foreground">{money(QUICK_SERVICE_MINIMUM_CENTS)}</strong> até 20 minutos. O tempo conta desde que o prestador estaciona; conversa durante a visita conta como tempo.</li>
                  <li>Elétrica — troca de chuveiro, tomada, interruptor ou lâmpada: <strong className="text-foreground">{money(ELECTRICAL_QUICK_POINT_CENTS)}</strong> por ponto. Demais serviços elétricos: mínimo de <strong className="text-foreground">{money(ELECTRICAL_OTHER_MINIMUM_CENTS)}</strong> fora de emergência.</li>
                  <li>Emergência: mínimo de <strong className="text-foreground">{money(EMERGENCY_MINIMUM_CENTS)}</strong>.</li>
                  <li>Colombo: mínimo de <strong className="text-foreground">{money(CITY_MINIMUMS_CENTS["colombo"] ?? 0)}</strong> para qualquer serviço. Piraquara: mínimo de <strong className="text-foreground">{money(CITY_MINIMUMS_CENTS["piraquara"] ?? 0)}</strong>. Não atendemos emergência nessas duas cidades — somente com agendamento.</li>
                  <li>{OUT_OF_HOURS_NOTICE} Horário comercial: {COMMERCIAL_HOURS_COPY}; domingos e feriados contam como fora do horário.</li>
                  <li>Colocar a TV no suporte: piso de R$ 100,00; até 43": 10% do valor da TV; acima de 43": 30%. {TV_MOUNT_OPTIONAL_NOTE}</li>
                </ul>
                <p>{BENCH_DIAGNOSIS_NOTE}</p>
              </Section>

              {/* Rede nacional + janela 24h */}
              <Section icon={Globe2} number="10" title="Rede nacional de parceiros e janela de 24h">
                <p>
                  Não temos unidade única nem centralização. Trabalhamos com uma <strong className="text-foreground">rede de mais de 5 mil prestadores parceiros em todo o Brasil</strong>.
                  Após a coleta, dependendo do defeito e da disponibilidade técnica, o equipamento pode ser <strong className="text-foreground">enviado para outra cidade ou estado</strong> do parceiro responsável pelo diagnóstico e reparo. O rastreio é informado por WhatsApp.
                </p>
                <div className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-900 dark:text-amber-100">
                  <p className="mb-2"><strong>R$ 99,99</strong> — cobre isoladamente <em>coleta</em>, <em>entrega</em>, <em>visita técnica até 20 min</em> ou <em>diagnóstico em bancada</em> num parceiro. Cliente pode cancelar em até <strong>24h após a coleta</strong> e paga apenas esta taxa.</p>
                  <p className="mb-2"><strong>R$ 299,99</strong> — valor mínimo após 24h da coleta. Inclui diagnóstico + coleta + tentativa de reparo compatível (sem substituição de peça) + entrega. Peças <strong>não</strong> inclusas.</p>
                  <p>Conversar e pedir orçamento pelo <strong>WhatsApp é 100% gratuito</strong> — nenhum valor é cobrado só para tirar dúvidas.</p>
                </div>
              </Section>

              {/* Ordem de Serviço formal — embutida na página */}
              <Section icon={Shield} number="11" title="Valor declarado do equipamento e depreciação">
                <p>
                  Para <strong className="text-foreground">eletrônicos, informática, som, placas e componentes eletrônicos</strong>, o cliente
                  declara na Ordem de Serviço quanto considera que o equipamento vale hoje. Essa declaração é uma
                  referência de mensuração para transporte e eventual seguro — <strong className="text-foreground">não é valor de indenização garantido</strong>.
                </p>
                <div className="rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-900 dark:text-amber-100">
                  O cliente declara estar ciente e de acordo que, em caso de eventual <strong>sinistro, dano ou venda do
                  equipamento no estado</strong>, o valor pago pela seguradora ou apurado em avaliação técnica{" "}
                  <strong>poderá ser inferior a 1/3 do valor declarado</strong>, considerando idade do bem, desgaste,
                  disponibilidade de peças e cotação de mercado de usados.
                </div>
                <p>
                  Regras completas de peças, procedência, prazos de troca e garantia na{" "}
                  <Link to="/politica-pecas-do-cliente" className="underline text-primary">política de peças do cliente</Link>.
                </p>
                <p>
                  Cláusulas específicas de eletrônicos, informática, som, placas e componentes (escopo, risco de
                  abertura, dados/backup, garantia delimitada e valoração em seguro/sinistro) estão nos{" "}
                  <Link to="/termos-eletronicos-e-informatica" className="underline text-primary">termos para eletrônicos e informática</Link>.
                </p>
              </Section>

              <div id="ordem-de-servico" className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-primary/30">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileSignature className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Termo de Responsabilidade</span>
                    <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">Abrir Ordem de Serviço</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Preencha nome, WhatsApp, foto do equipamento (obrigatória — funciona como termo de estado do bem)
                      e aceite consciente dos termos, valores e logística. O aceite de IP, geolocalização e dados do
                      dispositivo é <strong>opcional e explicado</strong> antes da coleta (LGPD).
                    </p>
                  </div>
                </div>
                <ServiceOrderForm />
                <p className="text-[11px] text-muted-foreground mt-4">
                  Prefere abrir em página cheia?{" "}
                  <Link to="/ordem-de-servico" className="underline">Ir para /ordem-de-servico</Link>.
                </p>
              </div>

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
                    WhatsApp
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
