import {
  GiftConfig,
  QuizQuestion,
  QuizResultBracket,
  WhoKnowsWhoQuestion,
  CoupleChallenge,
  ThisOrThatItem,
  AppreciationCard,
  BirthdayWishData,
} from '../types';

export const giftConfig: GiftConfig = {
  partnerName: 'Ayush',
  senderName: 'Aanchal',
  relationshipTitle: 'For Ayush 💗',
  heroHeading: 'Happy Birthday, Ayush! 🎂💗',
  heroSubtitle: 'A little corner of the internet made just for you — from Aanchal.',
  madeWithLoveBadge: 'Made with love by Aanchal ✨',
  daysTogetherEstimate: 365,
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Who is more likely to start an argument over something completely random?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'Both of us equally!' },
      { label: 'Depends who missed their snack' },
    ],
    playfulFact: 'Random debates are basically our secret love language!',
  },
  {
    id: 2,
    question: 'Who apologizes first after a silly disagreement?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'Whoever broke character first by laughing' },
      { label: 'We just order food and pretend nothing happened' },
    ],
    playfulFact: 'Laughter wins every single time!',
  },
  {
    id: 3,
    question: 'Who is more dramatic when they get sick or tired?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'Both are Oscar-worthy performers' },
      { label: 'Whoever gets less sleep' },
    ],
    playfulFact: 'Dramatic cuddles are 100% allowed!',
  },
  {
    id: 4,
    question: 'Who would survive longer in a zombie apocalypse?',
    options: [
      { label: 'Ayush (The master strategist)' },
      { label: 'Aanchal (The instinct survivor)' },
      { label: 'We would negotiate with the zombies' },
      { label: 'Neither, we’d argue over which route to take' },
    ],
    playfulFact: 'Teamwork makes the dream work... even against zombies!',
  },
  {
    id: 5,
    question: 'Who takes longer to reply when they’re busy?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'Both, but we send 20 double-texts later' },
      { label: 'Whoever is on reels/TikTok' },
    ],
    playfulFact: 'Double texts mean extra love!',
  },
  {
    id: 6,
    question: 'Who knows the other person better than they know themselves?',
    options: [
      { label: 'Ayush knows Aanchal best' },
      { label: 'Aanchal knows Ayush best' },
      { label: 'We can read each other’s minds by now' },
      { label: 'It’s a 50/50 tie' },
    ],
    playfulFact: 'Telepathic bond confirmed 🧠✨',
  },
  {
    id: 7,
    question: 'Who is more likely to plan a sweet random surprise?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'Both love giving cute surprises' },
      { label: 'The food delivery app' },
    ],
    playfulFact: 'Surprises make life ten times sweeter!',
  },
  {
    id: 8,
    question: 'Who laughs at the worst possible, most inappropriate moment?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'Both make eye contact and break down laughing' },
      { label: '100% Aanchal when Ayush tries to be serious' },
    ],
    playfulFact: 'Eye contact across a room is dangerous!',
  },
  {
    id: 9,
    question: 'Who is the bigger softie when no one else is looking?',
    options: [
      { label: 'Ayush (Secretly super cuddly)' },
      { label: 'Aanchal (Softest heart ever)' },
      { label: 'Both are absolute big softies' },
      { label: 'Only on birthdays!' },
    ],
    playfulFact: 'Softies make the best partners 🧸💗',
  },
  {
    id: 10,
    question: 'Who remembers random tiny details from months ago?',
    options: [
      { label: 'Ayush' },
      { label: 'Aanchal' },
      { label: 'We remember every cute memory!' },
      { label: 'Only if it involved good food' },
    ],
    playfulFact: 'Every detail with you is worth remembering!',
  },
];

