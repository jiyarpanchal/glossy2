import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import extensionImg from "@/assets/extension-hand.jpg";
import pressonImg from "@/assets/presson-box.jpg";
import cateye3 from "@/assets/cateye-3.jpeg";
import cateye5 from "@/assets/cateye-5.jpeg";
import designedImg from "@/assets/designed-art.jpg";
import bloomingImg from "@/assets/blooming-art.jpg";
import ombreImg from "@/assets/ombre-nails.jpg";
import bridalImg from "@/assets/bridal-nails.jpg";
import removingImg from "@/assets/nail-removing.jpeg";

const nailTypes = [
  {
    title: "Nail Extensions",
    desc: "Beautiful nail extensions applied on your hands for a glamorous, long-lasting look.",
    img: extensionImg,
  },
  {
    title: "Press-On Nails",
    desc: "Ready-made designer nails in a box — easy to apply, reusable, and perfect for any occasion.",
    img: pressonImg,
  },
];

const artTypes = [
  {
    title: "Cat Eye Nails",
    desc: "Magnetic cat eye effect with stunning depth and shimmer. A signature luxury finish.",
    price: "₹800 – ₹1,500",
    img: cateye5,
  },
  {
    title: "Designed Art",
    desc: "Custom hand-painted designs — florals, geometrics, abstract, and more for a unique look.",
    price: "₹1,000 – ₹2,500",
    img: designedImg,
  },
  {
    title: "Blooming Art",
    desc: "Watercolor blooming gel technique creating soft, dreamy marble and floral effects.",
    price: "₹1,000 – ₹2,000",
    img: bloomingImg,
  },
  {
    title: "Ombre Nails",
    desc: "Smooth gradient color transitions for an elegant, modern look. Available in any color combo.",
    price: "₹800 – ₹1,800",
    img: ombreImg,
  },
  {
    title: "Bridal Nail Art",
    desc: "Custom bridal designs with crystals, gold foil, and intricate patterns to complement your wedding look.",
    price: "₹2,000 – ₹5,000",
    img: bridalImg,
  },
];

const Services = () => (
  <div className="pt-24 pb-16">
    <div className="container mx-auto px-4">
      <SectionHeading title="Nail Art Types" subtitle="Choose your style — on hand or in a box" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
        {nailTypes.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-card rounded-2xl overflow-hidden border border-border group"
          >
            <div className="overflow-hidden">
              <img src={t.img} alt={t.title} loading="lazy" width={800} height={800} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 text-center">
              <h3 className="font-display text-2xl mb-2 text-foreground">{t.title}</h3>
              <p className="text-muted-foreground text-sm">{t.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <SectionHeading title="Our Art Styles" subtitle="Premium nail art tailored to perfection" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {artTypes.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-card rounded-2xl overflow-hidden border border-border group"
          >
            <div className="overflow-hidden">
              <img src={s.img} alt={s.title} loading="lazy" width={800} height={800} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl mb-2 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{s.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-body font-semibold text-accent text-lg">{s.price}</span>
                <Button asChild size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href={`https://wa.me/918238742020?text=${encodeURIComponent(`Hi Glossy! I'd like to book ${s.title}.`)}`} target="_blank" rel="noopener noreferrer">Book Now</a>
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading title="Nail Removing" subtitle="Safe and professional nail removal service" />
        <div className="max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl overflow-hidden border border-border group"
          >
            <div className="overflow-hidden">
              <img src={removingImg} alt="Nail Removing Process" loading="lazy" width={800} height={800} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl mb-2 text-foreground">Nail Removing</h3>
              <p className="text-muted-foreground text-sm mb-4">Safe and gentle removal of extensions, gel polish, or press-on nails without damaging your natural nails.</p>
              <div className="flex items-center justify-between">
                <span className="font-body font-semibold text-accent text-lg">₹500 – ₹1,000</span>
                <Button asChild size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href={`https://wa.me/918238742020?text=${encodeURIComponent("Hi Glossy! I'd like to book Nail Removing.")}`} target="_blank" rel="noopener noreferrer">Book Now</a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-20">
        <SectionHeading title="Cat Eye Collection" subtitle="Our stunning cat eye nail designs" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[cateye5, cateye3].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="overflow-hidden rounded-xl"
            >
              <img src={img} alt={`Cat eye nail design ${i + 1}`} loading="lazy" width={800} height={800} className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Services;
