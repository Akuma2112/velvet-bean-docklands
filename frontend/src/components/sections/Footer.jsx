import { motion } from 'framer-motion';
import { Instagram, Facebook } from 'lucide-react';

export const Footer = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer 
      className="py-16 sm:py-20 px-6 bg-espresso"
      data-testid="footer-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-cream">
              VELVET BEAN
            </h2>
            <span className="font-mono text-xs tracking-[0.2em] text-gold">
              DOCKLANDS
            </span>
          </motion.div>

          {/* Navigation Links */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap gap-8"
            data-testid="footer-nav"
          >
            <button
              onClick={() => scrollToSection('menu')}
              className="font-mono text-sm tracking-wider text-cream/60 hover:text-gold transition-colors duration-300"
              data-testid="footer-menu-link"
              data-cursor-hover
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('hours')}
              className="font-mono text-sm tracking-wider text-cream/60 hover:text-gold transition-colors duration-300"
              data-testid="footer-hours-link"
              data-cursor-hover
            >
              Hours
            </button>
            <button
              onClick={() => scrollToSection('atmosphere')}
              className="font-mono text-sm tracking-wider text-cream/60 hover:text-gold transition-colors duration-300"
              data-testid="footer-location-link"
              data-cursor-hover
            >
              Find Us
            </button>
          </motion.nav>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-4"
            data-testid="footer-social"
          >
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold transition-colors duration-300"
              aria-label="Instagram"
              data-testid="footer-instagram"
              data-cursor-hover
            >
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center text-cream/60 hover:text-gold hover:border-gold transition-colors duration-300"
              aria-label="Facebook"
              data-testid="footer-facebook"
              data-cursor-hover
            >
              <Facebook className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-cream/10 my-12" />

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans text-xs text-cream/40 italic"
            data-testid="footer-tagline"
          >
            "Crafted with care. Served with intention."
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-mono text-xs text-cream/30"
          >
            © {new Date().getFullYear()} Velvet Bean Docklands
          </motion.p>
        </div>
      </div>
    </footer>
  );
};
