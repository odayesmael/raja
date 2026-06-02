
import React, { useState } from 'react';
import { BookOpen, MessageCircle, Star, Send, Globe, Heart, ShieldCheck, Feather, Hash, Calendar, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContentItem, ContentType } from '../types';

const panelTranslations = {
  ar: { about: 'عن العمل', discussion: 'نقاش فكري', sources: 'المصادر', author: 'الكاتبة', year: 'سنة النشر', tags: 'الوسوم', rating: 'تقييم العمل', rateNow: 'قيّم الآن', reply: 'رد', placeholder: 'أضف مساهمتك الفكرية...', source: 'المصدر الأصلي', synced: 'تمت المزامنة الرقمية بتاريخ 1 يناير 2026', documentation: 'توثيق الباحثة', license: 'هذا المحتوى مرخص تحت المشاع الإبداعي', type: 'النوع', pages: 'صفحات متاحة للقراءة', novel: 'رواية', research: 'بحث أكاديمي', article: 'مقالة', book: 'كتاب', content: 'محتوى', commenter: 'د. يوسف الأحمدي', commenterRole: 'باحث أكاديمي', comment: 'المغرب يمثل اليوم حالة سوسيولوجية فريدة تجمع بين الحداثة التنظيمية واستعادة المجد التاريخي عبر بوابة الرياضة.' },
  en: { about: 'About', discussion: 'Discussion', sources: 'Sources', author: 'Author', year: 'Year', tags: 'Tags', rating: 'Rating', rateNow: 'Rate Now', reply: 'Reply', placeholder: 'Share your thoughts...', source: 'Original Source', synced: 'Digitally synced on January 1, 2026', documentation: 'Author Documentation', license: 'This content is licensed under Creative Commons', type: 'Type', pages: 'pages available to read', novel: 'Novel', research: 'Academic Research', article: 'Article', book: 'Book', content: 'Content', commenter: 'Dr. Youssef Al-Ahmadi', commenterRole: 'Academic Researcher', comment: 'Morocco today represents a unique sociological case combining organizational modernity with the restoration of historical glory through sports.' },
  fr: { about: 'À propos', discussion: 'Discussion', sources: 'Sources', author: 'Auteure', year: 'Année', tags: 'Tags', rating: 'Évaluation', rateNow: 'Évaluer', reply: 'Répondre', placeholder: 'Partagez vos réflexions...', source: 'Source Originale', synced: 'Synchronisé numériquement le 1er janvier 2026', documentation: 'Documentation Auteure', license: 'Ce contenu est sous licence Creative Commons', type: 'Type', pages: 'pages disponibles à lire', novel: 'Roman', research: 'Recherche Académique', article: 'Article', book: 'Livre', content: 'Contenu', commenter: 'Dr. Youssef Al-Ahmadi', commenterRole: 'Chercheur Académique', comment: 'Le Maroc représente aujourd\'hui un cas sociologique unique combinant modernité organisationnelle et restauration de la gloire historique à travers le sport.' },
};

