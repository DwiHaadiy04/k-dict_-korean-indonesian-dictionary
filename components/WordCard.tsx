
import React, { useState } from 'react';
import { Heart, Volume2, Loader2, Copy, Check } from 'lucide-react';
import { Word } from '../types';
import { speakKorean } from '../lib/gemini';

interface WordCardProps {
  word: Word;
  isFavorite: boolean;
  toggleFavorite: (wordId: string) => void;
}

const WordCard: React.FC<WordCardProps> = ({ word, isFavorite, toggleFavorite }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePlay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) return;
    setIsPlaying(true);
    await speakKorean(word.hangul);
    setIsPlaying(false);
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${word.hangul} (${word.romanization}) - ${word.meaning}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-500 transform hover:-translate-y-3 overflow-hidden flex flex-col h-full card-glow">
      {/* Dynamic Background Hover */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-[10] transition-transform duration-700 pointer-events-none"></div>

      <div className="absolute top-8 right-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <button
          onClick={handleCopy}
          className="p-3 rounded-2xl bg-white dark:bg-slate-800 text-slate-400 hover:text-indigo-600 shadow-xl transition-all active:scale-90"
          title="Salin Kosakata"
        >
          {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
        </button>
        <button
          onClick={handlePlay}
          disabled={isPlaying}
          className="p-3 rounded-2xl bg-white dark:bg-slate-800 text-slate-400 hover:text-indigo-600 shadow-xl transition-all disabled:opacity-50 active:scale-90"
        >
          {isPlaying ? (
            <Loader2 className="w-5 h-5 animate-spin text-indigo-500" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </button>
        <button
          onClick={() => toggleFavorite(word.id)}
          className="p-3 rounded-2xl bg-white dark:bg-slate-800 text-slate-400 hover:text-rose-500 shadow-xl transition-all active:scale-90"
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <span className="inline-block px-5 py-1.5 rounded-2xl text-[10px] font-black bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.2em] mb-8 w-fit border border-indigo-100 dark:border-indigo-800">
          {word.category}
        </span>
        
        <div className="space-y-1 mb-8">
          <h3 className="text-5xl font-black text-slate-900 dark:text-white font-korean tracking-tighter group-hover:text-indigo-600 transition-colors duration-300">
            {word.hangul}
          </h3>
          <p className="text-lg font-black text-slate-400 dark:text-slate-500 italic tracking-tight">
            {word.romanization}
          </p>
        </div>

        <div className="mt-auto space-y-6">
          <p className="text-2xl font-black text-slate-800 dark:text-slate-100 leading-tight">
            {word.meaning}
          </p>
          
          {word.exampleHangul && (
            <div className="pt-6 border-t border-slate-50 dark:border-slate-800 space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
              <p className="text-sm text-slate-600 dark:text-slate-400 font-korean font-bold italic leading-relaxed">
                "{word.exampleHangul}"
              </p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                {word.exampleMeaning}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Volume Button */}
      <button 
        onClick={handlePlay}
        className="md:hidden absolute bottom-8 right-8 p-4 bg-indigo-600 text-white rounded-2xl shadow-2xl active:scale-95 z-20"
      >
        <Volume2 className="w-6 h-6" />
      </button>
    </div>
  );
};

export default WordCard;
