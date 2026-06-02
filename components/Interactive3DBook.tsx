
import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Volume2, Sparkles, Share2, BookMarked, MessageCircle, Star, Globe } from 'lucide-react';
import { ContentItem } from '../types';

interface Interactive3DBookProps {
  item: ContentItem;
  onPageChange: (index: number) => void;
}

const Interactive3DBook: React.FC<Interactive3DBookProps> = ({ item, onPageChange }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  
  const pages = item.pages || ["Loading manuscript..."];

  const flipPage = (direction: 'next' | 'prev') => {
    if (isFlipping) return;
    if (direction === 'next' && currentPage < pages.length - 1) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setIsFlipping(false);
      }, 800);
    } else if (direction === 'prev' && currentPage > 0) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setIsFlipping(false);
      }, 800);
    }
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto h-[650px] flex items-center justify-center perspective-2500">
      {/* Dynamic Ambient Light */}
      <div className="absolute inset-0 bg-amber-500/5 blur-[150px] rounded-full -z-10 animate-pulse"></div>

      {/* The Book Structure */}
      <div className="relative w-full h-full flex preserve-3d transition-transform duration-1000 rotate-x-5 shadow-2xl">
        
        {/* Fixed Left Cover/Page */}
        <div className="relative w-1/2 h-full bg-[#fdfbf7] dark:bg-[#1a1a1a] rounded-l-2xl border-r border-slate-300 dark:border-white/10 overflow-hidden shadow-[-10px_20px_40px_rgba(0,0,0,0.4)] transition-colors duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 dark:from-black/40 via-transparent to-transparent"></div>
          <div className="p-12 md:p-16 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div>
                <span className="text-[10px] font-black text-amber-800 dark:text-amber-500 tracking-widest uppercase">Research Note</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                {currentPage === 0 ? "Critical Preface" : item.title}
              </h3>
              <div className="w-20 h-0.5 bg-amber-200 dark:bg-amber-800"></div>
              <p className="text-xl text-slate-700 dark:text-gray-300 leading-relaxed">
                {currentPage > 0 ? pages[currentPage - 1] : "An exploration of Maghreb identity and memory through the pulse of the masses and the challenges of reality."}
              </p>
            </div>
            <div className="text-[9px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-tighter flex justify-between">
              <span>R. Chaabani Archive</span>
              <span className="tabular-nums">{currentPage * 2}</span>
            </div>
          </div>
        </div>

        {/* Flipping Right Page */}
        <div className={`relative w-1/2 h-full bg-[#fdfbf7] dark:bg-[#1a1a1a] rounded-r-2xl shadow-[10px_20px_40px_rgba(0,0,0,0.4)] transition-all duration-1000 transform-origin-left preserve-3d ${isFlipping ? '-rotate-y-180 opacity-0' : 'rotate-y-0 opacity-100'}`}>
          <div className="absolute inset-0 bg-gradient-to-l from-black/5 dark:from-black/20 via-transparent to-transparent"></div>
          <div className="p-12 md:p-16 h-full flex flex-col justify-between">
            <div className="space-y-6 text-right">
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <BookMarked size={14} className="text-amber-700 dark:text-amber-500 opacity-30" />
                  <Globe size={14} className="text-amber-700 dark:text-amber-500 opacity-30" />
                </div>
                <span className="text-[10px] font-black text-amber-800 dark:text-amber-500 tracking-widest uppercase">Main Analysis</span>
              </div>
              <p className="text-2xl md:text-3xl text-slate-900 dark:text-white leading-[1.8] font-medium">
                {pages[currentPage]}
              </p>
            </div>
            <div className="text-[9px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-tighter flex justify-between">
              <span className="tabular-nums">{(currentPage * 2) + 1}</span>
              <span>2026 Edition</span>
            </div>
          </div>
        </div>

        {/* Central Spine shadow */}
        <div className="absolute left-1/2 top-0 bottom-0 w-12 -translate-x-1/2 bg-gradient-to-r from-black/20 dark:from-black/40 via-transparent to-black/20 dark:to-black/40 z-20 pointer-events-none"></div>
      </div>

      {/* Control Overlays */}
      <div className="absolute inset-y-0 -left-16 flex items-center">
         <button 
          onClick={() => flipPage('prev')}
          className="w-12 h-24 bg-white/50 dark:bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center text-amber-600 hover:bg-white/80 dark:hover:bg-white/10 transition-all border border-slate-200 dark:border-amber-500/20 shadow-lg dark:shadow-none"
         >
           <ChevronRight size={24} />
         </button>
      </div>
      <div className="absolute inset-y-0 -right-16 flex items-center">
         <button 
          onClick={() => flipPage('next')}
          className="w-12 h-24 bg-white/50 dark:bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center text-amber-600 hover:bg-white/80 dark:hover:bg-white/10 transition-all border border-slate-200 dark:border-amber-500/20 shadow-lg dark:shadow-none"
         >
           <ChevronLeft size={24} />
         </button>
      </div>
    </div>
  );
};

export default Interactive3DBook;
