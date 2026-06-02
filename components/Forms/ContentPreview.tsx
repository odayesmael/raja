import React from 'react';
import { Star } from 'lucide-react';

interface ContentPreviewProps {
  title: string;
  description: string;
  coverImage: string;
  rating: number;
  year: number;
  tags: string[];
  type: string;
}

const ContentPreview: React.FC<ContentPreviewProps> = ({
  title,
  description,
  coverImage,
  rating,
  year,
  tags,
  type,
}) => {
  const typeEmoji = {
    NOVEL: '🎭',
    RESEARCH: '🔬',
    ARTICLE: '📝',
    BOOK: '📚',
  }[type as keyof typeof typeEmoji] || '📖';

  return (
    <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {/* الصورة */}
        <div className="md:col-span-1">
          {coverImage ? (
            <img
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover min-h-[300px]"
            />
          ) : (
            <div className="w-full h-[300px] bg-gradient-to-br from-slate-200 to-slate-300 dark:from-white/10 dark:to-white/5 flex items-center justify-center">
              <span className="text-5xl">📖</span>
            </div>
          )}
        </div>

        {/* المعلومات */}
        <div className="md:col-span-2 p-8 space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                {typeEmoji} {type}
              </span>
              <span className="text-xs text-slate-500 dark:text-gray-500">
                {year}
              </span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
              {title || 'عنوان غير محدد'}
            </h3>
          </div>

          {/* التقييم */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={`${
                    i < Math.round(rating)
                      ? 'text-amber-500 fill-amber-500'
                      : 'text-slate-300 dark:text-slate-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              {rating}
            </span>
          </div>

          {/* الوصف */}
          <p className="text-slate-700 dark:text-gray-300 leading-relaxed line-clamp-4">
            {description || 'لم يتم إدخال وصف بعد'}
          </p>

          {/* العلامات */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-white/10">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-amber-600/20 text-amber-700 dark:text-amber-400 text-xs font-bold rounded-full border border-amber-500/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentPreview;
