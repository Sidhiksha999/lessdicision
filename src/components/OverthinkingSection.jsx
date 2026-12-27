import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FloatingObject } from './Illustrations';

gsap.registerPlugin(ScrollTrigger);

const THOUGHT_BUBBLES = [
  { text: 'Thai or Tacos?', type: 'pizza', x: '-32%', y: '-28%' },
  { text: 'Did I sound weird?', type: 'phone', x: '34%', y: '-24%' },
  { text: 'Is ₹499 too much?', type: 'coin', x: '-36%', y: '18%' },
  { text: 'Text them back?', type: 'heart', x: '36%', y: '20%' },
  { text: 'Wrong shoes?', type: 'shoe', x: '-16%', y: '-38%' },
  { text: 'What if I regret it?', type: 'question', x: '18%', y: '34%' },
];

const STAGES = [
  '01 / ONE TINY THOUGHT APPEARS',
  '02 / MORE CHOICES CROWD THE ROOM',
  '03 / FULL MENTAL CHAOS',
  '04 / EVERYTHING COLLAPSES INTO THE VORTEX',
  '05 / CLARITY: ONE LESS DECISION.',
];

export default function OverthinkingSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const bubblesRef = useRef([]);
  const vortexRef = useRef(null);
  const clarityRef = useRef(null);
  const characterRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setActiveStage(4);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.7,
          onUpdate: (self) => {
            const idx = Math.min(4, Math.floor(self.progress * 5));
            setActiveStage(idx);
          },
        },
      });

      // Stage 1 -> 2 -> 3: Bubbles appear and crowd around character
      bubblesRef.current.forEach((el, idx) => {
        if (!el) return;
        const startAt = idx * 0.08;
        tl.fromTo(
          el,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.2, ease: 'back.out(1.7)' },
          startAt
        );
      });

      // Character shakes slightly in chaos
      tl.to(characterRef.current, { rotation: -6, scale: 0.94, duration: 0.2 }, 0.35)
        .to(characterRef.current, { rotation: 6, scale: 0.9, duration: 0.2 }, 0.45);

      // Stage 4: Bubbles converge into center vortex
      bubblesRef.current.forEach((el) => {
        if (!el) return;
        tl.to(el, { x: 0, y: 0, scale: 0.15, opacity: 0, duration: 0.35, ease: 'power3.in' }, 0.62);
      });

      tl.fromTo(
        vortexRef.current,
        { scale: 0.3, opacity: 0, rotation: 0 },
        { scale: 1.25, opacity: 1, rotation: 240, duration: 0.35, ease: 'power2.out' },
        0.62
      ).to(characterRef.current, { opacity: 0, scale: 0.6, duration: 0.25 }, 0.7);

      // Stage 5: Clear to reveal "ONE LESS DECISION."
      tl.to(vortexRef.current, { scale: 0, opacity: 0, duration: 0.25 }, 0.85).fromTo(
        clarityRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' },
        0.86
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-ink text-offwhite border-b-4 border-ink"
    >
      <div
        ref={stageRef}
        className="min-h-screen w-full flex flex-col justify-between px-5 sm:px-10 py-16 sm:py-20 overflow-hidden"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 z-20">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-butter block mb-3">
              SECTION 02 — THE OVERTHINKING EXPERIENCE
            </span>
            <h2 className="font-display-tight text-4xl sm:text-6xl md:text-7xl uppercase text-offwhite">
              TOO MANY CHOICES.
              <br />
              <span className="text-butter">NOT ENOUGH BRAIN CELLS.</span>
            </h2>
          </div>

          <div className="border-2 border-butter px-3 py-2 font-mono text-xs uppercase tracking-wider text-butter self-start md:self-auto">
            {STAGES[activeStage]}
          </div>
        </div>

        {/* Center Narrative Canvas */}
        <div className="relative flex-1 flex items-center justify-center my-8 min-h-[380px] sm:min-h-[440px]">
          {/* Stylised Overwhelmed Character */}
          <div ref={characterRef} className="relative z-10 flex flex-col items-center">
            <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-56 sm:h-56" fill="none" aria-hidden="true">
              <circle cx="110" cy="110" r="88" fill="#F7E56B" stroke="#F43B2F" strokeWidth="6" />
              {/* Dizzy eyes */}
              <circle cx="80" cy="96" r="16" fill="#F5F1E8" stroke="#171717" strokeWidth="4" />
              <circle cx="140" cy="96" r="16" fill="#F5F1E8" stroke="#171717" strokeWidth="4" />
              <circle cx="84" cy="96" r="5" fill="#171717" />
              <circle cx="136" cy="96" r="5" fill="#171717" />
              {/* Wavy overwhelmed mouth */}
              <path
                d="M72 146 Q86 132 100 146 T128 146 T152 146"
                stroke="#171717"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Sweat / spiral lines */}
              <path d="M180 46 L194 34" stroke="#F43B2F" strokeWidth="5" strokeLinecap="round" />
              <path d="M192 66 L208 62" stroke="#F43B2F" strokeWidth="5" strokeLinecap="round" />
              <path d="M26 56 L42 62" stroke="#F43B2F" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Floating Thought Bubbles */}
          {THOUGHT_BUBBLES.map((b, idx) => (
            <div
              key={b.text}
              ref={(el) => {
                bubblesRef.current[idx] = el;
              }}
              style={{ transform: `translate(${b.x}, ${b.y})` }}
              className="absolute z-20 flex items-center gap-2 bg-offwhite text-ink border-[3px] border-ink px-3 py-2 shadow-brutal max-w-[190px] sm:max-w-[230px]"
            >
              <FloatingObject type={b.type} className="w-8 h-8 shrink-0" />
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase leading-tight">
                {b.text}
              </span>
            </div>
          ))}

          {/* Converging Vortex */}
          <div
            ref={vortexRef}
            className="absolute z-20 opacity-0 pointer-events-none"
          >
            <svg viewBox="0 0 240 240" className="w-56 h-56 sm:w-72 sm:h-72" fill="none" aria-hidden="true">
              <circle cx="120" cy="120" r="110" stroke="#F43B2F" strokeWidth="10" strokeDasharray="24 14" />
              <circle cx="120" cy="120" r="76" stroke="#F7E56B" strokeWidth="8" strokeDasharray="16 10" />
              <circle cx="120" cy="120" r="42" fill="#F43B2F" />
            </svg>
          </div>

          {/* Final Clarity Reveal */}
          <div
            ref={clarityRef}
            className="absolute z-30 text-center opacity-0 px-4"
          >
            <span className="inline-block bg-tomato text-offwhite font-mono text-xs uppercase tracking-widest px-3 py-1 mb-4 border-2 border-offwhite">
              CLARITY UNLOCKED
            </span>
            <h3 className="font-display-tight text-4xl sm:text-6xl md:text-8xl text-butter uppercase">
              ONE LESS DECISION.
            </h3>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between gap-4 border-t border-offwhite/20 pt-4 font-mono text-xs text-offwhite/70">
          <span>SCROLL TO WATCH THE SPIRAL CLEAR</span>
          <div className="flex gap-1.5">
            {STAGES.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-6 sm:w-10 transition-colors ${
                  i <= activeStage ? 'bg-butter' : 'bg-offwhite/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
