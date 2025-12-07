export enum PartOfSpeech {
  NOUN = 'n', // Attack
  VERB = 'v', // Heal
  ADJECTIVE = 'adj', // Buff
}

export interface WordCard {
  id: number;
  english: string;
  chinese: string;
  part_of_speech: PartOfSpeech;
  value: number; // Damage, Heal amount, or unused for Adj
  
  // SRS / Learning Properties
  weight: number;      // Higher weight = more likely to be drawn
  errorCount: number;  // Track mistakes
  showHint?: boolean;  // Runtime flag to reveal text
}

export enum GameStatus {
  MENU = 'MENU',
  ARMORY = 'ARMORY', // New: Briefing / Learning Phase
  PLAYING = 'PLAYING',
  VICTORY = 'VICTORY',
  DEFEAT = 'DEFEAT',
  LIBRARY = 'LIBRARY',
  QUIZ = 'QUIZ', // Paused for Skill
}

export interface QuizQuestion {
  question: string; // e.g. "look ___"
  answer: string;   // e.g. "at"
  chinese: string;  // e.g. "看着..."
}

export type ArmoryItem = 
  | { type: 'word'; data: WordCard }
  | { type: 'phrase'; data: QuizQuestion };

export interface GameStats {
  level: number;
  totalDamage: number;
  totalHeal: number;
  wordCounts: Record<string, number>; // "apple": 5
}

export interface FloatingText {
  id: number;
  text: string;
  x: number;
  y: number;
  color: string;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  color: string;
}

export interface GhostCard {
  id: number;
  text: string;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  color: string;
}

export interface GameConfig {
  playerMaxHp: number;
  zombieMaxHp: number;
  zombieAttackRate: number; // ms
  zombieAttackDamage: number;
  wordsPerLevel: number;
  phrasesPerLevel: number;
}

export interface LevelConfig {
  zombieMaxHp: number;
  zombieAttackRate: number;
  zombieAttackDamage: number;
}