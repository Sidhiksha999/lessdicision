import React from 'react';
import { CurvedTextBadge, StepIllustration } from './Illustrations';

const STEPS = [
  {
    num: '01',
    title: 'PICK YOUR PROBLEM.',
    copy: 'Food, love, money, outfits, career, or cancelling plans. Name the spiral without writing a memoir.',
    bg: 'bg-butter',
    offset: 'lg:mt-0',
  },
  {
    num: '02',
    title: 'ANSWER A FEW QUESTIONS.',
    copy: 'Three to five rapid-fire prompts. Big buttons. Zero essays. No fake productivity sliders.',
    bg: 'bg-offwhite',
    offset: 'lg:mt-16',
  },
  {
    num: '03',
    title: 'LET PICKLE DECIDE.',
    copy: 'Receive one blunt, personality-tuned verdict. Close the browser tab and go live your life.',
    bg: 'bg-pickle',
    offset: 'lg:mt-32',
  },
];

export default function HowItWorks({ onStartClick }) {
  return (
    <section
      id="how-it-works"
      className="relative bg-offwhite text-ink border-b-4 border-ink py-20 sm:py-28 px-5 sm:px-10 overflow-hidden"
    >
      {/* Top Editorial Header with Curved SVG Typography */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest bg-ink text-offwhite px-3 py-1 inline-block mb-4">
            SECTION 03 — HOW IT WORKS
          </span>
          <h2 className="font-display-tight text-5xl sm:text-7xl md:text-8xl uppercase">
            THINK LESS.
            <br />
            <span className="text-electric">LIVE MORE.</span>
          </h2>
        </div>

        <div className="relative flex items-center gap-6">
          <div className="hidden sm:block">
            <CurvedTextBadge
              size={140}
              text="NO SPREADSHEETS • NO REGRETS • "
              className="animate-spin-slow"
            />
          </div>
          <p className="font-sans text-base sm:text-lg font-medium max-w-xs border-l-4 border-tomato pl-4">
            Three steps between your current spiral and getting on with your actual day.
          </p>
        </div>
      </div>

      {/* Asymmetric Steps Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {STEPS.map((step, idx) => (
          <article
            key={step.num}
            className={`relative border-[3px] border-ink ${step.bg} p-6 sm:p-8 shadow-brutal-lg ${step.offset}`}
          >
            {/* Oversized decorative number overlapping top */}
            <div className="flex items-start justify-between mb-4">
              <span className="font-display text-6xl sm:text-7xl leading-none tracking-tighter text-ink">
                {step.num}
              </span>
              <span className="font-mono text-xs font-bold uppercase border-2 border-ink px-2 py-0.5 bg-offwhite">
                STEP {step.num}
              </span>
            </div>

            <div className="my-6 border-2 border-ink bg-offwhite p-3">
              <StepIllustration step={step.num} />
            </div>

            <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-3">
              {step.title}
            </h3>
            <p className="font-sans text-sm sm:text-base font-medium leading-relaxed">
              {step.copy}
            </p>

            {/* Decorative arrow between steps on desktop */}
            {idx < 2 && (
              <svg
                viewBox="0 0 48 24"
                className="hidden lg:block absolute -right-8 top-1/2 -translate-y-1/2 w-8 h-6 z-10"
                fill="none"
                aria-hidden="true"
              >
                <path d="M0 12 H42 M32 4 L42 12 L32 20" stroke="#171717" strokeWidth="4" />
              </svg>
            )}
          </article>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-14 flex justify-end">
        <button
          type="button"
          onClick={(e) => onStartClick?.(e)}
          data-cursor="TRY"
          className="btn-tactile bg-tomato text-offwhite border-[3px] border-ink rounded-full px-8 py-4 font-display text-lg tracking-tight shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          SKIP TO THE DECISION →
        </button>
      </div>
    </section>
  );
}
