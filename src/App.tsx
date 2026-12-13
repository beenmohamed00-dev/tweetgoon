import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { useEffect } from "react";
import Index from "./pages/Index";
import Viewer from "./pages/Viewer";
import ProfileViewer from "./pages/ProfileViewer";
import { About, Contact, Privacy, Terms, Disclaimer } from "./pages/InfoPages";
import NotFound from "./pages/NotFound";
import { LANG_CODES, type LangCode } from "@/i18n/config";

const queryClient = new QueryClient();

const detectBrowserLang = (): LangCode => {
  const stored = (typeof window !== "undefined" && localStorage.getItem("lang")) as LangCode | null;
  if (stored && LANG_CODES.includes(stored)) return stored;
  const nav = (navigator.language || "en").split("-")[0].toLowerCase() as LangCode;
  return LANG_CODES.includes(nav) ? nav : "en";
};

// Redirect bare / to detected language (only if not English, to keep canonical / for English)
const RootRedirect = () => {
  const location = useLocation();
  const lang = detectBrowserLang();
  useEffect(() => {
    if (lang !== "en") localStorage.setItem("lang", lang);
  }, [lang]);
  if (lang === "en") return <Index />;
  return <Navigate to={`/${lang}${location.search}`} replace />;
};

const langPaths = (Component: React.ComponentType, sub: string) => (
  <>
    <Route path={`/:lang${sub}`} element={<Component />} />
  </>
);

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Root: detect & redirect (English stays on /) */}
            <Route path="/" element={<RootRedirect />} />

            {/* English (default) */}
            <Route path="/viewer" element={<Viewer />} />
            <Route path="/viewer/:username" element={<ProfileViewer />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/disclaimer" element={<Disclaimer />} />

            {/* Localized */}
            <Route path="/:lang" element={<Index />} />
            <Route path="/:lang/about" element={<About />} />
            <Route path="/:lang/contact" element={<Contact />} />
            <Route path="/:lang/privacy" element={<Privacy />} />
            <Route path="/:lang/terms" element={<Terms />} />
            <Route path="/:lang/disclaimer" element={<Disclaimer />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