interface AnalysisPanelProps {
  item: ContentItem;
  language?: 'ar' | 'en' | 'fr';
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ item, language = 'ar' }) => {
  const [activeSubTab, setActiveSubTab] = useState<'about' | 'discussion' | 'sources'>('about');
  const t = panelTranslations[language];
  const typeLabel = item.type === ContentType.NOVEL ? t.novel : item.type === ContentType.RESEARCH ? t.research : item.type === ContentType.ARTICLE ? t.article : item.type === ContentType.BOOK ? t.book : t.content;

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex p-1.5 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 backdrop-blur-xl">
        {['about', 'discussion', 'sources'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab as any)}
            className={`flex-1 py-2.5 rounded-xl text-[11px] font-bold transition-all ${activeSubTab === tab ? 'bg-amber-600 text-white shadow-lg' : 'text-slate-500 dark:text-gray-500 hover:text-slate-700 dark:hover:text-gray-300'}`}
          >
            {tab === 'about' ? t.about : tab === 'discussion' ? t.discussion : t.sources}
          </button>
        ))}
      </div>

      <div className="flex-grow bg-white dark:bg-white/5 rounded-[2rem] p-8 border border-slate-200 dark:border-white/5 overflow-hidden flex flex-col shadow-xl dark:shadow-none">
        <AnimatePresence mode="wait">
          {activeSubTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 overflow-y-auto h-full"
            >
              <div className="flex items-center gap-2 mb-1">
                <Feather size={16} className="text-amber-500" />
                <span className={`px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold border border-amber-500/20`}>
                  {typeLabel}
                </span>
              </div>

              <h2 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">
                {language !== 'ar' && item.titleEn ? item.titleEn : item.title}
              </h2>

              <div className="max-h-40 overflow-y-auto border-r-2 border-amber-500/20 pr-4">
                <p className="text-sm text-slate-600 dark:text-gray-300 leading-[1.9]">
                  {language !== 'ar' && item.descriptionEn ? item.descriptionEn : item.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <User size={14} className="text-amber-500" />
                    <span className="text-[10px] font-bold text-slate-500 dark:text-gray-500">{t.author}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.author}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={14} className="text-amber-500" />
                    <span className="text-[10px] font-bold text-slate-500 dark:text-gray-500">{t.year}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.year}</p>
                </div>
              </div>

              {item.tags && item.tags.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Hash size={14} className="text-amber-500" />
                    <span className="text-[10px] font-bold text-slate-500 dark:text-gray-500">{t.tags}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 px-3 py-1.5 rounded-lg border border-amber-500/20">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeSubTab === 'discussion' && (
            <motion.div
              key="discussion"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full"
            >
              <div className="flex-grow space-y-4 overflow-y-auto mb-6">
                {[1, 2].map((msg) => (
                  <div key={msg} className="group p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-amber-500/20 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-purple-600"></div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{t.commenter}</span>
                      </div>
                      <span className="text-[9px] text-slate-500 dark:text-gray-600 font-bold">{t.commenterRole}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">{t.comment}</p>
                    <div className="flex gap-4 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-[9px] font-bold text-amber-600 dark:text-amber-500">{t.reply}</button>
                      <button className="text-[9px] font-bold text-slate-500 dark:text-gray-500 flex items-center gap-1"><Heart size={10}/> 24</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t.placeholder}
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-amber-500 outline-none transition-all pl-14 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500"
                />
                <button className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center hover:bg-amber-700 dark:hover:bg-amber-500 transition-colors text-white">
                  <Send size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {activeSubTab === 'sources' && (
            <motion.div
              key="sources"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {item.sourceName && (
                <div className="p-6 bg-amber-50 dark:bg-amber-600/5 rounded-2xl border border-amber-200 dark:border-amber-500/10 flex items-center gap-5 group cursor-pointer hover:bg-amber-100 dark:hover:bg-amber-600/10 transition-all">
                  <div className="w-12 h-12 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-500 group-hover:scale-110 transition-transform shadow-sm dark:shadow-none">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{t.source}: {item.sourceName}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-gray-500">{t.synced}</p>
                  </div>
                </div>
              )}
              <div className="p-6 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-5">
                <div className="w-12 h-12 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm dark:shadow-none">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{t.documentation}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-gray-500">{t.license}</p>
                </div>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-5">
                <div className="w-12 h-12 bg-white dark:bg-white/5 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-500 shadow-sm dark:shadow-none">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{t.type}: {typeLabel}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-gray-500">{item.pages?.length || 0} {t.pages}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-white dark:bg-white/5 rounded-[2rem] border border-slate-200 dark:border-white/5 flex items-center justify-between shadow-xl dark:shadow-none">
        <div className="flex flex-col">
          <span className="text-[9px] font-bold text-slate-500 dark:text-gray-500 tracking-widest mb-1">{t.rating}</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-slate-900 dark:text-white">{item.rating}</span>
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} className={i <= Math.round(item.rating) ? "fill-amber-500 text-amber-500" : "text-gray-300 dark:text-gray-600"} />)}
            </div>
          </div>
        </div>
        <button className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-black rounded-xl font-bold text-[11px] hover:bg-amber-600 dark:hover:bg-amber-500 hover:text-white dark:hover:text-white transition-all">{t.rateNow}</button>
      </div>
    </div>
  );
};

export default AnalysisPanel;
