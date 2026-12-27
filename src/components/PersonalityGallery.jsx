import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { PERSONALITIES } from '../data/personalities';
import { PersonalityPortrait } from './Illustrations';

export default function PersonalityGallery({ selectedId, onSelectPersonality, onUsePersonality }) {
  const [revealTheme, setRevealTheme] = useState(null);
  const revealRef = useRef(null);
  const current = PERSONALITIES.find((p) => p.id === selectedId) || PERSONALITIES[2];

  const handleSwitch = (nextPersonality, event) => {
    if (nextPersonality.id === current.id) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !event?.currentTarget) {
      onSelectPersonality(nextPersonality.id);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const sectionRect = event.currentTarget.closest('section')?.getBoundingClientRect();
    const x = sectionRect ? rect.left - sectionRect.left + rect.width / 2 : rect.left;
    const y = sectionRect ? rect.top - sectionRect.top + rect.height / 2 : rect.top;

    setRevealTheme({ bg: nextPersonality.bg, x, y });

    requestAnimationFrame(() => {
      if (!revealRef.current) {
        onSelectPersonality(nextPersonality.id);
        setRevealTheme(null);
        return;
      }
      gsap.fromTo(
        revealRef.current,
        { clipPath: `circle(0% at ${x}px ${y}px)` },
        {
          clipPath: `circle(150% at ${x}px ${y}px)`,
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: () => {
            onSelectPersonality(nextPersonality.id);
            setRevealTheme(null);
          },
        }
      );
    });
  };

  return (
    <section
      id="personalities"
      style={{ backgroundColor: current.bg, color: current.text }}
      className="relative border-b-4 border-ink py-20 sm:py-28 px-5 sm:px-10 overflow-hidden transition-colors duration-200"
    >
      {/* Circular Reveal Overlay */}
      {revealTheme && (
        <div
          ref={revealRef}
          aria-hidden="true"
          style={{ backgroundColor: revealTheme.bg }}
          className="absolute inset-0 z-10 pointer-events-none"
        />
      )}

      <div className="relative z-20 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span
              style={{ backgroundColor: current.badgeBg, color: current.badgeText }}
              className="font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 border-2 border-ink inline-block mb-3"
            >
              SECTION 05 — MEET THE PERSONALITIES
            </span>
            <h2 className="font-display-tight text-4xl sm:text-6xl uppercase">
              WHO&apos;S IN CHARGE OF YOUR BRAIN?
            </h2>
          </div>

          <span className="font-mono text-xs font-bold uppercase tracking-widest border-2 border-current px-3 py-1.5">
            ACTIVE: {current.name}
          </span>
        </div>

        {/* Main Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-[4px] border-ink bg-offwhite text-ink p-6 sm:p-10 shadow-brutal-lg">
          <div className="lg:col-span-5 flex items-center justify-center bg-butter border-[3px] border-ink p-6">
            <PersonalityPortrait id={current.id} className="w-52 h-52 sm:w-64 sm:h-64" />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs font-bold bg-ink text-butter px-2.5 py-1">
                  {current.code}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest">
                  {current.tagline}
                </span>
              </div>

              <h3 className="font-display-tight text-4xl sm:text-6xl md:text-7xl uppercase mb-4">
                {current.name}
              </h3>

              <p className="font-sans text-base sm:text-lg font-medium leading-relaxed mb-4">
                {current.description}
              </p>

              <blockquote className="font-mono text-sm font-bold border-l-4 border-tomato pl-4 py-1">
                {current.quote}
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={(e) => onUsePersonality?.(e)}
                data-cursor="ASK"
                className="btn-tactile bg-ink text-butter hover:bg-tomato hover:text-offwhite border-[3px] border-ink rounded-full px-7 py-3.5 font-display text-base sm:text-lg tracking-tight shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
              >
                LET {current.shortName} DECIDE →
              </button>
            </div>
          </div>
        </div>

        {/* Personality Switcher Pills */}
        <div
          role="tablist"
          aria-label="Choose decision personality"
          className="mt-8 flex flex-wrap gap-3"
        >
          {PERSONALITIES.map((p) => {
            const active = p.id === current.id;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={(e) => handleSwitch(p, e)}
                data-cursor="SWITCH"
                className={`btn-tactile rounded-full border-[3px] border-ink px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-electric ${
                  active
                    ? 'bg-ink text-butter shadow-brutal'
                    : 'bg-offwhite text-ink hover:bg-butter'
                }`}
              >
                {p.code} • {p.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
