'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameUI } from '@/components/GameUI';
import { 
  GameStatus, 
  WordCard, 
  PartOfSpeech, 
  FloatingText,
  Particle,
  GhostCard,
  QuizQuestion,
  ArmoryItem,
  GameStats
} from '@/types';
import { GAME_CONFIG, WORD_DATABASE, INITIAL_HAND_SIZE, PHRASE_DATABASE, SKILL_COOLDOWN, LEVEL_CONFIGS, MAX_LEVELS } from '@/constants';
import { playSound } from './utils/audio';

const SAVE_KEY = 'zombie_protocol_save_v4';

export default function App() {
  // --- Game State ---
  const [status, setStatus] = useState<GameStatus>(GameStatus.MENU);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [playerHp, setPlayerHp] = useState(GAME_CONFIG.playerMaxHp);
  const [zombieHp, setZombieHp] = useState(GAME_CONFIG.zombieMaxHp);
  const [combo, setCombo] = useState(0);
  const [isBuffActive, setIsBuffActive] = useState(false);
  
  // --- Statistics ---
  const [gameStats, setGameStats] = useState<GameStats>({
    level: 1,
    totalDamage: 0,
    totalHeal: 0,
    wordCounts: {}
  });

  // --- Skill State ---
  const [skillCooldown, setSkillCooldown] = useState(0); // in seconds
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);

  // --- Card/Deck State ---
  const [masterWordList, setMasterWordList] = useState<WordCard[]>(WORD_DATABASE); // Persists across levels
  const [levelPool, setLevelPool] = useState<WordCard[]>([]); // The definition of cards in this level
  
  // CYCLE LOGIC: Draw Pile and Discard Pile
  const [drawPile, setDrawPile] = useState<WordCard[]>([]);
  const [discardPile, setDiscardPile] = useState<WordCard[]>([]);
  
  const [armoryQueue, setArmoryQueue] = useState<ArmoryItem[]>([]); 
  const [hand, setHand] = useState<WordCard[]>([]);
  
  // --- Interaction State ---
  const [input, setInput] = useState('');
  const [matchedCardId, setMatchedCardId] = useState<number | null>(null);
  
  // --- Visual/FX State ---
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [ghostCards, setGhostCards] = useState<GhostCard[]>([]);
  const [isPlayerDamaged, setIsPlayerDamaged] = useState(false);
  const [isShake, setIsShake] = useState(false);
  const [hasSave, setHasSave] = useState(false);

  // --- Hint System Refs ---
  const lastInputTime = useRef<number>(Date.now());
  const consecutiveErrors = useRef<number>(0);
  
  // --- Helpers ---
  
  const shuffle = <T,>(array: T[]): T[] => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };

  /**
   * CYCLE LOGIC HELPER:
   * Takes current piles, returns a card and updated piles.
   * If Draw pile is empty, it shuffles Discard pile into Draw pile.
   */
  const drawSingleCard = (currentDraw: WordCard[], currentDiscard: WordCard[]): { card: WordCard | null, newDraw: WordCard[], newDiscard: WordCard[] } => {
    let newDraw = [...currentDraw];
    let newDiscard = [...currentDiscard];

    // Reshuffle if empty
    if (newDraw.length === 0) {
        if (newDiscard.length === 0) {
            // This happens only if total level pool < hand size (should not happen with 15 cards)
            return { card: null, newDraw: [], newDiscard: [] };
        }
        newDraw = shuffle(newDiscard);
        newDiscard = [];
        // Add a visual toast here if desired: "DECK SHUFFLED"
    }

    const card = newDraw.pop() || null;
    return { card, newDraw, newDiscard };
  };

  const addFloatingText = (text: string, x: number, y: number, color: string) => {
    const id = Date.now() + Math.random();
    setFloatingTexts(prev => [...prev, { id, text, x, y, color }]);
    setTimeout(() => {
      setFloatingTexts(prev => prev.filter(ft => ft.id !== id));
    }, 1000);
  };

  const triggerShake = () => {
    setIsShake(true);
    setTimeout(() => setIsShake(false), 500);
  };

  const spawnProjectile = () => {
    const id = Date.now() + Math.random();
    setParticles(prev => [...prev, { 
      id, 
      x: 50, y: 80, 
      targetX: 50 + (Math.random() * 10 - 5), 
      targetY: 30 + (Math.random() * 10 - 5),
      color: isBuffActive ? '#fbbf24' : '#60a5fa' 
    }]);

    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== id));
    }, 500);
  };

  const spawnGhostCard = (card: WordCard) => {
    const id = Date.now() + Math.random();
    const cardElement = document.getElementById(`card-${card.id}`);
    let startX = 0; 
    let startY = 0;

    if (cardElement) {
        const rect = cardElement.getBoundingClientRect();
        startX = rect.left;
        startY = rect.top;
    }

    const targetX = card.part_of_speech === PartOfSpeech.VERB ? window.innerWidth * 0.15 : window.innerWidth * 0.5;
    const targetY = window.innerHeight * 0.2;
    
    let color = '#ef4444'; // red
    if (card.part_of_speech === PartOfSpeech.VERB) color = '#10b981'; // green
    if (card.part_of_speech === PartOfSpeech.ADJECTIVE) color = '#fbbf24'; // amber

    setGhostCards(prev => [...prev, {
        id,
        text: card.english,
        startX,
        startY,
        targetX,
        targetY,
        color
    }]);

    setTimeout(() => {
        setGhostCards(prev => prev.filter(g => g.id !== id));
    }, 500);
  };

  // --- Persistence Logic ---

  useEffect(() => {
    if (status === GameStatus.MENU) {
      const saveStr = localStorage.getItem(SAVE_KEY);
      setHasSave(!!saveStr);
    }
  }, [status]);

  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      const stateToSave = {
        currentLevel,
        masterWordList,
        playerHp,
        zombieHp,
        levelPool,
        drawPile,     // Save deck state
        discardPile,  // Save discard state
        hand,
        combo,
        isBuffActive,
        skillCooldown,
        gameStats,
        timestamp: Date.now()
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(stateToSave));
    } else if (status === GameStatus.VICTORY || status === GameStatus.DEFEAT) {
      if (status === GameStatus.DEFEAT || (status === GameStatus.VICTORY && currentLevel >= MAX_LEVELS)) {
          localStorage.removeItem(SAVE_KEY);
          setHasSave(false);
      }
    }
  }, [playerHp, zombieHp, levelPool, drawPile, discardPile, hand, status, combo, isBuffActive, skillCooldown, gameStats, currentLevel, masterWordList]);

  // --- Game Initialization Logic ---

  const generateLevelPool = useCallback((masterList: WordCard[], count: number) => {
      // 1. Identify "Problem Words" (High Weight)
      const problemWords = masterList.filter(w => w.weight > 1).sort((a,b) => b.weight - a.weight);

      // 2. Identify Standard Words
      const standardWords = masterList.filter(w => w.weight <= 1);
      const shuffledStandard = shuffle(standardWords);

      // 3. Fill Pool
      const reviewCount = Math.min(5, problemWords.length);
      const newCount = count - reviewCount;

      const selectedProblems = problemWords.slice(0, reviewCount);
      const selectedNew = shuffledStandard.slice(0, newCount);
      
      return [...selectedProblems, ...selectedNew].map(c => ({...c, showHint: false}));
  }, []);

  const initializeLevel = useCallback((level: number, incomingMasterList: WordCard[], preserveHp: boolean) => {
    
    // Config for this level
    const levelConfig = LEVEL_CONFIGS[level - 1] || LEVEL_CONFIGS[0];
    
    // Select Words
    const pool = generateLevelPool(incomingMasterList, GAME_CONFIG.wordsPerLevel);
    
    // Select Phrases
    const shuffledPhrases = shuffle(PHRASE_DATABASE);
    const phrases = shuffledPhrases.slice(0, GAME_CONFIG.phrasesPerLevel);

    const queue: ArmoryItem[] = [
        ...pool.map(w => ({ type: 'word', data: w } as ArmoryItem)),
        ...phrases.map(p => ({ type: 'phrase', data: p } as ArmoryItem))
    ];
    
    setLevelPool(pool);
    // Cycle Logic: Initialize Draw Pile with all words shuffled. Discard is empty.
    setDrawPile(shuffle(pool));
    setDiscardPile([]);

    setArmoryQueue(shuffle(queue));
    
    setPlayerHp(GAME_CONFIG.playerMaxHp);
    setZombieHp(levelConfig.zombieMaxHp);
    
    setCombo(0);
    setIsBuffActive(false);
    setSkillCooldown(0);
    setActiveQuiz(null);
    setInput('');
    setFloatingTexts([]);
    setParticles([]);
    setGhostCards([]);
    setMatchedCardId(null);
    setHand([]);
    
    // Reset level stats
    setGameStats({
        level: level,
        totalDamage: 0,
        totalHeal: 0,
        wordCounts: {}
    });

    setStatus(GameStatus.ARMORY);
  }, [generateLevelPool]);

  const startNewGame = () => {
    setCurrentLevel(1);
    setMasterWordList(WORD_DATABASE); // Reset progress
    initializeLevel(1, WORD_DATABASE, false);
  };

  const continueGame = useCallback(() => {
    try {
      const saveStr = localStorage.getItem(SAVE_KEY);
      if (saveStr) {
        const data = JSON.parse(saveStr);
        setCurrentLevel(data.currentLevel || 1);
        setMasterWordList(data.masterWordList || WORD_DATABASE);
        setPlayerHp(data.playerHp);
        setZombieHp(data.zombieHp);
        
        setLevelPool(data.levelPool);
        setDrawPile(data.drawPile || []);
        setDiscardPile(data.discardPile || []);
        
        setHand(data.hand);
        setCombo(data.combo || 0);
        setIsBuffActive(data.isBuffActive || false);
        setSkillCooldown(data.skillCooldown || 0);
        setGameStats(data.gameStats || { level: 1, totalDamage: 0, totalHeal: 0, wordCounts: {} });
        
        setStatus(GameStatus.PLAYING);
        setInput('');
        setFloatingTexts([]);
        lastInputTime.current = Date.now();
      } else {
        startNewGame();
      }
    } catch (e) {
      console.error("Failed to load save", e);
      startNewGame();
    }
  }, [initializeLevel]);

  // Merge the levelPool state back into masterWordList to save learning progress
  const syncPoolToMaster = () => {
      const poolMap = new Map(levelPool.map(c => [c.id, c]));
      const newMaster = masterWordList.map(c => poolMap.get(c.id) || c);
      setMasterWordList(newMaster);
      return newMaster;
  };

  const handleNextLevel = () => {
      const updatedMaster = syncPoolToMaster();
      const nextLvl = currentLevel + 1;
      setCurrentLevel(nextLvl);
      initializeLevel(nextLvl, updatedMaster, false);
  };

  const handleRestartLevel = () => {
      const updatedMaster = syncPoolToMaster();
      initializeLevel(currentLevel, updatedMaster, false);
  };

  const backToMenu = () => setStatus(GameStatus.MENU);
  const openLibrary = () => setStatus(GameStatus.LIBRARY);

  // --- Combat Logic Helpers ---
  const getCurrentLevelConfig = () => LEVEL_CONFIGS[currentLevel - 1] || LEVEL_CONFIGS[0];

  const beginCombat = useCallback(() => {
     // Cycle Logic: Fill hand from draw pile
     let currentDraw = [...drawPile];
     let currentDiscard = [...discardPile];
     const newHand: WordCard[] = [];

     for (let i=0; i < INITIAL_HAND_SIZE; i++) {
        const res = drawSingleCard(currentDraw, currentDiscard);
        if (res.card) {
            newHand.push(res.card);
            currentDraw = res.newDraw;
            currentDiscard = res.newDiscard;
        }
     }

     setHand(newHand);
     setDrawPile(currentDraw);
     setDiscardPile(currentDiscard);

     lastInputTime.current = Date.now();
     setStatus(GameStatus.PLAYING);
  }, [drawPile, discardPile, levelPool]);

  const onArmoryItemComplete = () => {
    setArmoryQueue(prev => {
        const next = prev.slice(1);
        if (next.length === 0) {
            setTimeout(beginCombat, 500);
            return [];
        }
        return next;
    });
  };

  // --- Skill / Quiz Logic ---
  const triggerSkill = () => {
    if (skillCooldown > 0) {
      addFloatingText("COOLDOWN!", 80, 80, '#9ca3af');
      playSound('error');
      return;
    }
    const question = PHRASE_DATABASE[Math.floor(Math.random() * PHRASE_DATABASE.length)];
    setActiveQuiz(question);
    setStatus(GameStatus.QUIZ);
    playSound('buff');
  };

  const handleQuizSolved = () => {
    playSound('heal');
    addFloatingText("RELOADED!", 50, 50, '#3b82f6');
    if (activeQuiz) {
        setGameStats(prev => ({
            ...prev,
            wordCounts: {
                ...prev.wordCounts,
                [activeQuiz.answer]: (prev.wordCounts[activeQuiz.answer] || 0) + 1
            }
        }));
    }

    // Skill Effect: Dump hand to discard (if valid) and Draw 4 new ones
    // Actually, usually "Reload" keeps the deck integrity but cycles hand.
    
    // 1. Move current hand to discard
    let currentDraw = [...drawPile];
    let currentDiscard = [...discardPile, ...hand]; // Hand goes to discard
    
    // 2. Draw 4 new
    const newHand: WordCard[] = [];
    for (let i=0; i < INITIAL_HAND_SIZE; i++) {
        const res = drawSingleCard(currentDraw, currentDiscard);
        if (res.card) {
            newHand.push(res.card);
            currentDraw = res.newDraw;
            currentDiscard = res.newDiscard;
        }
    }

    setHand(newHand);
    setDrawPile(currentDraw);
    setDiscardPile(currentDiscard);
    
    setSkillCooldown(SKILL_COOLDOWN);
    setActiveQuiz(null);
    setInput('');
    setStatus(GameStatus.PLAYING);
    lastInputTime.current = Date.now();
  };

  // --- Hint System Monitor ---
  useEffect(() => {
    if (status !== GameStatus.PLAYING) return;
    const interval = setInterval(() => {
        const now = Date.now();
        const idleTime = now - lastInputTime.current;
        if (idleTime > 15000) {
            setHand(prev => {
                if (prev.some(c => !c.showHint)) {
                    return prev.map(c => ({ ...c, showHint: true }));
                }
                return prev;
            });
        }
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);


  // --- Combat Loop ---
  useEffect(() => {
    if (status !== GameStatus.PLAYING) return;
    const config = getCurrentLevelConfig();

    const cdInterval = setInterval(() => {
        setSkillCooldown(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    const attackInterval = setInterval(() => {
      setPlayerHp(prev => {
        const damage = config.zombieAttackDamage;
        const newHp = prev - damage;
        addFloatingText(`-${damage}`, 20, 30, '#ef4444'); 
        setIsPlayerDamaged(true);
        playSound('error'); 
        setTimeout(() => setIsPlayerDamaged(false), 300);

        if (newHp <= 0) {
          setStatus(GameStatus.DEFEAT);
          return 0;
        }
        return newHp;
      });
    }, config.zombieAttackRate);

    return () => {
        clearInterval(cdInterval);
        clearInterval(attackInterval);
    };
  }, [status, currentLevel]);

  // --- Input Handling ---
  const handleInputChange = (value: string) => {
    if (status !== GameStatus.PLAYING) return;
    
    lastInputTime.current = Date.now(); 
    const cleanValue = value.toLowerCase().trim();
    const prevInput = input;
    setInput(value); 

    if (cleanValue.length > 0) {
        setHand(prev => prev.map(c => ({ ...c, showHint: false })));
    }

    if (cleanValue === 'help') {
        setInput('');
        triggerSkill();
        return;
    }

    const match = hand.find(card => card.english.toLowerCase() === cleanValue);
    if (match) {
      handleMatch(match);
      return;
    }

    if (cleanValue.length > 0) {
      const isHelpPrefix = "help".startsWith(cleanValue);
      const isValidPrefix = hand.some(card => card.english.toLowerCase().startsWith(cleanValue)) || isHelpPrefix;

      if (isValidPrefix) {
        if (cleanValue.length > prevInput.length) {
          playSound('click');
          spawnProjectile();
          consecutiveErrors.current = 0;
        }
      } else {
        if (cleanValue.length > prevInput.length) {
            playSound('error');
            triggerShake();
            setCombo(0); 
            addFloatingText("MISS", 50, 75, '#ef4444');
            consecutiveErrors.current += 1;

            if (consecutiveErrors.current >= 3) {
                 setHand(prev => prev.map(c => ({...c, showHint: true})));
                 setLevelPool(prev => prev.map(c => {
                     if (hand.some(h => h.id === c.id)) return { ...c, weight: c.weight + 2 };
                     return c;
                 }));
            }
        }
      }
    }
  };

  const handleMatch = (card: WordCard) => {
    setInput('');
    setMatchedCardId(card.id);
    spawnGhostCard(card);
    consecutiveErrors.current = 0;

    setGameStats(prev => ({
        ...prev,
        wordCounts: {
            ...prev.wordCounts,
            [card.english]: (prev.wordCounts[card.english] || 0) + 1
        }
    }));

    // SRS: Success -> Reduce weight logic (remains for Level Generation)
    setLevelPool(prev => prev.map(c => {
        if (c.id === card.id) {
            return { ...c, weight: Math.max(1, c.weight - 1) };
        }
        return c;
    }));

    let multiplier = 1 + (0.1 * combo); 
    let finalValue = card.value * multiplier;
    
    if (card.part_of_speech === PartOfSpeech.ADJECTIVE) {
      setIsBuffActive(true);
      setCombo(prev => prev + 1);
      playSound('buff');
      addFloatingText("BUFF ACTIVE!", 50, 50, '#fbbf24');
    } 
    else {
      if (isBuffActive) {
        finalValue *= 2;
        setIsBuffActive(false); 
        addFloatingText("CRIT!", 50, 45, '#fbbf24');
      }

      setCombo(prev => prev + 1);

      if (card.part_of_speech === PartOfSpeech.NOUN) {
        setZombieHp(prev => {
          const newHp = prev - finalValue;
          addFloatingText(`-${Math.round(finalValue)}`, 70, 30, '#ef4444');
          playSound('shoot');
          triggerShake();
          
          setGameStats(stats => ({ ...stats, totalDamage: stats.totalDamage + finalValue }));

          if (newHp <= 0) {
            setStatus(GameStatus.VICTORY);
            return 0;
          }
          return newHp;
        });
      } else if (card.part_of_speech === PartOfSpeech.VERB) {
        setPlayerHp(prev => {
          const newHp = Math.min(prev + finalValue, GAME_CONFIG.playerMaxHp);
          const healAmount = newHp - prev;
          addFloatingText(`+${Math.round(finalValue)}`, 20, 25, '#10b981');
          playSound('heal');
          
          setGameStats(stats => ({ ...stats, totalHeal: stats.totalHeal + healAmount }));

          return newHp;
        });
      }
    }

    setTimeout(() => {
      setMatchedCardId(null);
      drawNewCard(card.id);
    }, 150);
  };

  const drawNewCard = (discardId: number) => {
    // 1. Identify the used card
    const usedCard = hand.find(c => c.id === discardId);
    
    let currentDraw = [...drawPile];
    let currentDiscard = [...discardPile];
    
    if (usedCard) {
        currentDiscard.push(usedCard);
    }

    // 2. Draw one new card
    const res = drawSingleCard(currentDraw, currentDiscard);
    
    // 3. Update State
    setDrawPile(res.newDraw);
    setDiscardPile(res.newDiscard);

    if (res.card) {
        setHand(prev => prev.map(c => c.id === discardId ? res.card! : c));
    } else {
        setHand(prev => prev.filter(c => c.id !== discardId));
    }
  };

  return (
    <GameUI 
      status={status}
      playerHp={playerHp}
      zombieHp={zombieHp}
      currentHand={hand}
      input={input}
      matchedCardId={matchedCardId}
      floatingTexts={floatingTexts}
      particles={particles}
      ghostCards={ghostCards}
      config={GAME_CONFIG}
      combo={combo}
      isBuffActive={isBuffActive}
      gameStats={gameStats}
      currentLevel={currentLevel}
      
      onInputChange={handleInputChange}
      onRestart={handleRestartLevel}
      onNextLevel={handleNextLevel}
      onStart={startNewGame}
      onContinue={continueGame}
      onOpenLibrary={openLibrary}
      onBackToMenu={backToMenu}
      
      isPlayerDamaged={isPlayerDamaged}
      isShake={isShake}
      hasSave={hasSave}
      skillCooldown={skillCooldown}
      activeQuiz={activeQuiz}
      onQuizSolved={handleQuizSolved}
      armoryQueue={armoryQueue}
      onArmoryItemComplete={onArmoryItemComplete}
      onPlaySound={playSound}
    />
  );
}