import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const text = "Velvet Bean is a local café tucked into the heart of Docklands. We specialise in carefully sourced coffee and tea, paired with fresh pastries, breakfast sandwiches, and wholesome lunch options. Whether you're grabbing a quick flat white or settling in for a working lunch, we've got your corner.";
  
  const words = text.split(' ');

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 bg-cream"
      data-testid="about-section"
      id="about"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-velvet mb-8 block"
          data-testid="about-label"
        >
          Our Corner of the City
        </motion.span>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Column */}
          <div className="order-2 lg:order-1">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-espresso leading-relaxed">
              {words.map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.03,
                    ease: 'easeOut',
                  }}
                  className="inline-block mr-[0.3em]"
                  data-testid={`about-word-${index}`}
                >
                  {word}
                </motion.span>
              ))}
            </p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="font-mono text-sm tracking-wider text-gold mt-8 italic"
              data-testid="about-tagline"
            >
              "Slow down. Sip deep."
            </motion.p>
          </div>

          {/* Texture Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 relative h-64 sm:h-80 lg:h-[400px] rounded-sm overflow-hidden"
            data-testid="about-texture-block"
          >
            {/* Gradient mimicking velvet/concrete texture */}
            <div 
              className="absolute inset-0"
              style={{
                background: `
                  linear-gradient(135deg, #2c1a0e 0%, #3d2615 50%, #2c1a0e 100%)
                `,
              }}
            />
            
            {/* Noise texture overlay */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Decorative lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-px bg-gold/30" />
              <div className="w-2 h-2 rounded-full bg-gold mx-4" />
              <div className="w-16 h-px bg-gold/30" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
