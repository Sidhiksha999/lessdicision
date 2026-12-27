import React from 'react';

export function ThoughtVortex({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 360"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="180" cy="180" r="172" fill="#F43B2F" stroke="#171717" strokeWidth="5" />
      <circle cx="180" cy="180" r="142" stroke="#171717" strokeWidth="4" strokeDasharray="18 10" />
      <circle cx="180" cy="180" r="112" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
      <circle cx="180" cy="180" r="82" fill="#F43B2F" stroke="#171717" strokeWidth="4" />
      <path
        d="M180 180 C180 155, 205 150, 210 175 C215 205, 165 218, 145 190 C125 160, 155 118, 195 122 C238 126, 255 182, 222 222"
        stroke="#171717"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="180" cy="180" r="18" fill="#171717" />
      <circle cx="174" cy="174" r="5" fill="#F5F1E8" />
    </svg>
  );
}

export function CurvedTextBadge({
  text = 'OVERTHINKING IN PROGRESS • PICKLE • ',
  size = 240,
  color = '#171717',
  className = '',
}) {
  const id = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <path
          id={id}
          d="M 120, 120 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0"
        />
      </defs>
      <text
        fill={color}
        fontSize="13.5"
        fontWeight="700"
        fontFamily="Space Mono, monospace"
        letterSpacing="3.2"
      >
        <textPath href={`#${id}`} startOffset="0%">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

export function FloatingObject({ type, className = '' }) {
  switch (type) {
    case 'pizza':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <path d="M16 20 L86 38 L34 88 Z" fill="#F43B2F" stroke="#171717" strokeWidth="4" strokeLinejoin="round" />
          <path d="M16 20 L86 38 L78 48 L22 33 Z" fill="#F7E56B" stroke="#171717" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="44" cy="48" r="7" fill="#171717" />
          <circle cx="58" cy="54" r="6" fill="#F5F1E8" stroke="#171717" strokeWidth="3" />
          <circle cx="40" cy="67" r="5" fill="#171717" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <path
            d="M50 84 C20 64, 12 46, 14 31 C16 17, 30 12, 42 20 C46 23, 48 27, 50 30 C52 27, 54 23, 58 20 C70 12, 84 17, 86 31 C88 46, 80 64, 50 84 Z"
            fill="#F43B2F"
            stroke="#171717"
            strokeWidth="4.5"
          />
          <path d="M44 36 L54 48 L45 60 L56 72" stroke="#F7E56B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'coin':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="36" fill="#A8BD48" stroke="#171717" strokeWidth="4.5" />
          <circle cx="50" cy="50" r="26" fill="#F7E56B" stroke="#171717" strokeWidth="3" strokeDasharray="6 4" />
          <text x="50" y="60" textAnchor="middle" fill="#171717" fontFamily="Archivo Black" fontSize="30">
            ?
          </text>
        </svg>
      );
    case 'shoe':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 64 L22 36 L44 36 L52 50 L84 54 C90 55, 90 66, 84 68 L16 68 Z"
            fill="#2949F5"
            stroke="#171717"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect x="14" y="68" width="74" height="10" fill="#F5F1E8" stroke="#171717" strokeWidth="4" />
          <line x1="48" y1="45" x2="58" y2="45" stroke="#F7E56B" strokeWidth="4" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <rect x="28" y="14" width="44" height="72" fill="#171717" stroke="#171717" strokeWidth="4" />
          <rect x="34" y="22" width="32" height="48" fill="#F5F1E8" />
          <circle cx="50" cy="78" r="4" fill="#F43B2F" />
          <rect x="39" y="31" width="22" height="8" fill="#F43B2F" />
          <rect x="39" y="45" width="16" height="6" fill="#2949F5" />
        </svg>
      );
    case 'question':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" fill="#F5F1E8" stroke="#171717" strokeWidth="4.5" />
          <text x="50" y="66" textAnchor="middle" fill="#171717" fontFamily="Archivo Black" fontSize="54">
            ?
          </text>
        </svg>
      );
  }
}

