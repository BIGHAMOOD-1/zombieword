import React from 'react';
import { WORD_DATABASE, PHRASE_DATABASE } from '../constants';
import { PartOfSpeech } from '../types';

interface LibraryProps {
  onBack: () => void;
}

export const Library: React.FC<LibraryProps> = ({ onBack }) => {
  const nouns = WORD_DATABASE.filter(w => w.part_of_speech === PartOfSpeech.NOUN);
  const verbs = WORD_DATABASE.filter(w => w.part_of_speech === PartOfSpeech.VERB);
  const adjectives = WORD_DATABASE.filter(w => w.part_of_speech === PartOfSpeech.ADJECTIVE);

  return (
    <div className="absolute inset-0 z-50 bg-[#050505] flex flex-col overflow-hidden font-mono">
       <div className="absolute inset-0 bg-[linear-gradient(rgba(30,58,138,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(30,58,138,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-gray-800 bg-black/80 backdrop-blur">
        <div>
            <h2 className="text-3xl font-black text-blue-500 tracking-tighter glitch-text" data-text="DATA_ARCHIVE">DATA_ARCHIVE</h2>
            <div className="text-xs text-blue-900 tracking-[0.5em]">CLASSIFIED WEAPONRY & INTEL</div>
        </div>
        <button 
          onClick={onBack}
          className="px-6 py-2 border border-gray-600 hover:border-blue-500 hover:text-blue-400 text-gray-400 transition-all clip-corner"
        >
          // EXIT DATABASE
        </button>
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto p-8 custom-scrollbar">
        
        {/* Word Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Offensive Section */}
          <div>
            <h3 className="text-lg font-bold text-red-500 mb-6 flex items-center border-b border-red-900/50 pb-2">
              <span className="w-2 h-2 bg-red-500 mr-2"></span>
              OFFENSIVE MODULES (NOUNS)
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {nouns.map(card => (
                <div key={card.id} className="group flex justify-between items-center bg-red-950/10 border border-red-900/30 p-2 hover:bg-red-900/30 transition-colors">
                  <div>
                    <span className="text-gray-300 font-bold mr-2 group-hover:text-white">{card.english}</span>
                    <span className="text-gray-600 text-xs">{card.chinese}</span>
                  </div>
                  <div className="text-xs text-red-500 font-mono border border-red-900 px-1">DMG:{card.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Defensive Section */}
          <div>
            <h3 className="text-lg font-bold text-emerald-500 mb-6 flex items-center border-b border-emerald-900/50 pb-2">
              <span className="w-2 h-2 bg-emerald-500 mr-2"></span>
              DEFENSIVE MODULES (VERBS)
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {verbs.map(card => (
                <div key={card.id} className="group flex justify-between items-center bg-emerald-950/10 border border-emerald-900/30 p-2 hover:bg-emerald-900/30 transition-colors">
                  <div>
                    <span className="text-gray-300 font-bold mr-2 group-hover:text-white">{card.english}</span>
                    <span className="text-gray-600 text-xs">{card.chinese}</span>
                  </div>
                  <div className="text-xs text-emerald-500 font-mono border border-emerald-900 px-1">HEAL:{card.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Buff Section */}
          <div>
            <h3 className="text-lg font-bold text-amber-500 mb-6 flex items-center border-b border-amber-900/50 pb-2">
              <span className="w-2 h-2 bg-amber-500 mr-2"></span>
              SUPPORT MODULES (ADJ)
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {adjectives.map(card => (
                <div key={card.id} className="group flex justify-between items-center bg-amber-950/10 border border-amber-900/30 p-2 hover:bg-amber-900/30 transition-colors">
                  <div>
                    <span className="text-gray-300 font-bold mr-2 group-hover:text-white">{card.english}</span>
                    <span className="text-gray-600 text-xs">{card.chinese}</span>
                  </div>
                  <div className="text-[10px] text-amber-500 font-mono border border-amber-900 px-1">BUFF: x2</div>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Phrases Section */}
        <div className="border-t border-gray-800 pt-10 pb-10">
            <h3 className="text-lg font-bold text-blue-500 mb-6 flex items-center">
              <span className="w-2 h-2 bg-blue-500 mr-2"></span>
              SPECIAL OPS: PHRASE DATABASE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PHRASE_DATABASE.map((phrase, idx) => (
                    <div key={idx} className="bg-blue-900/10 border border-blue-900/30 p-4 hover:border-blue-500/50 hover:bg-blue-900/20 transition-all flex flex-col justify-between h-28 relative overflow-hidden">
                        <div className="absolute -right-2 -top-2 text-[40px] text-blue-900/20 font-black pointer-events-none">{idx + 1}</div>
                        
                        <div>
                            <div className="text-gray-200 font-bold mb-1">{phrase.question}</div>
                            <div className="text-xs text-blue-300/70">{phrase.chinese}</div>
                        </div>
                        
                        <div className="flex justify-between items-end border-t border-blue-900/30 pt-2 mt-2">
                           <span className="text-[10px] text-gray-500">REQ. INPUT</span>
                           <span className="text-blue-400 font-bold font-mono tracking-wider">{phrase.answer.toUpperCase()}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
      
      <div className="py-2 text-center text-[10px] text-gray-700 bg-black">
        TOTAL RECORDS: {WORD_DATABASE.length + PHRASE_DATABASE.length} // END OF FILE
      </div>
    </div>
  );
};