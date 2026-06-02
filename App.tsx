
import React, { useState, useEffect } from 'react';
import { Globe, Instagram, Phone, MapPin, Sparkles, MessageSquare, BookOpen, Star, ArrowLeft, ArrowRight, User, Menu, X, Box, Zap, Calendar, Heart, ChevronRight, Mail, Moon, Sun, Languages, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContentItem, ContentType } from './types';
import Hero from './components/Hero';
import Library from './components/Library';
import ContentReader from './components/ContentReader';
import AnalysisPanel from './components/AnalysisPanel';
import BookingSection from './components/BookingSection';
import AdminDashboard from './components/Admin/AdminDashboard';

const translations = {
  ar: {
    home: 'الرئيسية',
    library: 'المكتبة',
    booking: 'الحجز',
    about: 'عن الكاتبة',
    newsletter: 'النشرة البريدية',
    backToLibrary: 'العودة للمكتبة',
    aboutTitle: 'عن رجاء شعباني',
    aboutText: '"باحثة وكاتبة تونسية، يتركز عملها على تفكيك البنى الاجتماعية واستعادة الذاكرة الثقافية للمغرب الكبير. تهدف من خلال أعمالها إلى جسر الهوة بين الأصالة التاريخية وتحديات الحداثة الرقمية."',
    rights: '© 2026 جميع الحقوق محفوظة',
    slogan: 'فكر . ثقافة . مستقبل'
  },
  en: {
    home: 'Home',
    library: 'Library',
    booking: 'Booking',
    about: 'About',
    newsletter: 'Newsletter',
    backToLibrary: 'Back to Library',
    aboutTitle: 'About Raja Chaabani',
    aboutText: '"A Tunisian researcher and writer, her work focuses on deconstructing social structures and restoring the cultural memory of the Maghreb. Through her work, she aims to bridge the gap between historical authenticity and the challenges of digital modernity."',
    rights: '© 2026 ALL RIGHTS RESERVED',
    slogan: 'Thought . Culture . Future'
  },
  fr: {
    home: 'Accueil',
    library: 'Bibliothèque',
    booking: 'Réservation',
    about: 'À propos',
    newsletter: 'Newsletter',
    backToLibrary: 'Retour à la bibliothèque',
    aboutTitle: 'À propos de Raja Chaabani',
    aboutText: '"Chercheuse et écrivaine tunisienne, son travail se concentre sur la déconstruction des structures sociales et la restauration de la mémoire culturelle du Maghreb. À travers son travail, elle vise à combler le fossé entre l\'authenticité historique et les défis de la modernité numérique."',
    rights: '© 2026 TOUS DROITS RÉSERVÉS',
    slogan: 'Pensée . Culture . Avenir'
  }
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'library' | 'booking' | 'about'>('home');
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [language, setLanguage] = useState<'ar' | 'en' | 'fr'>('ar');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(window.location.hash === '#/admin');

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminMode(window.location.hash === '#/admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const navigateTo = (tab: 'home' | 'library' | 'booking' | 'about') => {
    setActiveTab(tab);
    setSelectedItem(null);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectItem = (item: ContentItem) => {
    setSelectedItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const t = translations[language];

  if (isAdminMode) {
    return <AdminDashboard onBack={() => { setIsAdminMode(false); window.location.hash = ''; }} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-white selection:bg-amber-500/30 selection:text-amber-900 dark:selection:text-amber-200 overflow-x-hidden transition-colors duration-500">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-8 py-6 ${scrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-2xl border-b border-slate-200 dark:border-white/5 py-4 shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-12">
            <div className="text-2xl font-black outfit-font tracking-tighter text-amber-600 dark:text-luxury dark:gold-glow cursor-pointer" onClick={() => navigateTo('home')}>
              RAJA CHAABANI
            </div>
            <div className="hidden md:flex items-center gap-8">
              {['home', 'library', 'booking', 'about'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => navigateTo(tab as any)}
                  className={`text-[15px] font-bold tracking-wide transition-all hover:text-amber-600 dark:hover:text-amber-500 ${activeTab === tab ? 'text-amber-600 dark:text-amber-500' : 'text-slate-500 dark:text-gray-400'}`}
                >
                  {t[tab as keyof typeof t]}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Admin Button */}
            <button
              onClick={() => { setIsAdminMode(true); window.location.hash = '#/admin'; }}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-amber-600 dark:text-amber-500"
              title="لوحة التحكم"
            >
              <BarChart3 size={18} />
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)} 
                className="flex items-center gap-2 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gray-400"
              >
                <Languages size={20} />
                <span className="text-xs font-bold uppercase">{language}</span>
              </button>
              
              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-2 right-0 bg-white dark:bg-black border border-slate-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden min-w-[120px]"
                  >
                    <button onClick={() => { setLanguage('ar'); setIsLangMenuOpen(false); }} className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors ${language === 'ar' ? 'text-amber-600 font-bold' : 'text-slate-600 dark:text-gray-300'}`}>العربية</button>
                    <button onClick={() => { setLanguage('en'); setIsLangMenuOpen(false); }} className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors ${language === 'en' ? 'text-amber-600 font-bold' : 'text-slate-600 dark:text-gray-300'}`}>English</button>
                    <button onClick={() => { setLanguage('fr'); setIsLangMenuOpen(false); }} className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors ${language === 'fr' ? 'text-amber-600 font-bold' : 'text-slate-600 dark:text-gray-300'}`}>Français</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gray-400">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="hidden lg:flex items-center gap-3 px-6 py-3 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-2xl transition-all group">
              <Mail size={16} className="text-amber-600 dark:text-amber-500" />
              <span className="text-[11px] font-bold tracking-wide text-slate-700 dark:text-white">{t.newsletter}</span>
            </button>
            <button className="md:hidden text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-white/95 dark:bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-12"
          >
            <button className="absolute top-8 right-8 text-slate-500 dark:text-gray-400" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            {['home', 'library', 'booking', 'about'].map((tab) => (
              <button
                key={tab}
                onClick={() => navigateTo(tab as any)}
                className={`text-3xl font-black tracking-wide ${activeTab === tab ? 'text-amber-600 dark:text-amber-500' : 'text-slate-900 dark:text-white'}`}
              >
                {t[tab as keyof typeof t]}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {selectedItem ? (
            <motion.div 
              key="reader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 px-8 max-w-7xl mx-auto pb-24"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="flex items-center gap-3 text-[10px] font-black text-amber-600 dark:text-amber-500 uppercase tracking-widest mb-12 hover:translate-x-[-8px] transition-transform group"
              >
                <ArrowRight size={16} className="rtl:rotate-180" /> {t.backToLibrary}
              </button>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-8">
                  <ContentReader item={selectedItem} language={language} />
                </div>
                <div className="lg:col-span-4 h-full">
                  <AnalysisPanel item={selectedItem} language={language} />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.5 }}
            >
              {activeTab === 'home' && (
                <>
                  <Hero onExplore={() => setActiveTab('library')} language={language} />
                  <Library onSelect={handleSelectItem} language={language} />
                </>
              )}
              {activeTab === 'library' && (
                <div className="pt-24">
                  <Library onSelect={handleSelectItem} language={language} />
                </div>
              )}
              {activeTab === 'booking' && (
                <div className="pt-24">
                  <BookingSection language={language} />
                </div>
              )}
              {activeTab === 'about' && (
                <div className="pt-48 pb-24 px-8 max-w-4xl mx-auto text-center space-y-12">
                  <h2 className="text-7xl font-black text-amber-600 dark:text-luxury">{t.aboutTitle}</h2>
                  <p className="text-2xl text-slate-600 dark:text-gray-400 leading-relaxed">
                    {t.aboutText}
                  </p>
                  <div className="flex justify-center gap-8 pt-8">
                    <div className="bg-white dark:bg-white/5 p-8 rounded-[2rem] border border-slate-200 dark:border-white/10 flex flex-col items-center gap-4 shadow-xl">
                      <MapPin className="text-amber-600 dark:text-amber-500" size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-700 dark:text-white">Tunis, Tunisia</span>
                    </div>
                    <div className="bg-white dark:bg-white/5 p-8 rounded-[2rem] border border-slate-200 dark:border-white/10 flex flex-col items-center gap-4 shadow-xl">
                      <Globe className="text-amber-600 dark:text-amber-500" size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-700 dark:text-white">Sociology Researcher</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-white/5 py-24 px-8 bg-slate-100 dark:bg-transparent">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-right">
            <div className="text-3xl font-black text-amber-600 dark:text-luxury mb-4">رجاء شعباني</div>
            <p className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-[0.2em]">{t.slogan}</p>
          </div>
          <div className="flex gap-12">
            <a href="https://www.instagram.com/raja.chaabani?igsh=Y3FuYWhzcjZoMzd5&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-slate-400 dark:text-gray-600 hover:text-amber-600 dark:hover:text-amber-500 transition-colors"><Instagram size={24}/></a>
            <a href="https://wa.me/905411103001" target="_blank" rel="noopener noreferrer" className="text-slate-400 dark:text-gray-600 hover:text-amber-600 dark:hover:text-amber-500 transition-colors"><Phone size={24}/></a>
            <a href="#" className="text-slate-400 dark:text-gray-600 hover:text-amber-600 dark:hover:text-amber-500 transition-colors"><Mail size={24}/></a>
          </div>
          <div className="text-[10px] font-bold text-slate-400 dark:text-gray-700 uppercase tracking-widest">
            {t.rights}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
