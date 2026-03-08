'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Coffee, Croissant, Sandwich, Salad } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface MenuItem {
  icon: LucideIcon
  title: string
  description: string
}

const menuItems: MenuItem[] = [
  {
    icon: Coffee,
    title: 'Coffee & Tea',
    description: 'Specialty single-origin espresso and carefully curated teas.',
  },
  {
    icon: Croissant,
    title: 'Pastries',
    description: 'Fresh-baked croissants, danishes, and seasonal treats.',
  },
  {
    icon: Sandwich,
    title: 'Breakfast Sandwiches',
    description: 'Hearty morning options made with quality ingredients.',
  },
  {
    icon: Salad,
    title: 'Healthy Lunch',
    description: 'Wholesome salads, wraps, and nourishing bowls.',
  },
]

export const Menu = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 bg-espresso"
      data-testid="menu-section"
      id="menu"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-velvetLight mb-4 block"
          data-testid="menu-label"
        >
          What We Do
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream mb-16"
          data-testid="menu-title"
        >
          Menu Highlights
        </motion.h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + index * 0.1,
                  ease: 'easeOut',
                }}
                className="group relative bg-espresso border border-cream/10 rounded-sm p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold/10 hover:border-gold/50"
                data-testid={`menu-card-${index}`}
                data-cursor-hover
              >
                <div className="mb-6">
                  <Icon
                    className="w-10 h-10 text-gold transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-cream mb-3">
                  {item.title}
                </h3>

                <p className="font-sans text-sm text-cream/60 leading-relaxed">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
