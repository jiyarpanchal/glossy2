import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import cateye1 from "@/assets/cateye-1.jpeg";
import cateye2 from "@/assets/cateye-2.jpeg";
import cateye3 from "@/assets/cateye-3.jpeg";
import cateye4 from "@/assets/cateye-4.jpeg";
import cateye5 from "@/assets/cateye-5.jpeg";
import designedImg from "@/assets/designed-art.jpg";
import designedImg2 from "@/assets/designed-art2.jpg";
import bloomingImg from "@/assets/blooming-art.jpg";
import bloomingImg2 from "@/assets/blooming-art2.jpg";
import ombreImg from "@/assets/ombre-nails.jpg";
import ombreImg2 from "@/assets/ombre-nails2.jpg";
import ombreImg3 from "@/assets/ombre-nails3.jpg";
import bridalImg from "@/assets/bridal-nails.jpg";
import bridalImg2 from "@/assets/bridal-nails2.jpg";
import bridalImg3 from "@/assets/bridal-nails3.jpg";
import bridalImg4 from "@/assets/bridal-nails4.jpg";
import bridalImg5 from "@/assets/bridal-nails5.jpg";
import all1 from "@/assets/all-1.jpeg";
import all2 from "@/assets/all-2.jpeg";
import all3 from "@/assets/all-3.jpeg";
import all4 from "@/assets/all-4.jpeg";
import all5 from "@/assets/all-5.jpeg";

const categories = ["All", "Cat Eye", "Designed", "Blooming", "Ombre", "Bridal"];

const images = [
  // All section
  { src: all1, cat: "All", alt: "Glossy nail art showcase 1" },
  { src: all2, cat: "All", alt: "Glossy nail art showcase 2" },
  { src: all3, cat: "All", alt: "Glossy nail art showcase 3" },
  { src: all4, cat: "All", alt: "Glossy nail art showcase 4" },
  { src: all5, cat: "All", alt: "Glossy nail art showcase 5" },
  // Cat Eye
  { src: cateye1, cat: "Cat Eye", alt: "Cat eye nail - pink shimmer" },
  { src: cateye2, cat: "Cat Eye", alt: "Cat eye nail - red shimmer" },
  { src: cateye3, cat: "Cat Eye", alt: "Cat eye nail collection" },
  { src: cateye4, cat: "Cat Eye", alt: "Cat eye nail palette" },
  { src: cateye5, cat: "Cat Eye", alt: "Cat eye nail designs" },
  // Designed
  { src: designedImg, cat: "Designed", alt: "Designed nail art 1" },
  { src: designedImg2, cat: "Designed", alt: "Designed nail art 2" },
  // Blooming
  { src: bloomingImg, cat: "Blooming", alt: "Blooming nail art 1" },
  { src: bloomingImg2, cat: "Blooming", alt: "Blooming nail art 2" },
  // Ombre
  { src: ombreImg, cat: "Ombre", alt: "Ombre gradient nails" },
  { src: ombreImg2, cat: "Ombre", alt: "Ombre gradient nails 2" },
  { src: ombreImg3, cat: "Ombre", alt: "Ombre gradient nails 3" },
  // Bridal
  { src: bridalImg, cat: "Bridal", alt: "Bridal nail art 1" },
  { src: bridalImg2, cat: "Bridal", alt: "Bridal nail art 2" },
  { src: bridalImg3, cat: "Bridal", alt: "Bridal nail art 3" },
  { src: bridalImg4, cat: "Bridal", alt: "Bridal nail art 4" },
  { src: bridalImg5, cat: "Bridal", alt: "Bridal nail art 5" },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = active === "All" ? images : images.filter((i) => i.cat === active);

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <SectionHeading title="Gallery" subtitle="A showcase of our finest work" />

        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                active === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer overflow-hidden rounded-xl"
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-foreground/80 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-background hover:scale-110 transition-transform"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightbox}
              alt="Gallery preview"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
