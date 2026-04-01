import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, ArrowRight } from "lucide-react";

const contactLinks = [
  { icon: Mail, label: "Email", value: "rohithravi08@gmail.com", href: "mailto:rohithravi08@gmail.com" },
  { icon: Phone, label: "Phone", value: "+31 617 686 606", href: "tel:+31617686606" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/rohith-ravi", href: "https://linkedin.com/in/rohith-ravi/" },
  { icon: Github, label: "GitHub", value: "github.com/rohithravi08", href: "https://github.com/rohithravi08" },
];

const seekingTags = [
  "Amsterdam hybrid", "Remote NL", "Remote EU", "Tech / SaaS", "Fintech", "Scale-ups", "Hardware-Software",
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-blob-yellow blob-shape opacity-20 animate-blob-float" />
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-blob-blue blob-shape opacity-15 animate-blob-float" style={{ animationDelay: "3s" }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Contact</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">
            Got a Project? Let's Talk
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground leading-relaxed mb-8">
              I'm actively looking for my next senior QA or automation role — in Amsterdam (hybrid), remote-Netherlands, or remote-EU. Happy to connect about full-time roles, contract engagements, or just a conversation about quality engineering.
            </p>
            <div className="space-y-1">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center">
                      <link.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">{link.label}</div>
                      <div className="text-sm text-foreground font-medium">{link.value}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 text-sm text-emerald-700 mb-5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Available from May 2026
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">
                Open to senior QA & automation roles
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                My background covers IoT hardware, fintech, clean tech, and scale-up environments. I bring both the technical depth to build frameworks from scratch and the strategic thinking to shape quality culture.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                With a growing focus on AI-native testing — integrating LLMs into test generation, code review, and defect triage — I'm particularly interested in forward-thinking engineering teams.
              </p>
              <div className="flex flex-wrap gap-2">
                {seekingTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