export function StepIllustration({ step }) {
  if (step === '01') {
    return (
      <svg viewBox="0 0 220 160" className="w-full h-36" fill="none" aria-hidden="true">
        <rect x="14" y="22" width="84" height="58" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
        <rect x="66" y="46" width="84" height="58" fill="#F43B2F" stroke="#171717" strokeWidth="4" />
        <rect x="118" y="72" width="84" height="58" fill="#2949F5" stroke="#171717" strokeWidth="4" />
        <text x="160" y="109" textAnchor="middle" fill="#F5F1E8" fontFamily="Archivo Black" fontSize="28">
          !
        </text>
      </svg>
    );
  }
  if (step === '02') {
    return (
      <svg viewBox="0 0 220 160" className="w-full h-36" fill="none" aria-hidden="true">
        <circle cx="62" cy="78" r="36" fill="#A8BD48" stroke="#171717" strokeWidth="4" />
        <circle cx="158" cy="78" r="36" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
        <path d="M98 78 L122 78" stroke="#171717" strokeWidth="5" />
        <path d="M114 68 L124 78 L114 88" stroke="#171717" strokeWidth="5" />
        <text x="62" y="88" textAnchor="middle" fill="#171717" fontFamily="Archivo Black" fontSize="28">
          A
        </text>
        <text x="158" y="88" textAnchor="middle" fill="#171717" fontFamily="Archivo Black" fontSize="28">
          B
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 160" className="w-full h-36" fill="none" aria-hidden="true">
      <polygon points="110,14 134,58 184,62 146,94 158,144 110,118 62,144 74,94 36,62 86,58" fill="#F43B2F" stroke="#171717" strokeWidth="4" />
      <circle cx="110" cy="84" r="22" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
      <path d="M100 84 L108 92 L122 76" stroke="#171717" strokeWidth="5" strokeLinecap="square" />
    </svg>
  );
}

export function CrisisIllustration({ id, className = 'w-28 h-28' }) {
  const map = {
    food: 'pizza',
    love: 'heart',
    money: 'coin',
    fashion: 'shoe',
    career: 'question',
    social: 'phone',
  };
  return <FloatingObject type={map[id] || 'question'} className={className} />;
}

export function PersonalityPortrait({ id, className = 'w-64 h-64' }) {
  if (id === 'therapist') {
    return (
      <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
        <rect x="24" y="24" width="192" height="192" fill="#2949F5" stroke="#171717" strokeWidth="5" />
        <circle cx="120" cy="116" r="64" fill="#F5F1E8" stroke="#171717" strokeWidth="5" />
        <rect x="76" y="96" width="36" height="24" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
        <rect x="128" y="96" width="36" height="24" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
        <line x1="112" y1="108" x2="128" y2="108" stroke="#171717" strokeWidth="4" />
        <circle cx="94" cy="108" r="5" fill="#171717" />
        <circle cx="146" cy="108" r="5" fill="#171717" />
        <path d="M98 144 Q120 156 142 144" stroke="#171717" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'best-friend') {
    return (
      <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
        <circle cx="120" cy="120" r="96" fill="#F43B2F" stroke="#171717" strokeWidth="5" />
        <circle cx="120" cy="124" r="64" fill="#F5F1E8" stroke="#171717" strokeWidth="5" />
        <path d="M84 104 L106 104" stroke="#171717" strokeWidth="6" strokeLinecap="round" />
        <circle cx="146" cy="104" r="7" fill="#171717" />
        <path d="M88 136 Q120 166 152 136 Z" fill="#F7E56B" stroke="#171717" strokeWidth="4" />
      </svg>
    );
  }
  if (id === 'menace') {
    return (
      <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
        <polygon points="120,16 148,54 196,44 184,92 224,120 184,148 196,196 148,186 120,224 92,186 44,196 56,148 16,120 56,92 44,44 92,54" fill="#F7E56B" stroke="#171717" strokeWidth="5" />
        <circle cx="98" cy="108" r="10" fill="#171717" />
        <circle cx="142" cy="108" r="10" fill="#171717" />
        <path d="M82 90 L110 98" stroke="#171717" strokeWidth="5" />
        <path d="M158 90 L130 98" stroke="#171717" strokeWidth="5" />
        <path d="M84 146 L102 136 L120 148 L138 136 L156 146" stroke="#171717" strokeWidth="5" />
      </svg>
    );
  }
  if (id === 'accountant') {
    return (
      <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
        <rect x="34" y="28" width="172" height="184" fill="#F7E56B" stroke="#171717" strokeWidth="5" />
        <rect x="52" y="46" width="136" height="44" fill="#171717" />
        <text x="176" y="76" textAnchor="end" fill="#A8BD48" fontFamily="Space Mono" fontSize="24" fontWeight="700">
          $0.00
        </text>
        <rect x="52" y="108" width="38" height="38" fill="#F5F1E8" stroke="#171717" strokeWidth="4" />
        <rect x="101" y="108" width="38" height="38" fill="#F5F1E8" stroke="#171717" strokeWidth="4" />
        <rect x="150" y="108" width="38" height="84" fill="#F43B2F" stroke="#171717" strokeWidth="4" />
        <rect x="52" y="156" width="87" height="36" fill="#2949F5" stroke="#171717" strokeWidth="4" />
      </svg>
    );
  }
  // delusional
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
      <circle cx="120" cy="120" r="96" fill="#F5F1E8" stroke="#171717" strokeWidth="5" />
      <polygon points="120,40 132,76 170,76 140,98 152,134 120,112 88,134 100,98 70,76 108,76" fill="#F43B2F" stroke="#171717" strokeWidth="4" />
      <rect x="64" y="144" width="112" height="32" fill="#171717" />
      <text x="120" y="166" textAnchor="middle" fill="#F7E56B" fontFamily="Archivo Black" fontSize="18">
        ICONIC
      </text>
    </svg>
  );
}
