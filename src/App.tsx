import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Events from "./pages/Events";
import News from "./pages/News";
import Sponsors from "./pages/Sponsors";
import { HelmetProvider } from "react-helmet-async";
import Contact from "./pages/Contact";
import JoinNow from "./pages/JoinNow";
import NotFound from "./pages/NotFound";
import Newinner from "./components/Newsinner";
import Eventinner from "./components/Eventinner";
import Qualifier from "./pages/Qualifier";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HelmetProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
                     <Route path="/qualifier" element={<Qualifier />} />
            <Route path="/news/information" element={<Newinner />} />
            <Route path="/events/eventnews" element={<Eventinner />} />
            <Route path="/events" element={<Events />} />
            <Route path="/news" element={<News />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/join" element={<JoinNow />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </HelmetProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
