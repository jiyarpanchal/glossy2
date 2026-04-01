import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Sparkles, Tag } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const pricingData = [
  {
    title: "Semi Extensions",
    bothHands: 1000,
    oneHand: 450,
    durability: "15–20 days",
    popular: false,
  },
  {
    title: "Soft Gel Extensions",
    bothHands: 1050,
    oneHand: 450,
    durability: "20–25 days",
    popular: true,
  },
  {
    title: "Permanent Gel Extensions",
    bothHands: 1300,
    oneHand: 550,
    durability: "Long-lasting",
    popular: false,
  },
  {
    title: "Gel Polish",
    bothHands: 600,
    oneHand: 400,
    durability: null,
    popular: false,
  },
  {
    title: "Cat Eye",
    bothHands: 800,
    oneHand: null,
    durability: null,
    popular: false,
  },
  {
    title: "Nail Art / Cat Eye Modification",
    bothHands: 1250,
    oneHand: null,
    durability: null,
    popular: false,
    note: "Starting price — any custom design",
  },
  {
    title: "Press-On Nails",
    bothHands: 800,
    oneHand: null,
    durability: null,
    popular: false,
    note: "Ready-made designer nails in a box",
  },
  {
    title: "Nail Removing",
    bothHands: 500,
    oneHand: null,
    durability: null,
    popular: false,
    note: "₹500 – ₹1,000 depending on type",
    isRange: true,
    maxPrice: 1000,
  },
];

const Pricing = () => (
  <div className="pt-24 pb-16 min-h-screen">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Our Pricing"
        subtitle="Transparent pricing with no hidden charges"
      />

      {/* First order offer banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto mb-12 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border border-primary/30 rounded-2xl p-6 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Tag className="text-primary" size={22} />
          <span className="font-display text-2xl text-foreground">First Order Offer!</span>
        </div>
        <p className="text-muted-foreground text-lg">
          Get <span className="font-bold text-primary text-xl">20% OFF</span> on all services ₹1,000 & above on your first order!
        </p>
        <p className="text-muted-foreground text-sm mt-1">Discount auto-applied at booking</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {pricingData.map((item: any, i) => {
          const qualifies = !item.isRange && item.bothHands >= 1000;
          const discountedBoth = qualifies ? Math.round(item.bothHands * 0.8) : null;
          const discountedOne = item.oneHand && item.oneHand >= 1000 ? Math.round(item.oneHand * 0.8) : null;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`relative bg-card rounded-2xl border p-6 flex flex-col ${
                item.popular ? "border-primary shadow-lg shadow-primary/10 scale-[1.02]" : "border-border"
              }`}
            >
              {item.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4">
                  <Sparkles size={14} className="mr-1" /> Popular
                </Badge>
              )}

              <h3 className="font-display text-xl mb-4 text-foreground text-center">{item.title}</h3>

              {item.note && (
                <p className="text-xs text-muted-foreground text-center mb-3 italic">{item.note}</p>
              )}

              <div className="space-y-3 flex-1">
                {/* Both hands price */}
                <div className="bg-muted/50 rounded-xl p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">
                    {item.oneHand ? "Both Hands" : "Price"}
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    {qualifies && (
                      <span className="text-muted-foreground line-through text-sm">₹{item.bothHands}</span>
                    )}
                    <span className="font-display text-3xl text-foreground">
                      {item.isRange ? `₹${item.bothHands} – ₹${item.maxPrice}` : `₹${discountedBoth ?? item.bothHands}`}
                    </span>
                  </div>
                  {qualifies && (
                    <Badge variant="secondary" className="mt-1 text-xs bg-primary/10 text-primary border-0">
                      20% off on 1st order
                    </Badge>
                  )}
                </div>

                {/* One hand price */}
                {item.oneHand && (
                  <div className="bg-muted/30 rounded-xl p-3 text-center">
                    <p className="text-xs text-muted-foreground mb-1">1 Hand</p>
                    <div className="flex items-center justify-center gap-2">
                      {discountedOne && (
                        <span className="text-muted-foreground line-through text-sm">₹{item.oneHand}</span>
                      )}
                      <span className="font-display text-xl text-foreground">
                        ₹{discountedOne ?? item.oneHand}
                      </span>
                    </div>
                  </div>
                )}

                {/* Durability */}
                {item.durability && (
                  <div className="flex items-center justify-center gap-1.5 text-muted-foreground text-sm">
                    <Clock size={14} />
                    <span>{item.durability}</span>
                  </div>
                )}
              </div>

              <Button asChild className="mt-5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 w-full">
                <Link to={`/booking?service=${encodeURIComponent(item.title)}&price=${item.bothHands}`}>
                  Book Now
                </Link>
              </Button>
            </motion.div>
          );
        })}
      </div>
    </div>
  </div>
);

export default Pricing;
