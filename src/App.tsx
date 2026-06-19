import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ScrollToTop from "./components/ScrollToTop";
import GlobalWhatsAppQuizInterceptor from "./components/GlobalWhatsAppQuizInterceptor";
import GlobalLocationPrompt from "./components/GlobalLocationPrompt";
import MarcaCidade from "./pages/MarcaCidade";
import InterfoniaPage from "./pages/InterfoniaPage";
import AlarmesPage from "./pages/AlarmesPage";

// Pages
import Index from "./pages/Index";
import TriagemPreview from "./pages/TriagemPreview";
import Servicos from "./pages/Servicos";
import Eletrica from "./pages/Eletrica";
import Hidraulica from "./pages/Hidraulica";
import HidraulicaLocal from "./pages/HidraulicaLocal";
import Pintura from "./pages/Pintura";
import MaridoDeAluguel from "./pages/MaridoDeAluguel";
import Informatica from "./pages/Informatica";
import CFTV from "./pages/CFTV";
import Fechaduras from "./pages/Fechaduras";
import ArCondicionado from "./pages/ArCondicionado";
import Drywall from "./pages/Drywall";
import AlarmesPilar from "./pages/AlarmesPilar";
import Interfones from "./pages/Interfones";
import InterfonesLocal from "./pages/InterfonesLocal";
import OutraCidade from "./pages/OutraCidade";
import Buscar from "./pages/Buscar";
import TecnicosBairro from "./pages/TecnicosBairro";
import AssistenciaTecnica from "./pages/AssistenciaTecnica";
import Locais from "./pages/Locais";
import { lazy, Suspense } from "react";
const CidadesAtendidas = lazy(() => import("./pages/CidadesAtendidas"));
const BairrosAtendidos = lazy(() => import("./pages/BairrosAtendidos"));
import Curitiba from "./pages/Curitiba";
import SaoJoseDosPinhais from "./pages/SaoJoseDosPinhais";
import Pinhais from "./pages/Pinhais";
import Colombo from "./pages/Colombo";
import Araucaria from "./pages/Araucaria";
import CampoLargo from "./pages/CampoLargo";
import Piraquara from "./pages/Piraquara";
import CapitalPage from "./pages/CapitalPage";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Auth from "./pages/Auth";
import Construcao from "./pages/Construcao";
import ConstrucaoCategoria from "./pages/ConstrucaoCategoria";
import Eletronicos from "./pages/Eletronicos";
import EletronicosCategoria from "./pages/EletronicosCategoria";
import EletronicosCategoriaBairro from "./pages/EletronicosCategoriaBairro";
import Tecnicos from "./pages/Tecnicos";
import TecnicosCategoria from "./pages/TecnicosCategoria";
import TecnicosCategoriaBairro from "./pages/TecnicosCategoriaBairro";

// FAQ Pages
import FAQInformatica from "./pages/faq/FAQInformatica";
import FAQAssistenciaTecnica from "./pages/faq/FAQAssistenciaTecnica";
import FAQEletrica from "./pages/faq/FAQEletrica";
import FAQHidraulica from "./pages/faq/FAQHidraulica";
import FAQPintura from "./pages/faq/FAQPintura";
import FAQMaridoAluguel from "./pages/faq/FAQMaridoAluguel";
import FAQCFTV from "./pages/faq/FAQCFTV";
import FAQMontagemMoveis from "./pages/faq/FAQMontagemMoveis";

// About Service Pages
import SobreInformatica from "./pages/sobre/SobreInformatica";
import SobreAssistenciaTecnica from "./pages/sobre/SobreAssistenciaTecnica";
import SobreEletrica from "./pages/sobre/SobreEletrica";
import SobreHidraulica from "./pages/sobre/SobreHidraulica";
import SobrePintura from "./pages/sobre/SobrePintura";
import SobreMaridoAluguel from "./pages/sobre/SobreMaridoAluguel";
import SobreCFTV from "./pages/sobre/SobreCFTV";

