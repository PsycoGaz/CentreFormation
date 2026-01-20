import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { RoleProvider } from "@/contexts/RoleContext";
import { AppLayout } from "@/components/layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth Pages
import { Login, Register } from "./pages/auth";

// Formateur Pages
import {
  FormateurDashboard,
  FormateurGroupes,
  FormateurSeances,
  FormateurPlanning,
  FormateurNotes,
  FormateurProfile,
} from "./pages/formateur";

// Etudiant Pages
import {
  EtudiantDashboard,
  EtudiantPlanning,
  EtudiantNotes,
  EtudiantNotifications,
  EtudiantCours,
  EtudiantFormateurs,
  EtudiantProfile,
} from "./pages/etudiant";

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole?: 'FORMATEUR' | 'ETUDIANT' }) {
  const { isAuthenticated, isFormateur, isEtudiant, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user is authenticated but trying to access a route they shouldn't
  if (allowedRole && user) {
    // Formateur trying to access Etudiant routes
    if (allowedRole === 'ETUDIANT' && isFormateur) {
      return <Navigate to="/formateur" replace />;
    }
    // Etudiant trying to access Formateur routes
    if (allowedRole === 'FORMATEUR' && isEtudiant) {
      return <Navigate to="/etudiant" replace />;
    }
  }

  return <>{children}</>;
}

// Auth Route (redirect if already logged in)
function AuthRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isFormateur } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={isFormateur ? '/formateur' : '/etudiant'} replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
      <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />

      {/* Formateur Routes */}
      <Route path="/formateur" element={
        <ProtectedRoute allowedRole="FORMATEUR">
          <AppLayout />
        </ProtectedRoute>
      }>
        <Route index element={<FormateurDashboard />} />
        <Route path="groupes" element={<FormateurGroupes />} />
        <Route path="seances" element={<FormateurSeances />} />
        <Route path="planning" element={<FormateurPlanning />} />
        <Route path="notes" element={<FormateurNotes />} />
        <Route path="profile" element={<FormateurProfile />} />
      </Route>

      {/* Etudiant Routes */}
      <Route path="/etudiant" element={
        <ProtectedRoute allowedRole="ETUDIANT">
          <AppLayout />
        </ProtectedRoute>
      }>
        <Route index element={<EtudiantDashboard />} />
        <Route path="planning" element={<EtudiantPlanning />} />
        <Route path="notes" element={<EtudiantNotes />} />
        <Route path="notifications" element={<EtudiantNotifications />} />
        <Route path="cours" element={<EtudiantCours />} />
        <Route path="formateurs" element={<EtudiantFormateurs />} />
        <Route path="profile" element={<EtudiantProfile />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <RoleProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </RoleProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
