# Mestre dos Serviços — revisão de modalidades e preços
**Checkpoint: ECOSSISTEMA-SERVICOS-CORE-PILOTO-R3-20261203**  
Fonte interna: `hrq16000/mestresdosservicos`, main 839b016cd414122262a5dd8f8a620b3a9b8ae733. Inventário estático: 83 itens, 10 categorias, `src/config/servicePriceCatalog.ts`. O próprio arquivo informa overrides em `service_price_overrides`; nenhum override de produção foi consultado. Valores abaixo são referências atualmente no código, não validação comercial ou preços de mercado. Não publicar nem alterar preços enquanto não houver reconciliação com overrides e regras aprovadas.

## Confusões verificadas no código
- `WhatsAppQuizDialog.tsx:getTermsCopy`: Elétrica anuncia serviço rápido a partir de R$ 149,99, visita até 2h R$ 299 e emergência R$ 400; catálogo traz tomada/diagnóstico R$ 99,99 e emergência a partir de R$ 199,99. Distinguir escopos e modalidades.
- Assistência técnica: texto da categoria TV/som/eletrodomésticos anuncia visita/diagnóstico R$ 99,99, enquanto catálogo separa diagnóstico em domicílio, placa de TV R$ 299,99, backlight R$ 399,99 e display R$ 899,99. Bancada/coleta deve ser classificada por equipamento e defeito; não usar visita automática.
- Informática: o texto avulso alterna R$ 100,00/30 min com R$ 99,99/30 min do pacote. Coleta com laudo a partir de R$ 360,00 difere de outras regras de bancada/diagnóstico R$ 99,99. Confirmar escopos, não unificar números por conveniência.
- Pintura: regra do funil menciona R$ 19,99/m² por demão; catálogo anota duas demãos para parede interna. Confirmar unidade e o que inclui.
- Redes: CTA genérico R$ 129,99; catálogo prevê ponto R$ 149,99, metro R$ 14,99, router R$ 129,99, site survey R$ 99,99. Cabo/pontos/metragem/materiais/infra não equivalem a diagnóstico.
- `getTermsCopy` tem fallback R$ 99,99/30 min para categorias sem regra específica; `buildMessage` repete políticas comerciais e termos, e `locationLine` infere atendimento presencial a partir da cidade. Nenhuma dessas informações deve servir de autorização para modalidade ou preço.
- Fast-path preenche Casa/24h sem confirmação e pula etapas; descrição pode ficar vazia se escolher subserviço. Tratar como dados realmente faltantes.
 
## Contrato proposto (sem novos preços)
- Tipo de cobrança: execução específica; mínimo de atendimento; por unidade/metro/m²; visita de levantamento/diagnóstico; diagnóstico de bancada; projeto; orçamento sob avaliação.
- Modalidade: execução no local, visita de diagnóstico, remoto, retirada/devolução, entrega em bancada. Aplicabilidade por serviço/subserviço/defeito; duração é informativa e independente do preço.
- Se não houver regra aprovada, não apresentar taxa genérica nem promessa; solicitar detalhes e orçamento. Exemplo hipotético do proprietário: trabalho de R$ 300 por cinco minutos não vira visita nem mínimo de 30 minutos; não cadastrar valor fictício.
- WhatsApp: pedido, detalhes técnicos, modalidade/opção escolhida quando confirmada, endereço/local quando necessário, disponibilidade, mídia, cliente e aceite curto. As explicações, condições, termos e tabelas ficam no site; preservar evidência do aceite local e validar registro versionado antes da release.
- Revisão operacional: confirmar override, tipo de cobrança, unidade, modalidade, mínimo, referência comercial, materiais, deslocamento e exceções para cada item; nenhuma condição compartilhada entre marcas por padrão. Cada portal pode consumir a regra central aprovada por versão, com rollback.
 
