import{r as p,j as e,L as l}from"./vendor-react-BgMExCV-.js";import{H as u,b as x,e as t,au as g,F as h,c as f,t as v,f as j}from"./index-Dxn9Cw1H.js";import{F as N}from"./FacilitiesNav-DPkQebLl.js";import{P as b}from"./PageBreadcrumbs-C-iXlOf1.js";import{C as w,a as q}from"./card-CU6mb9y7.js";import{W as E}from"./triagemMessage-DoPzG0nZ.js";import{k as y,aA as A,ae as S}from"./vendor-ui-DAXfmSK_.js";import"./vendor-supabase-trK4fH4O.js";import"./vendor-query-Ch09kBIK.js";const o="https://www.mestredosservicos.com.br",C=[{id:"virus",title:"Vírus, lentidão e pop-ups",desc:"Remoção de malware e limpeza com verificação antes e depois.",message:`Olá! Preciso de ajuda com vírus/lentidão.
• Equipamento (marca/modelo): 
• Sistema (Windows/macOS): 
• O que acontece (pop-ups, lentidão, travamentos): 
• Quando começou: 
• Tem arquivos importantes para preservar? (sim/não): 
• Bairro/cidade: 
Envio fotos/vídeo da tela em seguida.`},{id:"formatacao",title:"Formatação e reinstalação",desc:"Backup, formatação, drivers e configuração de programas.",message:`Olá! Quero formatar meu computador.
• Equipamento (marca/modelo): 
• Sistema desejado: 
• Precisa de backup dos arquivos? (sim/não): 
• Tamanho aproximado dos dados: 
• Programas essenciais para reinstalar: 
• Bairro/cidade: 
Envio fotos do equipamento em seguida.`},{id:"ssd-memoria",title:"Upgrade de SSD e memória",desc:"Troca de disco, clonagem e ampliação de RAM com teste final.",message:`Olá! Quero fazer upgrade de SSD/memória.
• Equipamento (marca/modelo): 
• Memória atual e desejada: 
• Disco atual (HD/SSD e capacidade): 
• Quer clonar o sistema atual? (sim/não): 
• Já tem as peças ou precisa de cotação?: 
• Bairro/cidade: 
Envio fotos da etiqueta do equipamento em seguida.`},{id:"wifi",title:"Wi-Fi e rede instável",desc:"Diagnóstico de sinal, cabeamento, roteador e pontos de acesso.",message:`Olá! Estou com problema de Wi-Fi/rede.
• Tipo de imóvel (casa/apartamento/comercial) e área aproximada: 
• Operadora e plano: 
• Roteador (marca/modelo): 
• Sintoma (queda, lentidão, sem sinal em cômodos): 
• Quantos aparelhos conectados: 
• Bairro/cidade: 
Envio fotos do roteador e do quadro de rede em seguida.`},{id:"empresarial",title:"Suporte empresarial (B2B)",desc:"Atendimento para empresas, condomínios e facilities.",message:`Olá! Quero suporte técnico para empresa.
• Empresa e CNPJ: 
• Responsável e cargo: 
• Endereço/unidade(s): 
• Escopo (manutenção preventiva, rede, backup, CFTV, corretiva): 
• Quantidade de equipamentos/pontos: 
• Precisa de contrato ou nota fiscal? (sim/não): 
Envio fotos do ambiente em seguida.`},{id:"urgencia",title:"Urgência / atendimento hoje",desc:"Quando o equipamento parou e o atendimento não pode esperar.",message:`Olá! Preciso de atendimento com urgência.
• Equipamento e problema: 
• Desde quando parou: 
• Bairro/cidade e ponto de referência: 
• Melhor horário de hoje: 
• Há risco (cheiro de queimado, faísca, água)? (sim/não): 
Envio fotos/vídeo agora para a triagem.`}],n=[{q:"Por que preciso enviar fotos ou vídeo antes?",a:"A triagem com mídia evita visita desnecessária, acelera o diagnóstico e permite indicar a modalidade e a faixa de valor correta antes do agendamento."},{q:"Essas mensagens substituem o orçamento?",a:"Não. Elas organizam as informações iniciais. O valor final só é confirmado após diagnóstico e sempre com aprovação prévia sua."},{q:"Posso adaptar o texto?",a:"Sim. Copie, ajuste o que fizer sentido e envie. Quanto mais completo o preenchimento, mais rápida é a resposta."}],I=()=>{const[i,s]=p.useState(null),m=async a=>{try{await navigator.clipboard.writeText(a.message),s(a.id),window.setTimeout(()=>s(r=>r===a.id?null:r),2e3)}catch{s(null)}v({event:"whatsapp_template_copy",category:"engagement",label:a.id,service:a.id,placement:"mid"})},d=a=>{j({label:`template_${a.id}`,service:a.id,placement:"mid",surface:"modelos_whatsapp"}),window.open(`https://wa.me/${E}?text=${encodeURIComponent(a.message)}`,"_blank","noopener,noreferrer")},c={"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Início",item:`${o}/`},{"@type":"ListItem",position:2,name:"Mensagens prontas para WhatsApp",item:`${o}/modelos-whatsapp`}]},{"@type":"FAQPage",mainEntity:n.map(a=>({"@type":"Question",name:a.q,acceptedAnswer:{"@type":"Answer",text:a.a}}))}]};return e.jsxs(e.Fragment,{children:[e.jsxs(u,{children:[e.jsx("title",{children:"Mensagens prontas para WhatsApp por serviço | Mestre dos Serviços"}),e.jsx("meta",{name:"description",content:"Modelos de mensagem para copiar e colar no WhatsApp: vírus, formatação, SSD e memória, Wi-Fi, suporte empresarial e urgência. Envie as informações certas e agilize a triagem."}),e.jsx("link",{rel:"canonical",href:`${o}/modelos-whatsapp`}),e.jsx("meta",{property:"og:title",content:"Mensagens prontas para WhatsApp | Mestre dos Serviços"}),e.jsx("meta",{property:"og:description",content:"Copie e cole a mensagem certa por serviço e receba um retorno mais rápido na triagem."}),e.jsx("meta",{property:"og:url",content:`${o}/modelos-whatsapp`}),e.jsx("script",{type:"application/ld+json",children:JSON.stringify(c)})]}),e.jsxs("div",{className:"min-h-screen flex flex-col",children:[e.jsx(x,{}),e.jsxs("main",{id:"main-content",className:"flex-1",children:[e.jsxs("section",{className:"container py-10 md:py-14",children:[e.jsx(b,{className:"mb-4",items:[{name:"Início",href:"/"},{name:"Mensagens prontas para WhatsApp"}]}),e.jsxs("div",{className:"max-w-3xl",children:[e.jsx("h1",{className:"font-display text-3xl md:text-4xl font-bold mb-3",children:"Mensagens prontas para WhatsApp por serviço"}),e.jsxs("p",{className:"text-muted-foreground",children:["Copie o modelo do seu caso, preencha os campos e envie junto com fotos ou vídeo. Isso é o que permite fazer a triagem antes de agendar — veja o fluxo completo em"," ",e.jsx(l,{to:"/como-funciona",className:"underline",children:"como funciona o atendimento"}),"."]})]}),e.jsx("div",{className:"grid gap-4 md:grid-cols-2 mt-8",children:C.map(a=>e.jsx(w,{id:a.id,className:"scroll-mt-24",children:e.jsxs(q,{className:"p-5 flex flex-col h-full",children:[e.jsx("h2",{className:"font-display text-lg font-bold",children:a.title}),e.jsx("p",{className:"text-sm text-muted-foreground mt-1",children:a.desc}),e.jsx("pre",{className:"mt-4 whitespace-pre-wrap rounded-md bg-muted/50 p-3 text-sm font-sans text-foreground/90",children:a.message}),e.jsxs("div",{className:"mt-4 flex flex-wrap gap-2",children:[e.jsxs(t,{variant:"outline",size:"sm",className:"gap-2",onClick:()=>m(a),children:[i===a.id?e.jsx(y,{className:"h-4 w-4"}):e.jsx(A,{className:"h-4 w-4"}),i===a.id?"Copiado":"Copiar mensagem"]}),e.jsxs(t,{size:"sm",className:"gap-2",onClick:()=>d(a),children:[e.jsx(S,{className:"h-4 w-4"}),"Abrir no WhatsApp"]})]})]})},a.id))}),e.jsxs("div",{className:"max-w-3xl mt-12",children:[e.jsx("h2",{className:"font-display text-2xl font-bold mb-4",children:"Perguntas frequentes"}),e.jsx("dl",{className:"space-y-4",children:n.map(a=>e.jsxs("div",{className:"rounded-lg border border-border/60 p-4",children:[e.jsx("dt",{className:"font-semibold",children:a.q}),e.jsx("dd",{className:"text-sm text-muted-foreground mt-1",children:a.a})]},a.q))})]})]}),e.jsx(g,{})]}),e.jsx(N,{currentPath:"/modelos-whatsapp"}),e.jsx(h,{}),e.jsx(f,{})]})]})};export{I as default};
