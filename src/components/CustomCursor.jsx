import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const interactive = e.target.closest('button, a, [data-cursor]');
      if (interactive) {
        setHoverLabel(interactive.getAttribute('data-cursor') || 'PICK');
      } else {
        setHoverLabel('');
      }
    };

    const down = () => setIsPressed(true);
    const up = () => setIsPressed(false);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-150"
      style={{ willChange: 'transform' }}
    >
      <div
        className={`flex items-center justify-center rounded-full border-2 border-ink font-mono text-[10px] font-bold tracking-widest uppercase transition-all duration-150 ${
          hoverLabel
            ? 'w-14 h-14 bg-tomato text-offwhite'
            : 'w-5 h-5 bg-butter text-ink'
        } ${isPressed ? 'scale-75' : 'scale-100'}`}
      >
        {hoverLabel ? hoverLabel : ''}
      </div>
    </div>
  );
}