export const quizBrackets: QuizResultBracket[] = [
  {
    minScore: 0,
    maxScore: 4,
    title: 'Playful Chaos Duo 🤪',
    badge: 'Certified Chaos 💥',
    message: 'You two are delightfully unpredictable, always keeping each other on your toes with endless laughter and sweet banter!',
    icon: '🤪',
  },
  {
    minScore: 5,
    maxScore: 8,
    title: 'Dynamic Power Couple 💫',
    badge: 'Matching Energy ✨',
    message: 'You know each other inside out, balance each other’s moods, and turn ordinary days into magical memories!',
    icon: '⚡',
  },
  {
    minScore: 9,
    maxScore: 10,
    title: 'Certified Soulmates 💗',
    badge: 'Certified Duo 💗',
    message: 'A perfect 10/10 match! Aanchal & Ayush are literally built for each other — absolute relationship goals!',
    icon: '👑',
  },
];

export const whoKnowsWhoQuestions: WhoKnowsWhoQuestion[] = [
  {
    id: 1,
    question: 'Who is the night owl that stays up overthinking or scrolling?',
    options: ['Ayush', 'Aanchal'],
    funComment: 'Late-night talks are always the most special ones anyway! 🌙',
  },
  {
    id: 2,
    question: 'Who gets hangry first when food is delayed?',
    options: ['Ayush', 'Aanchal'],
    funComment: 'Emergency snacks are always required on standby! 🍕',
  },
  {
    id: 3,
    question: 'Who is better at giving warm bear hugs when needed?',
    options: ['Ayush', 'Aanchal'],
    funComment: 'Hugs fix literally 99% of all problems! 🫂',
  },
  {
    id: 4,
    question: 'Who is more likely to lose their phone while holding it?',
    options: ['Ayush', 'Aanchal'],
    funComment: 'Classic move! Happens to the best of us 📱',
  },
  {
    id: 5,
    question: 'Who is the bigger cozy-blanket hog during movie nights?',
    options: ['Ayush', 'Aanchal'],
    funComment: 'Sharing is caring, but warm blankets are serious business! 🛌',
  },
];

export const coupleChallenges: CoupleChallenge[] = [
  {
    id: 1,
    title: 'Heartfelt Appreciation',
    prompt: 'Say one specific thing you genuinely appreciate about each other right now!',
    category: 'sweet',
  },
  {
    id: 2,
    title: 'Laughter Flashback',
    prompt: 'Share your single funniest shared memory from the past year.',
    category: 'fun',
  },
  {
    id: 3,
    title: 'Surprise Compliment',
    prompt: 'Send or give the other person a random, super specific compliment!',
    category: 'sweet',
  },
  {
    id: 4,
    title: 'Embarrassing Story Time',
    prompt: 'Tell one silly or embarrassing story you haven’t brought up in a while.',
    category: 'memory',
  },
  {
    id: 5,
    title: 'Favorite Memory Pick',
    prompt: 'Pick your ultimate favorite memory together and explain why it stands out.',
    category: 'memory',
  },
  {
    id: 6,
    title: 'Pose & Smile',
    prompt: 'Take or strike a cute 5-second victory pose together right now! 📸',
    category: 'action',
  },
  {
    id: 7,
    title: 'Future Wish',
    prompt: 'Name one place or fun activity you both want to experience together next.',
    category: 'action',
  },
];

export const thisOrThatItems: ThisOrThatItem[] = [
  {
    id: 1,
    optionA: 'Movie Night',
    optionB: 'Game Night',
    iconA: '🎬',
    iconB: '🎮',
    tag: 'Cozy Vibe',
  },
  {
    id: 2,
    optionA: 'Late Call',
    optionB: 'Sweet Text',
    iconA: '📞',
    iconB: '💬',
    tag: 'Communication',
  },
  {
    id: 3,
    optionA: 'Sweet Treat',
    optionB: 'Spicy Snack',
    iconA: '🍰',
    iconB: '🌶️',
    tag: 'Foodie Vibe',
  },
  {
    id: 4,
    optionA: 'Beach Sunset',
    optionB: 'Mountain Sunrise',
    iconA: '🌊',
    iconB: '⛰️',
    tag: 'Getaway',
  },
  {
    id: 5,
    optionA: 'Warm Coffee',
    optionB: 'Iced Boba',
    iconA: '☕',
    iconB: '🧋',
    tag: 'Daily Comfort',
  },
  {
    id: 6,
    optionA: 'Long Bear Hugs',
    optionB: 'Forehead Kisses',
    iconA: '🫂',
    iconB: '💋',
    tag: 'Affection',
  },
];

