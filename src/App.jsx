import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OverthinkingSection from './components/OverthinkingSection';
import HowItWorks from './components/HowItWorks';
import CrisisGallery from './components/CrisisGallery';
import PersonalityGallery from './components/PersonalityGallery';
import DecisionExperience from './components/DecisionExperience';
import Footer from './components/Footer';
import { loadSavedPersonalityId, savePersonalityId } from './data/personalities';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [personalityId, setPersonalityId] = useState(() => loadSavedPersonalityId());
  const [decisionOpen, setDecisionOpen] = useState(false);
  const [decisionCrisisId, setDecisionCrisisId] = useState(null);
  const [originPoint, setOriginPoint] = useState(null);
  const [ripples, setRipples] = useState([]);
  const lenisRef = useRef(null);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Small click ripples
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const onPointerDown = (e) => {
      const id = `${Date.now()}-${Math.random()}`;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const handleSelectPersonality = useCallback((id) => {
    setPersonalityId(id);
    savePersonalityId(id);
  }, []);

  const openDecision = useCallback((crisisId = null, event = null) => {
    if (event?.clientX || event?.currentTarget) {
      const rect = event.currentTarget?.getBoundingClientRect();
      setOriginPoint({
        x: event.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2),
        y: event.clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2),
      });
    } else {
      setOriginPoint(null);
    }
    setDecisionCrisisId(crisisId);
    setDecisionOpen(true);
  }, []);

  const handleNavigate = useCallback((hash) => {
    const target = document.querySelector(hash);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-offwhite text-ink">
      <Preloader />
      <CustomCursor />

      {/* Click Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          style={{ left: r.x, top: r.y }}
          className="click-ripple fixed z-[9990] pointer-events-none w-8 h-8 rounded-full border-2 border-tomato"
        />
      ))}

      <Navbar
        onOpenDecision={(e) => openDecision(null, e)}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onDecideClick={(e) => openDecision(null, e)} />
        <OverthinkingSection />
        <HowItWorks onStartClick={(e) => openDecision(null, e)} />
        <CrisisGallery onSelectCrisis={(id, e) => openDecision(id, e)} />
        <PersonalityGallery
          selectedId={personalityId}
          onSelectPersonality={handleSelectPersonality}
          onUsePersonality={(e) => openDecision(null, e)}
        />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onBackToTop={handleBackToTop}
        onOpenDecision={(e) => openDecision(null, e)}
      />

      <DecisionExperience
        isOpen={decisionOpen}
        initialCrisisId={decisionCrisisId}
        originPoint={originPoint}
        personalityId={personalityId}
        onClose={() => setDecisionOpen(false)}
      />
    </div>
  );
}
