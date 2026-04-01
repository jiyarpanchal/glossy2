import { motion } from "framer-motion";
import { Phone, MessageCircle, Instagram, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

const Contact = () => (
  <div className="pt-24 pb-16">
    <div className="container mx-auto px-4">
      <SectionHeading title="Get in Touch" subtitle="We'd love to hear from you" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="bg-card p-8 rounded-2xl border border-border space-y-6">
            <a href="tel:+918238742020" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Call Us</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors">+91 82387 42020</p>
              </div>
            </a>
            <a
              href="https://wa.me/918238742020?text=Hi%20Glossy!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                <MessageCircle size={20} className="text-[#25D366]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">WhatsApp</p>
                <p className="font-medium text-foreground group-hover:text-[#25D366] transition-colors">Chat with us</p>
              </div>
            </a>
            <a
              href="https://www.instagram.com/glossy_luxe_nails26/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Instagram size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Instagram</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors">@glossy_luxe_nails26</p>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <MapPin size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">Ahmedabad, Gujarat, India</p>
              </div>
            </div>
          </div>

          <Button asChild size="lg" className="w-full rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-background">
            <a
              href="https://wa.me/918238742020?text=Hi%20Glossy!%20I%27d%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2" size={20} /> Chat on WhatsApp
            </a>
          </Button>
        </motion.div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden border border-border h-[400px] md:h-full min-h-[400px]"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235013.70717963!2d72.43965!3d23.02045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Glossy Nail Art Location"
          />
        </motion.div>
      </div>
    </div>
  </div>
);

export default Contact;