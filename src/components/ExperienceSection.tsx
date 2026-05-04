import { motion } from "framer-motion";

const experiences = [
  {
    date: "Feb 2025 — Present",
    company: "Quatt",
    location: "Amsterdam, NL",
    industry: "Clean Tech · IoT",
    title: "Senior QA Automation Engineer",
    bullets: [
      "Built mobile E2E framework from scratch using <strong>Maestro</strong> for iOS & Android — 50 test cases, regression reduced from <strong>2 days to 2 hours</strong>.",
      "Built a BDD test automation suite for the internal support dashboard using <strong>Robot Framework</strong> and <strong>Playwright</strong>, covering 20+ test scenarios and reducing manual regression time from <strong>4 hours to 15 minutes</strong> with CI/CD integration via GitHub Actions.",
      "Conducted hardware validation in the test lab — verifying heat pump behaviour triggered via the mobile app.",
      "Integrated <strong>Claude Code, GitHub Copilot, and Gemini</strong> into daily QA workflow.",
      "Monitored application health via Grafana and Sentry; developed backend API tests using Jest.",
    ],
  },
  {
    date: "Jul 2024 — Jan 2025",
    company: "Netcompany",
    location: "Amsterdam, NL",
    industry: "Public Sector",
    title: "Senior Test Specialist",
    bullets: [
      "Built a Playwright E2E framework from scratch for a government client — <strong>40+ automated test cases</strong>.",
      "Reduced QA sign-off time and enabled faster release cycles for a team of 15+ engineers.",
    ],
  },
  {
    date: "Oct 2021 — Jun 2024",
    company: "Bynder",
    location: "Amsterdam, NL",
    industry: "Digital Asset Management",
    title: "Automation QA Engineer",
    bullets: [
      "Led monorepo-to-squad-repo test migration — reducing flakiness across the organisation.",
      "Designed <strong>K6 performance tests</strong>; established Xray reporting dashboards for 7+ squads.",
      "Mentored <strong>3–5 junior automation engineers</strong> on stable test writing practices.",
    ],
  },
  {
    date: "Mar 2020 — Sep 2021",
    company: "Elsevier",
    location: "Amsterdam, NL",
    industry: "Academic Publishing",
    title: "Quality Engineer",
    bullets: [
      "Developed 50–150 automated UI and API tests using Selenium, RestAssured, and Cucumber.",
      "Implemented micro-frontend component tests, shifting defect detection earlier.",
    ],
  },
  {
    date: "Aug 2016 — Feb 2020",
    company: "Infosys",
    location: "Amsterdam · Bengaluru",
    industry: "Financial Services",
    title: "Software Test Analyst",
    bullets: [
      "Developed and maintained 40+ automated test cases using Protractor and Jasmine.",
      "Contributed to test planning and execution across multiple release cycles.",
    ],
  },
  {
    date: "Jun 2012 — Jul 2016",
    company: "Standard Chartered Bank",
    location: "Chennai, IN",
    industry: "Corporate Banking",
    title: "Test Analyst",
    bullets: [
      "Designed and executed manual test cases for a corporate banking application — regression, UAT, and defect reporting.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Experience</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">
            Twelve Years, Six Companies
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                  i % 2 === 0 ? "" : "md:direction-rtl"
                }`}
              >
                <div className={`${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                  <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs font-mono text-muted-foreground">{exp.date}</span>
                      <span className="text-xs gradient-cta text-accent-foreground px-2 py-0.5 rounded-full">
                        {exp.industry}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground">{exp.title}</h3>
                    <p className="text-sm text-primary font-semibold mb-3">
                      {exp.company} · {exp.location}
                    </p>
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, j) => (
                        <li
                          key={j}
                          className="text-sm text-muted-foreground leading-relaxed flex gap-2"
                        >
                          <span className="text-secondary font-bold mt-0.5 flex-shrink-0">—</span>
                          <span dangerouslySetInnerHTML={{ __html: bullet }} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full gradient-hero border-4 border-background" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
