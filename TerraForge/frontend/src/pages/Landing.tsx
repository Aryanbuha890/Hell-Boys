import { motion } from "framer-motion";
import { ArrowRight, Flame, Wind, Wheat, Beef, TrendingUp, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FeaturesSection from "@/components/landing/FeaturesSection";
import StatsSection from "@/components/landing/StatsSection";

const cascadeSteps = [
  { label: "Fires", icon: Flame, color: "text-red-600 bg-red-50 border-red-200" },
  { label: "Air Quality", icon: Wind, color: "text-amber-600 bg-amber-50 border-amber-200" },
  { label: "Agriculture", icon: Wheat, color: "text-green-600 bg-green-50 border-green-200" },
  { label: "Livestock", icon: Beef, color: "text-cyan-600 bg-cyan-50 border-cyan-200" },
  { label: "Economy", icon: TrendingUp, color: "text-blue-600 bg-blue-50 border-blue-200" },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-6 py-3 max-w-6xl mx-auto">
          <div className="text-xl font-bold tracking-tight">
            <span className="text-terra-green">TERRA</span>
            <span className="text-terra-blue">FORGE</span>
          </div>
          <div className="flex gap-3">
            <Link to="/auth/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link to="/auth/register">
              <Button size="sm" className="bg-terra-green hover:bg-terra-green/90 text-primary-foreground">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero — 2-column */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-5 text-foreground">
            See the Invisible{" "}
            <span className="text-gradient">Connections</span>
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-lg mb-8 leading-relaxed">
            Trace how wildfires cascade through air quality, agriculture, livestock health, and local economies — in real time.
          </p>
          <div className="flex gap-3">
            <Link to="/auth/register">
              <Button size="lg" className="bg-terra-green hover:bg-terra-green/90 text-primary-foreground gap-2">
                Start Monitoring <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/auth/login">
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Cascade Effect — clean vertical stepper */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-card border border-border rounded-2xl p-6 shadow-sm"
        >
          <p className="text-xs text-muted-foreground mb-5 uppercase tracking-widest font-medium">The Cascade Effect</p>
          <div className="space-y-0">
            {cascadeSteps.map((step, i) => (
              <div key={step.label}>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${step.color}`}>
                    <step.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{step.label}</span>
                </div>
                {i < cascadeSteps.length - 1 && (
                  <div className="ml-4 my-1.5 flex items-center gap-1 text-muted-foreground">
                    <div className="w-px h-5 bg-border" />
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <FeaturesSection />
      <StatsSection />

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center text-xs text-muted-foreground">
        © 2026 TerraForge. Environmental Intelligence Platform.
      </footer>
    </div>
  );
};

export default Landing;
