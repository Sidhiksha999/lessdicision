export const CRISES = [
  {
    id: 'food',
    number: '01',
    title: 'FOOD CRISIS',
    question: 'What should I eat?',
    bg: '#F43B2F',
    text: '#171717',
    accent: '#F7E56B',
    tag: 'STOMACH VS BRAIN',
    questions: [
      {
        id: 'budget',
        prompt: "WHAT'S YOUR BUDGET?",
        options: [
          { label: 'BROKE BUT HUNGRY', value: 'low', note: 'Keep it under control' },
          { label: 'NORMAL HUMAN', value: 'mid', note: 'Reasonable treat' },
          { label: 'MAIN CHARACTER', value: 'high', note: 'Pretend money is fake' },
        ],
      },
      {
        id: 'hunger',
        prompt: 'HOW HUNGRY ARE YOU?',
        options: [
          { label: 'MILDLY BORED', value: 'light', note: 'Could just drink water' },
          { label: 'PROPERLY HUNGRY', value: 'medium', note: 'Need an actual meal' },
          { label: 'FERAL', value: 'feral', note: '20 minutes from biting a chair' },
        ],
      },
      {
        id: 'company',
        prompt: 'ARE YOU EATING ALONE?',
        options: [
          { label: 'SOLO MISSION', value: 'solo', note: 'Zero judgement zone' },
          { label: 'WITH SOMEONE', value: 'company', note: 'Must look semi-civilised' },
        ],
      },
      {
        id: 'vibe',
        prompt: 'COMFORT FOOD OR SOMETHING NEW?',
        options: [
          { label: 'OLD RELIABLE', value: 'comfort', note: 'Predictable joy' },
          { label: 'CHAOS / NEW', value: 'new', note: 'Roll the culinary dice' },
        ],
      },
      {
        id: 'outside',
        prompt: 'ARE YOU WILLING TO GO OUTSIDE?',
        options: [
          { label: 'NO. SHOES ARE OFF.', value: 'stay', note: 'Delivery or kitchen only' },
          { label: 'YES, I CAN WALK.', value: 'go', note: 'Fresh air might fix me' },
        ],
      },
    ],
  },
  {
    id: 'love',
    number: '02',
    title: 'LOVE CRISIS',
    question: 'Should I text them?',
    bg: '#2949F5',
    text: '#F5F1E8',
    accent: '#F7E56B',
    tag: 'DIGNITY ON THE LINE',
    questions: [
      {
        id: 'hour',
        prompt: 'WHAT TIME IS IT RIGHT NOW?',
        options: [
          { label: 'DAYLIGHT HOURS', value: 'day', note: 'Brain mostly operational' },
          { label: 'PAST 11 PM', value: 'late', note: 'Danger zone' },
        ],
      },
      {
        id: 'lastText',
        prompt: 'WHO SENT THE LAST MESSAGE?',
        options: [
          { label: 'THEY DID', value: 'them', note: 'Ball is in your court' },
          { label: 'I DID (LEFT ON READ)', value: 'me', note: 'Double-text territory' },
        ],
      },
      {
        id: 'draft',
        prompt: 'HOW LONG IS YOUR DRAFT?',
        options: [
          { label: 'ONE CASUAL LINE', value: 'short', note: 'Normal behaviour' },
          { label: 'FOUR PARAGRAPHS', value: 'essay', note: 'Put the Notes app down' },
        ],
      },
      {
        id: 'outcome',
        prompt: 'WHAT ARE YOU ACTUALLY HOPING FOR?',
        options: [
          { label: 'GENUINE PLANS', value: 'plans', note: 'Real-world momentum' },
          { label: 'DOPAMINE & DRAMA', value: 'chaos', note: 'Boredom disguised as romance' },
        ],
      },
    ],
  },
  {
    id: 'money',
    number: '03',
    title: 'MONEY CRISIS',
    question: 'Should I buy this?',
    bg: '#F7E56B',
    text: '#171717',
    accent: '#F43B2F',
    tag: 'CART CHECKOUT SPIRAL',
    questions: [
      {
        id: 'wait',
        prompt: 'HOW LONG HAVE YOU WANTED IT?',
        options: [
          { label: 'SAW IT 4 MINUTES AGO', value: 'impulse', note: 'Algorithm got you' },
          { label: 'OVER TWO WEEKS', value: 'planned', note: 'Still thinking about it' },
        ],
      },
      {
        id: 'rent',
        prompt: 'IS RENT / ESSENTIALS COVERED?',
        options: [
          { label: 'YES, COMFORTABLY', value: 'safe', note: 'No ramen math required' },
          { label: 'DON’T ASK ME THAT', value: 'tight', note: 'Suspiciously vague' },
        ],
      },
      {
        id: 'use',
        prompt: 'WILL YOU USE IT NEXT MONTH?',
        options: [
          { label: 'DAILY / WEEKLY', value: 'often', note: 'High utility' },
          { label: 'ONCE FOR VIBES', value: 'rare', note: 'Future closet museum piece' },
        ],
      },
    ],
  },
  {
    id: 'fashion',
    number: '04',
    title: 'FASHION CRISIS',
    question: 'What should I wear?',
    bg: '#A8BD48',
    text: '#171717',
    accent: '#171717',
    tag: 'FLOOR-DROBE EMERGENCY',
    questions: [
      {
        id: 'leavingIn',
        prompt: 'HOW SOON ARE YOU LEAVING?',
        options: [
          { label: 'IN 7 MINUTES', value: 'rush', note: 'No time for regrets' },
          { label: 'I HAVE AN HOUR', value: 'time', note: 'Full runway crisis available' },
        ],
      },
      {
        id: 'weather',
        prompt: 'WHAT IS THE WEATHER DOING?',
        options: [
          { label: 'SWEATY / HUMID', value: 'hot', note: 'Layers are a trap' },
          { label: 'CHILLY / BREEZY', value: 'cold', note: 'Jacket rescues any outfit' },
        ],
      },
      {
        id: 'energy',
        prompt: 'WHAT ENERGY DO YOU WANT TO PROJECT?',
        options: [
          { label: 'EFFORTLESSLY COOL', value: 'cool', note: 'I didn’t even try (I tried)' },
          { label: 'COMFORTABLY UNBOTHERED', value: 'comfy', note: 'Soft fabrics only' },
        ],
      },
    ],
  },
  {
    id: 'career',
    number: '05',
    title: 'CAREER CRISIS',
    question: 'Should I accept this opportunity?',
    bg: '#171717',
    text: '#F5F1E8',
    accent: '#F7E56B',
    tag: 'LINKEDIN FEVER DREAM',
    questions: [
      {
        id: 'gut',
        prompt: 'WHAT WAS YOUR VERY FIRST GUT REACTION?',
        options: [
          { label: 'EXCITED + TERRIFIED', value: 'good', note: 'Healthy stretch' },
          { label: 'DREAD + EXHAUSTION', value: 'bad', note: 'Your nervous system knows' },
        ],
      },
      {
        id: 'growth',
        prompt: 'DOES IT PAY OR TEACH YOU MORE?',
        options: [
          { label: 'BOTH / AT LEAST ONE', value: 'worth', note: 'Clear upside' },
          { label: 'MOSTLY “EXPOSURE”', value: 'trap', note: 'Suspiciously unpaid' },
        ],
      },
      {
        id: 'fear',
        prompt: 'ARE YOU HESITATING OUT OF FEAR OR WISDOM?',
        options: [
          { label: 'IMPOSTOR SYNDROME', value: 'fear', note: 'Scared of levelling up' },
          { label: 'RED FLAGS EVERYWHERE', value: 'wisdom', note: 'Trust the radar' },
        ],
      },
    ],
  },
  {
    id: 'social',
    number: '06',
    title: 'SOCIAL CRISIS',
    question: 'Should I cancel my plans?',
    bg: '#F5F1E8',
    text: '#171717',
    accent: '#2949F5',
    tag: 'COUCH VS HUMANITY',
    questions: [
      {
        id: 'battery',
        prompt: 'WHERE IS YOUR SOCIAL BATTERY?',
        options: [
          { label: 'AT 4% (BLINKING RED)', value: 'empty', note: 'Charging required' },
          { label: 'ACTUALLY FINE, JUST LAZY', value: 'lazy', note: 'Inertia is strong' },
        ],
      },
      {
        id: 'people',
        prompt: 'DO YOU ACTUALLY LIKE THESE PEOPLE?',
        options: [
          { label: 'YES, GENUINELY', value: 'like', note: 'You’ll be glad once you’re there' },
          { label: 'IT’S AN OBLIGATION', value: 'chore', note: 'Zero spark detected' },
        ],
      },
      {
        id: 'cancelledBefore',
        prompt: 'HAVE YOU CANCELLED ON THEM RECENTLY?',
        options: [
          { label: 'NO, CLEAN RECORD', value: 'clean', note: 'Bail credit available' },
          { label: 'TWICE THIS MONTH', value: 'guilty', note: 'Tread carefully' },
        ],
      },
    ],
  },
];

