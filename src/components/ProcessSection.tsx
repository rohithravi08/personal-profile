import { motion } from "framer-motion";
import { ClipboardCheck, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Test Planning",
    description: "Analyse requirements, define test strategy, identify critical paths and risk areas across the full stack.",
    color: "gradient-hero",
  },
  {
    icon: Lightbulb,
    title: "Framework Design",
    description: "Architect automation frameworks from scratch — choosing the right tools, patterns, and CI/CD integrations.",
    color: "gradient-cta",
  },
  {
    icon: Rocket,
    title: "Ship with Confidence",
    description: "Deliver reliable, fast regression suites that cut release cycles and catch defects before your users do.",
    color: "gradient-hero",
  },
];

const ProcessSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Process</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">
            My Working Process
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                <step.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
