import React from 'react';
import { CurvedTextBadge } from './Illustrations';

export default function Footer({ onNavigate, onBackToTop, onOpenDecision }) {
  return (
    <footer className="relative bg-ink text-offwhite pt-20 pb-10 px-5 sm:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-16 border-b-2 border-offwhite/20">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-butter block mb-4">
              SECTION 07 — END OF SPIRAL
            </span>
            <h2 className="font-display-tight text-[13vw] sm:text-7xl md:text-8xl uppercase text-offwhite">
              YOU&apos;VE THINKED
              <br />
              <span className="text-butter">ENOUGH.</span>
            </h2>
            <p className="mt-6 font-sans text-xl sm:text-2xl font-bold text-offwhite/90">
              Go live a little.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-6">
            <div className="relative flex items-center justify-center">
              <CurvedTextBadge
                size={180}
                color="#F7E56B"
                text="CLOSE THE TABS • GO OUTSIDE • PICKLE • "
                className="animate-spin-slow"
              />
              <button
                type="button"
                onClick={onBackToTop}
                aria-label="Back to top"
                data-cursor="TOP"
                className="absolute btn-tactile w-20 h-20 rounded-full bg-tomato text-offwhite border-[3px] border-offwhite font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-butter"
              >
                ↑ TOP
              </button>
            </div>
          </div>
        </div>

        {/* Navigation & Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="bg-butter text-ink px-3 py-1 font-display text-xl border-2 border-butter">
              PICKLE<span className="text-tomato">.</span>
            </span>
            <span className="font-mono text-xs text-offwhite/70">
              LIFE&apos;S TOO SHORT TO DECIDE EVERYTHING.
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 font-mono text-xs uppercase tracking-widest">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#hero');
              }}
              className="hover:text-butter underline-offset-4 hover:underline"
            >
              HOME
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#experience');
              }}
              className="hover:text-butter underline-offset-4 hover:underline"
            >
              THE EXPERIENCE
            </a>
            <button
              type="button"
              onClick={(e) => onOpenDecision?.(e)}
              className="hover:text-butter underline-offset-4 hover:underline uppercase"
            >
              MAKE A DECISION
            </button>
            <a
              href="#personalities"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#personalities');
              }}
              className="hover:text-butter underline-offset-4 hover:underline"
            >
              PERSONALITIES
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#how-it-works');
              }}
              className="hover:text-butter underline-offset-4 hover:underline"
            >
              ABOUT
            </a>
          </nav>

          <p className="font-mono text-[11px] text-offwhite/50">
            PICKLE STUDIO • FRONTEND EDITION • NO AI CLAIMS
          </p>
        </div>
      </div>
    </footer>
  );
}
