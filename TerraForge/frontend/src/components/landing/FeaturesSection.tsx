import { motion } from "framer-motion";
import { Map, GitBranch, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Map,
    title: "Geospatial Intelligence",
    description: "Real-time fire monitoring, pollution tracking, and agricultural impact mapping across districts.",
  },
  {
    icon: GitBranch,
    title: "Causal Cascade Modeling",
    description: "Trace how a single fire event cascades through air quality, crop yields, livestock, and local economies.",
  },
  {
    icon: BarChart3,
    title: "What-If Simulations",
    description: "Model policy interventions and see predicted outcomes before resources are committed.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6 bg-secondary">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl font-bold text-center mb-12 text-foreground"
        >
          Built for Decision Makers
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-card border border-border rounded-xl p-6 shadow-sm card-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-terra-green/10 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-terra-green" />
              </div>
              <h3 className="text-base font-semibold mb-2 text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
