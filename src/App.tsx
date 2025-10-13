import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Map from "./pages/Map";
import Cases from "./pages/Cases";
import NewsEnhanced from "./pages/NewsEnhanced";
import Documents from "./pages/Documents";
import Toolkits from "./pages/Toolkits";
import FOIARequest from "./pages/FOIARequest";
import Profile from "./pages/Profile";
import Analytics from "./pages/Analytics";
import IncidentReport from "./pages/IncidentReport";
import Organize from "./pages/Organize";
import LegalAssistant from "./pages/LegalAssistant";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/map" element={<Map />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/news" element={<NewsEnhanced />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/toolkits" element={<Toolkits />} />
          <Route path="/foia" element={<FOIARequest />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/incident-report" element={<IncidentReport />} />
          <Route path="/organize" element={<Organize />} />
          <Route path="/legal-assistant" element={<LegalAssistant />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;