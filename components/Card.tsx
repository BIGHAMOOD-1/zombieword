import React from 'react';
import { WordCard, PartOfSpeech } from '../types';

interface CardProps {
  card: WordCard;
  isMatch: boolean;
  currentInput: string;
}

export const Card: React.FC<CardProps> = ({ card, isMatch, currentInput }) => {
  // Logic for highlighting/dimming based on input
  const inputNorm = currentInput.toLowerCase().trim();
  const isPrefixMatch = card.english.toLowerCase().startsWith(inputNorm);
  const isDimmed = inputNorm.length > 0 && !isPrefixMatch && !isMatch;
  const isHighlighted = inputNorm.length > 0 && isPrefixMatch && !isMatch;

  // Visual differentiation based on type
  const type = card.part_of_speech;
  
  let borderColor = 'border-gray-700';
  let shadowColor = 'shadow-gray-900';
  let gradient = 'from-gray-800 to-gray-900';
  let textColor = 'text-gray-300';
  let accentColor = 'bg-gray-600';
  let label = 'UNK';

  switch (type) {
    case PartOfSpeech.NOUN:
      borderColor = isHighlighted ? 'border-red-500' : 'border-red-900';
      shadowColor = isHighlighted ? 'shadow-red-900/50' : 'shadow-none';
      gradient = 'from-red-950/80 to-gray-900/90';
      textColor = 'text-red-100';
      accentColor = 'bg-red-600';
      label = 'ATK';
      break;
    case PartOfSpeech.VERB:
      borderColor = isHighlighted ? 'border-emerald-400' : 'border-emerald-900';
      shadowColor = isHighlighted ? 'shadow-emerald-900/50' : 'shadow-none';
      gradient = 'from-emerald-950/80 to-gray-900/90';
      textColor = 'text-emerald-100';
      accentColor = 'bg-emerald-600';
      label = 'HEAL';
      break;
    case PartOfSpeech.ADJECTIVE:
      borderColor = isHighlighted ? 'border-amber-400' : 'border-amber-900';
      shadowColor = isHighlighted ? 'shadow-amber-900/50' : 'shadow-none';
      gradient = 'from-amber-950/80 to-gray-900/90';
      textColor = 'text-amber-100';
      accentColor = 'bg-amber-600';
      label = 'BUFF';
      break;
  }

  const isHinting = card.showHint && !isMatch;

  return (
    <div 
      className={`
        relative flex flex-col items-center justify-between
        w-28 h-36 sm:w-32 sm:h-44 
        border-t-2 border-b border-x
        backdrop-blur-sm
        transition-all duration-200 clip-corner
        ${borderColor} bg-gradient-to-br ${gradient}
        ${isMatch ? 'scale-110 opacity-0 filter brightness-200' : ''}
        ${isHighlighted ? `scale-105 z-10 shadow-[0_0_20px] ${shadowColor}` : 'shadow-lg'}
        ${isDimmed ? 'opacity-20 scale-95 grayscale' : 'opacity-100'}
        ${isHinting ? 'animate-pulse' : ''}
      `}
    >
      {/* Top Header Line */}
      <div className={`w-full h-1 ${accentColor} opacity-50`}></div>

      {/* Type Indicator */}
      <div className="w-full flex justify-between items-start px-2 py-1">
         <div className="text-[10px] font-mono text-gray-500">ID.{card.id}</div>
         <div className={`text-[10px] font-bold font-mono ${textColor} px-1 border border-${borderColor.split('-')[1]}-800 rounded bg-black/40`}>
            {label} {card.value > 0 ? `[${card.value}]` : ''}
         </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center w-full px-1">
        <div className={`text-xl sm:text-2xl font-bold mb-1 ${textColor} tracking-tight`}>
          {isMatch ? card.english : (isHinting ? (
             <span className="text-yellow-400 font-mono animate-bounce">{card.english}</span>
          ) : card.chinese)}
        </div>
        <div className={`text-[10px] uppercase font-mono tracking-widest ${isHighlighted ? 'text-white' : 'text-gray-500'}`}>
           {card.part_of_speech}
        </div>
      </div>

      {/* Bottom Tech Decoration */}
      <div className="w-full p-2 bg-black/30 border-t border-gray-800">
         {/* Prefix Hint or Barcode */}
         {isHighlighted && !isMatch ? (
             <div className="text-center text-xs font-mono">
                <span className="text-white bg-black px-1">{inputNorm}</span>
                <span className="text-gray-500">{card.english.substring(inputNorm.length)}</span>
             </div>
         ) : (
             <div className="flex justify-between items-center opacity-30">
                <div className="h-1 w-1 rounded-full bg-white"></div>
                <div className="h-[2px] w-12 bg-current"></div>
                <div className="h-1 w-1 rounded-full bg-white"></div>
             </div>
         )}
      </div>

      {/* Corner Accent */}
      <div className={`absolute bottom-0 right-0 w-3 h-3 border-l border-t ${borderColor} opacity-50`}></div>
    </div>
  );
};