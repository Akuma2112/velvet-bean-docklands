import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SteamCanvas } from './SteamCanvas';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full bg-cream overflow-hidden flex items-center justify-center"
      data-testid="hero-section"
    >
      {/* Steam particle effect */}
      <SteamCanvas />

      {/* Subtle grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-6">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 
            className="font-serif text-6xl sm:text-7xl lg:text-8xl font-semibold tracking-tight leading-none"
            data-testid="hero-title"
          >
            <span 
              className="text-velvet"
              style={{
                textShadow: '0 0 20px rgba(107, 45, 107, 0.4), 0 0 40px rgba(107, 45, 107, 0.2)'
              }}
            >
              VELVET
            </span>
            <span className="text-espresso"> BEAN</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <span 
            className="font-mono text-gold text-xs sm:text-sm tracking-[0.3em] uppercase mt-4 inline-block"
            data-testid="hero-subtitle"
          >
            Docklands
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="font-sans text-textMain/70 text-base sm:text-lg mt-8 max-w-md mx-auto leading-relaxed"
          data-testid="hero-description"
        >
          Specialty coffee & lunch · Level 7, Docklands
        </motion.p>

        {/* Floating coffee bean illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="mt-12"
        >
          <svg 
            width="48" 
            height="64" 
            viewBox="0 0 48 64" 
            className="mx-auto animate-float"
            data-testid="hero-coffee-bean"
          >
            <ellipse
              cx="24"
              cy="32"
              rx="16"
              ry="24"
              fill="#2c1a0e"
              stroke="#c8813a"
              strokeWidth="1"
            />
            <path
              d="M24 10 C20 22, 20 42, 24 54"
              stroke="#c8813a"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mt-12"
        >
          <button
            onClick={scrollToMenu}
            className="group relative font-mono text-sm tracking-wider uppercase text-espresso px-6 py-3 transition-colors duration-300 hover:text-gold"
            data-testid="view-menu-btn"
            data-cursor-hover
          >
            View Menu
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-6 h-6 text-espresso/40" />
        </motion.div>
      </motion.div>
    </section>
  );
};
