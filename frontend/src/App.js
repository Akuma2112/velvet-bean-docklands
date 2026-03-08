import { useEffect } from "react";
import "@/App.css";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { MenuHighlights } from "./components/sections/MenuHighlights";
import { Atmosphere } from "./components/sections/Atmosphere";
import { HoursLocation } from "./components/sections/HoursLocation";
import { Reviews } from "./components/sections/Reviews";
import { Footer } from "./components/sections/Footer";

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Hide default cursor on desktop
    if (!window.matchMedia('(pointer: coarse)').matches) {
      document.body.style.cursor = 'none';
      document.querySelectorAll('a, button').forEach(el => {
        el.style.cursor = 'none';
      });
    }

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <div className="App bg-cream" data-testid="app-container">
      <CustomCursor />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Atmosphere />
        <HoursLocation />
        <Reviews />
        <Footer />
      </main>
    </div>
  );
}

export default App;
