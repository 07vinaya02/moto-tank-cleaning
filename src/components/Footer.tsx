import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground/80 py-12">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl font-bold text-primary-foreground mb-3">
            Moto Water Tank Cleaning
          </h3>
          <p className="text-sm leading-relaxed">
            Clean Water, Healthy Life. Professional water tank cleaning services
            in Kasaragod, Kerala.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["about", "services", "booking"].map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="hover:text-primary-foreground transition-colors capitalize"
                >
                  {id === "booking" ? "Book a Slot" : id.replace("-", " ")}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +91 8281610504 (Booking)
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +91 7400005053
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Kasaragod, Kerala
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Moto Water Tank Cleaning. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
