import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    text: "Best coffee in Docklands, friendly staff and great atmosphere",
    author: "Google Review"
  },
  {
    text: "Amazing flat white and the breakfast sandwich is a must-try",
    author: "Google Review"
  },
  {
    text: "Perfect spot to work from, great WiFi and consistently good coffee",
    author: "Google Review"
  }
];

const useCountUp = (end, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    
    let startTime = null;
    const startValue = 0;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (end - startValue) * easeOut;
      
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
};

export const Reviews = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const rating = useCountUp(4.6, 2000, isInView);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 bg-latte"
      data-testid="reviews-section"
      id="reviews"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-velvet mb-4 block"
          data-testid="reviews-label"
        >
          What People Say
        </motion.span>

        {/* Google Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-4 mb-16"
          data-testid="rating-badge"
        >
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-5xl sm:text-6xl lg:text-7xl text-espresso">
              {rating.toFixed(1)}
            </span>
            <span className="font-mono text-sm text-textMain/50">/ 5</span>
          </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < 5 ? 'text-gold fill-gold' : 'text-textMain/20'}`}
                strokeWidth={1}
              />
            ))}
          </div>
          <span className="font-mono text-xs text-textMain/50 tracking-wider hidden sm:block">
            GOOGLE REVIEWS
          </span>
        </motion.div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.3 + index * 0.15,
                ease: 'easeOut',
              }}
              className="bg-cream p-8 rounded-sm relative group"
              data-testid={`review-card-${index}`}
            >
              {/* Quote mark */}
              <Quote 
                className="w-8 h-8 text-velvet/40 mb-4 transform -scale-x-100" 
                strokeWidth={1}
              />
              
              {/* Review text */}
              <p className="font-serif text-lg sm:text-xl text-espresso leading-relaxed mb-6">
                "{review.text}"
              </p>
              
              {/* Author */}
              <span className="font-mono text-xs tracking-wider text-textMain/50">
                — {review.author}
              </span>

              {/* Decorative corner */}
              <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-b border-gold/30" />
            </motion.div>
          ))}
        </div>

        {/* Mobile scroll hint */}
        <div className="md:hidden mt-6 text-center">
          <span className="font-mono text-xs text-textMain/40 tracking-wider">
            Scroll for more →
          </span>
        </div>
      </div>
    </section>
  );
};
