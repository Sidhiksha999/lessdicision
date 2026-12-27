export const PERSONALITIES = [
  {
    id: 'therapist',
    name: 'THE THERAPIST',
    shortName: 'THERAPIST',
    code: 'P-01',
    tagline: 'Calm, thoughtful and logical.',
    description:
      'Gently unpacks why you have been staring at a menu for 40 minutes, validates your spiral, and hands you a grounded next step.',
    bg: '#F5F1E8',
    accent: '#2949F5',
    text: '#171717',
    badgeBg: '#2949F5',
    badgeText: '#F5F1E8',
    quote: '“Let’s separate the actual choice from the existential dread.”',
  },
  {
    id: 'best-friend',
    name: 'THE BEST FRIEND',
    shortName: 'BEST FRIEND',
    code: 'P-02',
    tagline: 'Honest, supportive and realistic.',
    description:
      'Tells you what you already know you want, stops you from making a 2 AM mistake, and hype-checks your outfit without lying.',
    bg: '#F7E56B',
    accent: '#F43B2F',
    text: '#171717',
    badgeBg: '#171717',
    badgeText: '#F7E56B',
    quote: '“Babes, put the phone down. You already know the answer.”',
  },
  {
    id: 'menace',
    name: 'THE MENACE',
    shortName: 'MENACE',
    code: 'P-03',
    tagline: 'Sarcastic, chaotic and entertaining.',
    description:
      'Zero patience for your pros-and-cons spreadsheet. Bullies you affectionately into picking the most entertaining option immediately.',
    bg: '#F43B2F',
    accent: '#F7E56B',
    text: '#171717',
    badgeBg: '#171717',
    badgeText: '#F43B2F',
    quote: '“Flip a coin? No. Do the funny thing and deal with it tomorrow.”',
  },
  {
    id: 'accountant',
    name: 'THE ACCOUNTANT',
    shortName: 'ACCOUNTANT',
    code: 'P-04',
    tagline: 'Financially responsible and practical.',
    description:
      'Audits your impulse cart, calculates cost-per-wear, and reminds you that delivery fees are a silent tax on indecisiveness.',
    bg: '#2949F5',
    accent: '#F7E56B',
    text: '#F5F1E8',
    badgeBg: '#F7E56B',
    badgeText: '#171717',
    quote: '“Have you considered the compounded opportunity cost of that?”',
  },
  {
    id: 'delusional',
    name: 'THE DELUSIONAL ONE',
    shortName: 'DELUSIONAL',
    code: 'P-05',
    tagline: 'Overconfident and ridiculous.',
    description:
      'Treats every Tuesday lunch or minor text as the climax of an Oscar-winning film where you are obviously the main character.',
    bg: '#A8BD48',
    accent: '#171717',
    text: '#171717',
    badgeBg: '#171717',
    badgeText: '#A8BD48',
    quote: '“Say yes. Worst case, it becomes an iconic chapter in your memoir.”',
  },
];

export const PERSONALITY_STORAGE_KEY = 'pickle_selected_personality_v1';

export function loadSavedPersonalityId() {
  try {
    const saved = window.localStorage.getItem(PERSONALITY_STORAGE_KEY);
    if (saved && PERSONALITIES.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'menace';
}

export function savePersonalityId(id) {
  try {
    window.localStorage.setItem(PERSONALITY_STORAGE_KEY, id);
  } catch {
    // Ignore storage access errors
  }
}
