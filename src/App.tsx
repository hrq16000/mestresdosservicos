import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

// Pages
import Index from "./pages/Index";
import Servicos from "./pages/Servicos";
import Eletrica from "./pages/Eletrica";
import Hidraulica from "./pages/Hidraulica";
import Pintura from "./pages/Pintura";
import MaridoDeAluguel from "./pages/MaridoDeAluguel";
import Informatica from "./pages/Informatica";
import CFTV from "./pages/CFTV";
import AssistenciaTecnica from "./pages/AssistenciaTecnica";
import Locais from "./pages/Locais";
import Curitiba from "./pages/Curitiba";
import SaoJoseDosPinhais from "./pages/SaoJoseDosPinhais";
import Pinhais from "./pages/Pinhais";
import Colombo from "./pages/Colombo";
import Araucaria from "./pages/Araucaria";
import CampoLargo from "./pages/CampoLargo";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

// Service + Location Pages - Assistência Técnica
import AssistenciaTecnicaCuritiba from "./pages/servicos/AssistenciaTecnicaCuritiba";
import AssistenciaTecnicaSaoJose from "./pages/servicos/AssistenciaTecnicaSaoJose";
import AssistenciaTecnicaPinhais from "./pages/servicos/AssistenciaTecnicaPinhais";
import AssistenciaTecnicaColombo from "./pages/servicos/AssistenciaTecnicaColombo";
import AssistenciaTecnicaAraucaria from "./pages/servicos/AssistenciaTecnicaAraucaria";
import AssistenciaTecnicaCampoLargo from "./pages/servicos/AssistenciaTecnicaCampoLargo";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/eletrica" element={<Eletrica />} />
            <Route path="/hidraulica" element={<Hidraulica />} />
            <Route path="/pintura" element={<Pintura />} />
            <Route path="/marido-de-aluguel" element={<MaridoDeAluguel />} />
            <Route path="/informatica" element={<Informatica />} />
            <Route path="/cftv" element={<CFTV />} />
            <Route path="/assistencia-tecnica" element={<AssistenciaTecnica />} />
            <Route path="/assistencia-tecnica-curitiba" element={<AssistenciaTecnicaCuritiba />} />
            <Route path="/assistencia-tecnica-sao-jose-dos-pinhais" element={<AssistenciaTecnicaSaoJose />} />
            <Route path="/assistencia-tecnica-pinhais" element={<AssistenciaTecnicaPinhais />} />
            <Route path="/assistencia-tecnica-colombo" element={<AssistenciaTecnicaColombo />} />
            <Route path="/assistencia-tecnica-araucaria" element={<AssistenciaTecnicaAraucaria />} />
            <Route path="/assistencia-tecnica-campo-largo" element={<AssistenciaTecnicaCampoLargo />} />
            <Route path="/locais" element={<Locais />} />
            <Route path="/curitiba" element={<Curitiba />} />
            <Route path="/sao-jose-dos-pinhais" element={<SaoJoseDosPinhais />} />
            <Route path="/pinhais" element={<Pinhais />} />
            <Route path="/colombo" element={<Colombo />} />
            <Route path="/araucaria" element={<Araucaria />} />
            <Route path="/campo-largo" element={<CampoLargo />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
