import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';

export const HoursLocation = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 bg-cream"
      data-testid="hours-section"
      id="hours"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Hours Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            data-testid="hours-column"
          >
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-velvet mb-8 block">
              Hours
            </span>

            {/* Typographic Poster Style */}
            <div className="space-y-6">
              <div className="border-b border-espresso/10 pb-6">
                <span className="font-mono text-xs tracking-wider text-textMain/50 block mb-2">
                  WEEKDAYS
                </span>
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso">
                    MON–FRI
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <span className="font-mono text-lg sm:text-xl text-gold tracking-wider">
                    07:30
                  </span>
                  <span className="w-8 h-px bg-gold" />
                  <span className="font-mono text-lg sm:text-xl text-gold tracking-wider">
                    15:00
                  </span>
                </div>
              </div>

              <div>
                <span className="font-mono text-xs tracking-wider text-textMain/50 block mb-2">
                  WEEKENDS
                </span>
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso/30">
                    SAT–SUN
                  </span>
                </div>
                <span className="font-mono text-lg text-textMain/40 tracking-wider mt-4 block">
                  CLOSED
                </span>
              </div>
            </div>
          </motion.div>

          {/* Location Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-testid="location-column"
          >
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-velvet mb-8 block">
              Location
            </span>

            {/* Address Block */}
            <div className="relative">
              {/* Animated location pin */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5, type: 'spring' }}
                className="absolute -left-2 top-0 -translate-x-full hidden lg:block"
              >
                <div className="relative">
                  <MapPin 
                    className="w-8 h-8 text-gold animate-pulse-glow" 
                    strokeWidth={1.5}
                  />
                  <div className="absolute inset-0 animate-ping">
                    <MapPin 
                      className="w-8 h-8 text-gold opacity-30" 
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </motion.div>

              <div className="space-y-2">
                <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
                  Level 7
                </p>
                <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
                  1000 La Trobe St
                </p>
                <p className="font-mono text-sm tracking-wider text-textMain/60 mt-4">
                  DOCKLANDS VIC 3008
                </p>
                <p className="font-sans text-sm text-textMain/50 mt-2">
                  (inside Myer Head Office)
                </p>
              </div>

              {/* Mobile pin */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-8 lg:hidden flex items-center gap-3"
              >
                <MapPin className="w-6 h-6 text-gold" strokeWidth={1.5} />
                <span className="font-mono text-xs text-gold tracking-wider">FIND US</span>
              </motion.div>
            </div>

            {/* Decorative corner */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 flex items-center gap-4"
            >
              <div className="w-16 h-px bg-espresso/20" />
              <div className="w-2 h-2 bg-gold rotate-45" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