// Specific Service Pages
import FormatacaoComputador from "./pages/servicos/FormatacaoComputador";
import ManutencaoNotebook from "./pages/servicos/ManutencaoNotebook";
import SuporteTecnico from "./pages/servicos/SuporteTecnico";
import RedeWifi from "./pages/servicos/RedeWifi";
import BackupDados from "./pages/servicos/BackupDados";
import RecuperacaoDados from "./pages/servicos/RecuperacaoDados";
import LimpezaVirus from "./pages/servicos/LimpezaVirus";
import UpgradeHardware from "./pages/servicos/UpgradeHardware";
import MontagemMoveis from "./pages/servicos/MontagemMoveis";
import MontagemMoveisCuritiba from "./pages/servicos/MontagemMoveisCuritiba";
import MontagemMoveisSaoJose from "./pages/servicos/MontagemMoveisSaoJose";
import MontagemMoveisPinhais from "./pages/servicos/MontagemMoveisPinhais";
import MontagemMoveisColombo from "./pages/servicos/MontagemMoveisColombo";
import MontagemMoveisAraucaria from "./pages/servicos/MontagemMoveisAraucaria";
import MontagemMoveisCampoLargo from "./pages/servicos/MontagemMoveisCampoLargo";

// Montagem de Móveis - Bairros Curitiba
import MontagemMoveisBatel from "./pages/bairros/MontagemMoveisBatel";
import MontagemMoveisAguaVerde from "./pages/bairros/MontagemMoveisAguaVerde";
import MontagemMoveisCentroCuritiba from "./pages/bairros/MontagemMoveisCentroCuritiba";
import MontagemMoveisPortao from "./pages/bairros/MontagemMoveisPortao";
import MontagemMoveisBoqueiraoCtba from "./pages/bairros/MontagemMoveisBoqueiraoCtba";
import MontagemMoveisSantaFelicidade from "./pages/bairros/MontagemMoveisSantaFelicidade";
import MontagemMoveisXaxim from "./pages/bairros/MontagemMoveisXaxim";
import MontagemMoveisCajuru from "./pages/bairros/MontagemMoveisCajuru";
import MontagemMoveisBoaVista from "./pages/bairros/MontagemMoveisBoaVista";
import MontagemMoveisBacacheri from "./pages/bairros/MontagemMoveisBacacheri";
import MontagemMoveisNovoMundo from "./pages/bairros/MontagemMoveisNovoMundo";
import MontagemMoveisPinheirinho from "./pages/bairros/MontagemMoveisPinheirinho";
import MontagemMoveisCapaoRaso from "./pages/bairros/MontagemMoveisCapaoRaso";
import MontagemMoveisSitioCercado from "./pages/bairros/MontagemMoveisSitioCercado";
import MontagemMoveisCIC from "./pages/bairros/MontagemMoveisCIC";
import MontagemMoveisTatuquara from "./pages/bairros/MontagemMoveisTatuquara";
import MontagemMoveisUberaba from "./pages/bairros/MontagemMoveisUberaba";
import MontagemMoveisBigorrilho from "./pages/bairros/MontagemMoveisBigorrilho";
import MontagemMoveisCristoRei from "./pages/bairros/MontagemMoveisCristoRei";
import MontagemMoveisMerces from "./pages/bairros/MontagemMoveisMerces";
import MontagemMoveisJardimBotanico from "./pages/bairros/MontagemMoveisJardimBotanico";
import MontagemMoveisCabral from "./pages/bairros/MontagemMoveisCabral";
import MontagemMoveisJuveve from "./pages/bairros/MontagemMoveisJuveve";

// Montagem de Móveis - Bairros São José dos Pinhais
import MontagemMoveisCentroSaoJose from "./pages/bairros/MontagemMoveisCentroSaoJose";
import MontagemMoveisAfonsoPena from "./pages/bairros/MontagemMoveisAfonsoPena";
import MontagemMoveisGuatupe from "./pages/bairros/MontagemMoveisGuatupe";
import MontagemMoveisCidadeJardim from "./pages/bairros/MontagemMoveisCidadeJardim";
import MontagemMoveisBoqueiraoSaoJose from "./pages/bairros/MontagemMoveisBoqueiraoSaoJose";
import MontagemMoveisCruzeiro from "./pages/bairros/MontagemMoveisCruzeiro";
import MontagemMoveisPedroMoro from "./pages/bairros/MontagemMoveisPedroMoro";
import MontagemMoveisIPE from "./pages/bairros/MontagemMoveisIPE";
import MontagemMoveisColoniaRioGrande from "./pages/bairros/MontagemMoveisColoniaRioGrande";
import MontagemMoveisAristocrata from "./pages/bairros/MontagemMoveisAristocrata";

