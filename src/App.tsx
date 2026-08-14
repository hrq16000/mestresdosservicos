import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import SafeTooltipProvider from "./components/SafeTooltipProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import GlobalWhatsAppQuizInterceptor from "./components/GlobalWhatsAppQuizInterceptor";
import GlobalLocationPrompt from "./components/GlobalLocationPrompt";
import GlobalCtaTracking from "./components/GlobalCtaTracking";
import SchedulingSchema from "./components/SchedulingSchema";
import CanonicalManager from "./components/CanonicalManager";
import ErrorBoundary from "./components/ErrorBoundary";
import RouteLoader from "./components/RouteLoader";
import InstantNavBridge from "./components/InstantNavBridge";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// FAQ Pages

// About Service Pages

// Specific Service Pages

// Montagem de Móveis - Bairros Curitiba

// Montagem de Móveis - Bairros São José dos Pinhais

// Montagem de Móveis - Bairros Colombo

// Montagem de Móveis - Bairros Pinhais

// Montagem de Móveis - Bairros Araucária

// Montagem de Móveis - Bairros Campo Largo

// Assistência Premium

// Admin Panel

// Bairros principais (Marido de Aluguel)

// Termos

// Premium Repair Pages - MacBook

// Premium Repair Pages - iPhone

// Premium Repair Pages - Placa de Vídeo
// Service + Location Pages - Assistência Técnica

// Service + Location Pages - Informática

// Service + Location Pages - Eletricista, Encanador, Pintor, Marido, CFTV

// Equipment Pages - Main

// Equipment Pages - By City
import CookieConsent from "./components/CookieConsent";

import { lazy, Suspense } from "react";

// Bairro × Serviço (~672 páginas locais). O componente e o dataset pesado
// (BAIRRO_SERVICOS) só são baixados quando o usuário visita /local/:slug,
// evitando carregamento eager no bundle principal.
const BairroServicoPage = lazy(() => import("./components/BairroServicoPage"));

