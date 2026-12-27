import React, { useState } from 'react';
import { CrisisIllustration } from './Illustrations';

export default function VerdictScreen({
  crisis,
  personality,
  verdict,
  onTryAnother,
  onRetry,
  onClose,
}) {
  const [shareStatus, setShareStatus] = useState('');

  const handleShare = async () => {
    const shareText = `PICKLE. (${personality.name}) decided my ${crisis.title}: "${verdict.headline}" — ${verdict.subcopy}`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'PICKLE. Verdict',
          text: shareText,
          url: shareUrl,
        });
        setShareStatus('SHARED!');
        setTimeout(() => setShareStatus(''), 2500);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setShareStatus('LINK & VERDICT COPIED!');
    } catch {
      setShareStatus('COPY UNAVAILABLE');
    }
    setTimeout(() => setShareStatus(''), 2500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col justify-between gap-8 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest bg-ink text-butter px-3 py-1.5 border-2 border-ink">
          {crisis.title} • {personality.name}
        </span>
        <span className="font-mono text-xs font-bold uppercase tracking-widest bg-tomato text-offwhite px-3 py-1.5 border-2 border-ink">
          {verdict.tag}
        </span>
      </div>

      <div className="border-[4px] border-ink bg-offwhite text-ink p-7 sm:p-12 shadow-brutal-lg relative">
        <div className="flex items-start justify-between gap-4 mb-6">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/70">
            OFFICIAL VERDICT — DO NOT ARGUE
          </span>
          <CrisisIllustration id={crisis.id} className="w-14 h-14 sm:w-20 sm:h-20 shrink-0" />
        </div>

        <h2 className="font-display-tight text-4xl sm:text-6xl md:text-7xl uppercase text-ink mb-6">
          {verdict.headline}
        </h2>

        <p className="font-sans text-lg sm:text-2xl font-bold leading-snug max-w-2xl border-l-4 border-tomato pl-4">
          {verdict.subcopy}
        </p>
      </div>

      {/* Functional Action Buttons */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onTryAnother}
          data-cursor="NEW"
          className="btn-tactile bg-ink text-butter hover:bg-electric hover:text-offwhite border-[3px] border-ink rounded-full px-6 sm:px-8 py-3.5 font-display text-sm sm:text-base tracking-tight shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          TRY ANOTHER DECISION
        </button>

        <button
          type="button"
          onClick={onRetry}
          data-cursor="RETRY"
          className="btn-tactile bg-butter text-ink hover:bg-tomato hover:text-offwhite border-[3px] border-ink rounded-full px-6 sm:px-8 py-3.5 font-display text-sm sm:text-base tracking-tight shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          RETRY
        </button>

        <button
          type="button"
          onClick={handleShare}
          data-cursor="SHARE"
          className="btn-tactile bg-offwhite text-ink hover:bg-pickle border-[3px] border-ink rounded-full px-6 sm:px-8 py-3.5 font-display text-sm sm:text-base tracking-tight shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-electric"
        >
          {shareStatus || 'SHARE VERDICT'}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="ml-auto font-mono text-xs font-bold uppercase tracking-widest underline underline-offset-4 hover:text-tomato focus:outline-none focus-visible:ring-2 focus-visible:ring-ink px-2 py-1"
        >
          BACK TO SITE
        </button>
      </div>
    </div>
  );
}