// Montagem de Móveis - Bairros Colombo
import MontagemMoveisCentroColombo from "./pages/bairros/MontagemMoveisCentroColombo";
import MontagemMoveisMaracana from "./pages/bairros/MontagemMoveisMaracana";
import MontagemMoveisAtubaColombo from "./pages/bairros/MontagemMoveisAtubaColombo";
import MontagemMoveisRocaGrande from "./pages/bairros/MontagemMoveisRocaGrande";
import MontagemMoveisOsasco from "./pages/bairros/MontagemMoveisOsasco";
import MontagemMoveisPalmital from "./pages/bairros/MontagemMoveisPalmital";
import MontagemMoveisGuaraituba from "./pages/bairros/MontagemMoveisGuaraituba";
import MontagemMoveisAltoMaracana from "./pages/bairros/MontagemMoveisAltoMaracana";

// Montagem de Móveis - Bairros Pinhais
import MontagemMoveisCentroPinhais from "./pages/bairros/MontagemMoveisCentroPinhais";
import MontagemMoveisVargemGrande from "./pages/bairros/MontagemMoveisVargemGrande";
import MontagemMoveisWeissopolis from "./pages/bairros/MontagemMoveisWeissopolis";
import MontagemMoveisEmilianoPerneta from "./pages/bairros/MontagemMoveisEmilianoPerneta";
import MontagemMoveisEstanciaPinhais from "./pages/bairros/MontagemMoveisEstanciaPinhais";
import MontagemMoveisMariaAntonieta from "./pages/bairros/MontagemMoveisMariaAntonieta";
import MontagemMoveisVilaTaruma from "./pages/bairros/MontagemMoveisVilaTaruma";

// Montagem de Móveis - Bairros Araucária
import MontagemMoveisCentroAraucaria from "./pages/bairros/MontagemMoveisCentroAraucaria";
import MontagemMoveisChapada from "./pages/bairros/MontagemMoveisChapada";
import MontagemMoveisIguacu from "./pages/bairros/MontagemMoveisIguacu";
import MontagemMoveisCosteira from "./pages/bairros/MontagemMoveisCosteira";
import MontagemMoveisThomazCoelho from "./pages/bairros/MontagemMoveisThomazCoelho";
import MontagemMoveisCachoeira from "./pages/bairros/MontagemMoveisCachoeira";

// Montagem de Móveis - Bairros Campo Largo
import MontagemMoveisCentroCampoLargo from "./pages/bairros/MontagemMoveisCentroCampoLargo";
import MontagemMoveisFerraria from "./pages/bairros/MontagemMoveisFerraria";
import MontagemMoveisRondinha from "./pages/bairros/MontagemMoveisRondinha";
import MontagemMoveisSaoSilvestre from "./pages/bairros/MontagemMoveisSaoSilvestre";
import MontagemMoveisJardimBomPastor from "./pages/bairros/MontagemMoveisJardimBomPastor";

// Assistência Premium
import AssistenciaPremium from "./pages/AssistenciaPremium";

