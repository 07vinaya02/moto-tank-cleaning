import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const points = [
  "Trained & experienced cleaning professionals",
  "Eco-friendly cleaning solutions",
  "100% customer satisfaction guarantee",
  "Serving Kasaragod & expanding across Kerala",
];

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          About <span className="text-gradient">Us</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10">
          Moto Water Tank Cleaning is dedicated to providing safe, hygienic, and
          affordable water tank cleaning services across Kasaragod district. We
          believe clean water is a basic right, and our mission is to ensure
          every household and business has access to it.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto"
      >
        {points.map((p) => (
          <div
            key={p}
            className="flex items-start gap-3 bg-card rounded-xl p-4 shadow-card"
          >
            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span className="text-foreground">{p}</span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
