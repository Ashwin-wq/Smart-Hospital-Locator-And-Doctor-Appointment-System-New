import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

const PatientLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { loginPatient } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "Error", description: "Please enter email and password", variant: "destructive" });
      return;
    }
    // Simulate authentication
    loginPatient({
      id: Math.random().toString(36).substring(7),
      name: email.split("@")[0],
      email,
      phone: "+91 9999999999"
    });
    toast({ title: "Welcome back!", description: "You have successfully logged in." });
    navigate("/patient/home");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="glass-card p-8 w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-display text-foreground mb-2">Patient Login</h1>
          <p className="text-muted-foreground">Welcome back to CareRoute</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/30 outline-none" 
              placeholder="you@example.com" 
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/30 outline-none" 
              placeholder="••••••••" 
            />
          </div>
          <Button type="submit" className="w-full hero-gradient text-primary-foreground h-12 mt-4 text-base font-semibold border-0">
            Log In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/patient/register" className="text-primary hover:underline font-medium">
            Register here
          </Link>
        </p>
        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Portal Selection
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PatientLogin;
