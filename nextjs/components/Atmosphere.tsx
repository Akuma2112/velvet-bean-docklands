'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Wifi, Users, Coffee, Clock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Amenity {
  icon: LucideIcon
  text: string
}

const amenities: Amenity[] = [
  { icon: Wifi, text: 'Free WiFi' },
  { icon: Users, text: 'Indoor seating' },
  { icon: Coffee, text: 'Quick stops welcome' },
  { icon: Clock, text: 'Longer stays too' },
]

export const Atmosphere = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 bg-latte relative overflow-hidden"
      data-testid="atmosphere-section"
      id="atmosphere"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern
              id="grid-pattern"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="20" cy="20" r="1" fill="#2c1a0e" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute top-1/4 left-0 w-full h-px bg-espresso/20 origin-left"
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
          className="absolute top-3/4 left-0 w-full h-px bg-espresso/20 origin-left"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
          className="absolute left-1/4 top-0 w-px h-full bg-espresso/20 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.6, ease: 'easeOut' }}
          className="absolute left-3/4 top-0 w-px h-full bg-espresso/20 origin-top"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Label */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-velvet mb-4 block"
          data-testid="atmosphere-label"
        >
          Find Your Seat
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso mb-16"
          data-testid="atmosphere-title"
        >
          Your Space to Work,
          <br className="hidden sm:block" /> Rest, or Connect
        </motion.h2>

        {/* Amenities */}
        <div className="flex flex-wrap gap-6 sm:gap-12">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon
            return (
              <motion.div
                key={amenity.text}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: 'easeOut',
                }}
                className="flex items-center gap-3"
                data-testid={`amenity-${index}`}
              >
                <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center border border-espresso/10">
                  <Icon className="w-5 h-5 text-espresso" strokeWidth={1.5} />
                </div>
                <span className="font-sans text-espresso text-sm sm:text-base">
                  {amenity.text}
                </span>
              </motion.div>
            )
          })}
        </div>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex items-center gap-4"
        >
          <div className="w-8 h-px bg-gold" />
          <span className="font-mono text-xs text-gold tracking-wider">
            EST. DOCKLANDS
          </span>
          <div className="w-8 h-px bg-gold" />
        </motion.div>
      </div>
    </section>
  )
}
