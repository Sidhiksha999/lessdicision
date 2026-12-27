import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CurvedTextBadge, FloatingObject, ThoughtVortex } from './Illustrations';

gsap.registerPlugin(ScrollTrigger);

const FLOATING_ITEMS = [
  { type: 'pizza', pos: 'top-[14%] left-[6%] sm:left-[12%]', speed: 1.2, size: 'w-14 h-14 sm:w-20 sm:h-20', rot: '-12deg' },
  { type: 'heart', pos: 'top-[18%] right-[8%] sm:right-[14%]', speed: 1.5, size: 'w-14 h-14 sm:w-20 sm:h-20', rot: '10deg' },
  { type: 'coin', pos: 'top-[54%] left-[4%] sm:left-[9%]', speed: 1.1, size: 'w-12 h-12 sm:w-16 sm:h-16', rot: '18deg' },
  { type: 'shoe', pos: 'bottom-[16%] left-[12%] sm:left-[22%]', speed: 1.4, size: 'w-16 h-16 sm:w-24 sm:h-24', rot: '-8deg' },
  { type: 'phone', pos: 'bottom-[18%] right-[6%] sm:right-[16%]', speed: 1.3, size: 'w-14 h-14 sm:w-20 sm:h-20', rot: '14deg' },
  { type: 'question', pos: 'top-[46%] right-[4%] sm:right-[7%]', speed: 1.6, size: 'w-12 h-12 sm:w-16 sm:h-16', rot: '-15deg' },
];

export default function Hero({ onDecideClick }) {
  const sectionRef = useRef(null);
  const vortexRef = useRef(null);
  const headlineRef = useRef(null);
  const floatRefs = useRef([]);
  const ctaRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Scroll-linked Hero Zoom + outward dispersion
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      tl.to(vortexRef.current, { scale: 1.45, rotation: 75, ease: 'none' }, 0)
        .to(headlineRef.current, { y: -90, opacity: 0.25, ease: 'none' }, 0);

      floatRefs.current.forEach((el, idx) => {
        if (!el) return;
        const xDir = idx % 2 === 0 ? -120 : 120;
        const yDir = idx < 3 ? -90 : 90;
        tl.to(el, { x: xDir, y: yDir, rotation: idx % 2 === 0 ? -35 : 35, ease: 'none' }, 0);
      });
    }, sectionRef);

    // Subtle cursor parallax on floating items & magnetic CTA
    const onMove = (e) => {
      if (!finePointer) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      floatRefs.current.forEach((el, idx) => {
        if (!el) return;
        const factor = 14 + idx * 4;
        gsap.to(el, {
          xPercent: nx * factor,
          yPercent: ny * factor,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });

      if (ctaRef.current) {
        const rect = ctaRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          gsap.to(ctaRef.current, { x: dx * 0.24, y: dy * 0.24, duration: 0.25, ease: 'power2.out' });
        } else {
          gsap.to(ctaRef.current, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
        }
      }
    };

    if (finePointer) {
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      ctx.revert();
      if (finePointer) {
        window.removeEventListener('pointermove', onMove);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-butter text-ink overflow-hidden border-b-4 border-ink flex flex-col justify-between pt-24 pb-10 px-5 sm:px-10"
    >
      {/* Editorial annotations */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest">
        <span className="bg-offwhite border-2 border-ink px-2.5 py-1 shadow-brutal">
          VOL. 01 — DECISION THERAPY FOR OVERTHINKERS
        </span>
        <span className="hidden sm:inline-block -rotate-2 bg-tomato text-offwhite border-2 border-ink px-2.5 py-1">
          LIFE&apos;S TOO SHORT TO DECIDE EVERYTHING.
        </span>
      </div>

      {/* Central Thought Vortex + Curved Rotating Text */}
      <div
        ref={vortexRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center z-10"
      >
        <div className="relative flex items-center justify-center">
          <ThoughtVortex className="w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] md:w-[430px] md:h-[430px] animate-spin-slow" />
          <div className="absolute inset-0 flex items-center justify-center">
            <CurvedTextBadge
              size={480}
              text="NO MORE PROS & CONS • JUST PICK • PICKLE. • "
              className="w-[310px] h-[310px] sm:w-[430px] sm:h-[430px] md:w-[500px] md:h-[500px] animate-spin-reverse"
            />
          </div>
        </div>
      </div>

      {/* Floating Decision Objects */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {FLOATING_ITEMS.map((item, idx) => (
          <div
            key={item.type}
            ref={(el) => {
              floatRefs.current[idx] = el;
            }}
            className={`absolute ${item.pos}`}
            style={{ transform: `rotate(${item.rot})` }}
          >
            <FloatingObject type={item.type} className={item.size} />
          </div>
        ))}
      </div>

      {/* Asymmetric Poster Headline & CTA */}
      <div ref={headlineRef} className="relative z-20 my-auto py-8">
        <div className="max-w-6xl">
          <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-widest mb-3 inline-block bg-ink text-butter px-2.5 py-1">
            STOP STARING AT THE MENU
          </p>
          <h1 className="font-display-tight text-[15vw] sm:text-[11vw] md:text-[9.5vw] text-ink uppercase break-words">
            MAKE UP
            <br />
            <span className="inline-block sm:ml-16 md:ml-28 text-tomato drop-shadow-[4px_4px_0_#171717]">
              YOUR MIND.
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Asymmetric Bar with Primary Magnetic CTA */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        <div className="max-w-xs border-l-4 border-ink pl-3">
          <p className="font-sans text-sm sm:text-base font-bold leading-snug">
            An interactive anti-overthinking machine. Pick a crisis, answer 3–5 quick questions, obey the verdict.
          </p>
        </div>

        <button
          ref={ctaRef}
          type="button"
          onClick={(e) => onDecideClick?.(e)}
          data-cursor="PICK"
          className="btn-tactile bg-ink text-butter hover:bg-tomato hover:text-offwhite border-[3px] border-ink rounded-full px-8 sm:px-10 py-4 sm:py-5 font-display text-lg sm:text-2xl tracking-tight shadow-brutal-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          DECIDE FOR ME.
        </button>
      </div>
    </section>
  );
}
