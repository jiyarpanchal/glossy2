import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import SectionHeading from "@/components/SectionHeading";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, CheckCircle, PartyPopper, Sparkles, Tag } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const bookingSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone number required").max(15),
  service: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Please select a date"),
});

const servicesList = [
  { name: "Semi Extensions (2 Hands)", price: 1000 },
  { name: "Semi Extensions (1 Hand)", price: 450 },
  { name: "Soft Gel Extensions (2 Hands)", price: 1050 },
  { name: "Soft Gel Extensions (1 Hand)", price: 450 },
  { name: "Permanent Gel Extensions (2 Hands)", price: 1300 },
  { name: "Permanent Gel Extensions (1 Hand)", price: 550 },
  { name: "Gel Polish (2 Hands)", price: 600 },
  { name: "Gel Polish (1 Hand)", price: 400 },
  { name: "Cat Eye (Both Hands)", price: 800 },
  { name: "Nail Art / Cat Eye Modification", price: 1250 },
];

const Booking = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "" });
  const [dateObj, setDateObj] = useState<Date>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isFirstOrder, setIsFirstOrder] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  // Pre-fill from URL params
  useEffect(() => {
    const svc = searchParams.get("service");
    if (svc) {
      const match = servicesList.find((s) => s.name.toLowerCase().includes(svc.toLowerCase()));
      if (match) setForm((p) => ({ ...p, service: match.name }));
    }
  }, [searchParams]);

  const selectedService = servicesList.find((s) => s.name === form.service);
  const originalPrice = selectedService?.price ?? 0;
  const qualifiesDiscount = isFirstOrder && originalPrice >= 1000;
  const discountAmount = qualifiesDiscount ? Math.round(originalPrice * 0.2) : 0;
  const finalPrice = originalPrice - discountAmount;

  const handleDateSelect = (d: Date | undefined) => {
    setDateObj(d);
    if (d) setForm((p) => ({ ...p, date: format(d, "yyyy-MM-dd") }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = bookingSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);

    const discountLine = qualifiesDiscount
      ? `\n*First Order Discount:* 20% OFF (-₹${discountAmount})\n*Final Price:* ₹${finalPrice}`
      : `\n*Price:* ₹${originalPrice}`;

    const message = `Hi Glossy! I'd like to book an appointment.\n\n*Name:* ${result.data.name}\n*Phone:* ${result.data.phone}\n*Service:* ${result.data.service}${discountLine}\n*Date:* ${result.data.date}`;
    const whatsappUrl = `https://wa.me/918238742020?text=${encodeURIComponent(message)}`;

    // Show celebration first
    setShowCelebration(true);
    setTimeout(() => {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      setSuccess(true);
      setSubmitting(false);
    }, 2500);
  };

  if (success) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-card p-12 rounded-2xl border border-border max-w-md mx-auto"
        >
          <CheckCircle size={64} className="mx-auto mb-4 text-accent" />
          <h2 className="font-display text-3xl mb-2 text-foreground">Booking Confirmed!</h2>
          <p className="text-muted-foreground">Thank you, {form.name}! We'll contact you shortly to confirm your appointment.</p>
          {qualifiesDiscount && (
            <div className="mt-4 bg-primary/10 rounded-xl p-3">
              <p className="text-primary font-semibold">🎉 20% first-order discount applied!</p>
              <p className="text-muted-foreground text-sm">You saved ₹{discountAmount}</p>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gradient-blush relative">
      {/* Celebration overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: 2 }}
              >
                <PartyPopper size={80} className="mx-auto text-accent mb-4" />
              </motion.div>
              <h2 className="font-display text-4xl text-foreground mb-2">🎉 Congratulations!</h2>
              <p className="text-xl text-muted-foreground">Your booking is confirmed!</p>
              {qualifiesDiscount && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 bg-primary/15 rounded-2xl p-4 inline-block"
                >
                  <p className="text-primary font-bold text-lg">20% OFF Applied! 🎊</p>
                  <p className="text-foreground">
                    <span className="line-through text-muted-foreground">₹{originalPrice}</span>{" "}
                    <span className="font-display text-2xl text-primary">₹{finalPrice}</span>
                  </p>
                  <p className="text-muted-foreground text-sm">You saved ₹{discountAmount}!</p>
                </motion.div>
              )}
              {/* Confetti particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    background: ["hsl(350,60%,72%)", "hsl(43,72%,55%)", "hsl(280,60%,65%)", "hsl(180,60%,50%)"][i % 4],
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    y: [0, -100 - Math.random() * 100],
                    x: [(Math.random() - 0.5) * 200],
                  }}
                  transition={{ duration: 1.5, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4">
        <SectionHeading title="Book an Appointment" subtitle="Reserve your slot for a luxurious nail experience" />
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto bg-card p-8 rounded-2xl border border-border space-y-5"
        >
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Full Name</label>
            <Input
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="rounded-xl"
            />
            {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Phone Number</label>
            <Input
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="rounded-xl"
            />
            {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Service</label>
            <Select value={form.service} onValueChange={(v) => setForm((p) => ({ ...p, service: v }))}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {servicesList.map((s) => (
                  <SelectItem key={s.name} value={s.name}>
                    {s.name} — ₹{s.price}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.service && <p className="text-destructive text-xs mt-1">{errors.service}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Preferred Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal rounded-xl", !dateObj && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateObj ? format(dateObj, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dateObj}
                  onSelect={handleDateSelect}
                  disabled={(d) => d < new Date()}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            {errors.date && <p className="text-destructive text-xs mt-1">{errors.date}</p>}
          </div>

          {/* First order checkbox */}
          <div className="flex items-center gap-2 bg-primary/5 p-3 rounded-xl border border-primary/20">
            <Checkbox
              id="firstOrder"
              checked={isFirstOrder}
              onCheckedChange={(checked) => setIsFirstOrder(checked === true)}
            />
            <label htmlFor="firstOrder" className="text-sm text-foreground cursor-pointer flex items-center gap-1.5">
              <Tag size={14} className="text-primary" />
              This is my first order (get 20% off on ₹1,000+)
            </label>
          </div>

          {/* Price summary */}
          {selectedService && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-muted/50 rounded-xl p-4 space-y-2"
            >
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service Price</span>
                <span className="text-foreground">₹{originalPrice}</span>
              </div>
              {qualifiesDiscount && (
                <div className="flex justify-between text-sm">
                  <span className="text-primary flex items-center gap-1">
                    <Sparkles size={14} /> First Order Discount (20%)
                  </span>
                  <span className="text-primary font-medium">-₹{discountAmount}</span>
                </div>
              )}
              <div className="border-t border-border pt-2 flex justify-between font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-foreground text-lg">₹{finalPrice}</span>
              </div>
            </motion.div>
          )}

          <Button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 py-6"
          >
            {submitting ? "Booking..." : "Confirm Booking"}
          </Button>
        </motion.form>
      </div>
    </div>
  );
};

export default Booking;
