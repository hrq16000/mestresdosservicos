import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertTriangle, ShieldCheck, Wrench } from "lucide-react";
import { LAB_MIN_VALUE, VISIT_FEE, VISIT_RULES } from "@/lib/osFlow";

/**
 * Regras completas exibidas na página de Ordem de Serviço.
 * Espelha exatamente o texto anexado à mensagem final do WhatsApp.
 */
const OsRulesAccordion = ({ defaultOpen }: { defaultOpen?: "visita" | "coleta" }) => (
  <Accordion type="single" collapsible defaultValue={defaultOpen} className="w-full">
    <AccordionItem value="visita">
      <AccordionTrigger className="text-left text-sm font-semibold">
        <span className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          Regras da visita técnica ({VISIT_FEE} · até 20 min)
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {VISIT_RULES.map((rule) => (
            <li key={rule} className="flex gap-2">
              <span aria-hidden="true" className="text-primary">•</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-lg bg-primary/5 border border-primary/20 p-3 text-xs text-foreground">
          Orçamento por WhatsApp (fotos, vídeos e descrição) é <strong>100% gratuito</strong>. A visita presencial de{" "}
          {VISIT_FEE} é <strong>abatida integralmente</strong> do valor final se você fechar o serviço.
        </p>
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="coleta">
      <AccordionTrigger className="text-left text-sm font-semibold">
        <span className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          Termos de coleta e laboratório (eletrônicos e informática)
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            Todo reparo inclui <strong>reparo no circuito</strong> (quando aplicável), <strong>banho químico</strong>,{" "}
            <strong>limpeza completa</strong> e <strong>troca de pasta térmica 12.8 w/mk</strong>.
          </p>
          <p>
            <strong className="text-foreground">Valor mínimo pré-aprovado: {LAB_MIN_VALUE}</strong>, com garantia de 90
            dias sobre o reparo. Na aprovação, o valor inicial de {VISIT_FEE} é pago via PIX e abatido do total; se o
            problema não for sanado, ele cobre a tentativa e o diagnóstico. <strong>Peças não inclusas.</strong>
          </p>
          <p>
            Trabalhamos com prestadores especializados em várias regiões do Brasil — conforme a fila, o equipamento pode
            ser direcionado a laboratório parceiro, com rastreio informado pelo WhatsApp.
          </p>
          <p>
            Em reparos com <strong>reballing</strong>, o equipamento é submetido a altas temperaturas (etapa
            indispensável, feita em equipamento profissional Honton R690); pelo estado prévio da placa, podem ocorrer
            danos irreversíveis.
          </p>
          <ul className="space-y-2">
            <li>
              <strong className="text-foreground">Taxa de tentativa de reparo:</strong> se os processos não resolverem o
              problema ou o defeito mudar, é cobrada taxa fixa por modelo (insumos e tempo dedicado).
            </li>
            <li>
              <strong className="text-foreground">Taxa de cancelamento:</strong> após a aprovação do orçamento ou após
              24h úteis da coleta, é cobrada a taxa de {LAB_MIN_VALUE}. Em desistência, a retirada do equipamento é feita
              por coleta do cliente — não realizamos entregas nesses casos.
            </li>
            <li>
              <strong className="text-foreground">Equipamentos abandonados:</strong> não retirados após notificação são
              reciclados depois de 90 dias de armazenamento.
            </li>
            <li>
              <strong className="text-foreground">Tempo de reparo:</strong> 15 a 45 dias após a aprovação do orçamento.
            </li>
          </ul>
        </div>
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="lgpd">
      <AccordionTrigger className="text-left text-sm font-semibold">
        <span className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          Privacidade e registro do aceite (LGPD)
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <p className="text-sm text-muted-foreground">
          Ao abrir a OS registramos data/hora do aceite, dados informados e metadados técnicos (rota de origem,
          dispositivo e localidade aproximada), com base no seu consentimento (LGPD, art. 7º, I), exclusivamente para
          comprovar o atendimento, prevenir fraude e auditar a ordem de serviço.
        </p>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export default OsRulesAccordion;
