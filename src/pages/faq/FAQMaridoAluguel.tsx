import { Wrench } from "lucide-react";
import FAQPageTemplate from "@/components/FAQPageTemplate";

const FAQMaridoAluguel = () => {
  const faqs = [
    {
      question: "O que é marido de aluguel?",
      answer: "Marido de aluguel é um profissional que realiza pequenos reparos e serviços domésticos variados. Ele resolve problemas do dia a dia como pendurar quadros, montar móveis, consertar portas, trocar resistência de chuveiro, entre outros.",
    },
    {
      question: "Quanto custa o serviço de marido de aluguel em Curitiba?",
      answer: "O serviço custa a partir de R$ 99,99 por até 20 minutos, com a visita incluída. Cada fração inteira de 20 min depois custa R$ 100; excedente de 1 a 10 min é meia fração (R$ 50). Oferecemos orçamento gratuito antes de iniciar o trabalho.",
    },
    {
      question: "Quais serviços o marido de aluguel faz?",
      answer: "Fazemos diversos serviços: montagem de móveis, instalação de prateleiras, pendurar quadros e TVs, troca de fechaduras, ajuste de portas e janelas, instalação de cortinas, pequenos reparos elétricos e hidráulicos, e muito mais.",
    },
    {
      question: "Vocês montam móveis de qualquer loja?",
      answer: "Sim! Montamos móveis de todas as lojas: Tok&Stok, Etna, Mobly, MadeiraMadeira, Magazine Luiza, Casas Bahia, IKEA e qualquer outra. Trabalhamos com móveis planejados e modulados também.",
    },
    {
      question: "Instalam TV na parede?",
      answer: "Sim! Instalamos TV na parede com suporte fixo ou articulado. O serviço inclui fixação do suporte, passagem de cabos (quando possível) e configuração dos equipamentos conectados.",
    },
    {
      question: "Fazem troca de fechadura?",
      answer: "Sim, trocamos fechaduras de portas internas e externas, incluindo fechaduras comuns, de cilindro, tetra e digitais. Também fazemos cópias de chaves e ajustes em fechaduras.",
    },
    {
      question: "Vocês consertam vazamentos pequenos?",
      answer: "Sim! Para vazamentos simples como torneira pingando ou descarga com problema, o marido de aluguel resolve. Para problemas hidráulicos mais complexos, indicamos nosso serviço especializado de encanador.",
    },
    {
      question: "Instalam prateleiras e nichos?",
      answer: "Sim, instalamos prateleiras, nichos, estantes flutuantes e suportes diversos. Trabalhamos com qualquer tipo de parede: alvenaria, drywall ou concreto.",
    },
    {
      question: "Fazem serviços de carpintaria?",
      answer: "Fazemos pequenos serviços de carpintaria como ajuste de portas que raspam, conserto de gavetas, troca de dobradiças e pequenos reparos em móveis de madeira.",
    },
    {
      question: "Qual o tempo de atendimento?",
      answer: "Nosso tempo de resposta é de até 24 horas para agendamentos normais. Para urgências, temos atendimento no mesmo dia conforme disponibilidade. Atendemos das 10h às 22h.",
    },
    {
      question: "Atendem apartamentos?",
      answer: "Sim! Atendemos apartamentos, casas, escritórios e estabelecimentos comerciais em Curitiba e região metropolitana. Seguimos as regras do condomínio para horário de trabalho.",
    },
    {
      question: "Os materiais estão inclusos no preço?",
      answer: "O preço base é apenas mão de obra. Materiais como parafusos, buchas, suportes e peças são cobrados à parte. Sempre informamos antes se será necessário algum material adicional.",
    },
  ];

  return (
    <FAQPageTemplate
      title="Dúvidas Frequentes - Marido de Aluguel"
      subtitle="Perguntas e Respostas sobre Serviços Gerais"
      description="Encontre respostas para as principais dúvidas sobre serviço de marido de aluguel em Curitiba. Pequenos reparos e serviços domésticos."
      icon={Wrench}
      faqs={faqs}
      metaTitle="Dúvidas Frequentes Marido de Aluguel Curitiba | Perguntas e Respostas | Mestre dos Serviços"
      metaDescription="Perguntas frequentes sobre marido de aluguel em Curitiba. Montagem de móveis, instalações, pequenos reparos. WhatsApp"
      canonicalUrl="https://www.mestredosservicos.com.br/faq-marido-de-aluguel"
      serviceName="Marido de Aluguel"
    />
  );
};

export default FAQMaridoAluguel;
