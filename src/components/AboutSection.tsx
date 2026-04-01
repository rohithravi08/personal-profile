import { motion } from "framer-motion";
import { CheckCircle, MapPin, GraduationCap, Globe, Briefcase } from "lucide-react";

const sidebarItems = [
  { icon: MapPin, label: "Location", value: "Amsterdam, Netherlands" },
  { icon: GraduationCap, label: "Education", value: "B.Tech — Electrical & Electronics" },
  { icon: Globe, label: "Languages", value: "English (fluent)\nDutch (A2)" },
  { icon: Briefcase, label: "Work Preference", value: "Amsterdam hybrid · Remote NL · Remote EU" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">About Me</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">
            Designing Solutions, Not Just Visuals
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-blob-yellow/20 blob-shape w-64 h-64 absolute -top-8 -left-8 -z-0" />
            <div className="relative bg-card rounded-2xl p-8 border border-border shadow-sm">
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm an <strong className="text-foreground">ISTQB-certified Senior QA Automation Engineer</strong> with over 12 years of experience across clean tech, fintech, digital asset management, academic publishing, and the public sector — all based in Amsterdam.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My work spans the full testing stack: <strong className="text-foreground">mobile iOS & Android</strong>, web, API, and physical device validation in lab environments. I specialise in building automation frameworks from scratch.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                What sets me apart is rare cross-domain depth — from validating heat pump firmware against mobile app behaviour, to leading test migrations, to integrating AI tools into daily QA practice.
              </p>
              <div className="inline-flex items-center gap-2 bg-secondary/30 border border-secondary rounded-full px-4 py-2 text-sm text-foreground">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Available from June 2026
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-1"
          >
            {sidebarItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 rounded-xl hover:bg-muted/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
                    {item.label}
                  </div>
                  <div className="text-sm text-foreground font-medium whitespace-pre-line">{item.value}</div>
                </div>
              </div>
            ))}
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
                    Certification
                  </div>
                  <div className="text-sm text-foreground font-medium">ISTQB Certified Tester</div>
                  <span className="inline-block mt-1 text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">
                    International Software Testing Qualifications Board
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
