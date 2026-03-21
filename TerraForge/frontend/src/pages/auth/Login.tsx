import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

const demoRoles = [
  { role: "public", label: "👨‍🌾 Login as Public", email: "public@demo.com" },
  { role: "official", label: "🏛️ Login as Govt Official", email: "official@demo.com" }
];

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const role = localStorage.getItem("tf_role") || "public";
    localStorage.setItem("tf_user", "Demo User");
    navigate(`/dashboard/${role}`);
  };

  const handleDemoLogin = (role: string) => {
    localStorage.setItem("tf_role", role);
    localStorage.setItem("tf_user", "Demo User");
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-md"
      >
        <div className="text-center mb-6">
          <div className="text-2xl font-bold mb-1">
            <span className="text-terra-green">TERRA</span>
            <span className="text-terra-blue">FORGE</span>
          </div>
          <p className="text-sm text-muted-foreground">Welcome back</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email" type="email" placeholder="arjun@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-1.5">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full bg-terra-green hover:bg-terra-green/90 text-primary-foreground">
            Log In
          </Button>
        </form>

        {/* Demo Access */}
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs font-medium text-muted-foreground mb-3 text-center uppercase tracking-wider">
            Test Dashboards (Demo Roles)
          </p>
          <div className="grid grid-cols-1 gap-2">
            {demoRoles.map((d) => (
              <Button
                key={d.role}
                variant="outline"
                className="w-full justify-start text-sm"
                onClick={() => handleDemoLogin(d.role)}
              >
                {d.label}
              </Button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link to="/auth/register" className="text-terra-green hover:underline">Register</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
