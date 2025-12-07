import React, { useEffect, useRef, useState } from 'react';
import { ArmoryItem, PartOfSpeech } from '../types';

interface ArmoryProps {
  currentItem?: ArmoryItem;
  queueLength: number;
  totalItems: number;
  onItemComplete: () => void;
  onPlaySound: (type: 'click' | 'shoot') => void;
}

export const Armory: React.FC<ArmoryProps> = ({ 
  currentItem, 
  queueLength, 
  totalItems,
  onItemComplete,
  onPlaySound
}) => {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus keeper
  useEffect(() => {
    inputRef.current?.focus();
    const interval = setInterval(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const loadedCount = totalItems - queueLength;
  const progressPct = (loadedCount / totalItems) * 100;

  if (!currentItem) {
    return null;
  }

  const targetText = currentItem.type === 'word' 
    ? currentItem.data.english 
    : currentItem.data.answer;

  const displayTitle = currentItem.type === 'word'
    ? currentItem.data.english
    : currentItem.data.question;

  const displaySub = currentItem.type === 'word'
    ? currentItem.data.chinese
    : currentItem.data.chinese;

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.trim().toLowerCase();
    setInput(val);

    if (val === targetText.toLowerCase()) {
      onPlaySound('shoot');
      setInput('');
      onItemComplete();
    } else {
        if (val.length > input.length) {
            onPlaySound('click');
        }
    }
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#0a0a0a] flex flex-col items-center justify-center font-mono">
      {/* Green phosphor glow effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(circle_at_center,_rgba(0,255,0,0.3),_transparent)]"></div>
      
      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(34,197,94,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.2)_1px,transparent_1px)] bg-[size:30px_30px]"></div>

      <div className="relative z-10 w-full max-w-3xl p-8 border-2 border-green-800/50 bg-black/80 clip-corner shadow-[0_0_30px_rgba(0,255,0,0.1)]">
        
        {/* Header */}
        <div className="flex justify-between items-end border-b border-green-900 pb-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-green-500 tracking-widest glitch-text" data-text="ARMORY">ARMORY</h2>
            <div className="text-xs text-green-700 tracking-[0.5em] mt-1">TACTICAL LOADOUT SEQUENCE</div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-green-500 font-mono">{loadedCount} <span className="text-green-800 text-2xl">/ {totalItems}</span></div>
            <div className="text-[10px] text-green-700 uppercase">Modules Initialized</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-6 bg-gray-900 border border-green-900 mb-12 relative p-[2px]">
             <div 
                className="h-full bg-green-700 relative overflow-hidden transition-all duration-300 ease-out" 
                style={{ width: `${progressPct}%` }}
             >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.2)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.2)_50%,rgba(0,0,0,0.2)_75%,transparent_75%,transparent)] bg-[size:10px_10px]"></div>
             </div>
        </div>

        {/* Main Display */}
        <div className="flex flex-col items-center gap-8 mb-12">
            
            {/* Card Preview */}
            <div className="relative group">
                <div className="absolute -inset-1 bg-green-500/20 blur-md rounded-lg"></div>
                <div className="relative p-10 border-2 border-green-500/50 bg-green-900/10 w-80 h-48 flex flex-col items-center justify-center clip-corner">
                    
                    {/* Corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-green-500"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-green-500"></div>
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-green-500"></div>
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-green-500"></div>

                    <div className="text-[10px] text-green-400 tracking-widest uppercase mb-4 opacity-70 border-b border-green-800 pb-1">
                        {currentItem.type === 'phrase' ? 'SKILL_DATA' : `TYPE: ${currentItem.data.part_of_speech}`}
                    </div>
                    
                    <div className="text-4xl font-bold mb-2 text-white text-center tracking-tight drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                        {displayTitle}
                    </div>
                    
                    <div className="text-xl text-green-400 font-bold">
                        {displaySub}
                    </div>
                    
                    {currentItem.type === 'phrase' && (
                        <div className="mt-4 text-xs text-black bg-green-500 px-2 py-1 font-bold animate-pulse">
                            INPUT REQ: "{targetText.toUpperCase()}"
                        </div>
                    )}
                </div>
            </div>
            
            <div className="text-green-600 animate-pulse text-xs tracking-[0.2em]">
                 &gt;&gt; AWAITING KEYBOARD INPUT_
            </div>
        </div>

        {/* Input Area */}
        <div className="relative max-w-md mx-auto">
            <input 
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInput}
                className="w-full bg-black/50 border-b-2 border-green-500 text-center text-3xl text-green-300 focus:outline-none py-2 font-mono placeholder-green-900/50"
                placeholder={targetText}
                autoComplete="off"
            />
        </div>

      </div>
    </div>
  );
};