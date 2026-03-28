/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quantum } from 'ldrs/react';
import 'ldrs/react/Quantum.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Tracks from './components/Tracks';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import TargetCursor from './components/TargetCursor';
import Galaxy from './components/Galaxy';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-space-dark"
          >
            <Quantum size="60" speed="1.75" color="#d7e3fc" />
            <h2 className="mt-8 text-[#d7e3fc] tracking-[0.3em] text-sm md:text-base font-medium animate-pulse uppercase text-center px-4 font-display">
              IEEE CS SOCIETY PRESENTS YOU
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative min-h-screen bg-transparent selection:bg-neon-cyan/30 selection:text-[#d7e3fc]">
      <TargetCursor />
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
        <Galaxy
          starSpeed={0.3}
          density={1.3}
          hueShift={150}
          speed={2}
          glowIntensity={0.25}
          saturation={1}
          mouseRepulsion={false}
          repulsionStrength={0}
          twinkleIntensity={0.5}
          rotationSpeed={0.1}
          transparent
        />
      </div>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Features />
        <Tracks />
        <Timeline />
        <Prizes />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
    </>
  );
}