// Admin Panel
import AdminPanel from "./pages/AdminPanel";
import AdminLeads from "./pages/AdminLeads";
import SeoPanel from "./pages/admin/SeoPanel";
import SeoStatusPanel from "./pages/admin/SeoStatusPanel";
import ConversoesPanel from "./pages/admin/ConversoesPanel";
import QuizVsModalPanel from "./pages/admin/QuizVsModalPanel";
import ParceirosPanel from "./pages/admin/ParceirosPanel";
import SolicitacoesPanel from "./pages/admin/SolicitacoesPanel";
import MetricasPanel from "./pages/admin/MetricasPanel";
import WebVitalsPanel from "./pages/admin/WebVitalsPanel";
import AgendarDiagnostico from "./pages/AgendarDiagnostico";
import OrcamentoQuiz from "./pages/OrcamentoQuiz";
import PastaTermica from "./pages/PastaTermica";
import DiagnosticosPanel from "./pages/admin/DiagnosticosPanel";
import LocalizacaoPanel from "./pages/admin/LocalizacaoPanel";
import ArticleAssetsPanel from "./pages/admin/ArticleAssetsPanel";
import QuizPhotosPanel from "./pages/admin/QuizPhotosPanel";
import FotosBairroPanel from "./pages/admin/FotosBairroPanel";
import TestimonialsPanel from "./pages/admin/TestimonialsPanel";
import TriagemPanel from "./pages/admin/TriagemPanel";

// Bairro x Serviço (72 páginas locais geradas dinamicamente)
import BairroServicoPage from "./components/BairroServicoPage";
import { BAIRRO_SERVICOS } from "./data/bairroServicos";

// Bairros principais (Marido de Aluguel)
import CentroCuritibaB from "./pages/bairros/CentroCuritiba";
import BatelCuritibaB from "./pages/bairros/BatelCuritiba";
import AguaVerdeCuritibaB from "./pages/bairros/AguaVerdeCuritiba";
import BoaVistaCuritibaB from "./pages/bairros/BoaVistaCuritiba";
import BoqueiraoCuritibaB from "./pages/bairros/BoqueirãoCuritiba";
import CajuruCuritibaB from "./pages/bairros/CajuruCuritiba";
import PortaoCuritibaB from "./pages/bairros/PortaoCuritiba";
import SantaFelicidadeCuritibaB from "./pages/bairros/SantaFelicidadeCuritiba";
import XaximCuritibaB from "./pages/bairros/XaximCuritiba";
import CentroSaoJoseB from "./pages/bairros/BoqueiraoSaoJose";
import AfonsoPenaSaoJoseB from "./pages/bairros/AfonsoPenaSaoJose";
import CentroPinhaisB from "./pages/bairros/CentroPinhais";
import CentroColomboB from "./pages/bairros/CentroColombo";
import CentroAraucariaB from "./pages/bairros/CentroAraucaria";
import CentroCampoLargoB from "./pages/bairros/CentroCampoLargo";

// Termos
import TermosOrcamento from "./pages/TermosOrcamento";
import Precos from "./pages/Precos";
import Comunidade from "./pages/Comunidade";
import CadastroPrestador from "./pages/CadastroPrestador";
import MeuCadastroPrestador from "./pages/MeuCadastroPrestador";
import HubPrestadores from "./pages/HubPrestadores";
import SocialDebug from "./pages/SocialDebug";

// Premium Repair Pages - MacBook
import ReparoMacBookCuritiba from "./pages/premium/ReparoMacBookCuritiba";
import ReparoMacBookSaoJose from "./pages/premium/ReparoMacBookSaoJose";
import ReparoMacBookPinhais from "./pages/premium/ReparoMacBookPinhais";
import ReparoMacBookColombo from "./pages/premium/ReparoMacBookColombo";
import ReparoMacBookAraucaria from "./pages/premium/ReparoMacBookAraucaria";
import ReparoMacBookCampoLargo from "./pages/premium/ReparoMacBookCampoLargo";

// Premium Repair Pages - iPhone
import ReparoiPhoneCuritiba from "./pages/premium/ReparoiPhoneCuritiba";
import ReparoiPhoneSaoJose from "./pages/premium/ReparoiPhoneSaoJose";
import ReparoiPhonePinhais from "./pages/premium/ReparoiPhonePinhais";
import ReparoiPhoneColombo from "./pages/premium/ReparoiPhoneColombo";
import ReparoiPhoneAraucaria from "./pages/premium/ReparoiPhoneAraucaria";
import ReparoiPhoneCampoLargo from "./pages/premium/ReparoiPhoneCampoLargo";

