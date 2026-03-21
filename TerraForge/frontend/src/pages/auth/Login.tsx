import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Globe2, Flame, Wind } from "lucide-react";

const demoRoles = [
  { role: "public", label: "👨‍🌾 Login as Public User", email: "public@demo.com", accent: "hsl(152 78% 38%)", bg: "hsl(152 78% 38% / 0.08)", border: "hsl(152 78% 38% / 0.25)" },
  { role: "official", label: "🏛️ Login as Govt Official", email: "official@demo.com", accent: "hsl(217 89% 57%)", bg: "hsl(217 89% 57% / 0.08)", border: "hsl(217 89% 57% / 0.25)" },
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
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(160deg, hsl(210 40% 97%) 0%, hsl(217 40% 95%) 100%)",
        backgroundImage: "radial-gradient(ellipse 70% 60% at 30% 20%, hsl(152 78% 38% / 0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, hsl(217 89% 57% / 0.07) 0%, transparent 60%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        {/* Card */}
        <div className="card-glass rounded-2xl p-8 shadow-xl">
          {/* Logo */}
          <div className="text-center mb-7">
            <div className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: "linear-gradient(135deg, hsl(152 78% 38%), hsl(152 78% 29%))", boxShadow: "0 4px 16px hsl(152 78% 38% / 0.35)" }}>
              <Globe2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-display font-extrabold mb-1">
              <span style={{ color: "hsl(152 78% 36%)" }}>Terra</span>
              <span style={{ color: "hsl(217 89% 55%)" }}>Forge</span>
            </div>
            <p className="text-xs font-medium" style={{ color: "hsl(215 16% 52%)" }}>Environmental Intelligence Platform</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "hsl(215 16% 44%)" }}>Email</Label>
              <Input
                id="email" type="email" placeholder="arjun@example.com"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-10 rounded-xl border bg-white/60 text-sm focus:ring-2 focus:ring-green-500/20"
                style={{ borderColor: "hsl(214 32% 86%)" }}
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wide" style={{ color: "hsl(215 16% 44%)" }}>Password</Label>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10 h-10 rounded-xl border bg-white/60 text-sm"
                  style={{ borderColor: "hsl(214 32% 86%)" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "hsl(215 16% 56%)" }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full justify-center h-10 rounded-xl"
              style={{ background: "linear-gradient(135deg, hsl(152 78% 38%), hsl(152 78% 30%))" }}
            >
              Log In
            </button>
          </form>

          {/* Demo Access */}
          <div className="mt-6 pt-5 border-t" style={{ borderColor: "hsl(214 32% 90%)" }}>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-center" style={{ color: "hsl(215 16% 58%)" }}>
              Demo Quick Access
            </p>
            <div className="grid gap-2">
              {demoRoles.map((d) => (
                <button
                  key={d.role}
                  onClick={() => handleDemoLogin(d.role)}
                  className="w-full text-left text-sm font-medium px-4 py-2.5 rounded-xl border transition-all duration-200 hover:shadow-sm hover:scale-[1.01]"
                  style={{ background: d.bg, borderColor: d.border, color: d.accent }}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs mt-5" style={{ color: "hsl(215 16% 56%)" }}>
            Don't have an account?{" "}
            <Link to="/auth/register" className="font-semibold hover:underline" style={{ color: "hsl(152 78% 36%)" }}>Register</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
