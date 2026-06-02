
import React from 'react';
import { ArrowLeft, Instagram, Phone, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExplore: () => void;
  language?: 'ar' | 'en' | 'fr';
}

const translations = {
  ar: {
    subtitle: 'المستقبل المعرفي 2026',
    titlePrefix: 'الباحثة و الكاتبة',
    name: 'رجاء شعباني',
    quote: '"نحن لا نكتب لنملأ الفراغ، بل لنمزق الصمت الذي يلف ذاكرتنا الجماعية. الفكر هو الجسر الذي نعبر عليه نحو تونس التي نحلم بها."',
    explore: 'استعراض المخطوطات',
    origin: 'TUNISIA',
    originLabel: 'Cultural Origin',
    core: 'SOCIOLOGY',
    coreLabel: 'Academic Core',
    identity: 'Identity',
    bio: '"باحثة متخصصة في تحليل التحولات السوسيولوجية، تدمج بين الدقة الأكاديمية والعمق الروائي."'
  },
  en: {
    subtitle: 'Cognitive Future 2026',
    titlePrefix: 'Researcher & Writer',
    name: 'Raja Chaabani',
    quote: '"We do not write to fill a void, but to tear the silence that wraps our collective memory. Thought is the bridge we cross towards the Tunisia we dream of."',
    explore: 'Explore Manuscripts',
    origin: 'TUNISIA',
    originLabel: 'Cultural Origin',
    core: 'SOCIOLOGY',
    coreLabel: 'Academic Core',
    identity: 'Identity',
    bio: '"A researcher specializing in the analysis of sociological transformations, combining academic rigor with narrative depth."'
  },
  fr: {
    subtitle: 'Avenir Cognitif 2026',
    titlePrefix: 'Chercheuse & Écrivaine',
    name: 'Raja Chaabani',
    quote: '"Nous n\'écrivons pas pour combler un vide, mais pour déchirer le silence qui enveloppe notre mémoire collective. La pensée est le pont que nous traversons vers la Tunisie dont nous rêvons."',
    explore: 'Explorer les Manuscrits',
    origin: 'TUNISIA',
    originLabel: 'Origine Culturelle',
    core: 'SOCIOLOGIE',
    coreLabel: 'Noyau Académique',
    identity: 'Identité',
    bio: '"Chercheuse spécialisée dans l\'analyse des transformations sociologiques, alliant rigueur académique et profondeur narrative."'
  }
};

