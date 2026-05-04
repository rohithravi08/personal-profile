import { motion } from "framer-motion";

const skillCategories = [
  {
    category: "Automation",
    skills: [
      { name: "Maestro", key: true },
      { name: "Playwright", key: true },
      { name: "Robot Framework" },
      { name: "Cypress" },
      { name: "Selenium" },
      { name: "Cucumber" },
      { name: "Jest" },
      { name: "Pytest" },
      { name: "RestAssured" },
      { name: "K6" },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "TypeScript", key: true },
      { name: "JavaScript" },
      { name: "Python" },
      { name: "Java" },
      { name: "YAML" },
    ],
  },
  {
    category: "CI/CD & Cloud",
    skills: [
      { name: "GitHub Actions", key: true },
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "AWS" },
      { name: "Jenkins" },
      { name: "Heroku" },
    ],
  },
  {
    category: "Observability",
    skills: [
      { name: "Grafana", key: true },
      { name: "Sentry" },
      { name: "Splunk" },
      { name: "Firebase" },
      { name: "Axiom" },
      { name: "Split.io" },
    ],
  },
  {
    category: "AI-Assisted Dev",
    skills: [
      { name: "Claude Code", key: true },
      { name: "GitHub Copilot", key: true },
      { name: "Gemini" },
    ],
  },
  {
    category: "Device & Testing",
    skills: [
      { name: "BrowserStack" },
      { name: "LambdaTest" },
      { name: "Mender" },
      { name: "Xray" },
      { name: "Figma" },
    ],
  },
  {
    category: "Databases",
    skills: [{ name: "MySQL" }, { name: "ClickHouse" }],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Skills</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">
            Tools & Technologies
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
            >
              <h3 className="font-display font-bold text-foreground text-sm uppercase tracking-wider mb-4">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                      skill.key
                        ? "gradient-hero text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
