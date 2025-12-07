import React, { useEffect, useRef, useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizModalProps {
  question: QuizQuestion;
  onCorrectAnswer: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ question, onCorrectAnswer }) => {
  const [input, setInput] = useState('');
  const [isWrong, setIsWrong] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toLowerCase().trim();
    setInput(val);
    setIsWrong(false);

    if (val === question.answer.toLowerCase()) {
      onCorrectAnswer();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (input !== question.answer.toLowerCase()) {
        setIsWrong(true);
        setInput('');
      }
    }
  };

  return (
    <div className="absolute inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`
        bg-gray-800 border-2 border-blue-400 rounded-xl p-8 max-w-lg w-full shadow-[0_0_50px_rgba(59,130,246,0.5)]
        flex flex-col items-center gap-6 relative overflow-hidden
        ${isWrong ? 'animate-shake border-red-500' : ''}
      `}>
        
        {/* Header */}
        <div className="text-blue-400 font-mono text-sm tracking-[0.3em] font-bold">
          SKILL: POP QUIZ
        </div>
        
        {/* Question Display */}
        <div className="text-4xl md:text-5xl font-bold text-white text-center font-mono">
          {question.question.split('___')[0]}
          <span className="text-blue-400 border-b-4 border-blue-400 px-2 min-w-[100px] inline-block">
             {input || '?'}
          </span>
          {question.question.split('___')[1]}
        </div>
        
        {/* Chinese Translation */}
        <div className="text-2xl text-blue-200 font-bold">
          {question.chinese}
        </div>

        {/* Instruction */}
        <div className="text-gray-400 text-sm italic">
          Complete the phrase to reload your weapon.
        </div>

        {/* Hidden but focused input to capture typing */}
        <input 
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="opacity-0 absolute inset-0 cursor-default"
          autoFocus
        />

        {/* Decorative Time Stop Effect */}
        <div className="absolute top-2 right-2 flex items-center gap-2 text-yellow-500 font-bold border border-yellow-500 px-2 rounded bg-yellow-900/20">
          <span>⏸ TIME STOPPED</span>
        </div>
      </div>
    </div>
  );
};