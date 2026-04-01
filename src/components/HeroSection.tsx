import { motion } from "framer-motion";
import heroImg from "@/assets/hero-portrait.jpg";

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "6", label: "Industries" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-blob-yellow blob-shape opacity-60 animate-blob-float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-blob-blue blob-shape opacity-40 animate-blob-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-blob-orange blob-shape opacity-30 animate-blob-float" style={{ animationDelay: "4s" }} />

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block gradient-hero text-primary-foreground px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6">
              Senior QA Automation Engineer
            </span>
            <h1 className="font-display font-extrabold leading-tight mb-6 text-foreground">
              <span className="block text-4xl md:text-5xl lg:text-6xl">Hello,</span>
              <span className="block text-4xl md:text-5xl lg:text-6xl">
                I'm <span className="text-gradient-primary">Rohith Ravi</span>
              </span>
              <span className="block text-2xl md:text-3xl lg:text-4xl mt-2">QA Automation Expert</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
              Twelve years building the systems that keep software honest — from mobile automation frameworks to hardware-integrated lab testing. ISTQB-certified, AI-native, and always shipping quality earlier.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#contact"
                className="gradient-cta text-accent-foreground px-8 py-3.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg"
              >
                Get Started
              </a>
              <a
                href="#experience"
                className="border-2 border-primary text-primary px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                View Experience
              </a>
            </div>
            <div className="flex items-center gap-6 flex-wrap">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                    {stat.value}
                  </div>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-80 md:w-80 md:h-96">
              <div className="absolute inset-0 gradient-hero rounded-3xl rotate-6 opacity-80" />
              <img
                src={heroImg}
                alt="Rohith Ravi"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-xl font-display font-bold text-sm shadow-lg">
                ISTQB Certified ✓
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
