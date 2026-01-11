
import React from 'react';
import { X, Heart, Trash2, Languages } from 'lucide-react';
import { Word } from '../types';

interface FavoritesPanelProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: Word[];
  removeFromFavorites: (id: string) => void;
}

const FavoritesPanel: React.FC<FavoritesPanelProps> = ({ isOpen, onClose, favorites, removeFromFavorites }) => {
  return (
    <div className={`fixed inset-0 z-50 flex justify-end transition-visibility ${isOpen ? 'visible' : 'invisible delay-300'}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`relative w-full max-w-lg bg-white dark:bg-slate-900 shadow-2xl h-full flex flex-col transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-10 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="bg-rose-50 dark:bg-rose-900/30 p-3 rounded-2xl">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">Koleksi Anda</h2>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{favorites.length} Kosakata</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-90"
          >
            <X className="w-7 h-7 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
              <div className="relative">
                <div className="absolute inset-0 bg-rose-500/20 blur-3xl rounded-full"></div>
                <div className="relative w-32 h-32 bg-slate-50 dark:bg-slate-800 rounded-[2.5rem] flex items-center justify-center text-slate-200 dark:text-slate-700">
                  <Languages className="w-16 h-16" />
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-2xl font-black text-slate-900 dark:text-white">Belum Ada Koleksi</p>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xs mx-auto">Mulai tambahkan kata-kata yang ingin Anda pelajari lebih dalam.</p>
              </div>
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-600/20"
              >
                Mulai Eksplorasi
              </button>
            </div>
          ) : (
            favorites.map((word, index) => (
              <div 
                key={word.id} 
                className="group flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] border border-transparent hover:border-indigo-200 dark:hover:border-indigo-900 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 animate-in slide-in-from-right-8 fade-in fill-mode-forwards"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="space-y-1">
                  <h4 className="text-2xl font-black text-slate-900 dark:text-white font-korean">{word.hangul}</h4>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-black italic tracking-tight">{word.romanization}</p>
                  <p className="text-lg text-slate-700 dark:text-slate-200 font-bold">{word.meaning}</p>
                </div>
                <button
                  onClick={() => removeFromFavorites(word.id)}
                  className="p-4 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-2xl transition-all active:scale-90"
                  title="Hapus dari koleksi"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))
          )}
        </div>
        
        {favorites.length > 0 && (
          <div className="p-8 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
            <button 
              onClick={onClose}
              className="w-full py-4 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-2xl font-black text-lg transition-all active:scale-95"
            >
              Lanjutkan Belajar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPanel;
