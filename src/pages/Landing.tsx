import { Button } from "@/components/ui/button";
import { User, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Basic header for branding */}
      <header className="py-6 px-8 border-b border-border flex items-center justify-between">
        <div className="text-2xl font-bold font-display text-foreground flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <span className="text-lg">+</span>
          </div>
          CareRoute
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-4 text-foreground">
            Welcome to <span className="text-gradient">CareRoute</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Please select your portal to continue. We provide dedicated access for both patients and healthcare providers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
          {/* Patient Card */}
          <div className="glass-card p-8 flex flex-col items-center text-center animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <User className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold font-display text-foreground mb-2">Patient Portal</h2>
            <p className="text-muted-foreground mb-8 flex-1">
              Search for top-rated doctors, book appointments instantly, and manage your medical history all in one place.
            </p>
            <div className="flex flex-col gap-3 w-full">
              <Link to="/patient/login" className="w-full">
                <Button className="w-full hero-gradient text-primary-foreground h-12 text-base font-semibold border-0">
                  Patient Login
                </Button>
              </Link>
              <Link to="/patient/register" className="w-full">
                <Button variant="outline" className="w-full h-12 text-base font-semibold">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>

          {/* Hospital Card */}
          <div className="glass-card p-8 flex flex-col items-center text-center animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Building2 className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold font-display text-foreground mb-2">Hospital Portal</h2>
            <p className="text-muted-foreground mb-8 flex-1">
              Manage your doctors, oversee appointments, set availability, and handle real-time patient notifications.
            </p>
            <div className="flex flex-col gap-3 w-full mt-auto">
              <Link to="/hospital/login" className="w-full">
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 text-base font-semibold border-0">
                  Hospital Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
