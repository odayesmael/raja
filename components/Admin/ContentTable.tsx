import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Edit2, Trash2, Eye, EyeOff, Star, BookOpen } from 'lucide-react';
import { ContentItem, ContentType } from '../../types';

interface ContentTableProps {
  items: ContentItem[];
  onEdit: (item: ContentItem) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const getTypeLabel = (type: ContentType): string => {
  switch (type) {
    case ContentType.NOVEL: return '🎭 رواية';
    case ContentType.RESEARCH: return '🔬 بحث';
    case ContentType.ARTICLE: return '📝 مقالة';
    case ContentType.BOOK: return '📚 كتاب';
    default: return type;
  }
};

const ContentTable: React.FC<ContentTableProps> = ({ items, onEdit, onDelete, onToggleStatus }) => {
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  return (
    <div className="bg-white dark:bg-black/40 border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5">
              <th className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">
                العنوان
              </th>
              <th className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">
                النوع
              </th>
              <th className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">
                السنة
              </th>
              <th className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">
                التقييم
              </th>
              <th className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">
                الحالة
              </th>
              <th className="px-6 py-4 text-right text-sm font-bold text-slate-900 dark:text-white">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-10 h-14 object-cover rounded-lg"
                        onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }}
                      />
                    ) : null}
                    {!item.coverImage && (
                      <div className="w-10 h-14 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                        <BookOpen size={16} className="text-amber-500/50" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-bold text-slate-900 dark:text-white line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-gray-500 line-clamp-1">
                        {item.author}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-gray-300">
                  {getTypeLabel(item.type)}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-gray-300">
                  {item.year}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-amber-500 fill-amber-500" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.rating}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onToggleStatus(item.id)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      item.status === 'PUBLISHED'
                        ? 'bg-green-500/20 text-green-700 dark:text-green-400'
                        : item.status === 'DRAFT'
                        ? 'bg-blue-500/20 text-blue-700 dark:text-blue-400'
                        : 'bg-slate-500/20 text-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {item.status === 'PUBLISHED' ? (
                      <>
                        <Eye size={14} />
                        منشور
                      </>
                    ) : item.status === 'DRAFT' ? (
                      <>
                        <EyeOff size={14} />
                        مسودة
                      </>
                    ) : (
                      <>
                        <EyeOff size={14} />
                        مخفي
                      </>
                    )}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onEdit(item)}
                      className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                    >
                      <Edit2 size={16} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setConfirmDelete(item.id)}
                      className="p-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {items.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-slate-500 dark:text-gray-500 text-lg">
            لا توجد محتويات حالياً. ابدأ بإضافة محتوى جديد! 📚
          </p>
        </div>
      )}

      {/* نافذة تأكيد الحذف */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-black border border-slate-200 dark:border-white/10 rounded-2xl p-8 max-w-sm mx-4"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                تأكيد الحذف
              </h3>
              <p className="text-slate-600 dark:text-gray-400 mb-6">
                هل أنت متأكد من رغبتك في حذف هذا المحتوى؟ هذا الإجراء لا يمكن التراجع عنه.
              </p>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    onDelete(confirmDelete);
                    setConfirmDelete(null);
                  }}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
                >
                  حذف
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setConfirmDelete(null)}
                  className="flex-1 px-4 py-2 bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white font-bold rounded-lg hover:bg-slate-300 dark:hover:bg-white/20 transition-colors"
                >
                  إلغاء
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContentTable;
