# Alinhamento de schemas por rota

Gerado automaticamente por `scripts/audit-route-schemas.ts` — 1233 rotas auditadas.

| Métrica | Cobertura |
| --- | --- |
| BreadcrumbList | 1065/1233 |
| Service com Offer | 2 rotas |
| FAQPage | 46 rotas |
| ReserveAction (global via SchedulingSchema) | todas as rotas |

## Página → o que estava desalinhado → o que foi corrigido

| Página | Desalinhamento | Correção |
| --- | --- | --- |
| `/problemas/notebook-nao-liga` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/problemas/computador-lento` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/eletrica` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/hidraulica` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/pintura` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/marido-de-aluguel` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/cftv` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-premium` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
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
| `/assistencia-tecnica-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica-araucaria` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica-campo-largo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/assistencia-tecnica-piraquara` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-araucaria` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-campo-largo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/informatica-piraquara` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-araucaria` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-campo-largo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-piraquara` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-araucaria` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-campo-largo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-macbook-piraquara` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-araucaria` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-campo-largo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-iphone-piraquara` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-araucaria` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-campo-largo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/reparo-placa-de-video-piraquara` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-geladeira` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-geladeira-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-geladeira-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-geladeira-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-geladeira-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-maquina-de-lavar` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-maquina-de-lavar-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-maquina-de-lavar-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-maquina-de-lavar-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-maquina-de-lavar-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-micro-ondas` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-micro-ondas-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-micro-ondas-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-micro-ondas-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-micro-ondas-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-tv` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-tv-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-tv-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-tv-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-tv-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ar-condicionado` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ar-condicionado-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ar-condicionado-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ar-condicionado-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ar-condicionado-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-fogao` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-fogao-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-fogao-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-fogao-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-fogao-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ferramentas` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ferramentas-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ferramentas-sao-jose-dos-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ferramentas-pinhais` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/conserto-ferramentas-colombo` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-eletrica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-hidraulica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-pintura` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-marido-de-aluguel` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-informatica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-cftv` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-assistencia-tecnica` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/faq-montagem-moveis` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/centro-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/batel-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/agua-verde-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/boa-vista-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/boqueirao-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/cajuru-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/portao-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/santa-felicidade-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/xaxim-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/centro-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/afonso-pena-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/centro-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/centro-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/centro-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/bairro/centro-campo-largo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/condominios` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/imobiliarias` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/alto-padrao` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/o-que-e-facilities` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/manutencao-predial-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/zeladoria-predial-curitiba` | BreadcrumbList ausente; Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/garantias` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/cases-b2b` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/pmoc/verificar` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/garantia-15-anos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/garantia-30-anos` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/checklist-pmoc` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/facilities/abrir-chamado` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/chamado/consulta` | BreadcrumbList ausente | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-batel-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-agua-verde-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-centro-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-portao-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-boqueirao-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-santa-felicidade-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-xaxim-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cajuru-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-boa-vista-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-bacacheri-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-novo-mundo-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-pinheirinho-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-capao-raso-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-sitio-cercado-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cic-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-tatuquara-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-uberaba-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-bigorrilho-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cristo-rei-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-merces-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-jardim-botanico-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cabral-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-juveve-curitiba` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-centro-sao-jose-dos-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-afonso-pena-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-guatupe-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cidade-jardim-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-boqueirao-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cruzeiro-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-pedro-moro-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-ipe-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-colonia-rio-grande-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-aristocrata-sao-jose` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-centro-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-maracana-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-atuba-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-roca-grande-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-osasco-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-palmital-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-guaraituba-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-alto-maracana-colombo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-centro-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-vargem-grande-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-weissopolis-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-emiliano-perneta-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-estancia-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-maria-antonieta-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-vila-taruma-pinhais` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-centro-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-chapada-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-iguacu-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-costeira-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-thomaz-coelho-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-cachoeira-araucaria` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-centro-campo-largo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| `/montagem-moveis-ferraria-campo-largo` | Service sem Offer/price | Pendente — herda Breadcrumb/Service do template da rota |
| … | +102 rotas com o mesmo padrão | — |
