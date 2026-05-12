import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/lib/store";
import { toast } from "@/hooks/use-toast";
import { hospitals } from "@/data/mockData";

const HospitalLogin = () => {
  const [hospitalId, setHospitalId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { loginHospital } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospitalId || !password) {
      toast({ title: "Error", description: "Please enter Hospital ID and password", variant: "destructive" });
      return;
    }
    
    // Check against mock data
    const hospital = hospitals.find(h => h.hos_id === Number(hospitalId) && h.password === password);
    
    if (hospital) {
      loginHospital(hospital);
      toast({ title: "Login Successful", description: `Welcome, ${hospital.name}` });
      navigate("/hospital/dashboard");
    } else {
      toast({ title: "Invalid Credentials", description: "The Hospital ID or password is incorrect", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="glass-card p-8 w-full max-w-md animate-scale-in border-t-4 border-t-secondary">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-display text-foreground mb-2">Hospital Login</h1>
          <p className="text-muted-foreground">Access your provider dashboard</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Hospital ID</label>
            <input 
              type="number" 
              value={hospitalId}
              onChange={e => setHospitalId(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary/50 outline-none" 
              placeholder="e.g. 1" 
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:ring-2 focus:ring-secondary/50 outline-none" 
              placeholder="password123" 
            />
            <p className="text-xs text-muted-foreground mt-2">Hint: Use ID 1 to 5 and "password123"</p>
          </div>
          <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 mt-4 text-base font-semibold border-0">
            Log In to Dashboard
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Portal Selection
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HospitalLogin;
