import { Helmet } from "@/lib/helmet-compat";
import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { CalendarCheck, MessageCircle, MapPin, Clock, Send, Calendar, Monitor, Zap, Droplets, PaintBucket, Wrench, Camera } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useToast } from "@/hooks/use-toast";
import MediaRequiredNotice from "@/components/MediaRequiredNotice";

const Contato = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    servico: "",
    data: "",
    horario: "",
    mensagem: "",
  });

  const servicos = [
    { value: "informatica", label: "TI & Informática", icon: Monitor },
    { value: "eletrica", label: "Elétrica", icon: Zap },
    { value: "hidraulica", label: "Hidráulica", icon: Droplets },
    { value: "pintura", label: "Pintura", icon: PaintBucket },
    { value: "marido-aluguel", label: "Marido de Aluguel", icon: Wrench },
    { value: "cftv", label: "CFTV & Segurança", icon: Camera },
  ];

  const horarios = [
    "08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const servicoLabel = servicos.find(s => s.value === formData.servico)?.label || formData.servico;

    // Registrar aceite dos termos no banco de dados
    try {
      await supabase.from("terms_acceptance").insert({
        nome: formData.nome.trim().slice(0, 100),
        telefone: formData.telefone.trim().slice(0, 20),
        servico: servicoLabel,
      });
    } catch (err) {
      // Não bloquear o envio caso o registro falhe
      console.error("Erro ao registrar aceite:", err);
    }
    
    const message = encodeURIComponent(
      `Olá! Gostaria de agendar um serviço.\n\n` +
      `📋 *Dados do Agendamento*\n` +
      `👤 Nome: ${formData.nome}\n` +
      `📞 Telefone: ${formData.telefone}\n` +
      `🔧 Serviço: ${servicoLabel}\n` +
      `📅 Data preferencial: ${formData.data}\n` +
      `⏰ Horário preferencial: ${formData.horario}\n` +
      `💬 Observações: ${formData.mensagem || "Nenhuma"}`
    );

    // Não abrimos o WhatsApp diretamente — abre o quiz com aceite de termos.
    window.dispatchEvent(new CustomEvent("mds-open-quiz"));
    toast({
      title: "Confirme seus dados no quiz",
      description: "Para agendar, finalize as 3 etapas e aceite os termos.",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <Helmet>
        <title>Contato e Agendamento | Mestre dos Serviços Curitiba</title>
        <meta
          name="description"
          content="Agende seu serviço com a Mestre dos Serviços. Assistência técnica em informática a partir de R$ 99,99. WhatsApp"
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16">
            <div className="container text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <Calendar className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Agende Seu Serviço
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Preencha o formulário abaixo ou entre em contato diretamente pelo WhatsApp.
                Retornamos em até 30 minutos!
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Form */}
                <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                    Formulário de Agendamento
                  </h2>

                  <MediaRequiredNotice step="contato" className="mb-5" />

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome completo *</Label>
                      <Input
                        id="nome"
                        placeholder="Seu nome"
                        value={formData.nome}
                        onChange={(e) => handleInputChange("nome", e.target.value)}
                        required
                        maxLength={100}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telefone">Telefone / WhatsApp *</Label>
                      <Input
                        id="telefone"
                        placeholder="(41) 99999-9999"
                        value={formData.telefone}
                        onChange={(e) => handleInputChange("telefone", e.target.value)}
                        required
                        maxLength={20}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="servico">Tipo de serviço *</Label>
                      <Select
                        value={formData.servico}
                        onValueChange={(value) => handleInputChange("servico", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o serviço" />
                        </SelectTrigger>
                        <SelectContent>
                          {servicos.map((servico) => (
                            <SelectItem key={servico.value} value={servico.value}>
                              {servico.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="data">Data preferencial</Label>
                        <Input
                          id="data"
                          type="date"
                          value={formData.data}
                          onChange={(e) => handleInputChange("data", e.target.value)}
                          min={new Date().toISOString().split("T")[0]}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="horario">Horário preferencial</Label>
                        <Select
                          value={formData.horario}
                          onValueChange={(value) => handleInputChange("horario", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Horário" />
                          </SelectTrigger>
                          <SelectContent>
                            {horarios.map((h) => (
                              <SelectItem key={h} value={h}>{h}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mensagem">Descreva o problema ou serviço</Label>
                      <Textarea
                        id="mensagem"
                        placeholder="Ex: Meu computador está lento, preciso de formatação..."
                        value={formData.mensagem}
                        onChange={(e) => handleInputChange("mensagem", e.target.value)}
                        rows={4}
                        maxLength={500}
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="aceite-termos"
                        required
                        className="mt-1 h-4 w-4 rounded border-border accent-primary"
                      />
                      <label htmlFor="aceite-termos" className="text-sm text-muted-foreground">
                        Li e concordo com os{" "}
                        <Link to="/termos-orcamento-pre-aprovado" className="text-primary underline hover:text-primary/80" target="_blank">
                          Termos de Orçamento Pré-Aprovado
                        </Link>
                      </label>
                    </div>

                    <Button type="submit" size="lg" className="w-full gap-2">
                      <Send className="h-5 w-5" />
                      Enviar para WhatsApp
                    </Button>
                  </form>
                </div>

                {/* Contact Info */}
                <div className="space-y-8">
                  {/* Quick Contact */}
                  <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
                    <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                      Contato Direto
                    </h2>
                    
                    <div className="space-y-4">
                      <a
                        href="https://wa.me/5541997452053?text=Olá! Gostaria de agendar um serviço."
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 p-4 bg-[#0d7a56]/10 rounded-xl hover:bg-[#0d7a56]/20 transition-colors"
                      >
                        <div className="w-12 h-12 bg-[#0d7a56] rounded-full flex items-center justify-center">
                          <MessageCircle className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">WhatsApp</p>
                          <p className="text-muted-foreground">Solicitar contato (responde em minutos)</p>
                        </div>
                      </a>

                      <a
                        href="https://wa.me/5541997452053?text=Olá! Gostaria de agendar um serviço."
                        className="flex items-center gap-4 p-4 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors"
                      >
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                          <CalendarCheck className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">Atendimento</p>
                          <p className="text-muted-foreground">Receba contato em poucos minutos</p>
                        </div>
                      </a>

                      <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">Região</p>
                          <p className="text-muted-foreground">Curitiba e Região Metropolitana</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                          <Clock className="h-6 w-6 text-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">Horário</p>
                          <p className="text-muted-foreground">Seg-Sáb: 8h às 18h</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* IT Notice */}
                  <div className="bg-secondary/10 rounded-2xl p-6 border border-secondary/30">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                        <Monitor className="h-6 w-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-foreground mb-2">
                          Assistência Técnica em Informática
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          Visita técnica para computadores, notebooks, redes e suporte de TI.
                        </p>
                        <p className="text-lg font-bold text-primary">
                          A partir de R$ 99,99 <span className="text-sm font-normal text-muted-foreground">(até 20 min)</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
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

export default Contato;
