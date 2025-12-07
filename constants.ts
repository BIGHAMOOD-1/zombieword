import { WordCard, PartOfSpeech, GameConfig, QuizQuestion, LevelConfig } from './types';

export const GAME_CONFIG: GameConfig = {
  playerMaxHp: 100,
  zombieMaxHp: 300, // Base value, overridden by Level Config
  zombieAttackRate: 3000, 
  zombieAttackDamage: 10,
  wordsPerLevel: 15, 
  phrasesPerLevel: 5, 
};

export const LEVEL_CONFIGS: LevelConfig[] = [
  { zombieMaxHp: 300, zombieAttackRate: 3000, zombieAttackDamage: 10 }, // Level 1
  { zombieMaxHp: 500, zombieAttackRate: 2500, zombieAttackDamage: 15 }, // Level 2
  { zombieMaxHp: 800, zombieAttackRate: 2000, zombieAttackDamage: 20 }, // Level 3
];

export const MAX_LEVELS = 3;
export const SKILL_COOLDOWN = 20; // Seconds

export const PHRASE_DATABASE: QuizQuestion[] = [
  { question: "look ___", answer: "at", chinese: "看着..." },
  { question: "give ___", answer: "up", chinese: "放弃" },
  { question: "turn ___", answer: "on", chinese: "打开(开关)" },
  { question: "depend ___", answer: "on", chinese: "取决于" },
  { question: "good ___", answer: "at", chinese: "擅长" },
  { question: "listen ___", answer: "to", chinese: "听..." },
  { question: "wait ___", answer: "for", chinese: "等待" },
  { question: "afraid ___", answer: "of", chinese: "害怕" },
  { question: "belong ___", answer: "to", chinese: "属于" },
  { question: "care ___", answer: "about", chinese: "关心" },
  { question: "famous ___", answer: "for", chinese: "因...而著名" },
  { question: "interested ___", answer: "in", chinese: "对...感兴趣" },
  { question: "look ___", answer: "for", chinese: "寻找" },
  { question: "proud ___", answer: "of", chinese: "为...自豪" },
  { question: "similar ___", answer: "to", chinese: "与...相似" },
  { question: "responsible ___", answer: "for", chinese: "对...负责" },
  { question: "succeed ___", answer: "in", chinese: "在...方面成功" },
  { question: "borrow ___", answer: "from", chinese: "向...借" },
  { question: "arrive ___", answer: "at", chinese: "到达(小地点)" },
  { question: "agree ___", answer: "with", chinese: "同意某人" },
];

