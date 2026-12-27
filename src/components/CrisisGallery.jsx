import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRISES } from '../data/crises';
import { CrisisIllustration } from './Illustrations';

gsap.registerPlugin(ScrollTrigger);

export default function CrisisGallery({ onSelectCrisis }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(800, track.scrollWidth - window.innerWidth)}`,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="crises"
      ref={sectionRef}
      className="relative bg-offwhite text-ink border-b-4 border-ink py-16 lg:py-20 overflow-hidden"
    >
      <div className="px-5 sm:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest bg-butter border-2 border-ink px-2.5 py-1 inline-block mb-3">
            SECTION 04 — CHOOSE YOUR CRISIS
          </span>
          <h2 className="font-display-tight text-4xl sm:text-6xl md:text-7xl uppercase">
            WHAT&apos;S YOUR CRISIS TODAY?
          </h2>
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-ink/70">
          CLICK ANY PANEL TO DECIDE • {CRISES.length} CATEGORIES
        </p>
      </div>

      {/* Horizontal Track: Pinned scroll on desktop, natural horizontal swipe on mobile/tablet */}
      <div className="overflow-x-auto lg:overflow-visible no-scrollbar px-5 sm:px-10">
        <div
          ref={trackRef}
          className="flex flex-row gap-6 w-max pb-4"
        >
          {CRISES.map((crisis) => (
            <button
              key={crisis.id}
              type="button"
              onClick={(e) => onSelectCrisis?.(crisis.id, e)}
              data-cursor="PICK"
              style={{ backgroundColor: crisis.bg, color: crisis.text }}
              className="group relative text-left w-[80vw] sm:w-[360px] lg:w-[400px] h-[440px] sm:h-[480px] shrink-0 border-[4px] border-ink p-6 sm:p-8 flex flex-col justify-between shadow-brutal-lg transition-transform duration-150 hover:-translate-y-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between">
                <span className="font-display text-6xl sm:text-7xl leading-none tracking-tighter">
                  {crisis.number}
                </span>
                <span
                  style={{ backgroundColor: crisis.accent, color: '#171717' }}
                  className="font-mono text-[11px] font-bold uppercase tracking-widest border-2 border-ink px-2.5 py-1"
                >
                  {crisis.tag}
                </span>
              </div>

              {/* Center Illustration */}
              <div className="my-auto flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                <CrisisIllustration id={crisis.id} className="w-36 h-36 sm:w-44 sm:h-44" />
              </div>

              {/* Bottom Copy */}
              <div>
                <h3 className="font-display text-3xl sm:text-4xl tracking-tight mb-1">
                  {crisis.title}
                </h3>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-sans text-base sm:text-lg font-bold opacity-90">
                    {crisis.question}
                  </p>
                  <span className="font-mono text-sm font-bold border-2 border-current rounded-full px-3 py-1 group-hover:bg-ink group-hover:text-butter transition-colors">
                    SOLVE →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
