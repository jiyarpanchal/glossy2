import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Instagram, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import heroImg from "@/assets/hero-nails.jpg";
import extensionImg from "@/assets/extension-hand.jpg";
import pressonImg from "@/assets/presson-box.jpg";
import cateye5 from "@/assets/cateye-5.jpeg";
import ombreImg from "@/assets/ombre-nails.jpg";
import bloomingImg from "@/assets/blooming-art.jpg";
import bridalImg from "@/assets/bridal-nails.jpg";
import all1 from "@/assets/all-1.jpeg";
import all2 from "@/assets/all-2.jpeg";

const services = [
  { title: "Nail Extensions", img: extensionImg },
  { title: "Press-On Nails", img: pressonImg },
  { title: "Cat Eye", img: cateye5 },
  { title: "Ombre Nails", img: ombreImg },
];

const testimonials = [
  { name: "Priya S.", text: "Absolutely stunning work! My bridal nails were the highlight of the wedding.", rating: 5 },
  { name: "Ananya M.", text: "The attention to detail is incredible. Best nail studio in Ahmedabad!", rating: 5 },
  { name: "Riya P.", text: "Love how long-lasting the gel nails are. Always a great experience here.", rating: 5 },
];

const Home = () => (
  <div>
    {/* Hero */}
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Luxury nail art" width={1920} height={1080} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>
      <div className="relative container mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl md:text-7xl font-bold text-background mb-4"
        >
          Luxury Nail Art <br />
          <span className="text-gradient-gold">in Ahmedabad</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-background/80 text-lg md:text-xl mb-8 max-w-xl mx-auto"
        >
          Where every nail tells a story of elegance and artistry
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
            <a href="https://wa.me/918238742020?text=Hi%20Glossy!%20I%27d%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer">Book Now</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-background/50 text-background hover:bg-background/10 rounded-full px-8">
            <Link to="/gallery">View Gallery</Link>
          </Button>
        </motion.div>
      </div>
    </section>

    {/* 20% Off Banner */}
    <section className="py-6 bg-gradient-to-r from-primary/10 via-accent/15 to-primary/10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-accent border border-primary/20 p-8 md:p-12 text-center"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-8 text-6xl">✨</div>
            <div className="absolute bottom-6 right-12 text-5xl">💅</div>
            <div className="absolute top-1/2 left-1/4 text-4xl">🎉</div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative z-10"
          >
            <Badge className="mb-4 bg-background/20 text-primary-foreground border-background/30 text-sm px-4 py-1">
              <Sparkles size={14} className="mr-1" /> Limited Offer
            </Badge>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              20% OFF
            </h2>
            <p className="text-primary-foreground/90 text-lg md:text-xl mb-2">
              On all services ₹1,000 & above — <span className="font-semibold">First Order Only!</span>
            </p>
            <p className="text-primary-foreground/70 text-sm mb-6">Auto-applied when you book. No code needed.</p>
            <Button asChild size="lg" className="rounded-full bg-background text-primary hover:bg-background/90 px-10 font-semibold">
              <Link to="/booking">Claim Your Offer</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Services Preview */}
    <section className="py-24 bg-gradient-blush">
      <div className="container mx-auto px-4">
        <SectionHeading title="Our Services" subtitle="Crafted with precision and passion" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link to="/services" className="group block">
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img src={s.img} alt={s.title} loading="lazy" width={800} height={800} className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-display text-lg text-center text-foreground">{s.title}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title="What Our Clients Say" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card p-8 rounded-2xl border border-border text-center"
            >
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-4 italic">"{t.text}"</p>
              <p className="font-body font-semibold text-foreground text-sm">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Instagram Section */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4 text-center">
        <SectionHeading title="Follow Us on Instagram" subtitle="@glossy_luxe_nails26" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[cateye5, bloomingImg, bridalImg, ombreImg, all1, all2].map((img, i) => (
            <motion.a
              key={i}
              href="https://www.instagram.com/glossy_luxe_nails26/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group overflow-hidden rounded-xl"
            >
              <img src={img} alt={`Instagram post ${i + 1}`} loading="lazy" width={800} height={800} className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" />
            </motion.a>
          ))}
        </div>
        <a
          href="https://www.instagram.com/glossy_luxe_nails26/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 text-primary font-medium hover:underline"
        >
          <Instagram size={20} /> Follow @glossy_luxe_nails26
        </a>
      </div>
    </section>
  </div>
);

export default Home;
