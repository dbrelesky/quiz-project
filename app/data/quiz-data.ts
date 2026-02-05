export type PersonalityType = 'earlyBird' | 'adventurer' | 'intellectual';

export interface Answer {
  text: string;
  personality: PersonalityType;
}

export interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

export interface Personality {
  name: string;
  description: string;
  coffeeMatch: string;
  coffeeDescription: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "How do you typically start your morning?",
    answers: [
      { text: "Up at dawn, ready to seize the day", personality: 'earlyBird' },
      { text: "Checking what new experiences await", personality: 'adventurer' },
      { text: "Catching up on news or reading", personality: 'intellectual' },
    ],
  },
  {
    id: 2,
    question: "Your ideal weekend activity?",
    answers: [
      { text: "Morning run or yoga at sunrise", personality: 'earlyBird' },
      { text: "Exploring a new neighborhood or trail", personality: 'adventurer' },
      { text: "Visiting a museum or bookstore", personality: 'intellectual' },
    ],
  },
  {
    id: 3,
    question: "How do you approach trying new foods?",
    answers: [
      { text: "I stick to what I know works", personality: 'earlyBird' },
      { text: "Always excited to try something new", personality: 'adventurer' },
      { text: "I research reviews and ingredients first", personality: 'intellectual' },
    ],
  },
  {
    id: 4,
    question: "What's your ideal work environment?",
    answers: [
      { text: "Quiet and structured with a clear schedule", personality: 'earlyBird' },
      { text: "Dynamic and ever-changing", personality: 'adventurer' },
      { text: "Surrounded by books and deep focus time", personality: 'intellectual' },
    ],
  },
  {
    id: 5,
    question: "How would friends describe your personality?",
    answers: [
      { text: "Reliable and disciplined", personality: 'earlyBird' },
      { text: "Spontaneous and fun-loving", personality: 'adventurer' },
      { text: "Thoughtful and curious", personality: 'intellectual' },
    ],
  },
];

export const personalities: Record<PersonalityType, Personality> = {
  earlyBird: {
    name: "The Early Bird",
    description: "You thrive on routine and early mornings. Your disciplined nature means you value consistency and getting things done before the day gets busy.",
    coffeeMatch: "Classic Drip Coffee",
    coffeeDescription: "Simple, reliable, and perfectly brewed. A no-fuss coffee that matches your efficient, get-it-done attitude.",
  },
  adventurer: {
    name: "The Adventurer",
    description: "You're always seeking new experiences and aren't afraid to step outside your comfort zone. Life is an adventure to be explored!",
    coffeeMatch: "Single-Origin Pour Over",
    coffeeDescription: "Each cup tells a story from a different corner of the world. Complex flavors that match your love for discovery.",
  },
  intellectual: {
    name: "The Intellectual",
    description: "You love diving deep into ideas and learning new things. A good book and thoughtful conversation are your happy place.",
    coffeeMatch: "Espresso",
    coffeeDescription: "Bold, concentrated, and meant to be savored slowly. Perfect for those contemplative moments of reflection.",
  },
};
