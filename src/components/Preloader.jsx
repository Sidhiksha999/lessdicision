import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SESSION_KEY = 'pickle_preloader_seen_v1';
const LETTERS = ['P', 'I', 'C', 'K', 'L', 'E', '.'];
const MESSAGES = [
  'OVERTHINKING YOUR LOADING SCREEN...',
  'WEIGHING 47 PROS AND CONS...',
  'FLIPPING A HYPOTHETICAL COIN...',
  'ALMOST COMMITTING TO A FONT...',
];

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const containerRef = useRef(null);
  const topHalfRef = useRef(null);
  const bottomHalfRef = useRef(null);
  const lettersRef = useRef([]);

  useEffect(() => {
    const seen = (() => {
      try {
        return window.sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        return false;
      }
    })();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reducedMotion) {
      onComplete?.();
      return;
    }

    setVisible(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }

    const ctx = gsap.context(() => {
      // Start letters scattered
      lettersRef.current.forEach((el, i) => {
        if (!el) return;
        const angle = (i % 2 === 0 ? 1 : -1) * (18 + i * 7);
        const x = (i - 3) * 42;
        const y = (i % 2 === 0 ? -1 : 1) * (40 + i * 12);
        gsap.set(el, { x, y, rotation: angle, opacity: 0.25, scale: 0.8 });
      });

      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      tl.to(lettersRef.current, {
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 1,
        scale: 1,
        duration: 0.75,
        stagger: 0.05,
        ease: 'back.out(1.6)',
      })
        .to(
          progress,
          {
            value: 100,
            duration: 1.35,
            ease: 'power2.inOut',
            onUpdate: () => {
              const p = Math.round(progress.value);
              setPercent(p);
              setMsgIndex(Math.min(MESSAGES.length - 1, Math.floor(p / 26)));
            },
          },
          0
        )
        .to([topHalfRef.current, bottomHalfRef.current], {
          yPercent: (idx) => (idx === 0 ? -102 : 102),
          duration: 0.65,
          ease: 'power4.inOut',
          delay: 0.15,
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label="Loading PICKLE."
      className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden"
    >
      {/* Top & bottom split panels */}
      <div
        ref={topHalfRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-ink border-b-4 border-butter"
      />
      <div
        ref={bottomHalfRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-ink border-t-4 border-butter"
      />

      {/* Centered content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center select-none">
        <div className="flex items-center justify-center gap-1 sm:gap-2 mb-6">
          {LETTERS.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              className={`font-display text-5xl sm:text-7xl md:text-8xl tracking-tighter ${
                char === '.' ? 'text-tomato' : 'text-butter'
              }`}
            >
              {char}
            </span>
          ))}
        </div>

        <div className="font-mono text-4xl sm:text-5xl font-bold text-offwhite tabular-nums">
          {String(percent).padStart(3, '0')}%
        </div>

        <p className="mt-4 font-mono text-xs sm:text-sm tracking-widest uppercase text-butter max-w-md">
          {MESSAGES[msgIndex]}
        </p>

        <button
          type="button"
          onClick={() => {
            setVisible(false);
            onComplete?.();
          }}
          className="mt-8 font-mono text-[11px] uppercase tracking-widest text-offwhite/60 hover:text-butter underline underline-offset-4"
        >
          SKIP INTRO
        </button>
      </div>
    </div>
  );
}
