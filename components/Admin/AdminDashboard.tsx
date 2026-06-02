import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Search, Plus, BarChart3, Eye } from 'lucide-react';
import { ContentItem, PublishStatus, ContentType } from '../../types';
import { storage, calculateStats, searchAndFilter, validateContent, generateId } from '../../utils';
import { useAuth } from '../../hooks/useAuth';
import AdminHeader from './AdminHeader';
import StatsCard from './StatsCard';
import ContentTable from './ContentTable';
import ImageUpload from '../Forms/ImageUpload';
import ContentPreview from '../Forms/ContentPreview';
import LoginPage from './LoginPage';

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const { login, logout, isAuthenticated, getUsername } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(!isAuthenticated());
  const [items, setItems] = useState<ContentItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<ContentItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<ContentType | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<PublishStatus | 'ALL'>('ALL');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    type: ContentType.NOVEL,
    description: '',
    author: 'رجاء شعباني',
    year: new Date().getFullYear(),
    rating: 5,
    tags: '',
    coverImage: '',
    status: PublishStatus.PUBLISHED as PublishStatus
  });
  const [formErrors, setFormErrors] = useState<string[]>([]);

  // تحميل البيانات عند الدخول
  useEffect(() => {
    const savedItems = storage.getContent();
    setItems(savedItems);
    applyFilters(savedItems, searchQuery, typeFilter, statusFilter);
  }, []);

  // تطبيق الفلاتر
  const applyFilters = (itemsToFilter: ContentItem[], query: string, type: ContentType | 'ALL', status: PublishStatus | 'ALL') => {
    let filtered = itemsToFilter;

    if (query) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (type !== 'ALL') {
      filtered = filtered.filter(item => item.type === type);
    }

    if (status !== 'ALL') {
      filtered = filtered.filter(item => item.status === status);
    }

    setFilteredItems(filtered);
  };

  // معالج البحث
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(items, query, typeFilter, statusFilter);
  };

  // معالج تغيير النوع
  const handleTypeFilter = (type: ContentType | 'ALL') => {
    setTypeFilter(type);
    applyFilters(items, searchQuery, type, statusFilter);
  };

  // معالج تغيير الحالة
  const handleStatusFilter = (status: PublishStatus | 'ALL') => {
    setStatusFilter(status);
    applyFilters(items, searchQuery, typeFilter, status);
  };

  // معالج إضافة محتوى
  const handleAddContent = () => {
    const validation = validateContent(formData);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    const newItem: ContentItem = {
      id: generateId(),
      title: formData.title,
      type: formData.type as ContentType,
      description: formData.description,
      author: formData.author,
      year: formData.year,
      rating: formData.rating,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
      coverImage: formData.coverImage,
      status: formData.status,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    if (editingItem) {
      // تحديث
      const updatedItems = items.map(item =>
        item.id === editingItem.id ? { ...newItem, id: editingItem.id, createdAt: editingItem.createdAt, updatedAt: new Date() } : item
      );
      setItems(updatedItems);
      storage.saveContent(updatedItems);
      setEditingItem(null);
    } else {
      // إضافة جديد
      const newItems = [...items, newItem];
      setItems(newItems);
      storage.saveContent(newItems);
    }

    applyFilters(editingItem ? items : [...items, newItem], searchQuery, typeFilter, statusFilter);
    resetForm();
    setShowAddForm(false);
  };

  // معالج التعديل
  const handleEdit = (item: ContentItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      type: item.type,
      description: item.description,
      author: item.author,
      year: item.year,
      rating: item.rating,
      tags: item.tags.join(', '),
      coverImage: item.coverImage,
      status: item.status
    });
    setShowAddForm(true);
    setFormErrors([]);
  };

  // معالج الحذف
  const handleDelete = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    storage.deleteContent(id);
    applyFilters(newItems, searchQuery, typeFilter, statusFilter);
  };

  // معالج تغيير الحالة
  const handleToggleStatus = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      const newStatus = item.status === PublishStatus.PUBLISHED ? PublishStatus.DRAFT : PublishStatus.PUBLISHED;
      storage.updateContent(id, { status: newStatus });
      const newItems = items.map(i => i.id === id ? { ...i, status: newStatus } : i);
      setItems(newItems);
      applyFilters(newItems, searchQuery, typeFilter, statusFilter);
    }
  };

  // إعادة تعيين النموذج
  const resetForm = () => {
    setFormData({
      title: '',
      type: ContentType.NOVEL,
      description: '',
      author: 'رجاء شعباني',
      year: new Date().getFullYear(),
      rating: 5,
      tags: '',
      coverImage: '',
      status: PublishStatus.PUBLISHED
    });
    setFormErrors([]);
    setEditingItem(null);
  };

  const stats = calculateStats(items);

  // إذا لم يكن المستخدم مسجلاً دخول، عرض نموذج تسجيل الدخول
  if (isLoginMode) {
    return (
      <LoginPage
        onLogin={(password, username) => {
          const success = login(password, username);
          if (success) {
            setIsLoginMode(false);
          }
          return success;
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505]">
      <AdminHeader
        onBack={onBack}
        onLogout={() => {
          logout();
          setIsLoginMode(true);
        }}
        username={getUsername()}
      />

      <div className="px-8 py-12 max-w-7xl mx-auto">
        {/* الإحصائيات */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <StatsCard
            title="إجمالي المحتويات"
            value={stats.totalContent}
            icon={BookOpen}
            color="amber"
            index={0}
          />
          <StatsCard
            title="الروايات"
            value={stats.totalNovels}
            icon={BookOpen}
            color="blue"
            index={1}
          />
          <StatsCard
            title="الأبحاث"
            value={stats.totalResearch}
            icon={BarChart3}
            color="green"
            index={2}
          />
          <StatsCard
            title="التقييم المتوسط"
            value={stats.averageRating.toFixed(1)}
            icon={BookOpen}
            color="pink"
            index={3}
          />
        </motion.div>

        {/* شريط الأدوات */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="flex-1 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="البحث في المحتويات..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowAddForm(!showAddForm);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-colors"
          >
            <Plus size={20} />
            {showAddForm ? 'إلغاء' : 'إضافة محتوى'}
          </button>
        </motion.div>

        {/* نموذج الإضافة مع المعاينة */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-black/40 border border-slate-200 dark:border-white/5 rounded-2xl p-8 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                {editingItem ? '✏️ تعديل المحتوى' : '📝 إضافة محتوى جديد'}
              </h3>
              {formData.title && formData.coverImage && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-bold"
                >
                  <Eye size={16} />
                  {showPreview ? 'إخفاء المعاينة' : 'عرض المعاينة'}
                </motion.button>
              )}
            </div>

            {formErrors.length > 0 && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                {formErrors.map((error, i) => (
                  <p key={i} className="text-red-600 dark:text-red-400 text-sm">
                    ❌ {error}
                  </p>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  العنوان *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="مثال: تراتيل الرمال"
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  النوع *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as ContentType })}
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value={ContentType.NOVEL}>🎭 رواية</option>
                  <option value={ContentType.RESEARCH}>🔬 بحث</option>
                  <option value={ContentType.ARTICLE}>📝 مقالة</option>
                  <option value={ContentType.BOOK}>📚 كتاب</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  السنة *
                </label>
                <input
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                  min="2000"
                  max={new Date().getFullYear()}
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  التقييم (0-5) *
                </label>
                <input
                  type="number"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                  min="0"
                  max="5"
                  step="0.1"
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  الوصف *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="وصف قصير للمحتوى..."
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="md:col-span-2">
                <ImageUpload
                  onImageSelect={(imageUrl) => setFormData({ ...formData, coverImage: imageUrl })}
                  currentImage={formData.coverImage}
                  label="صورة الغلاف"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  العلامات (مفصولة بفواصل)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="رواية, تاريخ, سحرية"
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 text-slate-900 dark:text-white">
                  الحالة
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as PublishStatus })}
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value={PublishStatus.PUBLISHED}>✅ منشور</option>
                  <option value={PublishStatus.DRAFT}>📝 مسودة</option>
                  <option value={PublishStatus.HIDDEN}>🔒 مخفي</option>
                </select>
              </div>
            </div>

            {/* المعاينة */}
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 pt-8 border-t border-slate-200 dark:border-white/10"
              >
                <h4 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">
                  👁️ معاينة المحتوى
                </h4>
                <ContentPreview
                  title={formData.title}
                  description={formData.description}
                  coverImage={formData.coverImage}
                  rating={formData.rating}
                  year={formData.year}
                  tags={formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')}
                  type={formData.type}
                />
              </motion.div>
            )}

            <div className="flex gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddContent}
                className="flex-1 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-colors"
              >
                {editingItem ? '💾 تحديث' : '✨ إضافة'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  resetForm();
                  setShowAddForm(false);
                }}
                className="flex-1 px-6 py-3 bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white font-bold rounded-xl hover:bg-slate-300 dark:hover:bg-white/20 transition-colors"
              >
                إلغاء
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* الفلاتر */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          <button
            onClick={() => handleTypeFilter('ALL')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              typeFilter === 'ALL'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-white/20'
            }`}
          >
            الكل
          </button>
          {Object.values(ContentType).map(type => (
            <button
              key={type}
              onClick={() => handleTypeFilter(type)}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                typeFilter === type
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-white/20'
              }`}
            >
              {type === ContentType.NOVEL && '🎭'}
              {type === ContentType.RESEARCH && '🔬'}
              {type === ContentType.ARTICLE && '📝'}
              {type === ContentType.BOOK && '📚'}
              {' '}
              {type === ContentType.NOVEL ? 'روايات' : type === ContentType.RESEARCH ? 'أبحاث' : type === ContentType.ARTICLE ? 'مقالات' : 'كتب'}
            </button>
          ))}
        </motion.div>

        {/* جدول المحتوى */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ContentTable
            items={filteredItems}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
