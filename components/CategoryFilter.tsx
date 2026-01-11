
import React from 'react';
import { Category } from '../types';

interface CategoryFilterProps {
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ activeCategory, setActiveCategory }) => {
  const categories = Object.values(Category);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Scrollable Container */}
      <div className="flex overflow-x-auto py-4 gap-3 no-scrollbar snap-x snap-mandatory px-4 md:px-0 scroll-smooth">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`snap-start px-6 py-2.5 rounded-2xl text-sm font-black whitespace-nowrap transition-all duration-300 border-2 ${
              activeCategory === cat
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/30 scale-105 z-10'
                : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      
      {/* Gradient Fades for Scroll Indicators */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent md:hidden"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent md:hidden"></div>
    </div>
  );
};

export default CategoryFilter;
