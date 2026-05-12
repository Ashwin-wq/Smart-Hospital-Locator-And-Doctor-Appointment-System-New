import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/lib/store";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { patient, logout } = useAppContext();

  const links = [
    { to: "/patient/home", label: "Home" },
    { to: "/hospitals", label: "Hospitals" },
    { to: "/doctors", label: "Doctors" },
  ];

  if (patient) {
    links.push({ to: "/appointments", label: "Book Appointment" });
    links.push({ to: "/patient/dashboard", label: "Dashboard" });
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to={patient ? "/patient/home" : "/"} className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden border border-border/50">
              <img src="/logo.png" alt="CareRoute Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-lg font-bold font-display text-foreground">
                Care
              </span>
              <span className="text-lg font-bold font-display text-gradient">
                Route
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {patient ? (
              <Button onClick={handleLogout} variant="outline" className="border-border hover:bg-muted">
                Log Out
              </Button>
            ) : (
              <Link to="/patient/login">
                <Button className="hero-gradient text-primary-foreground border-0">
                  Patient Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in flex flex-col gap-2">
            {links.map((link) => (
               <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.to
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="mt-4 pt-4 border-t border-border/50 px-4">
              {patient ? (
                <Button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full" variant="outline">
                  Log Out
                </Button>
              ) : (
                <Link to="/patient/login" onClick={() => setIsOpen(false)}>
                  <Button className="w-full hero-gradient text-primary-foreground border-0">
                    Patient Login
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
