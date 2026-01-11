
import React, { useState } from 'react';
import { Sparkles, Heart, Volume2, Loader2 } from 'lucide-react';
import { Word } from '../types';
import { speakKorean } from '../lib/gemini';

interface WordOfTheDayProps {
  word: Word;
  isFavorite: boolean;
  toggleFavorite: (wordId: string) => void;
}

const WordOfTheDay: React.FC<WordOfTheDayProps> = ({ word, isFavorite, toggleFavorite }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    await speakKorean(word.hangul);
    setIsPlaying(false);
  };

  return (
    <div className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group">
      <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
      
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-white/20 p-1.5 rounded-lg">
          <Sparkles className="w-5 h-5" />
        </div>
        <span className="text-sm font-bold uppercase tracking-widest opacity-90">Kata Hari Ini</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
        <div className="flex items-start gap-4">
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-2 font-korean">{word.hangul}</h2>
            <p className="text-lg md:text-xl font-medium opacity-80 italic">{word.romanization}</p>
          </div>
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            className="mt-2 p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all border border-white/10 backdrop-blur-sm group/btn disabled:opacity-50"
            aria-label="Dengarkan pengucapan"
          >
            {isPlaying ? (
              <Loader2 className="w-8 h-8 animate-spin" />
            ) : (
              <Volume2 className="w-8 h-8 group-hover/btn:scale-110 transition-transform" />
            )}
          </button>
        </div>
        
        <div className="flex flex-col items-start md:items-end">
          <p className="text-2xl md:text-3xl font-bold mb-4">{word.meaning}</p>
          <button
            onClick={() => toggleFavorite(word.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-lg ${
              isFavorite 
                ? 'bg-rose-500 text-white' 
                : 'bg-white text-indigo-600 hover:bg-slate-100'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
            {isFavorite ? 'Tersimpan di Favorit' : 'Simpan ke Favorit'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WordOfTheDay;
