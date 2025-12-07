import React from 'react';
import { GameStats, GameStatus } from '../types';
import { MAX_LEVELS } from '../constants';

interface ResultScreenProps {
  status: GameStatus; // VICTORY or DEFEAT
  stats: GameStats;
  onRestart: () => void;
  onNextLevel: () => void;
  onMenu: () => void;
  currentLevel: number;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ 
  status, 
  stats, 
  onRestart, 
  onNextLevel,
  onMenu,
  currentLevel 
}) => {
  const isVictory = status === GameStatus.VICTORY;
  const isCampaignComplete = isVictory && currentLevel >= MAX_LEVELS;
  
  const sortedWords = Object.entries(stats.wordCounts).sort(([, a], [, b]) => b - a);
  const themeColor = isVictory ? 'green' : 'red';
  const ThemeText = isVictory ? 'text-green-500' : 'text-red-500';
  const ThemeBorder = isVictory ? 'border-green-600' : 'border-red-600';
  const ThemeBg = isVictory ? 'bg-green-900/20' : 'bg-red-900/20';

  return (
    <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-500 overflow-y-auto">
      
      {/* Container */}
      <div className={`w-full max-w-3xl border-2 ${ThemeBorder} bg-black p-1 relative shadow-[0_0_50px_rgba(0,0,0,0.8)] clip-corner`}>
        
        {/* Inner Frame */}
        <div className={`border border-gray-800 p-8 ${ThemeBg}`}>
            
            {/* Header */}
            <div className="text-center mb-10">
                <h2 className={`text-5xl md:text-6xl font-black italic tracking-tighter mb-2 ${ThemeText} glitch-text`} 
                    data-text={isVictory ? (isCampaignComplete ? 'CAMPAIGN COMPLETE' : 'MISSION ACCOMPLISHED') : 'CRITICAL FAILURE'}>
                    {isVictory 
                        ? (isCampaignComplete ? 'CAMPAIGN COMPLETE' : 'MISSION ACCOMPLISHED') 
                        : 'CRITICAL FAILURE'}
                </h2>
                <div className="flex items-center justify-center gap-2 opacity-70">
                    <div className={`h-[1px] w-12 ${isVictory ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <div className="text-gray-400 font-mono text-xs tracking-[0.5em]">DEBRIEFING_LOG</div>
                    <div className={`h-[1px] w-12 ${isVictory ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
            
            {/* Stats Column */}
            <div className="space-y-6">
                <h3 className="text-gray-500 text-sm font-mono border-b border-gray-800 pb-2 mb-4">PERFORMANCE METRICS</h3>
                
                <div className="bg-black/40 p-4 border-l-2 border-red-500">
                    <div className="flex justify-between text-xs text-gray-500 mb-1 tracking-widest">TOTAL DAMAGE</div>
                    <div className="text-3xl font-bold text-white font-mono">{Math.round(stats.totalDamage)}</div>
                </div>

                <div className="bg-black/40 p-4 border-l-2 border-green-500">
                    <div className="flex justify-between text-xs text-gray-500 mb-1 tracking-widest">TOTAL HEALING</div>
                    <div className="text-3xl font-bold text-white font-mono">{Math.round(stats.totalHeal)}</div>
                </div>

                 <div className="bg-black/40 p-4 border-l-2 border-blue-500">
                    <div className="flex justify-between text-xs text-gray-500 mb-1 tracking-widest">WORDS EXECUTED</div>
                    <div className="text-3xl font-bold text-white font-mono">{Object.values(stats.wordCounts).reduce((a,b)=>a+b, 0)}</div>
                </div>
            </div>

            {/* Word Log Column */}
            <div className="space-y-2 flex flex-col h-full">
                <h3 className="text-gray-500 text-sm font-mono border-b border-gray-800 pb-2 mb-2">INPUT LOG</h3>
                <div className="flex-1 bg-black/60 border border-gray-800 p-2 overflow-y-auto custom-scrollbar max-h-60 font-mono text-sm">
                    {sortedWords.length === 0 ? (
                        <div className="text-gray-600 italic p-4 text-center">NO DATA FOUND</div>
                    ) : (
                        sortedWords.map(([word, count]) => (
                            <div key={word} className="flex justify-between py-1 px-2 hover:bg-white/5 border-b border-white/5">
                                <span className={count > 3 ? "text-yellow-400 font-bold" : "text-gray-300"}>{word}</span>
                                <span className="text-gray-600">x{count}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-6 justify-center mt-8 pt-8 border-t border-gray-800">
                {isVictory ? (
                isCampaignComplete ? (
                    <button 
                    onClick={onMenu}
                    className="px-8 py-4 bg-yellow-600/20 border border-yellow-500 hover:bg-yellow-500 hover:text-black text-yellow-400 font-bold font-mono tracking-widest transition-all clip-corner"
                    >
                    RETURN TO HQ
                    </button>
                ) : (
                    <button 
                    onClick={onNextLevel}
                    className="group px-10 py-4 bg-green-600 text-black font-black font-mono tracking-widest transition-all hover:bg-green-400 hover:scale-105 shadow-[0_0_20px_rgba(22,163,74,0.5)] clip-corner"
                    >
                    NEXT SECTOR &gt;&gt;
                    </button>
                )
                ) : (
                <button 
                    onClick={onRestart}
                    className="px-10 py-4 bg-red-600 text-white font-black font-mono tracking-widest transition-all hover:bg-red-500 hover:scale-105 shadow-[0_0_20px_rgba(220,38,38,0.5)] clip-corner"
                >
                    RETRY MISSION
                </button>
                )}

                {!isCampaignComplete && (
                <button 
                    onClick={onMenu}
                    className="px-6 py-4 border border-gray-600 text-gray-400 font-mono hover:text-white hover:border-gray-400 transition-colors uppercase text-sm tracking-wider"
                >
                    Abandon Mission
                </button>
                )}
            </div>
        
        </div>
      </div>
    </div>
  );
};