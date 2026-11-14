// Development & Code by Ultra Cube Team
// www.ucubetech.com
// https://github.com/ultra-cube

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { externalUrls } from "@/data/navigation";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import Founders from "./pages/Founders";
import Committees from "./pages/Committees";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import ExternalRedirect from "./pages/ExternalRedirect";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<Navigate to="/about-us" replace />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/founders" element={<Founders />} />
          <Route path="/committees" element={<Committees />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Redirect legacy/internal content paths to the affiliated websites */}
          <Route path="/article/:id" element={<ExternalRedirect url={externalUrls.bse.news} />} />
          <Route path="/board-of-directors" element={<ExternalRedirect url={externalUrls.bse.currentDirectors} />} />
          <Route path="/systems-regulations" element={<ExternalRedirect url={externalUrls.bse.byLaws} />} />
          <Route path="/general-assembly-reports" element={<ExternalRedirect url={externalUrls.bse.agmReport} />} />
          <Route path="/scholarships" element={<ExternalRedirect url={externalUrls.bse.scholarships} />} />
          <Route path="/contact" element={<ExternalRedirect url={externalUrls.bse.contact} />} />

          <Route path="/training-center" element={<ExternalRedirect url={externalUrls.training.home} />} />
          <Route path="/about-training-center" element={<ExternalRedirect url={externalUrls.training.about} />} />
          <Route path="/training-trustees" element={<ExternalRedirect url={externalUrls.training.about} />} />
          <Route path="/training-accreditations" element={<ExternalRedirect url={externalUrls.training.about} />} />
          <Route path="/training-courses" element={<ExternalRedirect url={externalUrls.training.courses} />} />
          <Route path="/course/:id" element={<ExternalRedirect url={externalUrls.training.courses} />} />

          {/* Retired template routes */}
          <Route path="/authors" element={<Navigate to="/" replace />} />
          <Route path="/wellness" element={<Navigate to="/" replace />} />
          <Route path="/travel" element={<Navigate to="/" replace />} />
          <Route path="/creativity" element={<Navigate to="/" replace />} />
          <Route path="/growth" element={<Navigate to="/" replace />} />
          <Route path="/style-guide" element={<Navigate to="/" replace />} />
          <Route path="/sitemap" element={<Navigate to="/" replace />} />
          <Route path="/search" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
