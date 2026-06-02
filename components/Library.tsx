
import React, { useState, useEffect } from 'react';
import { Star, Filter, LayoutGrid, List, Globe, ExternalLink, Zap, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { ContentItem, ContentType, PublishStatus } from '../types';
import { useContent } from '../hooks/useContent';
import { DEFAULT_CONTENT } from '../data/defaultContent';
import { storage } from '../utils';

const PLACEHOLDER_IMAGE = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="560" fill="none"><rect width="400" height="560" fill="#1a1a1a"/><rect x="140" y="220" width="120" height="120" rx="24" fill="#d9770615" stroke="#d9770630" stroke-width="2"/><path d="M182 268h36M188 280h24M182 292h36" stroke="#d97706" stroke-width="2" stroke-linecap="round" opacity=".4"/></svg>');

const libraryTranslations = {
  ar: { badge: 'الإصدارات الرقمية 2026', title: 'المعرض الفكري', subtitle: 'تصفح النتاج الفكري والأدبي للباحثة رجاء شعباني، من الروايات الملحمية إلى الأبحاث السوسيولوجية العميقة.', all: 'الكل', novels: 'روايات', research: 'أبحاث', books: 'كتب', articles: 'مقالات' },
  en: { badge: 'Digital Editions 2026', title: 'The Intellectual Gallery', subtitle: 'Browse the intellectual and literary works of researcher Raja Chaabani, from epic novels to deep sociological research.', all: 'All', novels: 'Novels', research: 'Research', books: 'Books', articles: 'Articles' },
  fr: { badge: 'Éditions Numériques 2026', title: 'La Galerie Intellectuelle', subtitle: 'Parcourez les œuvres intellectuelles et littéraires de la chercheuse Raja Chaabani, des romans épiques aux recherches sociologiques profondes.', all: 'Tout', novels: 'Romans', research: 'Recherche', books: 'Livres', articles: 'Articles' },
};

interface LibraryProps {
  onSelect: (item: ContentItem) => void;
  language?: 'ar' | 'en' | 'fr';
}

const Library: React.FC<LibraryProps> = ({ onSelect, language = 'ar' }) => {
  const t = libraryTranslations[language];
  const [filter, setFilter] = useState<ContentType | 'ALL'>('ALL');
  const { items, loading } = useContent();
  const [initialized, setInitialized] = useState(false);

  // تهيئة البيانات الافتراضية إذا كانت قائمة المحتوى فارغة
  useEffect(() => {
    if (!loading && !initialized) {
      const currentItems = storage.getContent();
      if (currentItems.length === 0) {
        DEFAULT_CONTENT.forEach(item => storage.addContent(item));
      } else {
        const needsUpdate = currentItems.some((ci: any) => ci.id?.startsWith('content_default_') && !ci.titleEn);
        if (needsUpdate) {
          DEFAULT_CONTENT.forEach(def => {
            const existing = currentItems.find((ci: any) => ci.id === def.id);
            if (existing && !existing.titleEn) {
              storage.updateContent(def.id, { titleEn: def.titleEn, descriptionEn: def.descriptionEn, pagesEn: def.pagesEn, tagsEn: def.tagsEn });
            }
          });
        }
      }
      setInitialized(true);
    }
  }, [loading, initialized]);

  // الحصول على المحتوى المنشور فقط
  const publishedItems = items.filter(item => item.status === PublishStatus.PUBLISHED);

  const filteredItems = filter === 'ALL'
    ? publishedItems
    : publishedItems.filter(item => item.type === filter);

  return (
    <section className="px-6 max-w-7xl mx-auto py-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-20">
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-500 text-[9px] font-black uppercase tracking-widest"
          >
            <BookOpen size={10} /> {t.badge}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-black text-slate-900 dark:text-white leading-tight"
          >
            {t.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-gray-400 text-lg max-w-xl font-light"
          >
            {t.subtitle}
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 bg-slate-100 dark:bg-white/5 p-2 rounded-3xl border border-slate-200 dark:border-white/10 backdrop-blur-xl"
        >
          {['ALL', ...Object.values(ContentType)].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === type 
                  ? 'bg-amber-600 text-white shadow-xl shadow-amber-900/30 scale-105' 
                  : 'text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5'
              }`}
            >
              {type === 'ALL' ? t.all :
               type === ContentType.NOVEL ? t.novels :
               type === ContentType.RESEARCH ? t.research :
               type === ContentType.BOOK ? t.books : t.articles}
            </button>
          ))}
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
        {filteredItems.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            onClick={() => onSelect(item)}
            className="group cursor-pointer perspective-1000"
          >
            <div className="relative aspect-[3/4.5] rounded-[2.5rem] overflow-hidden mb-8 border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-700 group-hover:shadow-amber-500/20 group-hover:-translate-y-4 group-hover:rotate-1">
              <img
                src={item.coverImage || PLACEHOLDER_IMAGE}
                alt={item.title}
                className={`w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 ${item.coverImage ? 'grayscale group-hover:grayscale-0' : ''}`}
                onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMAGE; }}
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity"></div>
              
              {item.sourceName && (
                <div className="absolute top-6 right-6 flex items-center gap-2 bg-black/80 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/10 text-[9px] font-black text-amber-500 uppercase tracking-widest">
                  <Globe size={12} />
                  {item.sourceName}
                </div>
              )}

              <div className="absolute top-6 left-6 flex items-center bg-amber-600 px-3 py-1.5 rounded-2xl text-white text-[10px] font-black shadow-lg">
                <Star size={10} className="fill-white ml-1.5" />
                {item.rating}
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex flex-wrap gap-2 mb-4">
                   {(language !== 'ar' && item.tagsEn ? item.tagsEn : item.tags).map(tag => (
                     <span key={tag} className="text-[8px] font-black uppercase tracking-widest bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-gray-200 group-hover:text-white transition-colors">#{tag}</span>
                   ))}
                </div>
                <h3 className="text-3xl font-black text-white mb-2 leading-none group-hover:text-amber-400 transition-colors">{language !== 'ar' && item.titleEn ? item.titleEn : item.title}</h3>
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <span>{item.type}</span>
                  <span className="w-1 h-1 bg-amber-500 rounded-full"></span>
                  <span>{item.year}</span>
                </div>
              </div>

              {/* Hover Action */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-amber-600/20 backdrop-blur-sm">
                 <div className="w-20 h-20 rounded-full bg-amber-600 flex items-center justify-center text-white shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500 delay-100">
                    {item.externalUrl ? <ExternalLink size={32} /> : <Zap size={32} />}
                 </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Library;