## Inventário a reconciliar
| Chave | Item | Valor no código | Duração estimada no código | Validação |
|---|---|---:|---|---|
| montagem-moveis.guarda-roupa-2p | Guarda-roupa 2 portas | R$ 149,99 | 1h a 1h30 | A conferir |
| montagem-moveis.guarda-roupa-6p | Guarda-roupa 6 portas / modulado | R$ 299,99 | 2h a 3h | A conferir |
| montagem-moveis.cama-box | Cama box / cama de casal | R$ 129,99 | até 60 min | A conferir |
| montagem-moveis.beliche | Beliche / cama infantil | R$ 179,99 | 1h a 2h | A conferir |
| montagem-moveis.rack | Rack ou estante para sala | R$ 149,99 | 1h a 1h30 | A conferir |
| montagem-moveis.painel-tv | Painel de TV com fixação | R$ 199,99 | até 60 min | A conferir |
| montagem-moveis.escrivaninha | Escrivaninha / mesa de escritório | R$ 129,99 | até 60 min | A conferir |
| montagem-moveis.comoda | Cômoda / criado-mudo | R$ 99,99 | até 30 min | A conferir |
| montagem-moveis.berco | Berço / trocador | R$ 149,99 | 1h a 1h30 | A conferir |
| montagem-moveis.desmontagem | Desmontagem para mudança (por peça) | R$ 99,99 | até 30 min | A conferir |
| montagem-moveis.planejados-m2 | Móveis planejados por m² | R$ 89,99/m² | sob projeto | A conferir |
| eletrica.diagnostico | Visita técnica / diagnóstico | R$ 99,99 | até 30 min | A conferir |
| eletrica.tomada | Instalação de tomada / interruptor | R$ 99,99 | até 30 min | A conferir |
| eletrica.disjuntor | Troca de disjuntor / DR | R$ 149,99 | até 45 min | A conferir |
| eletrica.chuveiro | Instalação de chuveiro elétrico | R$ 149,99 | 45 min a 1h | A conferir |
| eletrica.luminaria | Instalação de luminária / lustre | R$ 129,99 | até 45 min | A conferir |
| eletrica.ventilador | Instalação de ventilador de teto | R$ 179,99 | 1h a 1h30 | A conferir |
| eletrica.quadro | Quadro de distribuição residencial | R$ 499,99 | 3h a 5h | A conferir |
| eletrica.fiacao-m | Fiação nova por metro (embutida) | R$ 39,99/m | sob projeto | A conferir |
| eletrica.aterramento | Aterramento residencial | R$ 399,99 | 2h a 4h | A conferir |
| eletrica.laudo | Laudo elétrico NBR 5410 / NR-10 | R$ 599,99 | 1 a 3 dias úteis | A conferir |
| eletrica.emergencia | Atendimento emergencial (queda, curto) | R$ 199,99 | em até 90 min | A conferir |
| hidraulica.diagnostico | Visita técnica / diagnóstico hidráulico | R$ 99,99 | até 30 min | A conferir |
| hidraulica.desentupimento-pia | Desentupimento de pia ou tanque | R$ 149,99 | até 60 min | A conferir |
| hidraulica.desentupimento-vaso | Desentupimento de vaso sanitário | R$ 199,99 | 45 min a 1h30 | A conferir |
| hidraulica.torneira | Troca de torneira / registro | R$ 99,99 | até 30 min | A conferir |
| hidraulica.sifao | Troca de sifão / engate flexível | R$ 99,99 | até 30 min | A conferir |
| hidraulica.caixa-acoplada | Reparo de caixa acoplada | R$ 149,99 | 45 min a 1h | A conferir |
| hidraulica.vaso-instalacao | Instalação de vaso sanitário | R$ 249,99 | 1h30 a 2h30 | A conferir |
| hidraulica.chuveiro-ducha | Instalação de ducha / chuveiro (hidráulico) | R$ 149,99 | até 60 min | A conferir |
| hidraulica.caca-vazamento | Caça-vazamento (sem quebra) | R$ 349,99 | 1h a 3h | A conferir |
| hidraulica.reparo-vazamento | Reparo de vazamento em tubulação | R$ 299,99 | 1h a 4h | A conferir |
| hidraulica.caixa-dagua | Limpeza de caixa d'água (até 1000L) | R$ 299,99 | 1h30 a 2h30 | A conferir |
| hidraulica.emergencia | Emergência hidráulica (vazamento ativo) | R$ 249,99 | em até 2h | A conferir |
| assistencia-tecnica.diagnostico | Diagnóstico em domicílio | R$ 99,99 | até 30 min | A conferir |
| assistencia-tecnica.tv-placa | Reparo de placa de TV (fonte/main) | R$ 299,99 | 2 a 5 dias úteis | A conferir |
| assistencia-tecnica.tv-backlight | Troca de backlight de TV LED | R$ 399,99 | 1 a 3 dias úteis | A conferir |
| assistencia-tecnica.tv-tela | Troca de tela / display | R$ 899,99 | 3 a 7 dias úteis | A conferir |
| assistencia-tecnica.suporte-tv | Instalação de TV em suporte | R$ 149,99 | até 60 min | A conferir |
| assistencia-tecnica.eletrodomestico | Reparo de eletrodoméstico (máquina, geladeira) | R$ 249,99 | 1h a 3h | A conferir |
| assistencia-tecnica.microondas | Reparo de micro-ondas / forno elétrico | R$ 199,99 | 1 a 3 dias úteis | A conferir |
| pintura.parede-m2 | Pintura de parede interna (por m²) | R$ 19,99/m² | sob medição | A conferir |
| pintura.teto-m2 | Pintura de teto (por m²) | R$ 24,99/m² | sob medição | A conferir |
| pintura.externa-m2 | Pintura externa / fachada (por m²) | R$ 29,99/m² | sob medição | A conferir |
| pintura.textura-m2 | Textura / grafiato (por m²) | R$ 39,99/m² | sob medição | A conferir |
| pintura.massa-m2 | Massa corrida / emassamento (por m²) | R$ 24,99/m² | sob medição | A conferir |
| pintura.retoque | Retoque rápido / pequeno reparo | R$ 99,99 | até 30 min | A conferir |
| pintura.porta | Pintura de porta ou batente (unidade) | R$ 149,99 | 1h a 2h | A conferir |
| pintura.grade | Pintura de grade / portão metálico | R$ 199,99 | 2h a 4h | A conferir |
| interfone-cftv.interfone-troca | Troca de interfone (unidade interna) | R$ 149,99 | até 60 min | A conferir |
| interfone-cftv.interfone-reparo | Reparo de interfone (sem áudio/imagem) | R$ 149,99 | 45 min a 2h | A conferir |
| interfone-cftv.videoporteiro | Instalação de vídeo porteiro | R$ 299,99 | 1h30 a 3h | A conferir |
| interfone-cftv.fechadura | Instalação de fechadura eletrônica | R$ 249,99 | 1h a 2h | A conferir |
| interfone-cftv.camera | Instalação de câmera CFTV (por ponto) | R$ 199,99 | 1h a 2h | A conferir |
| interfone-cftv.dvr | Instalação/configuração de DVR ou NVR | R$ 299,99 | 1h30 a 3h | A conferir |
| interfone-cftv.manutencao-cftv | Manutenção de sistema CFTV existente | R$ 199,99 | 1h a 3h | A conferir |
| redes-cabeamento.cabo-ponto | Passagem de cabo de rede (por ponto) | R$ 149,99 | 45 min a 2h | A conferir |
| redes-cabeamento.cabo-metro | Passagem de cabos em infra existente (por metro) | R$ 14,99/m | sob projeto | A conferir |
| redes-cabeamento.roteador | Instalação e configuração de roteador | R$ 129,99 | até 60 min | A conferir |
| redes-cabeamento.mesh | Configuração de rede mesh (até 3 pontos) | R$ 249,99 | 1h30 a 3h | A conferir |
| redes-cabeamento.site-survey | Diagnóstico de Wi-Fi / site survey | R$ 99,99 | até 30 min | A conferir |
| redes-cabeamento.rack | Organização de rack e patch panel | R$ 399,99 | 3h a 6h | A conferir |
| redes-cabeamento.fibra | Lançamento de fibra interna / fusão | R$ 499,99 | sob projeto | A conferir |
| ar-condicionado.limpeza-split | Limpeza de split (até 12.000 BTUs) | R$ 199,99 | 1h a 1h30 | A conferir |
| ar-condicionado.higienizacao | Higienização completa com bactericida | R$ 249,99 | 1h30 a 2h | A conferir |
| ar-condicionado.instalacao-split | Instalação de split (até 12.000 BTUs) | R$ 599,99 | 3h a 5h | A conferir |
| ar-condicionado.recarga-gas | Recarga de gás | R$ 349,99 | 1h30 a 3h | A conferir |
| ar-condicionado.desinstalacao | Desinstalação com recolhimento de gás | R$ 299,99 | 1h30 a 3h | A conferir |
| ar-condicionado.pmoc | Manutenção preventiva PMOC (por equipamento) | R$ 179,99 | 1h a 2h | A conferir |
| informatica.diagnostico | Diagnóstico de notebook / desktop | R$ 99,99 | até 30 min | A conferir |
| informatica.formatacao | Formatação com backup e drivers | R$ 199,99 | 1 a 2 dias úteis | A conferir |
| informatica.limpeza | Limpeza interna + pasta térmica | R$ 149,99 | 1 a 2 dias úteis | A conferir |
| informatica.upgrade | Upgrade de SSD / memória (mão de obra) | R$ 129,99 | até 60 min | A conferir |
| informatica.placa-notebook | Reparo de placa-mãe de notebook | R$ 399,99 | 3 a 7 dias úteis | A conferir |
| informatica.gpu | Reparo de placa de vídeo | R$ 449,99 | 3 a 7 dias úteis | A conferir |
| informatica.recuperacao-dados | Recuperação de dados (lógica) | R$ 499,99 | 2 a 7 dias úteis | A conferir |
| marido-de-aluguel.servico-rapido | Serviço rápido (até 30 min) | R$ 99,99 | até 30 min | A conferir |
| marido-de-aluguel.hora-tecnica | Hora técnica adicional | R$ 129,99 | 1h | A conferir |
| marido-de-aluguel.prateleira | Fixação de prateleira / quadro / varão | R$ 99,99 | até 30 min | A conferir |
| marido-de-aluguel.porta-ajuste | Ajuste de porta, dobradiça ou fechadura | R$ 129,99 | até 60 min | A conferir |
| marido-de-aluguel.silicone | Aplicação de silicone / rejunte pontual | R$ 149,99 | 1h a 2h | A conferir |
| marido-de-aluguel.pia-bancada | Instalação de pia, cuba ou bancada | R$ 249,99 | 1h30 a 3h | A conferir |
| marido-de-aluguel.diaria | Diária de serviços gerais (8h) | R$ 699,99 | 8h | A conferir |