export const appreciationCards: AppreciationCard[] = [
  {
    id: 'personality',
    category: 'Your Personality',
    title: 'Your Wonderful Spirit',
    iconName: 'Sparkles',
    shortPreview: 'Click to open Aanchal’s message about your personality...',
    fullMessage: '[Write something Aanchal appreciates about Ayush’s personality here — e.g. how calm, grounded, determined, or inspiring you are every day.]',
    placeholderNotice: 'Editable placeholder: Replace this text in src/config/giftConfig.ts anytime!',
  },
  {
    id: 'kindness',
    category: 'Your Kindness',
    title: 'How Gentle & Caring You Are',
    iconName: 'HeartHandshake',
    shortPreview: 'Click to open Aanchal’s note on your caring nature...',
    fullMessage: '[Write something Aanchal appreciates about Ayush’s kindness here — e.g. how thoughtfully you treat others, listen attentively, and make people feel safe.]',
    placeholderNotice: 'Editable placeholder: Replace this text in src/config/giftConfig.ts anytime!',
  },
  {
    id: 'humor',
    category: 'Your Sense of Humor',
    title: 'The Way You Make Me Laugh',
    iconName: 'Laugh',
    shortPreview: 'Click to open Aanchal’s note on your jokes & smiles...',
    fullMessage: '[Write something Aanchal appreciates about Ayush’s humor here — e.g. your silly expressions, jokes, witty banters, and infectious smile.]',
    placeholderNotice: 'Editable placeholder: Replace this text in src/config/giftConfig.ts anytime!',
  },
  {
    id: 'smile',
    category: 'The Way You Make Me Smile',
    title: 'My Favorite View in the World',
    iconName: 'Smile',
    shortPreview: 'Click to open Aanchal’s message on your comforting presence...',
    fullMessage: '[Write something Aanchal appreciates about how Ayush brightens her day here — e.g. even on stressful days, one message or smile from you turns everything around.]',
    placeholderNotice: 'Editable placeholder: Replace this text in src/config/giftConfig.ts anytime!',
  },
  {
    id: 'little-things',
    category: 'Little Things You Do',
    title: 'The Small Details That Mean Everything',
    iconName: 'Gift',
    shortPreview: 'Click to open Aanchal’s note on the little things...',
    fullMessage: '[Write something Aanchal appreciates about the little everyday gestures Ayush does here — e.g. checking if she reached home safe, remembering small preferences, or being extra supportive.]',
    placeholderNotice: 'Editable placeholder: Replace this text in src/config/giftConfig.ts anytime!',
  },
  {
    id: 'memories',
    category: 'Memories I Love',
    title: 'Moments Stored in My Heart',
    iconName: 'Camera',
    shortPreview: 'Click to open Aanchal’s note about shared memories...',
    fullMessage: '[Write something Aanchal appreciates about their shared journey here — e.g. every drive, late night conversation, inside joke, and quiet moment together.]',
    placeholderNotice: 'Editable placeholder: Replace this text in src/config/giftConfig.ts anytime!',
  },
];

export const birthdayWishData: BirthdayWishData = {
  heading: 'One Last Thing… 💗',
  subheading: 'A special birthday message written with all my heart just for you.',
  personalMessage: `[Write Aanchal’s personal birthday message here — e.g. Dear Ayush, Happy Birthday! On this special day, I want to remind you how deeply valued, loved, and celebrated you are. Thank you for being my constant support, my favorite person to laugh with, and my safest space. I wish you endless happiness, success, good health, and a year filled with amazing adventures. May all your dreams come true!]`,
  wishesList: [
    '✨ Endless joy and smiles every single day',
    '🚀 Great success and achieving every goal you set',
    '💗 Unconditional love, warmth, and peace of mind',
    '🍕 Infinite delicious meals and cozy moments together',
  ],
  closing: 'Happy Birthday once again, my favorite human!',
  signature: 'Made with endless love, Aanchal 💖',
};
