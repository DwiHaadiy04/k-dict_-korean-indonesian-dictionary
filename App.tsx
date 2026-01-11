
import React, { useState, useEffect, useMemo } from 'react';
import { Heart, Languages, LayoutGrid, Github, ShieldCheck, HelpCircle, FileText, ChevronRight, Sparkles, Star } from 'lucide-react';
import { DICTIONARY_DATA } from './data/dictionary';
import { Word, Category, Theme } from './types';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import WordCard from './components/WordCard';
import WordOfTheDay from './components/WordOfTheDay';
import DarkModeToggle from './components/DarkModeToggle';
import FavoritesPanel from './components/FavoritesPanel';
import InfoModal from './components/InfoModal';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>(Category.ALL);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('kdict-theme');
    return (saved as Theme) || 'light';
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('kdict-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [wotd, setWotd] = useState<Word>(DICTIONARY_DATA[0]);
  
  // Modal State
  const [activeModal, setActiveModal] = useState<'faq' | 'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('kdict-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('kdict-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('kdict-wotd-date');
    const savedId = localStorage.getItem('kdict-wotd-id');

    if (savedDate === today && savedId) {
      const savedWord = DICTIONARY_DATA.find(w => w.id === savedId);
      if (savedWord) {
        setWotd(savedWord);
        return;
      }
    }

    const randomIndex = Math.floor(Math.random() * DICTIONARY_DATA.length);
    const newWotd = DICTIONARY_DATA[randomIndex];
    setWotd(newWotd);
    localStorage.setItem('kdict-wotd-date', today);
    localStorage.setItem('kdict-wotd-id', newWotd.id);
  }, []);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const filteredWords = useMemo(() => {
    return DICTIONARY_DATA.filter(word => {
      const matchesSearch = 
        word.hangul.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.romanization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.meaning.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        activeCategory === Category.ALL || word.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const favoriteWords = useMemo(() => {
    return DICTIONARY_DATA.filter(word => favorites.includes(word.id));
  }, [favorites]);

  const modalContent = {
    faq: {
      title: "Pusat Bantuan",
      content: (
        <div className="space-y-6">
          <div>
            <h4 className="font-black text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Bagaimana cara mendengar pengucapan?
            </h4>
            <p className="font-medium text-slate-600 dark:text-slate-400">Klik ikon speaker pada kartu kata. Kami menggunakan sistem AI tercanggih untuk menghasilkan suara manusia yang jernih dan natural.</p>
          </div>
          <div>
            <h4 className="font-black text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Apakah data tersimpan selamanya?
            </h4>
            <p className="font-medium text-slate-600 dark:text-slate-400">Selama Anda tidak membersihkan cache browser, daftar favorit Anda akan tetap tersimpan secara aman di perangkat Anda.</p>
          </div>
        </div>
      )
    },
    privacy: {
      title: "Kebijakan Privasi",
      content: (
        <div className="space-y-4 font-medium">
          <p>K-Dict menjamin privasi 100%. Kami tidak memiliki server pusat untuk menyimpan data Anda; semua aktivitas belajar Anda bersifat lokal dan rahasia.</p>
          <ul className="list-disc pl-5 space-y-2 text-slate-500">
            <li>Tidak ada cookie pelacak iklan.</li>
            <li>Tidak ada pendaftaran akun.</li>
            <li>Data favorit hanya ada di browser Anda.</li>
          </ul>
        </div>
      )
    },
    terms: {
      title: "Syarat & Ketentuan",
      content: (
        <div className="space-y-4 font-medium">
          <p>Aplikasi ini disediakan gratis untuk edukasi. Anda dilarang menduplikasi desain atau konten secara masal tanpa izin pengembang K-Dict Global.</p>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-700 overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-violet-500/10 rounded-full blur-[100px] animate-float"></div>
        <Star className="absolute top-[15%] right-[20%] w-6 h-6 text-indigo-500/20 animate-spin-slow" />
        <Sparkles className="absolute bottom-[20%] left-[15%] w-8 h-8 text-violet-500/20 animate-float-slow" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-3xl border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="bg-gradient-to-tr from-indigo-600 to-indigo-400 p-2.5 rounded-2xl shadow-lg shadow-indigo-600/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <Languages className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
                K-DICT<span className="text-indigo-600">.</span>
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsFavoritesOpen(true)}
                className="group relative p-3 rounded-2xl bg-white dark:bg-slate-800 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all border border-slate-100 dark:border-slate-700 active:scale-90"
              >
                <Heart className={`w-6 h-6 transition-all group-hover:scale-110 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full ring-4 ring-white dark:ring-slate-900 animate-in zoom-in duration-300">
                    {favorites.length}
                  </span>
                )}
              </button>
              <DarkModeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-28 pb-36 px-4">
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl shadow-indigo-500/5 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => <div key={i} className={`w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 bg-indigo-${i*200}`}></div>)}
            </div>
            <span className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">+10k Pelajar Indonesia</span>
          </div>

          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <span className="text-slate-900 dark:text-white">Kuasai Bahasa Korea</span> <br />
              <span className="text-gradient">Mulai Hari Ini</span>
            </h2>
            <p className="max-w-2xl mx-auto text-lg md:text-2xl text-slate-500 dark:text-slate-400 font-bold leading-relaxed opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-forwards delay-300">
              Kamus interaktif dengan sistem pelafalan audio pintar untuk membantu Anda belajar Hangul lebih cepat dan menyenangkan.
            </p>
          </div>
          
          <div className="opacity-0 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-forwards">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 -mt-20 relative z-10">
        <div className="space-y-32">
          {/* Word of the Day */}
          {!searchQuery && activeCategory === Category.ALL && (
            <section className="fade-in-up">
              <WordOfTheDay 
                word={wotd} 
                isFavorite={favorites.includes(wotd.id)} 
                toggleFavorite={toggleFavorite} 
              />
            </section>
          )}

          {/* Dictionary Explorer */}
          <section className="space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
              <div className="space-y-2">
                <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter flex items-center gap-4">
                  Eksplorasi Kata <Sparkles className="text-indigo-500 w-8 h-8" />
                </h3>
                <p className="text-slate-500 font-bold">Pilih kategori dan mulai petualangan bahasa Anda.</p>
              </div>
              <div className="lg:max-w-xl w-full">
                <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
              </div>
            </div>

            {filteredWords.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredWords.map((word, index) => (
                  <div key={word.id} className="fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                    <WordCard 
                      word={word} 
                      isFavorite={favorites.includes(word.id)} 
                      toggleFavorite={toggleFavorite} 
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-32 flex flex-col items-center text-center bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-indigo-500/5">
                <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-200 mb-8">
                  <LayoutGrid className="w-12 h-12" />
                </div>
                <h4 className="text-3xl font-black mb-4">Kata Tidak Ditemukan</h4>
                <p className="text-slate-500 font-medium max-w-sm mb-10">Kami terus memperbarui database. Coba kata kunci lain atau kirim saran kepada kami.</p>
                <button 
                  onClick={() => {setSearchQuery(''); setActiveCategory(Category.ALL);}}
                  className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30"
                >
                  Reset Pencarian
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-32 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2 space-y-10">
              <div className="flex items-center gap-4">
                <div className="bg-indigo-600 p-3 rounded-2xl text-white">
                  <Languages className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black tracking-tighter">K-DICT<span className="text-indigo-600">.</span></span>
              </div>
              <p className="text-slate-500 font-bold text-xl leading-relaxed max-w-md">
                Platform pembelajaran bahasa Korea nomor #1 untuk penutur Bahasa Indonesia dengan antarmuka futuristik.
              </p>
              <div className="flex items-center gap-4">
                <a href="https://github.com" target="_blank" className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-indigo-600 hover:scale-110 transition-all"><Github className="w-6 h-6" /></a>
                <button onClick={() => setActiveModal('faq')} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-indigo-600 hover:scale-110 transition-all"><HelpCircle className="w-6 h-6" /></button>
              </div>
            </div>

            <div className="space-y-8">
              <h5 className="text-lg font-black uppercase tracking-widest text-indigo-500">Ekosistem</h5>
              <ul className="space-y-6 font-black text-slate-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Beranda Utama</a></li>
                <li><button onClick={() => setActiveModal('faq')} className="hover:text-indigo-600 transition-colors">Pusat Bantuan</button></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Kontak Bisnis</a></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h5 className="text-lg font-black uppercase tracking-widest text-indigo-500">Hukum</h5>
              <ul className="space-y-6 font-black text-slate-500">
                <li><button onClick={() => setActiveModal('privacy')} className="hover:text-indigo-600 transition-colors">Kebijakan Privasi</button></li>
                <li><button onClick={() => setActiveModal('terms')} className="hover:text-indigo-600 transition-colors">Syarat Ketentuan</button></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-16 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-400 font-bold text-sm tracking-tight">&copy; {new Date().getFullYear()} K-Dict Studio. Seluruh Hak Cipta Dilindungi.</p>
            <div className="flex items-center gap-6 text-[10px] font-black tracking-[0.3em] uppercase text-slate-300 dark:text-slate-700">
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> System Online</span>
              <span>Ultra Fast CDN</span>
              <span>No Database</span>
            </div>
          </div>
        </div>
      </footer>

      <InfoModal 
        isOpen={!!activeModal} 
        onClose={() => setActiveModal(null)} 
        title={activeModal ? modalContent[activeModal].title : ""}
        content={activeModal ? modalContent[activeModal].content : null}
      />

      <FavoritesPanel 
        isOpen={isFavoritesOpen} 
        onClose={() => setIsFavoritesOpen(false)} 
        favorites={favoriteWords}
        removeFromFavorites={toggleFavorite}
      />
    </div>
  );
};

export default App;
