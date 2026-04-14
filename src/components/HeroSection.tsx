import { motion } from "framer-motion";
import { Droplets, Shield, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const highlights = [
  { icon: Droplets, text: "Safe Water" },
  { icon: Shield, text: "Professional Cleaning" },
  { icon: Zap, text: "Quick Service" },
];

const HeroSection = () => {
  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 border border-primary/30">
            Serving Kasaragod, Kerala
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
            Moto Water Tank{" "}
            <span className="text-gradient">Cleaning</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80 font-medium mb-8">
            Clean Water, Healthy Life
          </p>
          <p className="text-primary-foreground/60 text-lg mb-10 max-w-lg">
            Professional water tank cleaning services ensuring your family gets
            safe, hygienic water every day.
          </p>

          <button
            onClick={scrollToBooking}
            className="bg-hero-gradient text-primary-foreground font-semibold px-8 py-4 rounded-xl text-lg shadow-soft hover:scale-105 transition-transform duration-200"
          >
            Book a Slot
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-4 mt-14"
        >
          {highlights.map((h) => (
            <div
              key={h.text}
              className="flex items-center gap-3 glass rounded-xl px-5 py-3 shadow-card"
            >
              <h.icon className="w-5 h-5 text-primary" />
              <span className="font-medium text-foreground text-sm">{h.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
