import { motion } from "framer-motion";

const stats = [
  { value: "2.4M", label: "Data Points Processed" },
  { value: "147", label: "Districts Monitored" },
  { value: "12", label: "Cascade Variables" },
  { value: "98.3%", label: "Prediction Accuracy" },
];

const StatsSection = () => {
  return (
    <section className="py-16 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-center"
          >
            <div className="text-2xl md:text-3xl font-bold font-mono text-terra-green mb-1">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