const Hero: React.FC<HeroProps> = ({ onExplore, language = 'ar' }) => {
  const t = translations[language];
  const isRtl = language === 'ar';

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Immersive Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-amber-500/10 dark:from-amber-500/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/20 dark:bg-amber-500/10 blur-[120px] rounded-full"></div>
      
      <div className="container mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Text Content */}
        <div className={`lg:col-span-7 space-y-10 order-2 lg:order-1 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className={`inline-flex items-center gap-3 px-5 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-amber-600 dark:text-amber-500 text-[11px] font-bold tracking-widest backdrop-blur-md ${!isRtl && 'flex-row-reverse'}`}
            >
              {t.subtitle}
              <Sparkles size={12} className="animate-pulse" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col gap-2"
            >
              <span className="text-2xl md:text-3xl font-medium text-slate-500 dark:text-gray-400 tracking-wide">{t.titlePrefix}</span>
              <span className="text-6xl md:text-8xl font-black leading-[1] text-amber-600 dark:text-luxury dark:gold-glow">
                {t.name}
              </span>
            </motion.h1>
          </div>
          
          <div className="relative">
            <div className={`absolute top-0 bottom-0 w-1 bg-gradient-to-b from-amber-500 to-transparent opacity-40 ${isRtl ? '-right-4' : '-left-4'}`}></div>
            <motion.p 
              initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className={`text-lg md:text-xl text-slate-600 dark:text-gray-400 leading-relaxed max-w-2xl font-normal ${isRtl ? 'pr-8' : 'pl-8'}`}
            >
              {t.quote}
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap items-center gap-6 pt-4"
          >
            <button 
              onClick={onExplore}
              className="px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-black hover:bg-amber-600 dark:hover:bg-amber-600 hover:text-white rounded-2xl font-bold text-sm flex items-center transition-all shadow-xl dark:shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:shadow-amber-500/40 group"
            >
              {t.explore}
              <ArrowLeft className={`mx-4 transition-transform duration-500 ${isRtl ? 'group-hover:translate-x-3' : 'rotate-180 group-hover:-translate-x-3'}`} />
            </button>
            
            <div className="flex items-center gap-6">
               <a href="https://www.instagram.com/raja.chaabani?igsh=Y3FuYWhzcjZoMzd5&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white dark:bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-50 dark:hover:bg-amber-500/20 transition-all group border border-slate-200 dark:border-white/10">
                 <Instagram size={20} className="text-slate-400 dark:text-gray-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors" />
               </a>
               <a href="https://wa.me/905411103001" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white dark:bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-50 dark:hover:bg-amber-500/20 transition-all group border border-slate-200 dark:border-white/10">
                 <Phone size={20} className="text-slate-400 dark:text-gray-400 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors" />
               </a>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <div className="flex items-center gap-10 pt-8 border-t border-slate-200 dark:border-white/5">
             <div className="group">
                <span className="text-sm font-black outfit-font tracking-[0.3em] text-amber-600 dark:text-amber-500 uppercase block mb-1">{t.origin}</span>
                <span className="text-[10px] text-slate-500 dark:text-gray-600 font-bold group-hover:text-slate-700 dark:group-hover:text-gray-400 transition-colors uppercase">{t.originLabel}</span>
             </div>
             <div className="w-px h-10 bg-slate-200 dark:bg-white/10"></div>
             <div className="group">
                <span className="text-sm font-black outfit-font tracking-[0.3em] text-amber-600 dark:text-amber-500 uppercase block mb-1">{t.core}</span>
                <span className="text-[10px] text-slate-500 dark:text-gray-600 font-bold group-hover:text-slate-700 dark:group-hover:text-gray-400 transition-colors uppercase">{t.coreLabel}</span>
             </div>
          </div>
        </div>
        
        {/* Portrait Side */}
        <div className="lg:col-span-5 relative order-1 lg:order-2 flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-full max-w-sm aspect-[3/4] perspective-3000"
          >
             {/* Floating Geometry */}
             <div className="absolute -top-10 -right-10 w-40 h-40 border border-amber-500/20 rounded-full animate-spin-slow"></div>
             <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber-500/10 dark:bg-amber-500/5 rounded-3xl rotate-12 blur-xl"></div>
             
             <div className="relative z-10 w-full h-full rounded-[3.5rem] overflow-hidden shadow-2xl dark:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-slate-200 dark:border-white/10 group bg-slate-100 dark:bg-black">
                {/* Monochrome Profile Portrait */}
                <img 
                  src="/profile.jpg" 
                  alt="Raja Chaabani Profile" 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>
                
                {/* Floating Bio Card */}
                <div className="absolute bottom-10 inset-x-8">
                   <div className="bg-white/90 dark:bg-white/5 p-8 rounded-3xl border border-white/20 dark:border-white/10 backdrop-blur-3xl translate-y-6 group-hover:translate-y-0 transition-all duration-1000 shadow-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[9px] font-black text-amber-600 dark:text-amber-500 tracking-[0.5em] uppercase">{t.identity}</span>
                        <div className="flex gap-1.5">
                          <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
                          <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-white/20 rounded-full"></div>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-800 dark:text-white/90 font-medium">
                        {t.bio}
                      </p>
                   </div>
                </div>
             </div>
             
             {/* Decorative Elements */}
             <div className="absolute -inset-6 border border-amber-500/20 dark:border-amber-500/10 rounded-[4rem] -z-10 rotate-2 group-hover:rotate-0 transition-transform duration-1000"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
