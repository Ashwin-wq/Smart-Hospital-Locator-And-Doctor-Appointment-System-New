import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppContext } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, Calendar, LogOut } from "lucide-react";
import DoctorManagement from "@/components/hospital/DoctorManagement";
import AppointmentManagement from "@/components/hospital/AppointmentManagement";

const HospitalDashboard = () => {
  const { hospitalUser, logout } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"overview" | "doctors" | "appointments">("overview");

  if (!hospitalUser) {
    return <Navigate to="/hospital/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-bold font-display text-foreground">{hospitalUser.name}</h2>
          <p className="text-sm text-muted-foreground mt-1">Provider Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "overview" ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab("doctors")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "doctors" ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
            }`}
          >
            <Users className="w-5 h-5" />
            Manage Doctors
          </button>
          <button
            onClick={() => setActiveTab("appointments")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "appointments" ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
            }`}
          >
            <Calendar className="w-5 h-5" />
            Appointments
          </button>
        </nav>
        
        <div className="p-4 border-t border-border">
          <Button onClick={handleLogout} variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
            <LogOut className="w-5 h-5 mr-3" />
            Log Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {activeTab === "overview" && (
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-3xl font-bold font-display text-foreground">Overview</h1>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-medium text-muted-foreground">Total Beds</h3>
                <p className="text-4xl font-bold text-foreground mt-2">{hospitalUser.total_beds}</p>
              </div>
              <div className="glass-card p-6 border-l-4 border-l-destructive">
                <h3 className="text-lg font-medium text-muted-foreground">Emergency Beds</h3>
                <p className="text-4xl font-bold text-foreground mt-2">{hospitalUser.emergency_beds}</p>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-lg font-medium text-muted-foreground">Rating</h3>
                <p className="text-4xl font-bold text-foreground mt-2">⭐ {hospitalUser.rating}</p>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === "doctors" && <DoctorManagement />}
        {activeTab === "appointments" && <AppointmentManagement />}
      </main>
    </div>
  );
};

export default HospitalDashboard;