// Premium Repair Pages - Placa de Vídeo
import ReparoPlacaVideoCuritiba from "./pages/premium/ReparoPlacaVideoCuritiba";
import ReparoPlacaVideoSaoJose from "./pages/premium/ReparoPlacaVideoSaoJose";
import ReparoPlacaVideoPinhais from "./pages/premium/ReparoPlacaVideoPinhais";
import ReparoPlacaVideoColombo from "./pages/premium/ReparoPlacaVideoColombo";
import ReparoPlacaVideoAraucaria from "./pages/premium/ReparoPlacaVideoAraucaria";
import ReparoPlacaVideoCampoLargo from "./pages/premium/ReparoPlacaVideoCampoLargo";
// Service + Location Pages - Assistência Técnica
import AssistenciaTecnicaCuritiba from "./pages/servicos/AssistenciaTecnicaCuritiba";
import AssistenciaTecnicaSaoJose from "./pages/servicos/AssistenciaTecnicaSaoJose";
import AssistenciaTecnicaPinhais from "./pages/servicos/AssistenciaTecnicaPinhais";
import AssistenciaTecnicaColombo from "./pages/servicos/AssistenciaTecnicaColombo";
import AssistenciaTecnicaAraucaria from "./pages/servicos/AssistenciaTecnicaAraucaria";
import AssistenciaTecnicaCampoLargo from "./pages/servicos/AssistenciaTecnicaCampoLargo";

// Service + Location Pages - Informática
import InformaticaCuritiba from "./pages/servicos/InformaticaCuritiba";
import InformaticaSaoJose from "./pages/servicos/InformaticaSaoJose";
import InformaticaColombo from "./pages/servicos/InformaticaColombo";
import InformaticaPinhais from "./pages/servicos/InformaticaPinhais";
import InformaticaAraucaria from "./pages/servicos/InformaticaAraucaria";
import InformaticaCampoLargo from "./pages/servicos/InformaticaCampoLargo";

// Service + Location Pages - Eletricista, Encanador, Pintor, Marido, CFTV
import EletricistaCuritiba from "./pages/servicos/EletricistaCuritiba";
import EletricistaSaoJose from "./pages/servicos/EletricistaSaoJose";
import EletricistaPinhais from "./pages/servicos/EletricistaPinhais";
import EletricistaColombo from "./pages/servicos/EletricistaColombo";
import EletricistaAraucaria from "./pages/servicos/EletricsistaAraucaria";
import EletricistaCampoLargo from "./pages/servicos/EletricistaCampoLargo";
import EncanadorCuritiba from "./pages/servicos/EncanadorCuritiba";
import EncanadorSaoJose from "./pages/servicos/EncanadorSaoJose";
import EncanadorPinhais from "./pages/servicos/EncanadorPinhais";
import EncanadorColombo from "./pages/servicos/EncanadorColombo";
import EncanadorAraucaria from "./pages/servicos/EncanadorAraucaria";
import EncanadorCampoLargo from "./pages/servicos/EncanadorCampoLargo";
import PintorCuritiba from "./pages/servicos/PintorCuritiba";
import PintorSaoJose from "./pages/servicos/PintorSaoJose";
import PintorPinhais from "./pages/servicos/PintorPinhais";
import PintorColombo from "./pages/servicos/PintorColombo";
import PintorAraucaria from "./pages/servicos/PintorAraucaria";
import PintorCampoLargo from "./pages/servicos/PintorCampoLargo";
import MaridoAluguelCuritiba from "./pages/servicos/MaridoAluguelCuritiba";
import MaridoAluguelSaoJose from "./pages/servicos/MaridoAluguelSaoJose";
import MaridoAluguelPinhais from "./pages/servicos/MaridoAluguelPinhais";
import MaridoAluguelColombo from "./pages/servicos/MaridoAluguelColombo";
import MaridoAluguelAraucaria from "./pages/servicos/MaridoAluguelAraucaria";
import MaridoAluguelCampoLargo from "./pages/servicos/MaridoAluguelCampoLargo";
import CFTVCuritibaPage from "./pages/servicos/CFTVCuritiba";
import CFTVSaoJose from "./pages/servicos/CFTVSaoJose";
import CFTVPinhais from "./pages/servicos/CFTVPinhais";
import CFTVColombo from "./pages/servicos/CFTVColombo";
import CFTVAraucariaPage from "./pages/servicos/CFTVAraucaria";
import CFTVCampoLargoPage from "./pages/servicos/CFTVCampoLargo";

