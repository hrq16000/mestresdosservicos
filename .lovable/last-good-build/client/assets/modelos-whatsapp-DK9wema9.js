import{r as e}from"./rolldown-runtime-hePW80VL.js";import{n as t,t as n}from"./jsx-runtime-DE3RlOCf.js";import{t as r}from"./router-compat-DMBB7_QF.js";import{t as i}from"./copy-Boeswze0.js";import{t as a}from"./message-circle-D5bBz-Fu.js";import{t as o}from"./FacilitiesNav-CrVDnuGc.js";import{D as s,r as c}from"./track-DP65AjYY.js";import{t as l}from"./button-DCSCMwIr.js";import{Bt as u,Xt as d,i as f,o as p}from"./index-DOO3ymI7.js";import{t as m}from"./WhatsAppFloat-EanQqleG.js";import{t as h}from"./PageBreadcrumbs-DD37q69r.js";import{n as g,t as _}from"./card-igGMneAL.js";import{t as v}from"./InternalLinkHub-MylO7e3h.js";import{n as y}from"./triagemMessage-B8v9GEgU.js";var b=e(t(),1),x=n(),S=`https://www.mestredosservicos.com.br`,C=[{id:`virus`,title:`Vírus, lentidão e pop-ups`,desc:`Remoção de malware e limpeza com verificação antes e depois.`,message:`Olá! Preciso de ajuda com vírus/lentidão.
• Equipamento (marca/modelo): 
• Sistema (Windows/macOS): 
• O que acontece (pop-ups, lentidão, travamentos): 
• Quando começou: 
• Tem arquivos importantes para preservar? (sim/não): 
• Bairro/cidade: 
Envio fotos/vídeo da tela em seguida.`},{id:`formatacao`,title:`Formatação e reinstalação`,desc:`Backup, formatação, drivers e configuração de programas.`,message:`Olá! Quero formatar meu computador.
• Equipamento (marca/modelo): 
• Sistema desejado: 
• Precisa de backup dos arquivos? (sim/não): 
• Tamanho aproximado dos dados: 
• Programas essenciais para reinstalar: 
• Bairro/cidade: 
Envio fotos do equipamento em seguida.`},{id:`ssd-memoria`,title:`Upgrade de SSD e memória`,desc:`Troca de disco, clonagem e ampliação de RAM com teste final.`,message:`Olá! Quero fazer upgrade de SSD/memória.
• Equipamento (marca/modelo): 
• Memória atual e desejada: 
• Disco atual (HD/SSD e capacidade): 
• Quer clonar o sistema atual? (sim/não): 
• Já tem as peças ou precisa de cotação?: 
• Bairro/cidade: 
Envio fotos da etiqueta do equipamento em seguida.`},{id:`wifi`,title:`Wi-Fi e rede instável`,desc:`Diagnóstico de sinal, cabeamento, roteador e pontos de acesso.`,message:`Olá! Estou com problema de Wi-Fi/rede.
• Tipo de imóvel (casa/apartamento/comercial) e área aproximada: 
• Operadora e plano: 
• Roteador (marca/modelo): 
• Sintoma (queda, lentidão, sem sinal em cômodos): 
• Quantos aparelhos conectados: 
• Bairro/cidade: 
Envio fotos do roteador e do quadro de rede em seguida.`},{id:`empresarial`,title:`Suporte empresarial (B2B)`,desc:`Atendimento para empresas, condomínios e facilities.`,message:`Olá! Quero suporte técnico para empresa.
• Empresa e CNPJ: 
• Responsável e cargo: 
• Endereço/unidade(s): 
• Escopo (manutenção preventiva, rede, backup, CFTV, corretiva): 
• Quantidade de equipamentos/pontos: 
• Precisa de contrato ou nota fiscal? (sim/não): 
Envio fotos do ambiente em seguida.`},{id:`urgencia`,title:`Urgência / atendimento hoje`,desc:`Quando o equipamento parou e o atendimento não pode esperar.`,message:`Olá! Preciso de atendimento com urgência.
• Equipamento e problema: 
• Desde quando parou: 
• Bairro/cidade e ponto de referência: 
• Melhor horário de hoje: 
• Há risco (cheiro de queimado, faísca, água)? (sim/não): 
Envio fotos/vídeo agora para a triagem.`}],w=[{q:`Por que preciso enviar fotos ou vídeo antes?`,a:`A triagem com mídia evita visita desnecessária, acelera o diagnóstico e permite indicar a modalidade e a faixa de valor correta antes do agendamento.`},{q:`Essas mensagens substituem o orçamento?`,a:`Não. Elas organizam as informações iniciais. O valor final só é confirmado após diagnóstico e sempre com aprovação prévia sua.`},{q:`Posso adaptar o texto?`,a:`Sim. Copie, ajuste o que fizer sentido e envie. Quanto mais completo o preenchimento, mais rápida é a resposta.`}],T=()=>{let[e,t]=(0,b.useState)(null),n=async e=>{try{await navigator.clipboard.writeText(e.message),t(e.id),window.setTimeout(()=>t(t=>t===e.id?null:t),2e3)}catch{t(null)}c({event:`whatsapp_template_copy`,category:`engagement`,label:e.id,service:e.id,placement:`mid`})},T=e=>{s({label:`template_${e.id}`,service:e.id,placement:`mid`,surface:`modelos_whatsapp`}),window.open(`https://wa.me/${y}?text=${encodeURIComponent(e.message)}`,`_blank`,`noopener,noreferrer`)},E={"@context":`https://schema.org`,"@graph":[{"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:`Início`,item:`${S}/`},{"@type":`ListItem`,position:2,name:`Mensagens prontas para WhatsApp`,item:`${S}/modelos-whatsapp`}]},{"@type":`FAQPage`,mainEntity:w.map(e=>({"@type":`Question`,name:e.q,acceptedAnswer:{"@type":`Answer`,text:e.a}}))}]};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(d,{children:[(0,x.jsx)(`title`,{children:`Mensagens prontas para WhatsApp por serviço | Mestre dos Serviços`}),(0,x.jsx)(`meta`,{name:`description`,content:`Modelos de mensagem para copiar e colar no WhatsApp: vírus, formatação, SSD e memória, Wi-Fi, suporte empresarial e urgência. Envie as informações certas e agilize a triagem.`}),(0,x.jsx)(`link`,{rel:`canonical`,href:`${S}/modelos-whatsapp`}),(0,x.jsx)(`meta`,{property:`og:title`,content:`Mensagens prontas para WhatsApp | Mestre dos Serviços`}),(0,x.jsx)(`meta`,{property:`og:description`,content:`Copie e cole a mensagem certa por serviço e receba um retorno mais rápido na triagem.`}),(0,x.jsx)(`meta`,{property:`og:url`,content:`${S}/modelos-whatsapp`}),(0,x.jsx)(`script`,{type:`application/ld+json`,children:JSON.stringify(E)})]}),(0,x.jsxs)(`div`,{className:`min-h-screen flex flex-col`,children:[(0,x.jsx)(p,{}),(0,x.jsxs)(`main`,{id:`main-content`,className:`flex-1`,children:[(0,x.jsxs)(`section`,{className:`container py-10 md:py-14`,children:[(0,x.jsx)(h,{className:`mb-4`,items:[{name:`Início`,href:`/`},{name:`Mensagens prontas para WhatsApp`}]}),(0,x.jsxs)(`div`,{className:`max-w-3xl`,children:[(0,x.jsx)(`h1`,{className:`font-display text-3xl md:text-4xl font-bold mb-3`,children:`Mensagens prontas para WhatsApp por serviço`}),(0,x.jsxs)(`p`,{className:`text-muted-foreground`,children:[`Copie o modelo do seu caso, preencha os campos e envie junto com fotos ou vídeo. Isso é o que permite fazer a triagem antes de agendar — veja o fluxo completo em`,` `,(0,x.jsx)(r,{to:`/como-funciona`,className:`underline`,children:`como funciona o atendimento`}),`.`]})]}),(0,x.jsx)(`div`,{className:`grid gap-4 md:grid-cols-2 mt-8`,children:C.map(t=>(0,x.jsx)(_,{id:t.id,className:`scroll-mt-24`,children:(0,x.jsxs)(g,{className:`p-5 flex flex-col h-full`,children:[(0,x.jsx)(`h2`,{className:`font-display text-lg font-bold`,children:t.title}),(0,x.jsx)(`p`,{className:`text-sm text-muted-foreground mt-1`,children:t.desc}),(0,x.jsx)(`pre`,{className:`mt-4 whitespace-pre-wrap rounded-md bg-muted/50 p-3 text-sm font-sans text-foreground/90`,children:t.message}),(0,x.jsxs)(`div`,{className:`mt-4 flex flex-wrap gap-2`,children:[(0,x.jsxs)(l,{variant:`outline`,size:`sm`,className:`gap-2`,onClick:()=>n(t),children:[e===t.id?(0,x.jsx)(u,{className:`h-4 w-4`}):(0,x.jsx)(i,{className:`h-4 w-4`}),e===t.id?`Copiado`:`Copiar mensagem`]}),(0,x.jsxs)(l,{size:`sm`,className:`gap-2`,onClick:()=>T(t),children:[(0,x.jsx)(a,{className:`h-4 w-4`}),`Abrir no WhatsApp`]})]})]})},t.id))}),(0,x.jsxs)(`div`,{className:`max-w-3xl mt-12`,children:[(0,x.jsx)(`h2`,{className:`font-display text-2xl font-bold mb-4`,children:`Perguntas frequentes`}),(0,x.jsx)(`dl`,{className:`space-y-4`,children:w.map(e=>(0,x.jsxs)(`div`,{className:`rounded-lg border border-border/60 p-4`,children:[(0,x.jsx)(`dt`,{className:`font-semibold`,children:e.q}),(0,x.jsx)(`dd`,{className:`text-sm text-muted-foreground mt-1`,children:e.a})]},e.q))})]})]}),(0,x.jsx)(v,{})]}),(0,x.jsx)(o,{currentPath:`/modelos-whatsapp`}),(0,x.jsx)(f,{}),(0,x.jsx)(m,{})]})]})};export{T as component};