import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listLeads from "./tools/list-leads";
import listB2bLeads from "./tools/list-b2b-leads";
import listServiceOrders from "./tools/list-service-orders";
import getServiceOrder from "./tools/get-service-order";
import listQuizSubmissions from "./tools/list-quiz-submissions";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "mestre-dos-servicos-express",
  title: "Mestre dos Serviços Express",
  version: "0.1.0",
  instructions:
    "Ferramentas do portal Mestre dos Serviços (Curitiba e Região Metropolitana). Use-as para consultar leads do site, leads B2B (condomínios, imobiliárias, empresas), solicitações de orçamento do quiz e ordens de serviço. Todas as consultas respeitam as permissões do usuário autenticado.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listLeads, listB2bLeads, listQuizSubmissions, listServiceOrders, getServiceOrder],
});