const RAW_WORDS = [
  // Nouns (Attack) - Weapons & Tech
  { id: 101, english: "gun", chinese: "枪", part_of_speech: PartOfSpeech.NOUN, value: 20 },
  { id: 102, english: "knife", chinese: "刀", part_of_speech: PartOfSpeech.NOUN, value: 15 },
  { id: 103, english: "bomb", chinese: "炸弹", part_of_speech: PartOfSpeech.NOUN, value: 50 },
  { id: 104, english: "sword", chinese: "剑", part_of_speech: PartOfSpeech.NOUN, value: 25 },
  { id: 105, english: "arrow", chinese: "箭", part_of_speech: PartOfSpeech.NOUN, value: 10 },
  { id: 106, english: "tank", chinese: "坦克", part_of_speech: PartOfSpeech.NOUN, value: 60 },
  { id: 107, english: "punch", chinese: "拳击", part_of_speech: PartOfSpeech.NOUN, value: 5 },
  { id: 108, english: "laser", chinese: "激光", part_of_speech: PartOfSpeech.NOUN, value: 40 },
  { id: 109, english: "rocket", chinese: "火箭", part_of_speech: PartOfSpeech.NOUN, value: 55 },
  { id: 110, english: "trap", chinese: "陷阱", part_of_speech: PartOfSpeech.NOUN, value: 30 },
  { id: 111, english: "drone", chinese: "无人机", part_of_speech: PartOfSpeech.NOUN, value: 35 },
  { id: 112, english: "robot", chinese: "机器人", part_of_speech: PartOfSpeech.NOUN, value: 45 },
  
  // Nouns (Attack) - Nature/Elements
  { id: 113, english: "fire", chinese: "火", part_of_speech: PartOfSpeech.NOUN, value: 25 },
  { id: 114, english: "ice", chinese: "冰", part_of_speech: PartOfSpeech.NOUN, value: 20 },
  { id: 115, english: "storm", chinese: "风暴", part_of_speech: PartOfSpeech.NOUN, value: 40 },
  { id: 116, english: "rock", chinese: "岩石", part_of_speech: PartOfSpeech.NOUN, value: 15 },
  { id: 117, english: "wolf", chinese: "狼", part_of_speech: PartOfSpeech.NOUN, value: 20 },
  { id: 118, english: "tiger", chinese: "老虎", part_of_speech: PartOfSpeech.NOUN, value: 35 },
  { id: 119, english: "bear", chinese: "熊", part_of_speech: PartOfSpeech.NOUN, value: 40 },
  { id: 120, english: "snake", chinese: "蛇", part_of_speech: PartOfSpeech.NOUN, value: 15 },
  
  // Verbs (Heal)
  { id: 201, english: "run", chinese: "跑", part_of_speech: PartOfSpeech.VERB, value: 10 },
  { id: 202, english: "eat", chinese: "吃", part_of_speech: PartOfSpeech.VERB, value: 15 },
  { id: 203, english: "sleep", chinese: "睡觉", part_of_speech: PartOfSpeech.VERB, value: 20 },
  { id: 204, english: "rest", chinese: "休息", part_of_speech: PartOfSpeech.VERB, value: 10 },
  { id: 205, english: "drink", chinese: "喝水", part_of_speech: PartOfSpeech.VERB, value: 5 },
  { id: 206, english: "pray", chinese: "祈祷", part_of_speech: PartOfSpeech.VERB, value: 25 },
  { id: 207, english: "heal", chinese: "治疗", part_of_speech: PartOfSpeech.VERB, value: 30 },
  { id: 208, english: "walk", chinese: "走路", part_of_speech: PartOfSpeech.VERB, value: 5 },
  { id: 209, english: "jump", chinese: "跳跃", part_of_speech: PartOfSpeech.VERB, value: 10 },
  { id: 210, english: "hide", chinese: "躲藏", part_of_speech: PartOfSpeech.VERB, value: 15 },
  { id: 211, english: "swim", chinese: "游泳", part_of_speech: PartOfSpeech.VERB, value: 15 },
  { id: 212, english: "climb", chinese: "攀爬", part_of_speech: PartOfSpeech.VERB, value: 10 },
  { id: 213, english: "laugh", chinese: "大笑", part_of_speech: PartOfSpeech.VERB, value: 20 },
  { id: 214, english: "sing", chinese: "唱歌", part_of_speech: PartOfSpeech.VERB, value: 15 },
  { id: 215, english: "read", chinese: "阅读", part_of_speech: PartOfSpeech.VERB, value: 10 },

  // Adjectives (Buffs)
  { id: 301, english: "big", chinese: "大的", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 302, english: "fast", chinese: "快速", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 303, english: "hard", chinese: "坚硬", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 304, english: "wild", chinese: "狂野", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 305, english: "mad", chinese: "疯狂", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 306, english: "holy", chinese: "神圣", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 307, english: "dark", chinese: "黑暗", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 308, english: "cold", chinese: "寒冷", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 309, english: "hot", chinese: "炎热", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 310, english: "slow", chinese: "缓慢", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 311, english: "weak", chinese: "虚弱", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 312, english: "loud", chinese: "大声", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 313, english: "calm", chinese: "冷静", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 314, english: "brave", chinese: "勇敢", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
  { id: 315, english: "smart", chinese: "聪明", part_of_speech: PartOfSpeech.ADJECTIVE, value: 0 },
];

// Helper to initialize database with SRS defaults
export const WORD_DATABASE: WordCard[] = RAW_WORDS.map(w => ({
  ...w,
  weight: 1,
  errorCount: 0,
  showHint: false
}));

export const INITIAL_HAND_SIZE = 4;