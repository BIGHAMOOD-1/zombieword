import React, { useRef, useEffect } from 'react';
import { WordCard, GameStatus, GameConfig, FloatingText, Particle, GhostCard, PartOfSpeech, QuizQuestion, ArmoryItem, GameStats } from '../types';
import { Card } from './Card';
import { FloatingTextLayer } from './FloatingTextLayer';
import { MainMenu } from './MainMenu';
import { Library } from './Library';
import { QuizModal } from './QuizModal';
import { Armory } from './Armory';
import { ResultScreen } from './ResultScreen';
import { SKILL_COOLDOWN, MAX_LEVELS } from '../constants';

interface GameUIProps {
  status: GameStatus;
  playerHp: number;
  zombieHp: number;
  currentHand: WordCard[];
  input: string;
  matchedCardId: number | null;
  floatingTexts: FloatingText[];
  particles: Particle[];
  ghostCards: GhostCard[];
  config: GameConfig;
  combo: number;
  isBuffActive: boolean;
  gameStats: GameStats;
  currentLevel: number;
  
  onInputChange: (value: string) => void;
  onRestart: () => void;
  onNextLevel: () => void;
  onStart: () => void;
  onContinue: () => void;
  onOpenLibrary: () => void;
  onBackToMenu: () => void;
  
  isPlayerDamaged: boolean;
  isShake: boolean;
  hasSave: boolean;
  
  // Skill Props
  skillCooldown: number;
  activeQuiz: QuizQuestion | null;
  onQuizSolved: () => void;

  // Armory Props
  armoryQueue: ArmoryItem[];
  onArmoryItemComplete: () => void;
  onPlaySound: (type: 'click' | 'shoot') => void;
}

