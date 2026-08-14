# Alinhamento de schemas por rota

Gerado automaticamente por `scripts/audit-route-schemas.ts` — 1233 rotas auditadas.

| Métrica | Cobertura |
| --- | --- |
| BreadcrumbList | 1159/1233 |
| Service com Offer | 237 rotas |
| FAQPage | 46 rotas |
| ReserveAction (global via SchedulingSchema) | todas as rotas |

## Página → o que estava desalinhado → o que foi corrigido

| Página | Desalinhamento | Correção |
| --- | --- | --- |
| `/problemas/notebook-nao-liga` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/problemas/computador-lento` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/precos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/como-funciona` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/modelos-whatsapp` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/tecnicos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/contato` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/guia-tecnico-informatica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/como-escolher-tecnico-preco-prazo` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/precos-e-politicas` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/ajuda-urgente` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/curitiba` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sao-jose-dos-pinhais` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/pinhais` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/colombo` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/araucaria` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/campo-largo` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/piraquara` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-eletrica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-hidraulica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-pintura` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-marido-de-aluguel` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-informatica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-cftv` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-assistencia-tecnica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-montagem-moveis` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/condominios` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/imobiliarias` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/alto-padrao` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/o-que-e-facilities` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/manutencao-predial-curitiba` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/zeladoria-predial-curitiba` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/garantias` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/cases-b2b` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/pmoc/verificar` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/garantia-15-anos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/garantia-30-anos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/checklist-pmoc` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/abrir-chamado` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/chamado/consulta` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-eletrica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-hidraulica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-pintura` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-marido-de-aluguel` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-informatica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-cftv` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre-assistencia-tecnica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/locais` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/servicos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/construcao` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/eletronicos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/termos-de-uso` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/sobre` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/politica-de-cookies-e-anuncios` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/publicidade` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/areas-atendidas` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/termos-orcamento-pre-aprovado` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/informatica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/assistencia-tecnica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/facilities` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/eletronicos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/eletrica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/internet-e-redes` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/construcao` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/hidraulica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/marido-de-aluguel` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/montagem` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/premium` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/cftv` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/blog/categoria/pintura` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/servicos/montagem-de-pc/como-funciona` | Rota de serviço sem schema Service | Pendente — herda Breadcrumb/Service do template da rota |
| `/seguranca-dos-dados` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
