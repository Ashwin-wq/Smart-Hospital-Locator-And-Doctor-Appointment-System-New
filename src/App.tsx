import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useAppContext } from "@/lib/store";

import Landing from "./pages/Landing";
import Index from "./pages/Index";
import Emergency from "./pages/Emergency";
import Hospitals from "./pages/Hospitals";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import NotFound from "./pages/NotFound";
import PatientLogin from "./pages/PatientLogin";
import PatientRegister from "./pages/PatientRegister";
import PatientDashboard from "./pages/PatientDashboard";
import HospitalLogin from "./pages/HospitalLogin";
import HospitalDashboard from "./pages/HospitalDashboard";

const queryClient = new QueryClient();

const ProtectedPatientRoute = ({ children }: { children: React.ReactNode }) => {
  const { patient } = useAppContext();
  if (!patient) return <Navigate to="/patient/login" replace />;
  return <>{children}</>;
};

const App = () => (
  <AppProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            
            {/* Patient Auth */}
            <Route path="/patient/login" element={<PatientLogin />} />
            <Route path="/patient/register" element={<PatientRegister />} />
            
            {/* Patient Routes (Protected for booking/dashboard, open for viewing) */}
            <Route path="/patient/home" element={<Index />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/doctors" element={<Doctors />} />
            
            <Route 
              path="/appointments" 
              element={
                <ProtectedPatientRoute>
                  <Appointments />
                </ProtectedPatientRoute>
              } 
            />
            <Route 
              path="/patient/dashboard" 
              element={
                <ProtectedPatientRoute>
                  <PatientDashboard />
                </ProtectedPatientRoute>
              } 
            />

            {/* Hospital Routes */}
            <Route path="/hospital/login" element={<HospitalLogin />} />
            <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </AppProvider>
);

export default App;