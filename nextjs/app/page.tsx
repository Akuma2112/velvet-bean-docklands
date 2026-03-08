import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Menu } from '@/components/Menu'
import { Atmosphere } from '@/components/Atmosphere'
import { HoursLocation } from '@/components/HoursLocation'
import { Reviews } from '@/components/Reviews'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'

export default function Home() {
  return (
    <main data-testid="app-container">
      <CustomCursor />
      <Hero />
      <About />
      <Menu />
      <Atmosphere />
      <HoursLocation />
      <Reviews />
      <Footer />
    </main>
  )
}
