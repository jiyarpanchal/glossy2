import { Link } from "react-router-dom";
import { Instagram, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background/80 py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl text-background mb-4">
            Glos<span className="text-gradient-gold">sy</span>
          </h3>
          <p className="text-sm leading-relaxed opacity-70">
            Premium nail art studio in Ahmedabad. Where beauty meets artistry.
          </p>
        </div>
        <div>
          <h4 className="font-body text-sm uppercase tracking-widest mb-4 text-background">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/services" className="hover:text-background transition-colors">Services</Link>
            <Link to="/gallery" className="hover:text-background transition-colors">Gallery</Link>
            <Link to="/booking" className="hover:text-background transition-colors">Book Now</Link>
            <Link to="/contact" className="hover:text-background transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-body text-sm uppercase tracking-widest mb-4 text-background">Connect</h4>
          <div className="flex flex-col gap-3 text-sm">
            <a href="tel:+918238742020" className="flex items-center gap-2 hover:text-background transition-colors">
              <Phone size={16} /> +91 82387 42020
            </a>
            <a href="https://www.instagram.com/glossy_luxe_nails26/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-background transition-colors">
              <Instagram size={16} /> @glossy_luxe_nails26
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={16} /> Ahmedabad, Gujarat
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 mt-12 pt-6 text-center text-xs opacity-50">
        © {new Date().getFullYear()} Glossy Nail Art. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;