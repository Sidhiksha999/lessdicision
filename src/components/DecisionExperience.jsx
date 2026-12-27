import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CRISES, resolveDecisionVerdict } from '../data/crises';
import { PERSONALITIES } from '../data/personalities';
import { CrisisIllustration, ThoughtVortex } from './Illustrations';
import VerdictScreen from './VerdictScreen';

export default function DecisionExperience({
  isOpen,
  initialCrisisId,
  originPoint,
  personalityId,
  onClose,
}) {
  const [crisisId, setCrisisId] = useState(initialCrisisId || null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [phase, setPhase] = useState('select'); // 'select' | 'questions' | 'loading' | 'verdict'
  const [verdict, setVerdict] = useState(null);

  const containerRef = useRef(null);
  const questionCardRef = useRef(null);
  const closeBtnRef = useRef(null);

  const personality =
    PERSONALITIES.find((p) => p.id === personalityId) || PERSONALITIES[2];
  const crisis = CRISES.find((c) => c.id === crisisId) || null;

  // Reset state whenever opened
  useEffect(() => {
    if (!isOpen) return;
    if (initialCrisisId) {
      setCrisisId(initialCrisisId);
      setStepIndex(0);
      setAnswers({});
      setVerdict(null);
      setPhase('questions');
    } else {
      setCrisisId(null);
      setStepIndex(0);
      setAnswers({});
      setVerdict(null);
      setPhase('select');
    }
  }, [isOpen, initialCrisisId]);

  // Circular reveal entrance + body scroll lock
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      const x = originPoint?.x ?? window.innerWidth / 2;
      const y = originPoint?.y ?? window.innerHeight / 2;
      gsap.fromTo(
        containerRef.current,
        { clipPath: `circle(0% at ${x}px ${y}px)` },
        { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.5, ease: 'power3.inOut' }
      );
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, originPoint]);

  // Animate each question transition
  useEffect(() => {
    if (phase !== 'questions' || !questionCardRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    gsap.fromTo(
      questionCardRef.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }
    );
  }, [phase, stepIndex, crisisId]);

  // Keyboard navigation: Escape to close, 1/2/3 to select options
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
        return;
      }
      if (phase === 'questions' && crisis) {
        const currentQ = crisis.questions[stepIndex];
        const num = Number(e.key);
        if (num >= 1 && num <= currentQ.options.length) {
          handleAnswer(currentQ.id, currentQ.options[num - 1].value);
        } else if (e.key === 'Backspace' && stepIndex > 0) {
          setStepIndex((s) => s - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen) return null;

  const handleSelectCrisis = (id) => {
    setCrisisId(id);
    setStepIndex(0);
    setAnswers({});
    setVerdict(null);
    setPhase('questions');
  };

  const handleAnswer = (questionId, value) => {
    if (!crisis) return;
    const nextAnswers = { ...answers, [questionId]: value };
    setAnswers(nextAnswers);

    if (stepIndex + 1 < crisis.questions.length) {
      setStepIndex((s) => s + 1);
    } else {
      setPhase('loading');
      window.setTimeout(() => {
        const result = resolveDecisionVerdict({
          crisisId: crisis.id,
          answers: nextAnswers,
          personalityId: personality.id,
        });
        setVerdict(result);
        setPhase('verdict');
      }, 950);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((s) => s - 1);
    } else {
      setPhase('select');
      setCrisisId(null);
    }
  };

  const handleRetry = () => {
    setStepIndex(0);
    setAnswers({});
    setVerdict(null);
    setPhase('questions');
  };

  const handleTryAnother = () => {
    setCrisisId(null);
    setStepIndex(0);
    setAnswers({});
    setVerdict(null);
    setPhase('select');
  };

  const totalQuestions = crisis?.questions.length || 0;
  const currentQuestion = crisis?.questions[stepIndex];
  const progressPct = totalQuestions > 0 ? Math.round(((stepIndex + 1) / totalQuestions) * 100) : 0;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Make a decision"
      className="fixed inset-0 z-[80] bg-butter text-ink flex flex-col justify-between p-5 sm:p-10 overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b-[3px] border-ink pb-4">
        <div className="flex items-center gap-3">
          <span className="bg-ink text-butter px-3 py-1 font-display text-lg">
            PICKLE<span className="text-tomato">.</span>
          </span>
          <span className="hidden sm:inline-block font-mono text-xs font-bold uppercase tracking-widest border-2 border-ink bg-offwhite px-2.5 py-1">
            ADVISOR: {personality.name}
          </span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          data-cursor="EXIT"
          className="btn-tactile bg-offwhite text-ink border-[3px] border-ink rounded-full px-5 py-2 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          [ESC] CLOSE
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-8">
        {phase === 'select' && (
          <div className="w-full max-w-5xl mx-auto">
            <span className="font-mono text-xs font-bold uppercase tracking-widest bg-tomato text-offwhite px-3 py-1 border-2 border-ink inline-block mb-4">
              STEP 01 — CHOOSE YOUR CRISIS
            </span>
            <h2 className="font-display-tight text-4xl sm:text-6xl uppercase mb-8">
              WHAT ARE WE DECIDING RIGHT NOW?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CRISES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCrisis(c.id)}
                  data-cursor="PICK"
                  style={{ backgroundColor: c.bg, color: c.text }}
                  className="btn-tactile text-left border-[3px] border-ink p-5 shadow-brutal flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
                >
                  <div>
                    <span className="font-mono text-xs font-bold block opacity-80">
                      {c.number}
                    </span>
                    <span className="font-display text-2xl block">{c.title}</span>
                    <span className="font-sans text-sm font-bold opacity-90">
                      {c.question}
                    </span>
                  </div>
                  <CrisisIllustration id={c.id} className="w-16 h-16 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'questions' && crisis && currentQuestion && (
          <div ref={questionCardRef} className="w-full max-w-3xl mx-auto">
            {/* Progress Header */}
            <div className="flex items-center justify-between gap-4 mb-3 font-mono text-xs font-bold uppercase tracking-widest">
              <span>
                {crisis.title} — QUESTION {String(stepIndex + 1).padStart(2, '0')} /{' '}
                {String(totalQuestions).padStart(2, '0')}
              </span>
              <span>{progressPct}%</span>
            </div>

            <div className="w-full h-3 bg-offwhite border-2 border-ink mb-8">
              <div
                className="h-full bg-tomato transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <h2 className="font-display-tight text-4xl sm:text-6xl uppercase mb-8">
              {currentQuestion.prompt}
            </h2>

            <div className="flex flex-col gap-4">
              {currentQuestion.options.map((opt, idx) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleAnswer(currentQuestion.id, opt.value)}
                  data-cursor="CHOOSE"
                  className="btn-tactile group text-left bg-offwhite hover:bg-ink hover:text-butter border-[3px] border-ink p-5 sm:p-6 shadow-brutal flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold border-2 border-current px-2 py-0.5">
                        {idx + 1}
                      </span>
                      <span className="font-display text-xl sm:text-2xl tracking-tight">
                        {opt.label}
                      </span>
                    </div>
                    {opt.note && (
                      <p className="font-sans text-sm font-medium opacity-75 mt-1 ml-9">
                        {opt.note}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-lg font-bold group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="font-mono text-xs font-bold uppercase tracking-widest border-2 border-ink bg-offwhite px-4 py-2 hover:bg-ink hover:text-butter focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                ← BACK
              </button>
              <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-widest opacity-70">
                TIP: PRESS KEYS 1–{currentQuestion.options.length} TO ANSWER FASTER
              </span>
            </div>
          </div>
        )}

        {phase === 'loading' && (
          <div className="flex flex-col items-center justify-center text-center gap-6 py-12">
            <ThoughtVortex className="w-40 h-40 sm:w-52 sm:h-52 animate-spin-slow" />
            <p className="font-display text-2xl sm:text-4xl uppercase tracking-tight">
              CONSULTING {personality.name}...
            </p>
            <p className="font-mono text-xs font-bold uppercase tracking-widest bg-ink text-butter px-3 py-1">
              TERMINATING YOUR INDECISION
            </p>
          </div>
        )}

        {phase === 'verdict' && crisis && verdict && (
          <VerdictScreen
            crisis={crisis}
            personality={personality}
            verdict={verdict}
            onTryAnother={handleTryAnother}
            onRetry={handleRetry}
            onClose={onClose}
          />
        )}
      </div>

      {/* Bottom Note */}
      <div className="border-t-2 border-ink/20 pt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest opacity-75">
        <span>LOCAL DECISION ENGINE — ZERO TRACKING</span>
        <span>LIFE&apos;S TOO SHORT TO DECIDE EVERYTHING.</span>
      </div>
    </div>
  );
}
