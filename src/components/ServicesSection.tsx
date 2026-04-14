import { motion } from "framer-motion";
import { Building2, Home, Droplet, ArrowDown } from "lucide-react";

const services = [
  {
    icon: Droplet,
    title: "Overhead Tank Cleaning",
    desc: "Thorough cleaning of overhead tanks using safe, eco-friendly methods to remove sludge, algae, and bacteria.",
  },
  {
    icon: ArrowDown,
    title: "Underground Tank Cleaning",
    desc: "Deep cleaning of underground water storage tanks with professional equipment and disinfection.",
  },
  {
    icon: Home,
    title: "Residential Services",
    desc: "Affordable water tank cleaning for homes and apartments, ensuring your family drinks safe water.",
  },
  {
    icon: Building2,
    title: "Commercial Services",
    desc: "Large-scale tank cleaning for offices, hotels, hospitals, and commercial establishments.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-20 bg-secondary/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Our <span className="text-gradient">Services</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Comprehensive water tank cleaning solutions for every need
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-shadow duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-hero-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <s.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-display font-bold text-foreground text-lg mb-2">
              {s.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {s.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
