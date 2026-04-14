import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const formatBookingDateTime = (datetime: string) => {
  if (!datetime) return "";
  const [datePart, timePart] = datetime.split("T");
  if (!datePart || !timePart) return datetime;

  const [year, month, day] = datePart.split("-");
  const [hourString, minute] = timePart.split(":");
  const hour = Number(hourString);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthName = monthNames[Number(month) - 1] ?? month;
  return `${day} ${monthName} ${year}, ${displayHour}:${minute} ${period}`;
};

const isAllowedBookingTime = (datetime: string) => {
  if (!datetime) return false;
  const timePart = datetime.split("T")[1];
  if (!timePart) return false;
  const [hourString, minuteString] = timePart.split(":");
  const hour = Number(hourString);
  const minute = Number(minuteString);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return false;
  return hour >= 8 && (hour < 20 || (hour === 20 && minute === 0));
};

const BookingSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    datetime: "",
    mapLink: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.datetime.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(form.phone.replace(/\s/g, ""))) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    if (!isAllowedBookingTime(form.datetime)) {
      toast.error("Please choose a booking time between 08:00 and 20:00.");
      return;
    }

    const formattedDateTime = formatBookingDateTime(form.datetime);
    const message = `New Booking:%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEmail: ${encodeURIComponent(form.email || "N/A")}%0AAddress: ${encodeURIComponent(form.address)}%0AGoogle Map Link: ${encodeURIComponent(form.mapLink || "N/A")}%0ADate & Time: ${encodeURIComponent(formattedDateTime)}`;

    const whatsappUrl = `https://wa.me/918281610504?text=${message}`;
    window.open(whatsappUrl, "_blank");

    setSubmitted(true);
    toast.success("Redirecting to WhatsApp to confirm your booking!");
  };

  if (submitted) {
    return (
      <section id="booking" className="py-20 bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container mx-auto px-4 text-center"
        >
          <div className="max-w-md mx-auto bg-card rounded-2xl p-10 shadow-card">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              Booking Sent!
            </h3>
            <p className="text-muted-foreground mb-6">
              Please complete the message on WhatsApp to confirm your booking.
              We'll get back to you shortly!
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: "", phone: "", email: "", address: "", datetime: "", mapLink: "" });
              }}
              className="bg-hero-gradient text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:scale-105 transition-transform"
            >
              Book Another Slot
            </button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Book a <span className="text-gradient">Slot</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Fill in the form and we'll confirm via WhatsApp
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-card rounded-2xl p-8 shadow-card space-y-5"
        >
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className="mt-1.5" required maxLength={100} />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit phone number" className="mt-1.5" required maxLength={15} />
          </div>
          <div>
            <Label htmlFor="email">Email (Optional)</Label>
            <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="mt-1.5" maxLength={255} />
          </div>
          <div>
            <Label htmlFor="address">Address *</Label>
            <Textarea id="address" name="address" value={form.address} onChange={handleChange} placeholder="Your complete address" className="mt-1.5" required maxLength={500} />
          </div>
          <div>
            <Label htmlFor="datetime">Preferred Date & Time *</Label>
            <Input
              id="datetime"
              name="datetime"
              type="datetime-local"
              value={form.datetime}
              onChange={handleChange}
              className="mt-1.5"
              required
            />
            <p className="text-sm text-muted-foreground mt-1">
              Available booking hours: 08:00 to 20:00.
            </p>
          </div>
          <div>
            <Label htmlFor="mapLink">Google Maps Location Link</Label>
            <Input id="mapLink" name="mapLink" value={form.mapLink} onChange={handleChange} placeholder="Paste your Google Maps link" className="mt-1.5" maxLength={500} />
          </div>

          <button
            type="submit"
            className="w-full bg-hero-gradient text-primary-foreground font-semibold py-3.5 rounded-xl text-lg shadow-soft hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Send Booking via WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
