import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { toast } from "sonner";
import { ArrowLeft, Copy, Download, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STORAGE_KEY = "mds:gbp-composer:v1";

const BANNED = [
  "melhor",
  "o mais barato",
  "número 1",
  "numero 1",
  "nº 1",
  "líder de mercado",
  "lider de mercado",
  "imbatível",
  "imbativel",
  "100% garantido",
  "garantia total",
  "insuperável",
  "insuperavel",
  "único",
];

export function findBannedTerms(text: string) {
  const lower = text.toLowerCase();
  return BANNED.filter((t) => lower.includes(t));
}

interface GbpData {
  nome: string;
  categoriaPrincipal: string;
  categoriasSecundarias: string;
  telefone: string;
  whatsapp: string;
  email: string;
  site: string;
  endereco: string;
  cep: string;
  cnpj: string;
  areaAtendimento: string;
  servicos: string;
  descricao: string;
}

const DEFAULTS: GbpData = {
  nome: "Mestre dos Serviços",
  categoriaPrincipal: "Serviço de manutenção e reparo",
  categoriasSecundarias: "Eletricista, Encanador, Assistência técnica de computadores",
  telefone: "+55 41 99745-2053",
  whatsapp: "+55 41 99745-2053",
  email: "",
  site: "https://www.mestredosservicos.com.br",
  endereco: "",
  cep: "",
  cnpj: "",
  areaAtendimento: "Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo",
  servicos:
    "Elétrica residencial\nHidráulica e vazamentos\nMarido de aluguel\nMontagem de móveis\nAssistência técnica de computadores\nRedes e Wi-Fi\nCFTV e interfones",
  descricao:
    "Serviços técnicos residenciais e empresariais em Curitiba e região metropolitana. Atendimento por WhatsApp com triagem por fotos e vídeos, orçamento por escrito antes da execução e garantia registrada em ordem de serviço.",
};

function download(name: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

const GoogleBusinessPanel = () => {
  const [data, setData] = useState<GbpData>(DEFAULTS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setData({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  const set = (k: keyof GbpData) => (e: { target: { value: string } }) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const banned = useMemo(() => findBannedTerms(`${data.descricao} ${data.servicos}`), [data.descricao, data.servicos]);
  const napOk = Boolean(data.nome && data.telefone && data.site && (data.endereco || data.areaAtendimento));
  const descLen = data.descricao.length;

  const exportText = useMemo(
    () =>
      [
        `NOME: ${data.nome}`,
        `CATEGORIA PRINCIPAL: ${data.categoriaPrincipal}`,
        `CATEGORIAS SECUNDÁRIAS: ${data.categoriasSecundarias}`,
        `TELEFONE: ${data.telefone}`,
        `WHATSAPP: ${data.whatsapp}`,
        `E-MAIL: ${data.email}`,
        `SITE: ${data.site}`,
        `ENDEREÇO: ${data.endereco || "(service area business — sem endereço público)"}`,
        `CEP: ${data.cep}`,
        `CNPJ: ${data.cnpj}`,
        `ÁREA DE ATENDIMENTO: ${data.areaAtendimento}`,
        ``,
        `SERVIÇOS:`,
        ...data.servicos.split("\n").filter(Boolean).map((s) => `- ${s.trim()}`),
        ``,
        `DESCRIÇÃO (${descLen}/750):`,
        data.descricao,
      ].join("\n"),
    [data, descLen],
  );

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Composer do Google Business Profile | Painel</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <main id="main-content" className="container mx-auto max-w-5xl px-4 py-8">
        <Link to="/admin" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar ao painel
        </Link>
        <h1 className="text-2xl font-bold">Google Business Profile — composição e validação</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Componha categoria, serviços, descrição e NAP, valide superlativos proibidos e exporte o texto pronto para
          revisar e publicar.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">NAP e identificação</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div>
                <Label htmlFor="nome">Nome do negócio</Label>
                <Input id="nome" value={data.nome} onChange={set("nome")} />
              </div>
              <div>
                <Label htmlFor="tel">Telefone</Label>
                <Input id="tel" value={data.telefone} onChange={set("telefone")} />
              </div>
              <div>
                <Label htmlFor="wpp">WhatsApp</Label>
                <Input id="wpp" value={data.whatsapp} onChange={set("whatsapp")} />
              </div>
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" value={data.email} onChange={set("email")} />
              </div>
              <div>
                <Label htmlFor="site">Site</Label>
                <Input id="site" value={data.site} onChange={set("site")} />
              </div>
              <div>
                <Label htmlFor="end">Endereço (deixe vazio se atende só em campo)</Label>
                <Input id="end" value={data.endereco} onChange={set("endereco")} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="cep">CEP</Label>
                  <Input id="cep" value={data.cep} onChange={set("cep")} />
                </div>
                <div>
                  <Label htmlFor="cnpj">CNPJ</Label>
                  <Input id="cnpj" value={data.cnpj} onChange={set("cnpj")} />
                </div>
              </div>
              <div>
                <Label htmlFor="area">Área de atendimento</Label>
                <Textarea id="area" rows={2} value={data.areaAtendimento} onChange={set("areaAtendimento")} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Categoria, serviços e descrição</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div>
                <Label htmlFor="cat">Categoria principal</Label>
                <Input id="cat" value={data.categoriaPrincipal} onChange={set("categoriaPrincipal")} />
              </div>
              <div>
                <Label htmlFor="cat2">Categorias secundárias (separadas por vírgula)</Label>
                <Input id="cat2" value={data.categoriasSecundarias} onChange={set("categoriasSecundarias")} />
              </div>
              <div>
                <Label htmlFor="serv">Serviços (um por linha)</Label>
                <Textarea id="serv" rows={7} value={data.servicos} onChange={set("servicos")} />
              </div>
              <div>
                <Label htmlFor="desc">Descrição do negócio</Label>
                <Textarea id="desc" rows={6} value={data.descricao} onChange={set("descricao")} />
                <p className={`mt-1 text-xs ${descLen > 750 ? "text-destructive" : "text-muted-foreground"}`}>
                  {descLen}/750 caracteres
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-base">Validação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="flex items-center gap-2">
              {napOk ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <AlertTriangle className="h-4 w-4 text-destructive" />}
              NAP {napOk ? "completo (nome, telefone, site e localização)" : "incompleto — preencha nome, telefone, site e endereço ou área"}
            </p>
            <p className="flex items-center gap-2">
              {descLen <= 750 ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <AlertTriangle className="h-4 w-4 text-destructive" />}
              Descrição dentro do limite do Google (750 caracteres)
            </p>
            <p className="flex items-start gap-2">
              {banned.length === 0 ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 text-destructive" />
              )}
              {banned.length === 0
                ? "Sem superlativos ou promessas proibidas"
                : `Termos a remover: ${banned.join(", ")}`}
            </p>
          </CardContent>
        </Card>

        <div className="mt-6">
          <Label htmlFor="export">Texto pronto para revisar e postar</Label>
          <Textarea id="export" readOnly rows={14} value={exportText} className="mt-1 font-mono text-xs" />
          <div className="mt-3 flex gap-2">
            <Button
              className="gap-2"
              onClick={() => {
                navigator.clipboard.writeText(exportText);
                toast.success("Conteúdo copiado.");
              }}
            >
              <Copy className="h-4 w-4" /> Copiar tudo
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => download("google-business-profile.txt", exportText, "text/plain;charset=utf-8")}
            >
              <Download className="h-4 w-4" /> Baixar .txt
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GoogleBusinessPanel;