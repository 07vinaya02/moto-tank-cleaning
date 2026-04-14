import { MessageCircle } from "lucide-react";

const FloatingButtons = () => (
  <>
    {/* Floating WhatsApp */}
    <a
      href="https://wa.me/917400005053"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[hsl(142,70%,45%)] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-primary-foreground" />
    </a>

    {/* Sticky Book Now (mobile) */}
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden glass border-t border-border/50 p-3">
      <a
        href="#booking"
        className="block w-full bg-hero-gradient text-primary-foreground text-center font-semibold py-3 rounded-xl"
      >
        Book a Slot
      </a>
    </div>
  </>
);

export default FloatingButtons;
