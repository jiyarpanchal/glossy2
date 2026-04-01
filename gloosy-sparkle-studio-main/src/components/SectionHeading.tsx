import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  className?: string;
}

const SectionHeading = ({ title, subtitle, className = "" }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`text-center mb-12 ${className}`}
  >
    <h2 className="font-display text-3xl md:text-5xl font-semibold text-foreground mb-3">{title}</h2>
    {subtitle && <p className="text-muted-foreground max-w-lg mx-auto">{subtitle}</p>}
    <div className="w-16 h-0.5 bg-gradient-gold mx-auto mt-4" />
  </motion.div>
);

export default SectionHeading;