// Lazy-loaded pages (code-split per route to keep index.js small)
const MarcaCidade = lazy(() => import("./pages/MarcaCidade"));
const CidadesAtendidas = lazy(() => import("./pages/CidadesAtendidas"));
const BairrosAtendidos = lazy(() => import("./pages/BairrosAtendidos"));
const InterfoniaPage = lazy(() => import("./pages/InterfoniaPage"));
const AlarmesPage = lazy(() => import("./pages/AlarmesPage"));
const TriagemPreview = lazy(() => import("./pages/TriagemPreview"));
const Servicos = lazy(() => import("./pages/Servicos"));
const Eletrica = lazy(() => import("./pages/Eletrica"));
const Hidraulica = lazy(() => import("./pages/Hidraulica"));
const HidraulicaLocal = lazy(() => import("./pages/HidraulicaLocal"));
const Pintura = lazy(() => import("./pages/Pintura"));
const MaridoDeAluguel = lazy(() => import("./pages/MaridoDeAluguel"));
const Informatica = lazy(() => import("./pages/Informatica"));
const CFTV = lazy(() => import("./pages/CFTV"));
const Fechaduras = lazy(() => import("./pages/Fechaduras"));
const Guincho = lazy(() => import("./pages/Guincho"));
const ArCondicionado = lazy(() => import("./pages/ArCondicionado"));
const Drywall = lazy(() => import("./pages/Drywall"));
const AlarmesPilar = lazy(() => import("./pages/AlarmesPilar"));
const Interfones = lazy(() => import("./pages/Interfones"));
const InterfonesLocal = lazy(() => import("./pages/InterfonesLocal"));
const OutraCidade = lazy(() => import("./pages/OutraCidade"));
const Buscar = lazy(() => import("./pages/Buscar"));
const TecnicosBairro = lazy(() => import("./pages/TecnicosBairro"));
const AssistenciaTecnica = lazy(() => import("./pages/AssistenciaTecnica"));
const Locais = lazy(() => import("./pages/Locais"));
const Curitiba = lazy(() => import("./pages/Curitiba"));
const SaoJoseDosPinhais = lazy(() => import("./pages/SaoJoseDosPinhais"));
const Pinhais = lazy(() => import("./pages/Pinhais"));
const Colombo = lazy(() => import("./pages/Colombo"));
const Araucaria = lazy(() => import("./pages/Araucaria"));
const CampoLargo = lazy(() => import("./pages/CampoLargo"));
const Piraquara = lazy(() => import("./pages/Piraquara"));
const CapitalPage = lazy(() => import("./pages/CapitalPage"));
const Contato = lazy(() => import("./pages/Contato"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Auth = lazy(() => import("./pages/Auth"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));
const Construcao = lazy(() => import("./pages/Construcao"));
const ConstrucaoCategoria = lazy(() => import("./pages/ConstrucaoCategoria"));
const Eletronicos = lazy(() => import("./pages/Eletronicos"));
const EletronicosCategoria = lazy(() => import("./pages/EletronicosCategoria"));
const EletronicosCategoriaBairro = lazy(() => import("./pages/EletronicosCategoriaBairro"));
const Tecnicos = lazy(() => import("./pages/Tecnicos"));
const TecnicosCategoria = lazy(() => import("./pages/TecnicosCategoria"));
const TecnicosCategoriaBairro = lazy(() => import("./pages/TecnicosCategoriaBairro"));
const FAQInformatica = lazy(() => import("./pages/faq/FAQInformatica"));
const FAQAssistenciaTecnica = lazy(() => import("./pages/faq/FAQAssistenciaTecnica"));
const FAQEletrica = lazy(() => import("./pages/faq/FAQEletrica"));
const FAQHidraulica = lazy(() => import("./pages/faq/FAQHidraulica"));
const FAQPintura = lazy(() => import("./pages/faq/FAQPintura"));
const FAQMaridoAluguel = lazy(() => import("./pages/faq/FAQMaridoAluguel"));
const FAQCFTV = lazy(() => import("./pages/faq/FAQCFTV"));
const FAQMontagemMoveis = lazy(() => import("./pages/faq/FAQMontagemMoveis"));
const SobreInformatica = lazy(() => import("./pages/sobre/SobreInformatica"));
const SobreAssistenciaTecnica = lazy(() => import("./pages/sobre/SobreAssistenciaTecnica"));
const SobreEletrica = lazy(() => import("./pages/sobre/SobreEletrica"));
const SobreHidraulica = lazy(() => import("./pages/sobre/SobreHidraulica"));
const SobrePintura = lazy(() => import("./pages/sobre/SobrePintura"));
const SobreMaridoAluguel = lazy(() => import("./pages/sobre/SobreMaridoAluguel"));
const SobreCFTV = lazy(() => import("./pages/sobre/SobreCFTV"));
const FormatacaoComputador = lazy(() => import("./pages/servicos/FormatacaoComputador"));
const ManutencaoNotebook = lazy(() => import("./pages/servicos/ManutencaoNotebook"));
const ProblemaComputadorLento = lazy(() => import("./pages/problemas/ComputadorLento"));
const ProblemaNotebookNaoLiga = lazy(() => import("./pages/problemas/NotebookNaoLiga"));
const SuporteTecnico = lazy(() => import("./pages/servicos/SuporteTecnico"));
const RedeWifi = lazy(() => import("./pages/servicos/RedeWifi"));
const AssistenciaTecnicaEmpresas = lazy(() => import("./pages/servicos/AssistenciaTecnicaEmpresas"));
const BackupDados = lazy(() => import("./pages/servicos/BackupDados"));
const ManutencaoPreventivaEmpresas = lazy(() => import("./pages/servicos/ManutencaoPreventivaEmpresas"));
const RecuperacaoDados = lazy(() => import("./pages/servicos/RecuperacaoDados"));
const LimpezaVirus = lazy(() => import("./pages/servicos/LimpezaVirus"));
const AtendimentoRemoto = lazy(() => import("./pages/AtendimentoRemoto"));
const SegurancaDosDados = lazy(() => import("./pages/SegurancaDosDados"));
const UpgradeHardware = lazy(() => import("./pages/servicos/UpgradeHardware"));
const ConsertoMonitor = lazy(() => import("./pages/servicos/ConsertoMonitor"));
const ReparoPlacaDeVideo = lazy(() => import("./pages/ReparoPlacaDeVideo"));
const MontagemDePc = lazy(() => import("./pages/servicos/MontagemDePc"));
const MontagemMoveis = lazy(() => import("./pages/servicos/MontagemMoveis"));
const MontagemMoveisCuritiba = lazy(() => import("./pages/servicos/MontagemMoveisCuritiba"));
const MontagemMoveisSaoJose = lazy(() => import("./pages/servicos/MontagemMoveisSaoJose"));
const MontagemMoveisPinhais = lazy(() => import("./pages/servicos/MontagemMoveisPinhais"));
const MontagemMoveisColombo = lazy(() => import("./pages/servicos/MontagemMoveisColombo"));
const MontagemMoveisAraucaria = lazy(() => import("./pages/servicos/MontagemMoveisAraucaria"));
const MontagemMoveisCampoLargo = lazy(() => import("./pages/servicos/MontagemMoveisCampoLargo"));
const MontagemMoveisBatel = lazy(() => import("./pages/bairros/MontagemMoveisBatel"));
const MontagemMoveisAguaVerde = lazy(() => import("./pages/bairros/MontagemMoveisAguaVerde"));
const MontagemMoveisCentroCuritiba = lazy(() => import("./pages/bairros/MontagemMoveisCentroCuritiba"));
const MontagemMoveisPortao = lazy(() => import("./pages/bairros/MontagemMoveisPortao"));
const MontagemMoveisBoqueiraoCtba = lazy(() => import("./pages/bairros/MontagemMoveisBoqueiraoCtba"));
const MontagemMoveisSantaFelicidade = lazy(() => import("./pages/bairros/MontagemMoveisSantaFelicidade"));
const MontagemMoveisXaxim = lazy(() => import("./pages/bairros/MontagemMoveisXaxim"));
const MontagemMoveisCajuru = lazy(() => import("./pages/bairros/MontagemMoveisCajuru"));
const MontagemMoveisBoaVista = lazy(() => import("./pages/bairros/MontagemMoveisBoaVista"));
const MontagemMoveisBacacheri = lazy(() => import("./pages/bairros/MontagemMoveisBacacheri"));
const MontagemMoveisNovoMundo = lazy(() => import("./pages/bairros/MontagemMoveisNovoMundo"));
const MontagemMoveisPinheirinho = lazy(() => import("./pages/bairros/MontagemMoveisPinheirinho"));
const MontagemMoveisCapaoRaso = lazy(() => import("./pages/bairros/MontagemMoveisCapaoRaso"));
const MontagemMoveisSitioCercado = lazy(() => import("./pages/bairros/MontagemMoveisSitioCercado"));
const MontagemMoveisCIC = lazy(() => import("./pages/bairros/MontagemMoveisCIC"));
const MontagemMoveisTatuquara = lazy(() => import("./pages/bairros/MontagemMoveisTatuquara"));
const MontagemMoveisUberaba = lazy(() => import("./pages/bairros/MontagemMoveisUberaba"));
const MontagemMoveisBigorrilho = lazy(() => import("./pages/bairros/MontagemMoveisBigorrilho"));
const MontagemMoveisCristoRei = lazy(() => import("./pages/bairros/MontagemMoveisCristoRei"));
const MontagemMoveisMerces = lazy(() => import("./pages/bairros/MontagemMoveisMerces"));
const MontagemMoveisJardimBotanico = lazy(() => import("./pages/bairros/MontagemMoveisJardimBotanico"));
const MontagemMoveisCabral = lazy(() => import("./pages/bairros/MontagemMoveisCabral"));
const MontagemMoveisJuveve = lazy(() => import("./pages/bairros/MontagemMoveisJuveve"));
const MontagemMoveisCentroSaoJose = lazy(() => import("./pages/bairros/MontagemMoveisCentroSaoJose"));
const MontagemMoveisAfonsoPena = lazy(() => import("./pages/bairros/MontagemMoveisAfonsoPena"));
const MontagemMoveisGuatupe = lazy(() => import("./pages/bairros/MontagemMoveisGuatupe"));
const MontagemMoveisCidadeJardim = lazy(() => import("./pages/bairros/MontagemMoveisCidadeJardim"));
const MontagemMoveisBoqueiraoSaoJose = lazy(() => import("./pages/bairros/MontagemMoveisBoqueiraoSaoJose"));
const MontagemMoveisCruzeiro = lazy(() => import("./pages/bairros/MontagemMoveisCruzeiro"));
const MontagemMoveisPedroMoro = lazy(() => import("./pages/bairros/MontagemMoveisPedroMoro"));
const MontagemMoveisIPE = lazy(() => import("./pages/bairros/MontagemMoveisIPE"));
const MontagemMoveisColoniaRioGrande = lazy(() => import("./pages/bairros/MontagemMoveisColoniaRioGrande"));
const MontagemMoveisAristocrata = lazy(() => import("./pages/bairros/MontagemMoveisAristocrata"));
const MontagemMoveisCentroColombo = lazy(() => import("./pages/bairros/MontagemMoveisCentroColombo"));
const MontagemMoveisMaracana = lazy(() => import("./pages/bairros/MontagemMoveisMaracana"));
const MontagemMoveisAtubaColombo = lazy(() => import("./pages/bairros/MontagemMoveisAtubaColombo"));
const MontagemMoveisRocaGrande = lazy(() => import("./pages/bairros/MontagemMoveisRocaGrande"));
const MontagemMoveisOsasco = lazy(() => import("./pages/bairros/MontagemMoveisOsasco"));
const MontagemMoveisPalmital = lazy(() => import("./pages/bairros/MontagemMoveisPalmital"));
const MontagemMoveisGuaraituba = lazy(() => import("./pages/bairros/MontagemMoveisGuaraituba"));
const MontagemMoveisAltoMaracana = lazy(() => import("./pages/bairros/MontagemMoveisAltoMaracana"));
const MontagemMoveisCentroPinhais = lazy(() => import("./pages/bairros/MontagemMoveisCentroPinhais"));
const MontagemMoveisVargemGrande = lazy(() => import("./pages/bairros/MontagemMoveisVargemGrande"));
const MontagemMoveisWeissopolis = lazy(() => import("./pages/bairros/MontagemMoveisWeissopolis"));
const MontagemMoveisEmilianoPerneta = lazy(() => import("./pages/bairros/MontagemMoveisEmilianoPerneta"));
const MontagemMoveisEstanciaPinhais = lazy(() => import("./pages/bairros/MontagemMoveisEstanciaPinhais"));
const MontagemMoveisMariaAntonieta = lazy(() => import("./pages/bairros/MontagemMoveisMariaAntonieta"));
const MontagemMoveisVilaTaruma = lazy(() => import("./pages/bairros/MontagemMoveisVilaTaruma"));
const MontagemMoveisCentroAraucaria = lazy(() => import("./pages/bairros/MontagemMoveisCentroAraucaria"));
const MontagemMoveisChapada = lazy(() => import("./pages/bairros/MontagemMoveisChapada"));
const MontagemMoveisIguacu = lazy(() => import("./pages/bairros/MontagemMoveisIguacu"));
const MontagemMoveisCosteira = lazy(() => import("./pages/bairros/MontagemMoveisCosteira"));
const MontagemMoveisThomazCoelho = lazy(() => import("./pages/bairros/MontagemMoveisThomazCoelho"));
const MontagemMoveisCachoeira = lazy(() => import("./pages/bairros/MontagemMoveisCachoeira"));
const MontagemMoveisCentroCampoLargo = lazy(() => import("./pages/bairros/MontagemMoveisCentroCampoLargo"));
const MontagemMoveisFerraria = lazy(() => import("./pages/bairros/MontagemMoveisFerraria"));
const MontagemMoveisRondinha = lazy(() => import("./pages/bairros/MontagemMoveisRondinha"));
const MontagemMoveisSaoSilvestre = lazy(() => import("./pages/bairros/MontagemMoveisSaoSilvestre"));
const MontagemMoveisJardimBomPastor = lazy(() => import("./pages/bairros/MontagemMoveisJardimBomPastor"));
const AssistenciaPremium = lazy(() => import("./pages/AssistenciaPremium"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const AdminLeads = lazy(() => import("./pages/AdminLeads"));
const SeoPanel = lazy(() => import("./pages/admin/SeoPanel"));
const SeoStatusPanel = lazy(() => import("./pages/admin/SeoStatusPanel"));
const SitemapStatusPanel = lazy(() => import("./pages/admin/SitemapStatusPanel"));
const ConversoesPanel = lazy(() => import("./pages/admin/ConversoesPanel"));
const AnalyticsConversaoPanel = lazy(() => import("./pages/admin/AnalyticsConversaoPanel"));
const MapaDoSite = lazy(() => import("./pages/MapaDoSite"));
const DiretorioLocalidades = lazy(() => import("./pages/DiretorioLocalidades"));
const QuizVsModalPanel = lazy(() => import("./pages/admin/QuizVsModalPanel"));
const ParceirosPanel = lazy(() => import("./pages/admin/ParceirosPanel"));
const SolicitacoesPanel = lazy(() => import("./pages/admin/SolicitacoesPanel"));
const MetricasPanel = lazy(() => import("./pages/admin/MetricasPanel"));
const WebVitalsPanel = lazy(() => import("./pages/admin/WebVitalsPanel"));
const AgendarDiagnostico = lazy(() => import("./pages/AgendarDiagnostico"));
const OrcamentoQuiz = lazy(() => import("./pages/OrcamentoQuiz"));
const PastaTermica = lazy(() => import("./pages/PastaTermica"));
const DiagnosticosPanel = lazy(() => import("./pages/admin/DiagnosticosPanel"));
const LocalizacaoPanel = lazy(() => import("./pages/admin/LocalizacaoPanel"));
const ArticleAssetsPanel = lazy(() => import("./pages/admin/ArticleAssetsPanel"));
const QuizPhotosPanel = lazy(() => import("./pages/admin/QuizPhotosPanel"));
const StorageAuditPanel = lazy(() => import("./pages/admin/StorageAuditPanel"));
const OsAuditPanel = lazy(() => import("./pages/admin/OsAuditPanel"));
const FotosBairroPanel = lazy(() => import("./pages/admin/FotosBairroPanel"));
const TestimonialsPanel = lazy(() => import("./pages/admin/TestimonialsPanel"));
const TriagemPanel = lazy(() => import("./pages/admin/TriagemPanel"));
const LeadsB2BPanel = lazy(() => import("./pages/admin/LeadsB2BPanel"));
const ChamadoConsulta = lazy(() => import("./pages/ChamadoConsulta"));
const CentroCuritibaB = lazy(() => import("./pages/bairros/CentroCuritiba"));
const BatelCuritibaB = lazy(() => import("./pages/bairros/BatelCuritiba"));
const AguaVerdeCuritibaB = lazy(() => import("./pages/bairros/AguaVerdeCuritiba"));
const BoaVistaCuritibaB = lazy(() => import("./pages/bairros/BoaVistaCuritiba"));
const BoqueiraoCuritibaB = lazy(() => import("./pages/bairros/BoqueirãoCuritiba"));
const CajuruCuritibaB = lazy(() => import("./pages/bairros/CajuruCuritiba"));
const PortaoCuritibaB = lazy(() => import("./pages/bairros/PortaoCuritiba"));
const SantaFelicidadeCuritibaB = lazy(() => import("./pages/bairros/SantaFelicidadeCuritiba"));
const XaximCuritibaB = lazy(() => import("./pages/bairros/XaximCuritiba"));
const CentroSaoJoseB = lazy(() => import("./pages/bairros/BoqueiraoSaoJose"));
const AfonsoPenaSaoJoseB = lazy(() => import("./pages/bairros/AfonsoPenaSaoJose"));
const CentroPinhaisB = lazy(() => import("./pages/bairros/CentroPinhais"));
const CentroColomboB = lazy(() => import("./pages/bairros/CentroColombo"));
const CentroAraucariaB = lazy(() => import("./pages/bairros/CentroAraucaria"));
const CentroCampoLargoB = lazy(() => import("./pages/bairros/CentroCampoLargo"));
const TermosOrcamento = lazy(() => import("./pages/TermosOrcamento"));
const PoliticaPecasCliente = lazy(() => import("./pages/PoliticaPecasCliente"));
const PoliticaPrivacidade = lazy(() => import("./pages/PoliticaPrivacidade"));
const TermosDeUso = lazy(() => import("./pages/TermosDeUso"));
const Sobre = lazy(() => import("./pages/Sobre"));
const Publicidade = lazy(() => import("./pages/Publicidade"));
const AreasAtendidas = lazy(() => import("./pages/AreasAtendidas"));
const PoliticaCookiesAnuncios = lazy(() => import("./pages/PoliticaCookiesAnuncios"));
const StatusAnuncios = lazy(() => import("./pages/StatusAnuncios"));
const TermosEletronicos = lazy(() => import("./pages/TermosEletronicos"));
const MontagemComoFunciona = lazy(() => import("./pages/servicos/MontagemComoFunciona"));
const OrganizacaoTiEscritorios = lazy(() => import("./pages/guias/OrganizacaoTiEscritorios"));
const ComoEscolherWorkstation = lazy(() => import("./pages/guias/ComoEscolherWorkstation"));
const GuiaTecnicoInformatica = lazy(() => import("./pages/GuiaTecnicoInformatica"));
const ComoEscolherTecnico = lazy(() => import("./pages/ComoEscolherTecnico"));
const PrecosEPoliticas = lazy(() => import("./pages/PrecosEPoliticas"));
const AjudaUrgente = lazy(() => import("./pages/AjudaUrgente"));
const OrdemDeServico = lazy(() => import("./pages/OrdemDeServico"));
const AcompanharOS = lazy(() => import("./pages/AcompanharOS"));
const StatusOS = lazy(() => import("./pages/StatusOS"));
const Avaliar = lazy(() => import("./pages/Avaliar"));
const Depoimentos = lazy(() => import("./pages/Depoimentos"));
const ComoAvaliar = lazy(() => import("./pages/ComoAvaliar"));
const ExcluirMeusDados = lazy(() => import("./pages/ExcluirMeusDados"));
const OrdensServicoPanel = lazy(() => import("./pages/admin/OrdensServicoPanel"));
const PrecosPanel = lazy(() => import("./pages/admin/PrecosPanel"));
const RuntimeErrorsPanel = lazy(() => import("./pages/admin/RuntimeErrorsPanel"));
const ManifestoProvasPanel = lazy(() => import("./pages/admin/ManifestoProvasPanel"));
const MatrizP0Panel = lazy(() => import("./pages/admin/MatrizP0Panel"));
const GoogleBusinessPanel = lazy(() => import("./pages/admin/GoogleBusinessPanel"));
const Precos = lazy(() => import("./pages/Precos"));
const ComoFunciona = lazy(() => import("./pages/ComoFunciona"));
const ModelosWhatsApp = lazy(() => import("./pages/ModelosWhatsApp"));
const TabelaPrecos = lazy(() => import("./pages/TabelaPrecos"));
const Comunidade = lazy(() => import("./pages/Comunidade"));
const CadastroPrestador = lazy(() => import("./pages/CadastroPrestador"));
const MeuCadastroPrestador = lazy(() => import("./pages/MeuCadastroPrestador"));
const HubPrestadores = lazy(() => import("./pages/HubPrestadores"));
const SocialDebug = lazy(() => import("./pages/SocialDebug"));
const ReparoMacBookCuritiba = lazy(() => import("./pages/premium/ReparoMacBookCuritiba"));
const ReparoMacBookSaoJose = lazy(() => import("./pages/premium/ReparoMacBookSaoJose"));
const ReparoMacBookPinhais = lazy(() => import("./pages/premium/ReparoMacBookPinhais"));
const ReparoMacBookColombo = lazy(() => import("./pages/premium/ReparoMacBookColombo"));
const ReparoMacBookAraucaria = lazy(() => import("./pages/premium/ReparoMacBookAraucaria"));
const ReparoMacBookCampoLargo = lazy(() => import("./pages/premium/ReparoMacBookCampoLargo"));
const ReparoiPhoneCuritiba = lazy(() => import("./pages/premium/ReparoiPhoneCuritiba"));
const ReparoiPhoneSaoJose = lazy(() => import("./pages/premium/ReparoiPhoneSaoJose"));
const ReparoiPhonePinhais = lazy(() => import("./pages/premium/ReparoiPhonePinhais"));
const ReparoiPhoneColombo = lazy(() => import("./pages/premium/ReparoiPhoneColombo"));
const ReparoiPhoneAraucaria = lazy(() => import("./pages/premium/ReparoiPhoneAraucaria"));
const ReparoiPhoneCampoLargo = lazy(() => import("./pages/premium/ReparoiPhoneCampoLargo"));
const ReparoPlacaVideoCuritiba = lazy(() => import("./pages/premium/ReparoPlacaVideoCuritiba"));
const ReparoPlacaVideoSaoJose = lazy(() => import("./pages/premium/ReparoPlacaVideoSaoJose"));
const ReparoPlacaVideoPinhais = lazy(() => import("./pages/premium/ReparoPlacaVideoPinhais"));
const ReparoPlacaVideoColombo = lazy(() => import("./pages/premium/ReparoPlacaVideoColombo"));
const ReparoPlacaVideoAraucaria = lazy(() => import("./pages/premium/ReparoPlacaVideoAraucaria"));
const ReparoPlacaVideoCampoLargo = lazy(() => import("./pages/premium/ReparoPlacaVideoCampoLargo"));
const AssistenciaTecnicaCuritiba = lazy(() => import("./pages/servicos/AssistenciaTecnicaCuritiba"));
const AssistenciaTecnicaSaoJose = lazy(() => import("./pages/servicos/AssistenciaTecnicaSaoJose"));
const AssistenciaTecnicaPinhais = lazy(() => import("./pages/servicos/AssistenciaTecnicaPinhais"));
const AssistenciaTecnicaColombo = lazy(() => import("./pages/servicos/AssistenciaTecnicaColombo"));
const AssistenciaTecnicaAraucaria = lazy(() => import("./pages/servicos/AssistenciaTecnicaAraucaria"));
const AssistenciaTecnicaCampoLargo = lazy(() => import("./pages/servicos/AssistenciaTecnicaCampoLargo"));
const InformaticaCuritiba = lazy(() => import("./pages/servicos/InformaticaCuritiba"));
const InformaticaSaoJose = lazy(() => import("./pages/servicos/InformaticaSaoJose"));
const InformaticaColombo = lazy(() => import("./pages/servicos/InformaticaColombo"));
const InformaticaPinhais = lazy(() => import("./pages/servicos/InformaticaPinhais"));
const InformaticaAraucaria = lazy(() => import("./pages/servicos/InformaticaAraucaria"));
const InformaticaCampoLargo = lazy(() => import("./pages/servicos/InformaticaCampoLargo"));
const EletricistaCuritiba = lazy(() => import("./pages/servicos/EletricistaCuritiba"));
const EletricistaSaoJose = lazy(() => import("./pages/servicos/EletricistaSaoJose"));
const EletricistaPinhais = lazy(() => import("./pages/servicos/EletricistaPinhais"));
const EletricistaColombo = lazy(() => import("./pages/servicos/EletricistaColombo"));
const EletricistaAraucaria = lazy(() => import("./pages/servicos/EletricsistaAraucaria"));
const EletricistaCampoLargo = lazy(() => import("./pages/servicos/EletricistaCampoLargo"));
const EncanadorCuritiba = lazy(() => import("./pages/servicos/EncanadorCuritiba"));
const EncanadorSaoJose = lazy(() => import("./pages/servicos/EncanadorSaoJose"));
const EncanadorPinhais = lazy(() => import("./pages/servicos/EncanadorPinhais"));
const EncanadorColombo = lazy(() => import("./pages/servicos/EncanadorColombo"));
const EncanadorAraucaria = lazy(() => import("./pages/servicos/EncanadorAraucaria"));
const EncanadorCampoLargo = lazy(() => import("./pages/servicos/EncanadorCampoLargo"));
const PintorCuritiba = lazy(() => import("./pages/servicos/PintorCuritiba"));
const PintorSaoJose = lazy(() => import("./pages/servicos/PintorSaoJose"));
const PintorPinhais = lazy(() => import("./pages/servicos/PintorPinhais"));
const PintorColombo = lazy(() => import("./pages/servicos/PintorColombo"));
const PintorAraucaria = lazy(() => import("./pages/servicos/PintorAraucaria"));
const PintorCampoLargo = lazy(() => import("./pages/servicos/PintorCampoLargo"));
const MaridoAluguelCuritiba = lazy(() => import("./pages/servicos/MaridoAluguelCuritiba"));
const MaridoAluguelSaoJose = lazy(() => import("./pages/servicos/MaridoAluguelSaoJose"));
const MaridoAluguelPinhais = lazy(() => import("./pages/servicos/MaridoAluguelPinhais"));
const MaridoAluguelColombo = lazy(() => import("./pages/servicos/MaridoAluguelColombo"));
const MaridoAluguelAraucaria = lazy(() => import("./pages/servicos/MaridoAluguelAraucaria"));
const MaridoAluguelCampoLargo = lazy(() => import("./pages/servicos/MaridoAluguelCampoLargo"));
const CFTVCuritibaPage = lazy(() => import("./pages/servicos/CFTVCuritiba"));
const CFTVSaoJose = lazy(() => import("./pages/servicos/CFTVSaoJose"));
const CFTVPinhais = lazy(() => import("./pages/servicos/CFTVPinhais"));
const CFTVColombo = lazy(() => import("./pages/servicos/CFTVColombo"));
const CFTVAraucariaPage = lazy(() => import("./pages/servicos/CFTVAraucaria"));
const CFTVCampoLargoPage = lazy(() => import("./pages/servicos/CFTVCampoLargo"));
const ConsertoGeladeira = lazy(() => import("./pages/equipamentos/ConsertoGeladeira"));
const ConsertoMaquinaLavar = lazy(() => import("./pages/equipamentos/ConsertoMaquinaLavar"));
const ConsertoMicroondas = lazy(() => import("./pages/equipamentos/ConsertoMicroondas"));
const ConsertoSomAudio = lazy(() => import("./pages/equipamentos/ConsertoSomAudio"));
const ConsertoMicroSystem = lazy(() => import("./pages/equipamentos/ConsertoMicroSystem"));
const ConsertoRadio = lazy(() => import("./pages/equipamentos/ConsertoRadio"));
const ConsertoCaixaDeSom = lazy(() => import("./pages/equipamentos/ConsertoCaixaDeSom"));
const ConsertoFonteScooter = lazy(() => import("./pages/equipamentos/ConsertoFonteScooter"));
const ConsertoAmplificador = lazy(() => import("./pages/equipamentos/ConsertoAmplificador"));
const ConsertoTV = lazy(() => import("./pages/equipamentos/ConsertoTV"));
const ConsertoTelaTV = lazy(() => import("./pages/equipamentos/ConsertoTelaTV"));
const ConsertoTVSmartCuritiba = lazy(() => import("./pages/servicos/ConsertoTVSmartCuritiba"));
const TrocaTelaTVCuritiba = lazy(() => import("./pages/servicos/TrocaTelaTVCuritiba"));
const ConfiguracaoWifiCuritiba = lazy(() => import("./pages/servicos/ConfiguracaoWifiCuritiba"));
const ConsertoTVSmartCidade = lazy(() => import("./pages/servicos/ConsertoTVSmartCidade"));
const TrocaTelaTVCidade = lazy(() => import("./pages/servicos/TrocaTelaTVCidade"));
const ConfiguracaoWifiCidade = lazy(() => import("./pages/servicos/ConfiguracaoWifiCidade"));
const ConsertoTVSmartBairro = lazy(() => import("./pages/servicos/ConsertoTVSmartBairro"));
const ConsertoVideoGame = lazy(() => import("./pages/equipamentos/ConsertoVideoGame"));
const TrocaHDSSDConsole = lazy(() => import("./pages/equipamentos/TrocaHDSSDConsole"));
const ConsertoVideoGameBairro = lazy(() => import("./pages/equipamentos/ConsertoVideoGameBairro"));
const ConsertoTVTCLRoku = lazy(() => import("./pages/equipamentos/ConsertoTVTCLRoku"));
const ConstrucaoCategoriaBairro = lazy(() => import("./pages/ConstrucaoCategoriaBairro"));
const ConsertoArCondicionado = lazy(() => import("./pages/equipamentos/ConsertoArCondicionado"));
const ConsertoFogao = lazy(() => import("./pages/equipamentos/ConsertoFogao"));
const ConsertoFerramentas = lazy(() => import("./pages/equipamentos/ConsertoFerramentas"));
const ConsertoGeladeiraCuritiba = lazy(() => import("./pages/equipamentos/ConsertoGeladeiraCuritiba"));
const ConsertoGeladeiraSaoJose = lazy(() => import("./pages/equipamentos/ConsertoGeladeiraSaoJose"));
const ConsertoGeladeiraPinhais = lazy(() => import("./pages/equipamentos/ConsertoGeladeiraPinhais"));
const ConsertoGeladeiraColombo = lazy(() => import("./pages/equipamentos/ConsertoGeladeiraColombo"));
const ConsertoMaquinaLavarCuritiba = lazy(() => import("./pages/equipamentos/ConsertoMaquinaLavarCuritiba"));
const ConsertoMaquinaLavarSaoJose = lazy(() => import("./pages/equipamentos/ConsertoMaquinaLavarSaoJose"));
const ConsertoMaquinaLavarPinhais = lazy(() => import("./pages/equipamentos/ConsertoMaquinaLavarPinhais"));
const ConsertoMaquinaLavarColombo = lazy(() => import("./pages/equipamentos/ConsertoMaquinaLavarColombo"));
const ConsertoTVCuritiba = lazy(() => import("./pages/equipamentos/ConsertoTVCuritiba"));
const ConsertoTVSaoJose = lazy(() => import("./pages/equipamentos/ConsertoTVSaoJose"));
const ConsertoTVPinhais = lazy(() => import("./pages/equipamentos/ConsertoTVPinhais"));
const ConsertoTVColombo = lazy(() => import("./pages/equipamentos/ConsertoTVColombo"));
const ConsertoArCondicionadoCuritiba = lazy(() => import("./pages/equipamentos/ConsertoArCondicionadoCuritiba"));
const ConsertoArCondicionadoSaoJose = lazy(() => import("./pages/equipamentos/ConsertoArCondicionadoSaoJose"));
const ConsertoArCondicionadoPinhais = lazy(() => import("./pages/equipamentos/ConsertoArCondicionadoPinhais"));
const ConsertoArCondicionadoColombo = lazy(() => import("./pages/equipamentos/ConsertoArCondicionadoColombo"));

// Facilities (B2B) + Garantias
const Facilities = lazy(() => import("./pages/facilities/Facilities"));
const FacilitiesCondominios = lazy(() => import("./pages/facilities/FacilitiesCondominios"));
const FacilitiesImobiliarias = lazy(() => import("./pages/facilities/FacilitiesImobiliarias"));
const FacilitiesAltoPadrao = lazy(() => import("./pages/facilities/FacilitiesAltoPadrao"));
const Garantias = lazy(() => import("./pages/Garantias"));
const CasosPrediais = lazy(() => import("./pages/facilities/CasosPrediais"));
const CasoDetalhe = lazy(() => import("./pages/facilities/CasoDetalhe"));
const Garantia15Anos = lazy(() => import("./pages/facilities/Garantia15Anos"));
const Garantia30Anos = lazy(() => import("./pages/facilities/Garantia30Anos"));
const LeadMagnetPMOC = lazy(() => import("./pages/facilities/LeadMagnetPMOC"));
const B2BIntake = lazy(() => import("./pages/facilities/B2BIntake"));
const PmocVerificar = lazy(() => import("./pages/facilities/PmocVerificar"));
const OQueEFacilities = lazy(() => import("./pages/facilities/OQueEFacilities"));
const ManutencaoPredialCuritiba = lazy(() => import("./pages/facilities/ManutencaoPredialCuritiba"));
const ZeladoriaPredialCuritiba = lazy(() => import("./pages/facilities/ZeladoriaPredialCuritiba"));
const ChamadoRecebido = lazy(() => import("./pages/facilities/ChamadoRecebido"));
const CasosB2B = lazy(() => import("./pages/CasosB2B"));


const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <SafeTooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <InstantNavBridge />
          <GlobalWhatsAppQuizInterceptor />
          <GlobalLocationPrompt />
          <GlobalCtaTracking />
          <SchedulingSchema />
          <CanonicalManager />
          <CookieConsent />
          <Suspense fallback={<RouteLoader />}>
            <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/triagem-preview" element={<TriagemPreview />} />
            <Route path="/servicos" element={<Servicos />} />
            {/* Montagem de PC — rota liberada pelo gate .capabilities/pc-assembly.json */}
            <Route path="/servicos/montagem-de-pc" element={<MontagemDePc />} />
            <Route path="/servicos/montagem-de-pc/como-funciona" element={<MontagemComoFunciona />} />
            <Route path="/guias/organizacao-de-ti-para-pequenos-escritorios" element={<OrganizacaoTiEscritorios />} />
            <Route path="/guias/como-escolher-uma-workstation" element={<ComoEscolherWorkstation />} />
            <Route path="/servicos/pc-gamer" element={<Navigate to="/servicos/montagem-de-pc" replace />} />
            <Route path="/servicos/manutencao-de-computador" element={<Navigate to="/manutencao-notebook" replace />} />
            <Route path="/servicos/upgrade-ssd-ram" element={<Navigate to="/upgrade-hardware" replace />} />
            <Route path="/eletrica" element={<Eletrica />} />
            <Route path="/hidraulica" element={<Hidraulica />} />
            <Route path="/hidraulica/:citySlug" element={<HidraulicaLocal />} />
            <Route path="/hidraulica/:citySlug/:bairroSlug" element={<HidraulicaLocal />} />
            <Route path="/pintura" element={<Pintura />} />
            <Route path="/marido-de-aluguel" element={<MaridoDeAluguel />} />
            <Route path="/informatica" element={<Informatica />} />
            <Route path="/guia-tecnico-informatica" element={<GuiaTecnicoInformatica />} />
            <Route path="/como-escolher-tecnico-preco-prazo" element={<ComoEscolherTecnico />} />
            <Route path="/precos-e-politicas" element={<PrecosEPoliticas />} />
            <Route path="/ajuda-urgente" element={<AjudaUrgente />} />
            <Route path="/cftv" element={<CFTV />} />
            <Route path="/fechaduras" element={<Fechaduras />} />
            <Route path="/chaveiro" element={<Navigate to="/fechaduras" replace />} />
            <Route path="/reparo-placa-de-video" element={<ReparoPlacaDeVideo />} />
            <Route path="/conserto-placa" element={<Navigate to="/reparo-placa-de-video" replace />} />
            <Route path="/conserto-placa-eletronica" element={<Navigate to="/reparo-placa-de-video" replace />} />
            <Route path="/servicos/conserto-placa" element={<Navigate to="/reparo-placa-de-video" replace />} />
            <Route path="/servicos/conserto-tv" element={<Navigate to="/conserto-tv" replace />} />
            <Route path="/conserto-monitor" element={<Navigate to="/servicos/conserto-monitor" replace />} />
            <Route path="/guincho" element={<Guincho />} />
            <Route path="/ar-condicionado" element={<ArCondicionado />} />
            <Route path="/drywall" element={<Drywall />} />
            <Route path="/alarmes-pilar" element={<AlarmesPilar />} />
            <Route path="/interfones" element={<Interfones />} />
            <Route path="/interfones/:citySlug" element={<InterfonesLocal />} />
            <Route path="/interfones/:citySlug/:bairroSlug" element={<InterfonesLocal />} />
            <Route path="/outra-cidade" element={<OutraCidade />} />
            <Route path="/buscar" element={<Buscar />} />
            <Route path="/busca" element={<Navigate to="/buscar" replace />} />
            <Route path="/tecnicos/:servicoSlug/:bairroCidadeSlug" element={<TecnicosBairro />} />
            <Route path="/assistencia-tecnica" element={<AssistenciaTecnica />} />
            
            {/* FAQ Pages */}
            <Route path="/faq-informatica" element={<FAQInformatica />} />
            <Route path="/faq-assistencia-tecnica" element={<FAQAssistenciaTecnica />} />
            <Route path="/faq-eletrica" element={<FAQEletrica />} />
            <Route path="/faq-hidraulica" element={<FAQHidraulica />} />
            <Route path="/faq-pintura" element={<FAQPintura />} />
            <Route path="/faq-marido-de-aluguel" element={<FAQMaridoAluguel />} />
            <Route path="/faq-cftv" element={<FAQCFTV />} />
            <Route path="/faq-montagem-moveis" element={<FAQMontagemMoveis />} />
            
            {/* About Service Pages */}
            <Route path="/sobre-informatica" element={<SobreInformatica />} />
            <Route path="/sobre-assistencia-tecnica" element={<SobreAssistenciaTecnica />} />
            <Route path="/sobre-eletrica" element={<SobreEletrica />} />
            <Route path="/sobre-hidraulica" element={<SobreHidraulica />} />
            <Route path="/sobre-pintura" element={<SobrePintura />} />
            <Route path="/sobre-marido-de-aluguel" element={<SobreMaridoAluguel />} />
            <Route path="/sobre-cftv" element={<SobreCFTV />} />
            
            {/* Specific Service Pages */}
            <Route path="/formatacao-computador" element={<FormatacaoComputador />} />
            <Route path="/manutencao-notebook" element={<ManutencaoNotebook />} />
            <Route path="/problemas/computador-lento" element={<ProblemaComputadorLento />} />
            <Route path="/problemas/notebook-nao-liga" element={<ProblemaNotebookNaoLiga />} />
            <Route path="/suporte-tecnico" element={<SuporteTecnico />} />
            <Route path="/rede-wifi" element={<RedeWifi />} />
            <Route path="/servicos/redes-e-wifi" element={<Navigate to="/rede-wifi" replace />} />
            <Route path="/assistencia-tecnica-empresas-curitiba" element={<AssistenciaTecnicaEmpresas />} />
            <Route path="/backup-dados" element={<BackupDados />} />
            <Route path="/servicos/backup-para-empresas" element={<Navigate to="/backup-dados" replace />} />
            <Route path="/servicos/manutencao-preventiva-empresas" element={<ManutencaoPreventivaEmpresas />} />
            <Route path="/recuperacao-dados" element={<RecuperacaoDados />} />
            <Route path="/limpeza-virus" element={<LimpezaVirus />} />
            <Route path="/atendimento-remoto" element={<AtendimentoRemoto />} />
            <Route path="/seguranca-dos-dados" element={<SegurancaDosDados />} />
            <Route path="/upgrade-hardware" element={<UpgradeHardware />} />
            <Route path="/servicos/conserto-monitor" element={<ConsertoMonitor />} />
            <Route path="/montagem-moveis" element={<MontagemMoveis />} />
            
            {/* Montagem de Móveis por cidade */}
            <Route path="/montagem-moveis-curitiba" element={<MontagemMoveisCuritiba />} />
            <Route path="/montagem-moveis-sao-jose-dos-pinhais" element={<MontagemMoveisSaoJose />} />
            <Route path="/montagem-moveis-pinhais" element={<MontagemMoveisPinhais />} />
            <Route path="/montagem-moveis-colombo" element={<MontagemMoveisColombo />} />
            <Route path="/montagem-moveis-araucaria" element={<MontagemMoveisAraucaria />} />
            <Route path="/montagem-moveis-campo-largo" element={<MontagemMoveisCampoLargo />} />
            
            {/* Montagem de Móveis por bairro - Curitiba */}
            <Route path="/montagem-moveis-batel-curitiba" element={<MontagemMoveisBatel />} />
            <Route path="/montagem-moveis-agua-verde-curitiba" element={<MontagemMoveisAguaVerde />} />
            <Route path="/montagem-moveis-centro-curitiba" element={<MontagemMoveisCentroCuritiba />} />
            <Route path="/montagem-moveis-portao-curitiba" element={<MontagemMoveisPortao />} />
            <Route path="/montagem-moveis-boqueirao-curitiba" element={<MontagemMoveisBoqueiraoCtba />} />
            <Route path="/montagem-moveis-santa-felicidade-curitiba" element={<MontagemMoveisSantaFelicidade />} />
            <Route path="/montagem-moveis-xaxim-curitiba" element={<MontagemMoveisXaxim />} />
            <Route path="/montagem-moveis-cajuru-curitiba" element={<MontagemMoveisCajuru />} />
            <Route path="/montagem-moveis-boa-vista-curitiba" element={<MontagemMoveisBoaVista />} />
            <Route path="/montagem-moveis-bacacheri-curitiba" element={<MontagemMoveisBacacheri />} />
            <Route path="/montagem-moveis-novo-mundo-curitiba" element={<MontagemMoveisNovoMundo />} />
            <Route path="/montagem-moveis-pinheirinho-curitiba" element={<MontagemMoveisPinheirinho />} />
            <Route path="/montagem-moveis-capao-raso-curitiba" element={<MontagemMoveisCapaoRaso />} />
            <Route path="/montagem-moveis-sitio-cercado-curitiba" element={<MontagemMoveisSitioCercado />} />
            <Route path="/montagem-moveis-cic-curitiba" element={<MontagemMoveisCIC />} />
            <Route path="/montagem-moveis-tatuquara-curitiba" element={<MontagemMoveisTatuquara />} />
            <Route path="/montagem-moveis-uberaba-curitiba" element={<MontagemMoveisUberaba />} />
            <Route path="/montagem-moveis-bigorrilho-curitiba" element={<MontagemMoveisBigorrilho />} />
            <Route path="/montagem-moveis-cristo-rei-curitiba" element={<MontagemMoveisCristoRei />} />
            <Route path="/montagem-moveis-merces-curitiba" element={<MontagemMoveisMerces />} />
            <Route path="/montagem-moveis-jardim-botanico-curitiba" element={<MontagemMoveisJardimBotanico />} />
            <Route path="/montagem-moveis-cabral-curitiba" element={<MontagemMoveisCabral />} />
            <Route path="/montagem-moveis-juveve-curitiba" element={<MontagemMoveisJuveve />} />
            
            {/* Montagem de Móveis por bairro - São José dos Pinhais */}
            <Route path="/montagem-moveis-centro-sao-jose-dos-pinhais" element={<MontagemMoveisCentroSaoJose />} />
            <Route path="/montagem-moveis-afonso-pena-sao-jose" element={<MontagemMoveisAfonsoPena />} />
            <Route path="/montagem-moveis-guatupe-sao-jose" element={<MontagemMoveisGuatupe />} />
            <Route path="/montagem-moveis-cidade-jardim-sao-jose" element={<MontagemMoveisCidadeJardim />} />
            <Route path="/montagem-moveis-boqueirao-sao-jose" element={<MontagemMoveisBoqueiraoSaoJose />} />
            <Route path="/montagem-moveis-cruzeiro-sao-jose" element={<MontagemMoveisCruzeiro />} />
            <Route path="/montagem-moveis-pedro-moro-sao-jose" element={<MontagemMoveisPedroMoro />} />
            <Route path="/montagem-moveis-ipe-sao-jose" element={<MontagemMoveisIPE />} />
            <Route path="/montagem-moveis-colonia-rio-grande-sao-jose" element={<MontagemMoveisColoniaRioGrande />} />
            <Route path="/montagem-moveis-aristocrata-sao-jose" element={<MontagemMoveisAristocrata />} />
            
            {/* Montagem de Móveis por bairro - Colombo */}
            <Route path="/montagem-moveis-centro-colombo" element={<MontagemMoveisCentroColombo />} />
            <Route path="/montagem-moveis-maracana-colombo" element={<MontagemMoveisMaracana />} />
            <Route path="/montagem-moveis-atuba-colombo" element={<MontagemMoveisAtubaColombo />} />
            <Route path="/montagem-moveis-roca-grande-colombo" element={<MontagemMoveisRocaGrande />} />
            <Route path="/montagem-moveis-osasco-colombo" element={<MontagemMoveisOsasco />} />
            <Route path="/montagem-moveis-palmital-colombo" element={<MontagemMoveisPalmital />} />
            <Route path="/montagem-moveis-guaraituba-colombo" element={<MontagemMoveisGuaraituba />} />
            <Route path="/montagem-moveis-alto-maracana-colombo" element={<MontagemMoveisAltoMaracana />} />
            
            {/* Montagem de Móveis por bairro - Pinhais */}
            <Route path="/montagem-moveis-centro-pinhais" element={<MontagemMoveisCentroPinhais />} />
            <Route path="/montagem-moveis-vargem-grande-pinhais" element={<MontagemMoveisVargemGrande />} />
            <Route path="/montagem-moveis-weissopolis-pinhais" element={<MontagemMoveisWeissopolis />} />
            <Route path="/montagem-moveis-emiliano-perneta-pinhais" element={<MontagemMoveisEmilianoPerneta />} />
            <Route path="/montagem-moveis-estancia-pinhais" element={<MontagemMoveisEstanciaPinhais />} />
            <Route path="/montagem-moveis-maria-antonieta-pinhais" element={<MontagemMoveisMariaAntonieta />} />
            <Route path="/montagem-moveis-vila-taruma-pinhais" element={<MontagemMoveisVilaTaruma />} />
            
            {/* Montagem de Móveis por bairro - Araucária */}
            <Route path="/montagem-moveis-centro-araucaria" element={<MontagemMoveisCentroAraucaria />} />
            <Route path="/montagem-moveis-chapada-araucaria" element={<MontagemMoveisChapada />} />
            <Route path="/montagem-moveis-iguacu-araucaria" element={<MontagemMoveisIguacu />} />
            <Route path="/montagem-moveis-costeira-araucaria" element={<MontagemMoveisCosteira />} />
            <Route path="/montagem-moveis-thomaz-coelho-araucaria" element={<MontagemMoveisThomazCoelho />} />
            <Route path="/montagem-moveis-cachoeira-araucaria" element={<MontagemMoveisCachoeira />} />
            
            {/* Montagem de Móveis por bairro - Campo Largo */}
            <Route path="/montagem-moveis-centro-campo-largo" element={<MontagemMoveisCentroCampoLargo />} />
            <Route path="/montagem-moveis-ferraria-campo-largo" element={<MontagemMoveisFerraria />} />
            <Route path="/montagem-moveis-rondinha-campo-largo" element={<MontagemMoveisRondinha />} />
            <Route path="/montagem-moveis-sao-silvestre-campo-largo" element={<MontagemMoveisSaoSilvestre />} />
            <Route path="/montagem-moveis-jardim-bom-pastor-campo-largo" element={<MontagemMoveisJardimBomPastor />} />
            
            {/* Assistência Premium */}
            <Route path="/assistencia-premium" element={<AssistenciaPremium />} />
            
            {/* Admin Panel */}
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/leads" element={<AdminLeads />} />
            <Route path="/admin/seo" element={<SeoPanel />} />
            <Route path="/admin/seo-status" element={<SeoStatusPanel />} />
            <Route path="/admin/sitemap-status" element={<SitemapStatusPanel />} />
            <Route path="/sitemap-status" element={<SitemapStatusPanel />} />
            <Route path="/admin/conversoes" element={<ConversoesPanel />} />
            <Route path="/admin/analytics-conversao" element={<AnalyticsConversaoPanel />} />
            <Route path="/mapa-do-site" element={<MapaDoSite />} />
            <Route path="/diretorio-de-localidades" element={<DiretorioLocalidades />} />
            <Route path="/admin/quiz-vs-modal" element={<QuizVsModalPanel />} />
            <Route path="/admin/parceiros" element={<ParceirosPanel />} />
            <Route path="/admin/solicitacoes" element={<SolicitacoesPanel />} />
            <Route path="/admin/metricas" element={<MetricasPanel />} />
            <Route path="/admin/web-vitals" element={<WebVitalsPanel />} />
            <Route path="/admin/diagnosticos" element={<DiagnosticosPanel />} />
            <Route path="/admin/localizacao" element={<LocalizacaoPanel />} />
            <Route path="/admin/article-assets" element={<ArticleAssetsPanel />} />
            <Route path="/admin/quiz-photos" element={<QuizPhotosPanel />} />
            <Route path="/admin/storage-audit" element={<StorageAuditPanel />} />
            <Route path="/admin/os-audit" element={<OsAuditPanel />} />
            <Route path="/admin/fotos-bairro" element={<FotosBairroPanel />} />
            <Route path="/admin/depoimentos" element={<TestimonialsPanel />} />
            <Route path="/admin/triagem" element={<TriagemPanel />} />
            <Route path="/admin/leads-b2b" element={<LeadsB2BPanel />} />
            <Route path="/chamado/consulta" element={<ChamadoConsulta />} />
            <Route path="/agendar-diagnostico" element={<AgendarDiagnostico />} />
            <Route path="/orcamento-quiz" element={<OrcamentoQuiz />} />
            <Route path="/pasta-termica" element={<PastaTermica />} />

            {/* Bairros - Marido de Aluguel */}
            <Route path="/bairro/centro-curitiba" element={<CentroCuritibaB />} />
            <Route path="/bairro/batel-curitiba" element={<BatelCuritibaB />} />
            <Route path="/bairro/agua-verde-curitiba" element={<AguaVerdeCuritibaB />} />
            <Route path="/bairro/boa-vista-curitiba" element={<BoaVistaCuritibaB />} />
            <Route path="/bairro/boqueirao-curitiba" element={<BoqueiraoCuritibaB />} />
            <Route path="/bairro/cajuru-curitiba" element={<CajuruCuritibaB />} />
            <Route path="/bairro/portao-curitiba" element={<PortaoCuritibaB />} />
            <Route path="/bairro/santa-felicidade-curitiba" element={<SantaFelicidadeCuritibaB />} />
            <Route path="/bairro/xaxim-curitiba" element={<XaximCuritibaB />} />
            <Route path="/bairro/centro-sao-jose" element={<CentroSaoJoseB />} />
            <Route path="/bairro/afonso-pena-sao-jose" element={<AfonsoPenaSaoJoseB />} />
            <Route path="/bairro/centro-pinhais" element={<CentroPinhaisB />} />
            <Route path="/bairro/centro-colombo" element={<CentroColomboB />} />
            <Route path="/bairro/centro-araucaria" element={<CentroAraucariaB />} />
            <Route path="/bairro/centro-campo-largo" element={<CentroCampoLargoB />} />
            
            {/* Premium Repair - MacBook */}
            <Route path="/reparo-macbook-curitiba" element={<ReparoMacBookCuritiba />} />
            <Route path="/reparo-macbook-sao-jose-dos-pinhais" element={<ReparoMacBookSaoJose />} />
            <Route path="/reparo-macbook-pinhais" element={<ReparoMacBookPinhais />} />
            <Route path="/reparo-macbook-colombo" element={<ReparoMacBookColombo />} />
            <Route path="/reparo-macbook-araucaria" element={<ReparoMacBookAraucaria />} />
            <Route path="/reparo-macbook-campo-largo" element={<ReparoMacBookCampoLargo />} />
            
            {/* Premium Repair - iPhone */}
            <Route path="/reparo-iphone-curitiba" element={<ReparoiPhoneCuritiba />} />
            <Route path="/reparo-iphone-sao-jose-dos-pinhais" element={<ReparoiPhoneSaoJose />} />
            <Route path="/reparo-iphone-pinhais" element={<ReparoiPhonePinhais />} />
            <Route path="/reparo-iphone-colombo" element={<ReparoiPhoneColombo />} />
            <Route path="/reparo-iphone-araucaria" element={<ReparoiPhoneAraucaria />} />
            <Route path="/reparo-iphone-campo-largo" element={<ReparoiPhoneCampoLargo />} />
            
            {/* Premium Repair - Placa de Vídeo */}
            <Route path="/reparo-placa-de-video-curitiba" element={<ReparoPlacaVideoCuritiba />} />
            <Route path="/reparo-placa-de-video-sao-jose-dos-pinhais" element={<ReparoPlacaVideoSaoJose />} />
            <Route path="/reparo-placa-de-video-pinhais" element={<ReparoPlacaVideoPinhais />} />
            <Route path="/reparo-placa-de-video-colombo" element={<ReparoPlacaVideoColombo />} />
            <Route path="/reparo-placa-de-video-araucaria" element={<ReparoPlacaVideoAraucaria />} />
            <Route path="/reparo-placa-de-video-campo-largo" element={<ReparoPlacaVideoCampoLargo />} />
            {/* Assistência Técnica por cidade */}
            <Route path="/assistencia-tecnica-curitiba" element={<AssistenciaTecnicaCuritiba />} />
            <Route path="/assistencia-tecnica-sao-jose-dos-pinhais" element={<AssistenciaTecnicaSaoJose />} />
            <Route path="/assistencia-tecnica-pinhais" element={<AssistenciaTecnicaPinhais />} />
            <Route path="/assistencia-tecnica-colombo" element={<AssistenciaTecnicaColombo />} />
            <Route path="/assistencia-tecnica-araucaria" element={<AssistenciaTecnicaAraucaria />} />
            <Route path="/assistencia-tecnica-campo-largo" element={<AssistenciaTecnicaCampoLargo />} />
            
            {/* Informática por cidade */}
            <Route path="/informatica-curitiba" element={<InformaticaCuritiba />} />
            <Route path="/informatica-sao-jose-dos-pinhais" element={<InformaticaSaoJose />} />
            <Route path="/informatica-colombo" element={<InformaticaColombo />} />
            <Route path="/informatica-pinhais" element={<InformaticaPinhais />} />
            <Route path="/informatica-araucaria" element={<InformaticaAraucaria />} />
            <Route path="/informatica-campo-largo" element={<InformaticaCampoLargo />} />

            {/* Eletricista por cidade */}
            <Route path="/eletricista-curitiba" element={<EletricistaCuritiba />} />
            <Route path="/eletrica-curitiba" element={<Navigate to="/eletricista-curitiba" replace />} />
            <Route path="/eletricista-sao-jose-dos-pinhais" element={<EletricistaSaoJose />} />
            <Route path="/eletricista-pinhais" element={<EletricistaPinhais />} />
            <Route path="/eletricista-colombo" element={<EletricistaColombo />} />
            <Route path="/eletricista-araucaria" element={<EletricistaAraucaria />} />
            <Route path="/eletricista-campo-largo" element={<EletricistaCampoLargo />} />

            {/* Encanador por cidade */}
            <Route path="/encanador-curitiba" element={<EncanadorCuritiba />} />
            <Route path="/hidraulica-curitiba" element={<Navigate to="/encanador-curitiba" replace />} />
            <Route path="/encanador-sao-jose-dos-pinhais" element={<EncanadorSaoJose />} />
            <Route path="/encanador-pinhais" element={<EncanadorPinhais />} />
            <Route path="/encanador-colombo" element={<EncanadorColombo />} />
            <Route path="/encanador-araucaria" element={<EncanadorAraucaria />} />
            <Route path="/encanador-campo-largo" element={<EncanadorCampoLargo />} />

            {/* Pintor por cidade */}
            <Route path="/pintor-curitiba" element={<PintorCuritiba />} />
            <Route path="/pintor-sao-jose-dos-pinhais" element={<PintorSaoJose />} />
            <Route path="/pintor-pinhais" element={<PintorPinhais />} />
            <Route path="/pintor-colombo" element={<PintorColombo />} />
            <Route path="/pintor-araucaria" element={<PintorAraucaria />} />
            <Route path="/pintor-campo-largo" element={<PintorCampoLargo />} />

            {/* Marido de Aluguel por cidade */}
            <Route path="/marido-de-aluguel-curitiba" element={<MaridoAluguelCuritiba />} />
            <Route path="/marido-de-aluguel-sao-jose-dos-pinhais" element={<MaridoAluguelSaoJose />} />
            <Route path="/marido-de-aluguel-pinhais" element={<MaridoAluguelPinhais />} />
            <Route path="/marido-de-aluguel-colombo" element={<MaridoAluguelColombo />} />
            <Route path="/marido-de-aluguel-araucaria" element={<MaridoAluguelAraucaria />} />
            <Route path="/marido-de-aluguel-campo-largo" element={<MaridoAluguelCampoLargo />} />

            {/* CFTV por cidade */}
            <Route path="/cftv-curitiba" element={<CFTVCuritibaPage />} />
            <Route path="/cftv-sao-jose-dos-pinhais" element={<CFTVSaoJose />} />
            <Route path="/cftv-pinhais" element={<CFTVPinhais />} />
            <Route path="/cftv-colombo" element={<CFTVColombo />} />
            <Route path="/cftv-araucaria" element={<CFTVAraucariaPage />} />
            <Route path="/cftv-campo-largo" element={<CFTVCampoLargoPage />} />
            
            {/* Equipment Routes - Main */}
            <Route path="/conserto-geladeira" element={<ConsertoGeladeira />} />
            <Route path="/conserto-maquina-de-lavar" element={<ConsertoMaquinaLavar />} />
            <Route path="/conserto-micro-ondas" element={<ConsertoMicroondas />} />
            <Route path="/conserto-som-audio" element={<ConsertoSomAudio />} />
            <Route path="/conserto-micro-system" element={<ConsertoMicroSystem />} />
            <Route path="/conserto-radio" element={<ConsertoRadio />} />
            <Route path="/conserto-caixa-de-som" element={<ConsertoCaixaDeSom />} />
            <Route path="/conserto-fonte-scooter" element={<ConsertoFonteScooter />} />
            <Route path="/conserto-amplificador" element={<ConsertoAmplificador />} />
            <Route path="/conserto-tv" element={<ConsertoTV />} />
            <Route path="/conserto-tela-tv" element={<ConsertoTelaTV />} />
            <Route path="/conserto-display-tv" element={<ConsertoTelaTV />} />
            <Route path="/conserto-tv-tcl-roku" element={<ConsertoTVTCLRoku />} />
            <Route path="/conserto-tv-tcl" element={<ConsertoTVTCLRoku />} />
            <Route path="/conserto-tv-roku" element={<ConsertoTVTCLRoku />} />
            <Route path="/conserto-video-game" element={<ConsertoVideoGame />} />
            <Route path="/conserto-videogame" element={<ConsertoVideoGame />} />
            <Route path="/conserto-console" element={<ConsertoVideoGame />} />
            <Route path="/conserto-video-game/:bairroSlug" element={<ConsertoVideoGameBairro />} />
            <Route path="/troca-hd-ssd-videogame" element={<TrocaHDSSDConsole />} />
            <Route path="/upgrade-ssd-videogame" element={<TrocaHDSSDConsole />} />
            <Route path="/conserto-ar-condicionado" element={<ConsertoArCondicionado />} />
            <Route path="/conserto-fogao" element={<ConsertoFogao />} />
            <Route path="/conserto-ferramentas" element={<ConsertoFerramentas />} />
            
            {/* Equipment Routes - By City */}
            <Route path="/conserto-geladeira-curitiba" element={<ConsertoGeladeiraCuritiba />} />
            <Route path="/conserto-geladeira-sao-jose-dos-pinhais" element={<ConsertoGeladeiraSaoJose />} />
            <Route path="/conserto-geladeira-pinhais" element={<ConsertoGeladeiraPinhais />} />
            <Route path="/conserto-geladeira-colombo" element={<ConsertoGeladeiraColombo />} />
            <Route path="/conserto-maquina-de-lavar-curitiba" element={<ConsertoMaquinaLavarCuritiba />} />
            <Route path="/conserto-maquina-de-lavar-sao-jose-dos-pinhais" element={<ConsertoMaquinaLavarSaoJose />} />
            <Route path="/conserto-maquina-de-lavar-pinhais" element={<ConsertoMaquinaLavarPinhais />} />
            <Route path="/conserto-maquina-de-lavar-colombo" element={<ConsertoMaquinaLavarColombo />} />
            <Route path="/conserto-tv-curitiba" element={<ConsertoTVCuritiba />} />
            <Route path="/conserto-tv-sao-jose-dos-pinhais" element={<ConsertoTVSaoJose />} />
            <Route path="/conserto-tv-pinhais" element={<ConsertoTVPinhais />} />
            <Route path="/conserto-tv-colombo" element={<ConsertoTVColombo />} />
            {/* Landings SEO focados — TV Smart, troca de tela, Wi-Fi (Curitiba) */}
            <Route path="/conserto-tv-smart-curitiba" element={<ConsertoTVSmartCuritiba />} />
            <Route path="/tv-smart-curitiba" element={<ConsertoTVSmartCuritiba />} />
            <Route path="/troca-tela-tv-curitiba" element={<TrocaTelaTVCuritiba />} />
            <Route path="/troca-display-tv-curitiba" element={<TrocaTelaTVCuritiba />} />
            <Route path="/configuracao-wifi-curitiba" element={<ConfiguracaoWifiCuritiba />} />
            <Route path="/instalacao-wifi-curitiba" element={<ConfiguracaoWifiCuritiba />} />
            {/* RMC — TV Smart / Troca de Tela / Wi-Fi por cidade (SJP, Pinhais, Colombo) */}
            <Route path="/conserto-tv-smart-sao-jose-dos-pinhais" element={<ConsertoTVSmartCidade />} />
            <Route path="/conserto-tv-smart-pinhais" element={<ConsertoTVSmartCidade />} />
            <Route path="/conserto-tv-smart-colombo" element={<ConsertoTVSmartCidade />} />
            <Route path="/troca-tela-tv-sao-jose-dos-pinhais" element={<TrocaTelaTVCidade />} />
            <Route path="/troca-tela-tv-pinhais" element={<TrocaTelaTVCidade />} />
            <Route path="/troca-tela-tv-colombo" element={<TrocaTelaTVCidade />} />
            <Route path="/configuracao-wifi-sao-jose-dos-pinhais" element={<ConfiguracaoWifiCidade />} />
            <Route path="/configuracao-wifi-pinhais" element={<ConfiguracaoWifiCidade />} />
            <Route path="/configuracao-wifi-colombo" element={<ConfiguracaoWifiCidade />} />
            {/* Bairros — Conserto de TV Smart. Rota flat `bairro-em-cidade` para SEO local. */}
            <Route path="/conserto-tv-smart-bairro/:cidade/:bairro" element={<ConsertoTVSmartBairro />} />
            <Route path="/conserto-ar-condicionado-curitiba" element={<ConsertoArCondicionadoCuritiba />} />
            <Route path="/conserto-ar-condicionado-sao-jose-dos-pinhais" element={<ConsertoArCondicionadoSaoJose />} />
            <Route path="/conserto-ar-condicionado-pinhais" element={<ConsertoArCondicionadoPinhais />} />
            <Route path="/conserto-ar-condicionado-colombo" element={<ConsertoArCondicionadoColombo />} />
            
            {/* Páginas locais bairro × serviço (~672) — split por rota */}
            <Route
              path="/local/:slug"
              element={
                <Suspense fallback={<RouteLoader />}>
                  <BairroServicoPage />
                </Suspense>
              }
            />

            <Route path="/locais" element={<Locais />} />
            <Route
              path="/cidades-atendidas"
              element={
                <Suspense fallback={<RouteLoader />}>
                  <CidadesAtendidas />
                </Suspense>
              }
            />
            <Route path="/cidades-atendidos" element={<Navigate to="/cidades-atendidas" replace />} />
            <Route
              path="/bairros-atendidos"
              element={
                <Suspense fallback={<RouteLoader />}>
                  <BairrosAtendidos />
                </Suspense>
              }
            />
            <Route path="/curitiba" element={<Curitiba />} />
            <Route path="/sao-jose-dos-pinhais" element={<SaoJoseDosPinhais />} />
            <Route path="/pinhais" element={<Pinhais />} />
            <Route path="/colombo" element={<Colombo />} />
            <Route path="/araucaria" element={<Araucaria />} />
            <Route path="/campo-largo" element={<CampoLargo />} />
            <Route path="/piraquara" element={<Piraquara />} />
            <Route path="/capital/:slug" element={<CapitalPage />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/termos-orcamento-pre-aprovado" element={<TermosOrcamento />} />
            <Route path="/politica-pecas-do-cliente" element={<PoliticaPecasCliente />} />
            <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
            <Route path="/termos-eletronicos-e-informatica" element={<TermosEletronicos />} />
            <Route path="/termos-de-uso" element={<TermosDeUso />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/publicidade" element={<Publicidade />} />
            <Route path="/areas-atendidas" element={<AreasAtendidas />} />
            <Route path="/patrocinadores" element={<Navigate to="/publicidade" replace />} />
            <Route path="/politica-de-cookies-e-anuncios" element={<PoliticaCookiesAnuncios />} />
            <Route path="/status-anuncios" element={<StatusAnuncios />} />
            <Route path="/politica-de-cookies" element={<Navigate to="/politica-de-cookies-e-anuncios" replace />} />
            <Route path="/lgpd" element={<Navigate to="/politica-de-privacidade" replace />} />
            <Route path="/privacidade" element={<Navigate to="/politica-de-privacidade" replace />} />
            <Route path="/termos" element={<Navigate to="/termos-de-uso" replace />} />
            <Route path="/ordem-de-servico" element={<OrdemDeServico />} />
            <Route path="/acompanhar-os" element={<AcompanharOS />} />
            <Route path="/status-os" element={<StatusOS />} />
            <Route path="/avaliar" element={<Avaliar />} />
            <Route path="/depoimentos" element={<Depoimentos />} />
            <Route path="/avaliacoes" element={<Navigate to="/depoimentos" replace />} />
            <Route path="/como-avaliar" element={<ComoAvaliar />} />
            <Route path="/excluir-meus-dados" element={<ExcluirMeusDados />} />
            <Route path="/exclusao-de-dados" element={<Navigate to="/excluir-meus-dados" replace />} />
            <Route path="/admin/ordens-servico" element={<OrdensServicoPanel />} />
            <Route path="/admin/precos" element={<PrecosPanel />} />
            <Route path="/admin/runtime-errors" element={<RuntimeErrorsPanel />} />
            <Route path="/admin/manifesto-provas" element={<ManifestoProvasPanel />} />
            <Route path="/admin/matriz-p0" element={<MatrizP0Panel />} />
            <Route path="/admin/google-business" element={<GoogleBusinessPanel />} />
            <Route path="/precos" element={<Precos />} />
            <Route path="/como-funciona" element={<ComoFunciona />} />
            <Route path="/modelos-whatsapp" element={<ModelosWhatsApp />} />
            <Route path="/tabela-de-precos" element={<TabelaPrecos />} />
            <Route path="/comunidade" element={<Comunidade />} />
            <Route path="/cadastro-prestador" element={<CadastroPrestador />} />
            <Route path="/meu-cadastro-prestador" element={<MeuCadastroPrestador />} />
            <Route path="/hub-prestadores" element={<HubPrestadores />} />
            <Route path="/social-debug" element={<SocialDebug />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/categoria/:categorySlug" element={<Blog />} />
            <Route path="/blog/categoria/:categorySlug/:cidadeSlug" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
            <Route path="/construcao" element={<Construcao />} />
            <Route path="/construcao/:slug" element={<ConstrucaoCategoria />} />
            <Route path="/construcao/:slug/:bairro" element={<ConstrucaoCategoriaBairro />} />
            <Route path="/eletronicos" element={<Eletronicos />} />
            <Route path="/eletronicos/:slug" element={<EletronicosCategoria />} />
            <Route path="/eletronicos/:slug/:bairroSlug" element={<EletronicosCategoriaBairro />} />
            <Route path="/tecnicos" element={<Tecnicos />} />
            <Route path="/tecnicos/:slug" element={<TecnicosCategoria />} />
            <Route path="/tecnicos/:slug/:bairroSlug" element={<TecnicosCategoriaBairro />} />
            {/* Marca + Cidade (autoridade local por marca) */}
            <Route path="/marca/:slug" element={<MarcaCidade />} />
            {/* Silos locais — Interfonia */}
            <Route path="/interfonia" element={<InterfoniaPage />} />
            <Route path="/interfonia-:citySlug" element={<InterfoniaPage />} />
            {/* Silos locais — Alarmes */}
            <Route path="/alarmes" element={<AlarmesPage />} />
            <Route path="/alarmes-:citySlug" element={<AlarmesPage />} />
            {/* Facilities (B2B) + Garantias */}
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/facilities/condominios" element={<FacilitiesCondominios />} />
            <Route path="/facilities/imobiliarias" element={<FacilitiesImobiliarias />} />
            <Route path="/facilities/alto-padrao" element={<FacilitiesAltoPadrao />} />
            <Route path="/garantias" element={<Garantias />} />
            <Route path="/facilities/cases" element={<CasosPrediais />} />
            <Route path="/facilities/cases/:slug" element={<CasoDetalhe />} />
            <Route path="/facilities/garantia-15-anos" element={<Garantia15Anos />} />
            <Route path="/facilities/garantia-30-anos" element={<Garantia30Anos />} />
            <Route path="/facilities/checklist-pmoc" element={<LeadMagnetPMOC />} />
            <Route path="/facilities/abrir-chamado" element={<B2BIntake />} />
            <Route path="/facilities/chamado-recebido" element={<ChamadoRecebido />} />
            <Route path="/pmoc/verificar" element={<PmocVerificar />} />
            <Route path="/facilities/o-que-e-facilities" element={<OQueEFacilities />} />
            <Route path="/facilities/manutencao-predial-curitiba" element={<ManutencaoPredialCuritiba />} />
            <Route path="/facilities/zeladoria-predial-curitiba" element={<ZeladoriaPredialCuritiba />} />
            <Route path="/cases-b2b" element={<CasosB2B />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </SafeTooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
  </ErrorBoundary>
);

export default App;