// Equipment Pages - Main
import ConsertoGeladeira from "./pages/equipamentos/ConsertoGeladeira";
import ConsertoMaquinaLavar from "./pages/equipamentos/ConsertoMaquinaLavar";
import ConsertoMicroondas from "./pages/equipamentos/ConsertoMicroondas";
import ConsertoTV from "./pages/equipamentos/ConsertoTV";
import ConsertoTelaTV from "./pages/equipamentos/ConsertoTelaTV";
import ConsertoVideoGame from "./pages/equipamentos/ConsertoVideoGame";
import TrocaHDSSDConsole from "./pages/equipamentos/TrocaHDSSDConsole";
import ConsertoVideoGameBairro from "./pages/equipamentos/ConsertoVideoGameBairro";
import ConsertoTVTCLRoku from "./pages/equipamentos/ConsertoTVTCLRoku";
import ConstrucaoCategoriaBairro from "./pages/ConstrucaoCategoriaBairro";
import ConsertoArCondicionado from "./pages/equipamentos/ConsertoArCondicionado";
import ConsertoFogao from "./pages/equipamentos/ConsertoFogao";
import ConsertoFerramentas from "./pages/equipamentos/ConsertoFerramentas";

// Equipment Pages - By City
import ConsertoGeladeiraCuritiba from "./pages/equipamentos/ConsertoGeladeiraCuritiba";
import ConsertoGeladeiraSaoJose from "./pages/equipamentos/ConsertoGeladeiraSaoJose";
import ConsertoGeladeiraPinhais from "./pages/equipamentos/ConsertoGeladeiraPinhais";
import ConsertoGeladeiraColombo from "./pages/equipamentos/ConsertoGeladeiraColombo";
import ConsertoMaquinaLavarCuritiba from "./pages/equipamentos/ConsertoMaquinaLavarCuritiba";
import ConsertoMaquinaLavarSaoJose from "./pages/equipamentos/ConsertoMaquinaLavarSaoJose";
import ConsertoMaquinaLavarPinhais from "./pages/equipamentos/ConsertoMaquinaLavarPinhais";
import ConsertoMaquinaLavarColombo from "./pages/equipamentos/ConsertoMaquinaLavarColombo";
import ConsertoTVCuritiba from "./pages/equipamentos/ConsertoTVCuritiba";
import ConsertoTVSaoJose from "./pages/equipamentos/ConsertoTVSaoJose";
import ConsertoTVPinhais from "./pages/equipamentos/ConsertoTVPinhais";
import ConsertoTVColombo from "./pages/equipamentos/ConsertoTVColombo";
import ConsertoArCondicionadoCuritiba from "./pages/equipamentos/ConsertoArCondicionadoCuritiba";
import ConsertoArCondicionadoSaoJose from "./pages/equipamentos/ConsertoArCondicionadoSaoJose";
import ConsertoArCondicionadoPinhais from "./pages/equipamentos/ConsertoArCondicionadoPinhais";
import ConsertoArCondicionadoColombo from "./pages/equipamentos/ConsertoArCondicionadoColombo";
import CookieConsent from "./components/CookieConsent";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <GlobalWhatsAppQuizInterceptor />
          <GlobalLocationPrompt />
          <CookieConsent />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/triagem-preview" element={<TriagemPreview />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/eletrica" element={<Eletrica />} />
            <Route path="/hidraulica" element={<Hidraulica />} />
            <Route path="/hidraulica/:citySlug" element={<HidraulicaLocal />} />
            <Route path="/hidraulica/:citySlug/:bairroSlug" element={<HidraulicaLocal />} />
            <Route path="/pintura" element={<Pintura />} />
            <Route path="/marido-de-aluguel" element={<MaridoDeAluguel />} />
            <Route path="/informatica" element={<Informatica />} />
            <Route path="/cftv" element={<CFTV />} />
            <Route path="/fechaduras" element={<Fechaduras />} />
            <Route path="/ar-condicionado" element={<ArCondicionado />} />
            <Route path="/drywall" element={<Drywall />} />
            <Route path="/alarmes-pilar" element={<AlarmesPilar />} />
            <Route path="/interfones" element={<Interfones />} />
            <Route path="/interfones/:citySlug" element={<InterfonesLocal />} />
            <Route path="/interfones/:citySlug/:bairroSlug" element={<InterfonesLocal />} />
            <Route path="/outra-cidade" element={<OutraCidade />} />
            <Route path="/buscar" element={<Buscar />} />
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
            <Route path="/suporte-tecnico" element={<SuporteTecnico />} />
            <Route path="/rede-wifi" element={<RedeWifi />} />
            <Route path="/backup-dados" element={<BackupDados />} />
            <Route path="/recuperacao-dados" element={<RecuperacaoDados />} />
            <Route path="/limpeza-virus" element={<LimpezaVirus />} />
            <Route path="/upgrade-hardware" element={<UpgradeHardware />} />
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
            <Route path="/admin/conversoes" element={<ConversoesPanel />} />
            <Route path="/admin/quiz-vs-modal" element={<QuizVsModalPanel />} />
            <Route path="/admin/parceiros" element={<ParceirosPanel />} />
            <Route path="/admin/solicitacoes" element={<SolicitacoesPanel />} />
            <Route path="/admin/metricas" element={<MetricasPanel />} />
            <Route path="/admin/web-vitals" element={<WebVitalsPanel />} />
            <Route path="/admin/diagnosticos" element={<DiagnosticosPanel />} />
            <Route path="/admin/localizacao" element={<LocalizacaoPanel />} />
            <Route path="/admin/article-assets" element={<ArticleAssetsPanel />} />
            <Route path="/admin/quiz-photos" element={<QuizPhotosPanel />} />
            <Route path="/admin/fotos-bairro" element={<FotosBairroPanel />} />
            <Route path="/admin/depoimentos" element={<TestimonialsPanel />} />
            <Route path="/admin/triagem" element={<TriagemPanel />} />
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
            <Route path="/eletricista-sao-jose-dos-pinhais" element={<EletricistaSaoJose />} />
            <Route path="/eletricista-pinhais" element={<EletricistaPinhais />} />
            <Route path="/eletricista-colombo" element={<EletricistaColombo />} />
            <Route path="/eletricista-araucaria" element={<EletricistaAraucaria />} />
            <Route path="/eletricista-campo-largo" element={<EletricistaCampoLargo />} />

            {/* Encanador por cidade */}
            <Route path="/encanador-curitiba" element={<EncanadorCuritiba />} />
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
            <Route path="/conserto-ar-condicionado-curitiba" element={<ConsertoArCondicionadoCuritiba />} />
            <Route path="/conserto-ar-condicionado-sao-jose-dos-pinhais" element={<ConsertoArCondicionadoSaoJose />} />
            <Route path="/conserto-ar-condicionado-pinhais" element={<ConsertoArCondicionadoPinhais />} />
            <Route path="/conserto-ar-condicionado-colombo" element={<ConsertoArCondicionadoColombo />} />
            
            {/* Páginas locais bairro × serviço (72) */}
            {BAIRRO_SERVICOS.map((b) => (
              <Route key={b.path} path={b.path} element={<BairroServicoPage data={b} />} />
            ))}

            <Route path="/locais" element={<Locais />} />
            <Route
              path="/cidades-atendidas"
              element={
                <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
                  <CidadesAtendidas />
                </Suspense>
              }
            />
            <Route path="/cidades-atendidos" element={<Navigate to="/cidades-atendidas" replace />} />
            <Route
              path="/bairros-atendidos"
              element={
                <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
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
            <Route path="/precos" element={<Precos />} />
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
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