/**
 * Modular verdict resolver.
 * Replace this function with an API / AI call later without changing UI components.
 */
export function resolveDecisionVerdict({ crisisId, answers, personalityId }) {
  const personaPrefix = {
    therapist: 'Gently speaking:',
    'best-friend': 'Real talk:',
    menace: 'End of discussion:',
    accountant: 'Audit complete:',
    delusional: 'Plot twist:',
  }[personalityId] || 'Verdict:';

  if (crisisId === 'food') {
    if (answers.vibe === 'comfort' && answers.outside === 'stay') {
      return {
        headline: 'ORDER A MASALA DOSA.',
        subcopy:
          personalityId === 'accountant'
            ? 'Skip the extra add-ons and tip well. Still cheaper than three mediocre snacks.'
            : 'Stop opening Swiggy. You know this is what you wanted.',
        tag: `${personaPrefix} CRISPY & DECISIVE`,
      };
    }
    if (answers.outside === 'go') {
      return {
        headline: 'WALK TO THE NEAREST NOODLE SPOT.',
        subcopy:
          'Put on real pants, get 12 minutes of sunlight, and let hot broth fix half your personality.',
        tag: `${personaPrefix} TOUCH GRASS + CARBS`,
      };
    }
    if (answers.budget === 'low') {
      return {
        headline: 'MAKE GARLIC BUTTER TOAST + EGGS.',
        subcopy:
          'Zero delivery fees, 9 minutes total, and you will feel weirdly proud of yourself.',
        tag: `${personaPrefix} ZERO-FEE VICTORY`,
      };
    }
    return {
      headline: 'GET THAT SPICY BOWL RIGHT NOW.',
      subcopy:
        'You have been scrolling food photos for long enough to earn a culinary degree. Tap checkout.',
      tag: `${personaPrefix} NO MORE SCROLLING`,
    };
  }

  if (crisisId === 'love') {
    if (answers.hour === 'late' || answers.draft === 'essay' || answers.lastText === 'me') {
      return {
        headline: 'DO NOT SEND THAT TEXT.',
        subcopy:
          personalityId === 'delusional'
            ? 'Protect the mystery. Let them wonder what glamorous thing you are doing instead.'
            : 'Put the phone face-down, drink water, and re-read your draft at 10 AM tomorrow.',
        tag: `${personaPrefix} DIGNITY SAVED`,
      };
    }
    return {
      headline: 'SEND ONE SHORT, CLEAR TEXT.',
      subcopy:
        'No cryptic emojis, no 3-paragraph preamble. Ask directly and let them show you who they are.',
      tag: `${personaPrefix} BRAVE & BRIEF`,
    };
  }

  if (crisisId === 'money') {
    if (answers.wait === 'impulse' || answers.rent === 'tight' || answers.use === 'rare') {
      return {
        headline: 'CLOSE THE TAB.',
        subcopy:
          personalityId === 'accountant'
            ? 'Move that exact amount into savings instead. Future You just sent a thank-you note.'
            : 'If you still want it on Friday, come back. Right now it’s just boredom wearing a price tag.',
        tag: `${personaPrefix} WALLET PROTECTED`,
      };
    }
    return {
      headline: 'BUY IT GUILT-FREE.',
      subcopy:
        'You waited, the budget clears, and you will actually use it. Enjoy it without the 3-day remorse.',
      tag: `${personaPrefix} APPROVED PURCHASE`,
    };
  }

  if (crisisId === 'fashion') {
    if (answers.energy === 'cool' || answers.weather === 'cold') {
      return {
        headline: 'BLACK TEE, WIDE TROUSERS, LOUD SHOES.',
        subcopy:
          'Add one jacket or interesting bag. You look intentional in under 90 seconds.',
        tag: `${personaPrefix} EFFORTLESS UNIFORM`,
      };
    }
    return {
      headline: 'THE OVERSIZED SHIRT + SUNGLASSES.',
      subcopy:
        'Maximum comfort, zero waistband drama, and you still look like you work in a creative studio.',
      tag: `${personaPrefix} COMFORTABLE ICON`,
    };
  }

  if (crisisId === 'career') {
    if (answers.gut === 'bad' || answers.growth === 'trap' || answers.fear === 'wisdom') {
      return {
        headline: 'POLITELY DECLINE.',
        subcopy:
          'Your nervous system already filed the complaint. Say no cleanly and keep room for the real thing.',
        tag: `${personaPrefix} BOUNDARIES UPHELD`,
      };
    }
    return {
      headline: 'SAY YES AND NEGOTIATE THE TERMS.',
      subcopy:
        personalityId === 'delusional'
          ? 'You are obviously qualified—and even if you aren’t, you’ll figure it out by Tuesday.'
          : 'Impostor syndrome is just growth wearing a scary mask. Take the leap.',
        tag: `${personaPrefix} LEVEL UP`,
    };
  }

  // social
  if (answers.battery === 'empty' && answers.cancelledBefore === 'clean') {
    return {
      headline: 'CANCEL NOW, WITH HONESTY.',
      subcopy:
        'Send a warm message before it’s last-minute, suggest a specific reschedule date, and enjoy your couch.',
      tag: `${personaPrefix} GUILT-FREE REST`,
    };
  }
  return {
    headline: 'SHOW UP FOR 45 MINUTES.',
    subcopy:
      'Give yourself permission to leave early. 80% of the dread evaporates the second you walk through the door.',
    tag: `${personaPrefix} LOW-STAKES APPEARANCE`,
  };
}
