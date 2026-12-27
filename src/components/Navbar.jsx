import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FloatingObject } from './Illustrations';

const NAV_ITEMS = [
  { label: 'HOME', href: '#hero', object: 'question', note: 'Start at the poster' },
  { label: 'THE EXPERIENCE', href: '#experience', object: 'phone', note: 'Inside the overthinking spiral' },
  { label: 'MAKE A DECISION', action: 'decide', object: 'pizza', note: 'Stop thinking. Pick now.' },
  { label: 'PERSONALITIES', href: '#personalities', object: 'heart', note: 'Choose your advisor' },
  { label: 'ABOUT', href: '#how-it-works', object: 'coin', note: 'How PICKLE. works' },
];

export default function Navbar({ onOpenDecision, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const overlayRef = useRef(null);
  const itemsRef = useRef([]);
  const triggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!overlayRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (open) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
      if (!reducedMotion) {
        gsap.fromTo(
          overlayRef.current,
          { clipPath: 'circle(0% at 95% 5%)' },
          { clipPath: 'circle(150% at 95% 5%)', duration: 0.48, ease: 'power3.inOut' }
        );
        gsap.fromTo(
          itemsRef.current,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, delay: 0.12, ease: 'power3.out' }
        );
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleItemClick = (item) => {
    setOpen(false);
    if (item.action === 'decide') {
      onOpenDecision?.();
      return;
    }
    if (item.href) {
      onNavigate?.(item.href);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 pointer-events-none">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('#hero');
          }}
          data-cursor="HOME"
          className="pointer-events-auto inline-flex items-center bg-ink text-butter px-3.5 py-1.5 border-2 border-ink font-display text-xl sm:text-2xl tracking-tight shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          PICKLE<span className="text-tomato">.</span>
        </a>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="pickle-fullscreen-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          data-cursor={open ? 'CLOSE' : 'MENU'}
          className="pointer-events-auto btn-tactile flex items-center gap-3 bg-offwhite text-ink border-[3px] border-ink rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          <span>{open ? 'CLOSE' : 'MENU'}</span>
          <span className="relative w-5 h-3.5 flex flex-col justify-between" aria-hidden="true">
            <span
              className={`block h-[2.5px] w-full bg-ink transition-transform duration-200 ${
                open ? 'translate-y-[5.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2.5px] w-full bg-ink transition-transform duration-200 ${
                open ? '-translate-y-[5.5px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </header>

      {/* Fullscreen Menu Overlay */}
      {open && (
        <div
          id="pickle-fullscreen-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-40 bg-ink text-offwhite flex flex-col justify-between p-6 sm:p-10 md:p-14 overflow-y-auto"
        >
          <div className="flex items-center justify-between pt-14 border-b-2 border-offwhite/20 pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-butter">
              ISSUE 01 — STOP OVERTHINKING
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="font-mono text-xs uppercase tracking-widest text-offwhite/80 hover:text-butter focus:outline-none focus-visible:ring-2 focus-visible:ring-butter px-2 py-1"
            >
              [ESC] CLOSE
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-8">
            <nav className="lg:col-span-8 flex flex-col gap-2" aria-label="Main">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.label}
                  ref={(el) => {
                    itemsRef.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={() => handleItemClick(item)}
                  data-cursor="GO"
                  className="group text-left flex items-baseline gap-4 py-2 border-b border-offwhite/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
                >
                  <span className="font-mono text-xs sm:text-sm text-butter">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight text-offwhite group-hover:text-butter group-hover:translate-x-3 transition-all duration-150">
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>

            {/* Hover Preview Illustration */}
            <div className="hidden lg:flex lg:col-span-4 flex-col items-center justify-center border-[3px] border-butter bg-offwhite text-ink p-8 shadow-brutal">
              <FloatingObject
                type={NAV_ITEMS[hoveredIdx].object}
                className="w-36 h-36 mb-4"
              />
              <p className="font-mono text-xs uppercase tracking-widest text-center font-bold">
                {NAV_ITEMS[hoveredIdx].note}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-offwhite/20 pt-4 font-mono text-xs text-offwhite/70">
            <span>LIFE&apos;S TOO SHORT TO DECIDE EVERYTHING.</span>
            <span>PICKLE STUDIO — NO AI FLUFF</span>
          </div>
        </div>
      )}
    </>
  );
}