export const GameUI: React.FC<GameUIProps> = ({
  status,
  playerHp,
  zombieHp,
  currentHand,
  input,
  matchedCardId,
  floatingTexts,
  particles,
  ghostCards,
  config,
  combo,
  isBuffActive,
  gameStats,
  currentLevel,
  onInputChange,
  onRestart,
  onNextLevel,
  onStart,
  onContinue,
  onOpenLibrary,
  onBackToMenu,
  isPlayerDamaged,
  isShake,
  hasSave,
  skillCooldown,
  activeQuiz,
  onQuizSolved,
  armoryQueue,
  onArmoryItemComplete,
  onPlaySound
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when playing
  useEffect(() => {
    if (status === GameStatus.PLAYING && inputRef.current) {
      inputRef.current.focus();
    }
  }, [status, currentHand]);

  // Keep focus
  const handleBlur = () => {
    if (status === GameStatus.PLAYING) {
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  };

  const getHealthColor = (current: number, max: number) => {
    const pct = current / max;
    if (pct > 0.6) return 'bg-emerald-500 shadow-[0_0_10px_#10b981]';
    if (pct > 0.3) return 'bg-amber-500 shadow-[0_0_10px_#f59e0b]';
    return 'bg-red-600 shadow-[0_0_10px_#dc2626] animate-pulse';
  };

  const zombieHealthPct = Math.max(0, (zombieHp / config.zombieMaxHp) * 100);
  const playerHealthPct = Math.max(0, (playerHp / config.playerMaxHp) * 100);

  // --- View: MAIN MENU ---
  if (status === GameStatus.MENU) {
    return (
      <MainMenu 
        onNewGame={onStart} 
        onContinue={onContinue} 
        onOpenLibrary={onOpenLibrary}
        hasSave={hasSave}
      />
    );
  }

  // --- View: LIBRARY ---
  if (status === GameStatus.LIBRARY) {
    return <Library onBack={onBackToMenu} />;
  }

  // --- View: ARMORY (Briefing) ---
  if (status === GameStatus.ARMORY) {
    const currentItem = armoryQueue[0];

    // Transition State
    if (!currentItem) {
      return (
        <div className="absolute inset-0 bg-black flex flex-col items-center justify-center z-50 font-mono">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.2),_transparent)]"></div>
            <div className="text-4xl font-bold text-green-500 mb-4 tracking-widest animate-pulse glitch-text" data-text="SYSTEM READY">SYSTEM READY</div>
            <div className="text-sm text-green-800 font-mono">Initiating Combat Protocol...</div>
            <div className="w-64 h-1 bg-green-900 mt-4 overflow-hidden rounded">
               <div className="h-full bg-green-500 animate-[scroll_1s_ease-in-out_infinite]"></div>
            </div>
         </div>
      );
    }

    return (
      <Armory 
        currentItem={currentItem} 
        queueLength={armoryQueue.length}
        totalItems={config.wordsPerLevel + config.phrasesPerLevel}
        onItemComplete={onArmoryItemComplete}
        onPlaySound={onPlaySound}
      />
    );
  }

  // --- View: GAMEPLAY ---
  return (
    <div className={`relative w-full h-screen flex flex-col overflow-hidden bg-[#030712] ${isPlayerDamaged ? 'damage-flash' : ''}`}>
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Quiz Modal Overlay */}
      {status === GameStatus.QUIZ && activeQuiz && (
        <QuizModal question={activeQuiz} onCorrectAnswer={onQuizSolved} />
      )}

      {/* Result Screen Overlay */}
      {(status === GameStatus.VICTORY || status === GameStatus.DEFEAT) && (
        <ResultScreen 
            status={status} 
            stats={gameStats} 
            onRestart={onRestart} 
            onNextLevel={onNextLevel}
            onMenu={onBackToMenu} 
            currentLevel={currentLevel}
        />
      )}

      {/* Screen Shake Container */}
      <div className={`absolute inset-0 z-0 flex flex-col ${isShake ? 'shake-anim' : ''}`}>
        
        {/* Back to Menu Button */}
        <button 
          onClick={onBackToMenu}
          className="absolute top-4 left-4 z-50 px-3 py-1 text-xs font-mono text-gray-500 border border-gray-800 hover:border-gray-500 hover:text-white hover:bg-gray-800 transition-all uppercase tracking-widest bg-black/50 backdrop-blur"
        >
          // ABORT
        </button>

        <FloatingTextLayer items={floatingTexts} />

        {/* --- Particles Layer --- */}
        <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
          {particles.map(p => (
            <div
              key={p.id}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `50%`, 
                top: `75%`, 
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}, 0 0 20px ${p.color}`,
                transform: `translate(${p.targetX - 50}vw, ${p.targetY - 80}vh)`, 
                animation: 'particle-fade 0.4s forwards'
              }}
            />
          ))}
          {/* Ghost Cards */}
          {ghostCards.map(g => (
             <div 
                key={g.id}
                className="absolute flex items-center justify-center border font-bold text-white z-40 transition-all duration-500 ease-in-out clip-corner"
                style={{
                  left: `${g.startX}px`,
                  top: `${g.startY}px`,
                  width: '100px',
                  height: '50px',
                  borderColor: g.color,
                  backgroundColor: g.color + '22',
                  boxShadow: `0 0 20px ${g.color}`,
                  transform: `translate(${g.targetX - g.startX}px, ${g.targetY - g.startY}px) scale(0.2) rotate(10deg)`,
                  opacity: 0
                }}
             >
                {g.text}
             </div>
          ))}
        </div>

        {/* --- HUD Header --- */}
        <div className="absolute top-0 left-0 right-0 pt-4 px-4 flex justify-between items-start z-10 pointer-events-none">
          
          {/* Player Stats HUD */}
          <div className="w-1/3 max-w-[240px] pointer-events-auto pl-8">
            <div className="flex justify-between text-xs font-mono text-gray-400 mb-1 tracking-widest">
              <span>OPERATOR_HP</span>
              <span>{Math.round(playerHp)}</span>
            </div>
            {/* Segmented HP Bar */}
            <div className="flex gap-[2px] h-3 w-full opacity-90">
                {Array.from({ length: 20 }).map((_, i) => {
                    const threshold = (i + 1) * 5; // 5% per block
                    const filled = playerHealthPct >= threshold;
                    return (
                        <div key={i} className={`flex-1 transform skew-x-[-20deg] ${filled ? getHealthColor(playerHp, config.playerMaxHp) : 'bg-gray-800'}`}></div>
                    );
                })}
            </div>
            
            {/* Buff Status */}
            <div className={`mt-2 flex items-center gap-2 text-xs font-mono tracking-widest transition-opacity duration-300 ${isBuffActive ? 'opacity-100' : 'opacity-0'}`}>
                <div className="w-2 h-2 bg-amber-400 animate-pulse rounded-full"></div>
                <span className="text-amber-400 font-bold">POWER SURGE // DMG x2</span>
            </div>
          </div>

          {/* Center Info HUD */}
          <div className="text-center pt-2">
            <div className="inline-block border border-gray-700 bg-black/60 backdrop-blur px-6 py-2 clip-corner-reverse">
                <h1 className="text-sm font-bold tracking-[0.3em] text-gray-400">
                    SECTOR <span className="text-red-500 text-lg">{currentLevel}</span> <span className="text-gray-600">/ {MAX_LEVELS}</span>
                </h1>
            </div>
            {combo > 1 && (
              <div className="mt-4 flex flex-col items-center">
                 <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-t from-yellow-600 to-yellow-300 italic tracking-tighter animate-bounce drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">
                    {combo}x
                 </div>
                 <div className="text-[10px] text-yellow-500 font-mono tracking-[0.5em] border-t border-yellow-500/50 w-full">COMBO</div>
              </div>
            )}
          </div>

          {/* Zombie Stats HUD */}
          <div className="w-1/3 max-w-[240px] text-right pointer-events-auto pr-4">
            <div className="flex justify-between text-xs font-mono text-gray-400 mb-1 tracking-widest">
              <span>THREAT_HP</span>
              <span>{Math.round(zombieHp)}</span>
            </div>
             <div className="flex flex-row-reverse gap-[2px] h-3 w-full opacity-90">
                {Array.from({ length: 20 }).map((_, i) => {
                    const threshold = (i + 1) * 5;
                    const filled = zombieHealthPct >= threshold;
                    return (
                        <div key={i} className={`flex-1 transform skew-x-[20deg] ${filled ? 'bg-purple-600 shadow-[0_0_10px_#9333ea]' : 'bg-gray-800'}`}></div>
                    );
                })}
            </div>
          </div>
        </div>

        {/* --- Skill Indicator (Bottom Right) --- */}
        <div className="absolute bottom-64 right-6 z-40 flex flex-col items-end pointer-events-none">
           {/* Connecting Line Decor */}
           <div className="h-16 w-[1px] bg-gray-700 mb-2 mr-6"></div>
           
           <div className="flex items-center gap-3">
              <div className="text-right">
                  <div className="text-[10px] text-gray-500 font-mono tracking-widest">PROTOCOL</div>
                  <div className={`text-sm font-bold font-mono ${skillCooldown <= 0 ? 'text-blue-400' : 'text-gray-600'}`}>
                      {skillCooldown <= 0 ? 'READY' : 'RECHARGING'}
                  </div>
              </div>
              <div className={`
                 flex items-center justify-center w-12 h-12 border-2 transition-all duration-300 relative clip-corner
                 ${skillCooldown <= 0 
                    ? 'border-blue-400 bg-blue-900/30 shadow-[0_0_15px_blue] rotate-0' 
                    : 'border-gray-800 bg-gray-900/50 rotate-45 scale-75'
                 }
              `}>
                 {skillCooldown <= 0 ? (
                   <span className="text-lg animate-pulse">H</span>
                 ) : (
                   <span className="text-xs font-bold font-mono text-gray-500">{skillCooldown}</span>
                 )}
                 {/* Skill Hotkey Hint */}
                 <div className="absolute -bottom-5 text-[10px] text-gray-600 font-mono whitespace-nowrap">TYPE 'HELP'</div>
              </div>
           </div>
        </div>

        {/* --- Main Combat View (Center) --- */}
        <div className="flex-1 relative flex items-center justify-center perspective-1000">
          
          {/* Zombie Visual Container with Targeting HUD */}
          <div id="zombie-target" className={`group relative transition-all duration-500 ${status === GameStatus.PLAYING ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
            
            {/* Targeting Reticle */}
            <div className="absolute -inset-10 border border-red-900/30 rounded-lg animate-pulse"></div>
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-red-500/50"></div>
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-red-500/50"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-red-500/50"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-red-500/50"></div>
            
            {/* Range Finder Text */}
            <div className="absolute top-0 -right-16 text-[10px] font-mono text-red-900 flex flex-col gap-1">
                <span>DIST: 12m</span>
                <span>WIND: 2kt</span>
                <span>LOCK: ON</span>
            </div>

            <div className={`relative flex flex-col items-center justify-end ${isPlayerDamaged ? 'scale-110 brightness-150' : ''} transition-all duration-100`}>
              {/* Stylized Zombie using CSS */}
              <div className="w-40 h-56 relative">
                 {/* Body Glow */}
                 <div className="absolute inset-0 bg-purple-900/20 blur-xl"></div>
                 {/* Main Shape */}
                 <div className="absolute inset-2 bg-gray-900 clip-corner border border-purple-900/50 shadow-[inset_0_0_20px_rgba(88,28,135,0.5)]">
                    {/* Face / Eyes */}
                    <div className="absolute top-8 left-6 w-4 h-1 bg-red-600 shadow-[0_0_5px_red]"></div>
                    <div className="absolute top-8 right-6 w-4 h-1 bg-red-600 shadow-[0_0_5px_red]"></div>
                    {/* Ribs / Detail */}
                    <div className="absolute top-24 left-1/2 -translate-x-1/2 w-20 h-[1px] bg-purple-900"></div>
                    <div className="absolute top-28 left-1/2 -translate-x-1/2 w-16 h-[1px] bg-purple-900"></div>
                    <div className="absolute top-32 left-1/2 -translate-x-1/2 w-12 h-[1px] bg-purple-900"></div>
                 </div>
                 {/* Warning Text */}
                 <div className="absolute -bottom-8 w-full text-center text-xs text-red-600 font-mono animate-bounce tracking-widest">
                    ⚠️ THREAT DETECTED
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Bottom Interaction Area (Cockpit) --- */}
        <div id="player-hand-area" className="relative h-[35vh] min-h-[300px] bg-[#02040a] border-t-2 border-gray-800 p-4 flex flex-col items-center justify-start gap-6 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.9)]">
          
          {/* Tech Deco Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
             <div className="absolute bottom-0 left-10 w-[1px] h-32 bg-gray-600"></div>
             <div className="absolute bottom-0 right-10 w-[1px] h-32 bg-gray-600"></div>
             <div className="absolute top-0 left-1/4 w-full h-[1px] bg-gray-800"></div>
          </div>

          {/* Input Console */}
          <div className="w-full max-w-md relative group mt-2" id="input-area">
             {/* Input Border Frame */}
             <div className="absolute -inset-2 border border-gray-700/50 clip-corner pointer-events-none group-focus-within:border-gray-500 transition-colors"></div>
             <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-8 bg-gray-600 group-focus-within:bg-green-500 transition-colors"></div>

             <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => onInputChange(e.target.value)}
              onBlur={handleBlur}
              disabled={status !== GameStatus.PLAYING}
              className={`
                w-full bg-black/80 text-center text-3xl font-mono py-4 focus:outline-none transition-all duration-100 clip-corner
                text-gray-100 tracking-[0.2em] placeholder-gray-800
                ${isShake ? 'text-red-500 translate-x-1' : ''}
                ${isBuffActive ? 'text-amber-300 drop-shadow-[0_0_5px_#fcd34d]' : ''}
              `}
              placeholder={status === GameStatus.PLAYING ? "COMMAND_LINE_" : ""}
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
            {/* Cursor */}
            {status === GameStatus.PLAYING && (
               <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-5 bg-green-500 animate-pulse"></div>
            )}
          </div>

          {/* Hand of Cards */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 w-full px-2">
            {currentHand.map((card) => (
              <div key={`${card.id}-${card.english}`} id={`card-${card.id}`}>
                <Card 
                  card={card} 
                  isMatch={matchedCardId === card.id}
                  currentInput={input}
                />
              </div>
            ))}
            {/* Empty Slots */}
            {Array.from({ length: 4 - currentHand.length }).map((_, i) => (
               <div key={`empty-${i}`} className="w-28 h-36 sm:w-32 sm:h-44 border border-dashed border-gray-800 rounded bg-gray-900/20 opacity-30 flex items-center justify-center">
                  <span className="text-gray-700 font-mono text-xs">EMPTY_SLOT</span>
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};