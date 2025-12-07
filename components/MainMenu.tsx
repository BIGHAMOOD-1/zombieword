import React from 'react';

interface MainMenuProps {
  onNewGame: () => void;
  onContinue: () => void;
  onOpenLibrary: () => void;
  hasSave: boolean;
}

export const MainMenu: React.FC<MainMenuProps> = ({ 
  onNewGame, 
  onContinue, 
  onOpenLibrary, 
  hasSave 
}) => {
  return (
    <div className="absolute inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center p-4 overflow-hidden">
      
      {/* Background Grid & Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-900/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-red-900/10 to-transparent"></div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl">
        
        {/* Title Section */}
        <div className="mb-16 text-center">
            <div className="text-sm font-mono text-green-500 tracking-[1em] mb-2 opacity-70">SYSTEM_INIT_V4.0</div>
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-100 to-gray-500 glitch-text tracking-tighter" data-text="ZOMBIE PROTOCOL">
            ZOMBIE PROTOCOL
            </h1>
            <div className="mt-4 flex items-center justify-center gap-4">
                <div className="h-[1px] w-24 bg-red-500/50"></div>
                <div className="text-red-500 font-mono text-xs tracking-[0.3em] uppercase">Tactical Typing Survival</div>
                <div className="h-[1px] w-24 bg-red-500/50"></div>
            </div>
        </div>

        {/* Menu Buttons */}
        <div className="flex flex-col gap-6 w-full max-w-sm">
          
          {/* New Game */}
          <button 
            onClick={onNewGame}
            className="group relative h-16 bg-gray-900/50 border border-gray-700 hover:border-red-500 hover:bg-red-900/20 transition-all duration-300 clip-corner"
          >
             <div className="absolute inset-0 flex items-center justify-between px-6">
                <span className="font-mono font-bold text-xl text-gray-300 group-hover:text-red-400 tracking-wider">NEW MISSION</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-1 h-1 bg-red-500"></div>
                    <div className="w-1 h-1 bg-red-500"></div>
                    <div className="w-1 h-1 bg-red-500"></div>
                </div>
             </div>
             {/* Tech Deco */}
             <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gray-600 group-hover:border-red-500 transition-colors"></div>
          </button>

          {/* Continue */}
          <button 
            onClick={onContinue}
            disabled={!hasSave}
            className={`group relative h-16 border transition-all duration-300 clip-corner
              ${hasSave 
                ? 'bg-gray-900/50 border-gray-700 hover:border-green-500 hover:bg-green-900/20 cursor-pointer' 
                : 'bg-gray-900/20 border-gray-800 opacity-40 cursor-not-allowed'
              }`}
          >
             <div className="absolute inset-0 flex items-center justify-between px-6">
                <span className={`font-mono font-bold text-xl tracking-wider ${hasSave ? 'text-gray-300 group-hover:text-green-400' : 'text-gray-600'}`}>
                   RESUME
                </span>
                {hasSave && <span className="text-[10px] font-mono bg-green-900/40 text-green-400 px-2 py-1 rounded border border-green-800 animate-pulse">DATA_FOUND</span>}
             </div>
          </button>

          {/* Library */}
          <button 
            onClick={onOpenLibrary}
            className="group relative h-16 bg-gray-900/50 border border-gray-700 hover:border-blue-500 hover:bg-blue-900/20 transition-all duration-300 clip-corner"
          >
             <div className="absolute inset-0 flex items-center justify-between px-6">
                <span className="font-mono font-bold text-xl text-gray-300 group-hover:text-blue-400 tracking-wider">DATABASE</span>
                <span className="font-mono text-xs text-gray-600 group-hover:text-blue-300">READ_ONLY</span>
             </div>
          </button>

        </div>

        {/* Footer */}
        <div className="absolute bottom-8 text-xs text-gray-700 font-mono">
           SECURE CONNECTION ESTABLISHED // ID: 8472-ALPHA
        </div>
      </div>
    </div>
  );
};