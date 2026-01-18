import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RoleProvider } from "@/contexts/RoleContext";
import { AppLayout } from "@/components/layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Formateur Pages
import {
  FormateurDashboard,
  FormateurGroupes,
  FormateurSeances,
  FormateurPlanning,
  FormateurNotes,
} from "./pages/formateur";

// Etudiant Pages
import {
  EtudiantDashboard,
  EtudiantPlanning,
  EtudiantNotes,
  EtudiantNotifications,
  EtudiantCours,
  EtudiantFormateurs,
} from "./pages/etudiant";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RoleProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<Index />} />

            {/* Formateur Routes */}
            <Route path="/formateur" element={<AppLayout />}>
              <Route index element={<FormateurDashboard />} />
              <Route path="groupes" element={<FormateurGroupes />} />
              <Route path="seances" element={<FormateurSeances />} />
              <Route path="planning" element={<FormateurPlanning />} />
              <Route path="notes" element={<FormateurNotes />} />
            </Route>

            {/* Etudiant Routes */}
            <Route path="/etudiant" element={<AppLayout />}>
              <Route index element={<EtudiantDashboard />} />
              <Route path="planning" element={<EtudiantPlanning />} />
              <Route path="notes" element={<EtudiantNotes />} />
              <Route path="notifications" element={<EtudiantNotifications />} />
              <Route path="cours" element={<EtudiantCours />} />
              <Route path="formateurs" element={<EtudiantFormateurs />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </RoleProvider>
  </QueryClientProvider>
);

export default App;
