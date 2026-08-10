export interface GiftConfig {
  partnerName: string;
  senderName: string;
  relationshipTitle: string;
  heroHeading: string;
  heroSubtitle: string;
  madeWithLoveBadge: string;
  daysTogetherEstimate?: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    description?: string;
  }[];
  playfulFact: string;
}

export interface QuizResultBracket {
  minScore: number;
  maxScore: number;
  title: string;
  badge: string;
  message: string;
  icon: string;
}

export interface WhoKnowsWhoQuestion {
  id: number;
  question: string;
  options: [string, string]; // e.g. ["Ayush", "Aanchal"]
  funComment: string;
}

export interface CoupleChallenge {
  id: number;
  title: string;
  prompt: string;
  category: 'sweet' | 'fun' | 'memory' | 'action';
}

export interface ThisOrThatItem {
  id: number;
  optionA: string;
  optionB: string;
  iconA: string;
  iconB: string;
  tag: string;
}

export interface AppreciationCard {
  id: string;
  category: string;
  title: string;
  iconName: string;
  shortPreview: string;
  fullMessage: string;
  placeholderNotice?: string;
}

export interface BirthdayWishData {
  heading: string;
  subheading: string;
  personalMessage: string;
  wishesList: string[];
  closing: string;
  signature: string;
}
