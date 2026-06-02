import { ContentItem, PublishStatus, ContentType } from './types';

const STORAGE_KEY = 'literary_sanctuary_content';

export const storage = {
  // حفظ المحتوى
  saveContent: (items: ContentItem[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('خطأ في حفظ البيانات:', error);
    }
  },

  // قراءة جميع المحتويات
  getContent: (): ContentItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('خطأ في قراءة البيانات:', error);
      return [];
    }
  },

  // إضافة محتوى جديد
  addContent: (item: ContentItem): void => {
    const items = storage.getContent();
    items.push(item);
    storage.saveContent(items);
  },

  // حذف محتوى
  deleteContent: (id: string): void => {
    const items = storage.getContent().filter(item => item.id !== id);
    storage.saveContent(items);
  },

  // تحديث محتوى
  updateContent: (id: string, updated: Partial<ContentItem>): void => {
    const items = storage.getContent().map(item =>
      item.id === id ? { ...item, ...updated, updatedAt: new Date() } : item
    );
    storage.saveContent(items);
  },

  // الحصول على محتوى واحد
  getContentById: (id: string): ContentItem | undefined => {
    return storage.getContent().find(item => item.id === id);
  },

  // مسح جميع البيانات
  clearAll: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  }
};

// دالة التحقق من صحة البيانات
export const validateContent = (data: Partial<ContentItem>): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.title || data.title.trim() === '') {
    errors.push('العنوان مطلوب');
  }

  if (!data.type) {
    errors.push('نوع المحتوى مطلوب');
  }

  if (!data.description || data.description.trim() === '') {
    errors.push('الوصف مطلوب');
  }

  if (!data.author || data.author.trim() === '') {
    errors.push('اسم المؤلف مطلوب');
  }

  if (!data.year || data.year < 2000 || data.year > new Date().getFullYear()) {
    errors.push('السنة غير صحيحة');
  }

  if (!data.coverImage || data.coverImage.trim() === '') {
    errors.push('صورة الغلاف مطلوبة');
  }

  if (data.rating && (data.rating < 0 || data.rating > 5)) {
    errors.push('التقييم يجب أن يكون بين 0 و 5');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

// دالة لإنشاء ID عشوائي
export const generateId = (): string => {
  return `content_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// دالة حساب الإحصائيات
export const calculateStats = (items: ContentItem[]) => {
  return {
    totalContent: items.length,
    totalNovels: items.filter(i => i.type === ContentType.NOVEL).length,
    totalResearch: items.filter(i => i.type === ContentType.RESEARCH).length,
    totalArticles: items.filter(i => i.type === ContentType.ARTICLE).length,
    totalBooks: items.filter(i => i.type === ContentType.BOOK).length,
    totalViews: items.reduce((sum, item) => sum + (Math.random() * 1000 | 0), 0),
    averageRating: (items.reduce((sum, item) => sum + item.rating, 0) / items.length) || 0
  };
};

// دالة البحث والتصفية
export const searchAndFilter = (items: ContentItem[], query: string, type: ContentType | 'ALL', yearMin: number, yearMax: number, ratingMin: number, status: PublishStatus | 'ALL') => {
  return items.filter(item => {
    const matchesQuery = query === '' ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));

    const matchesType = type === 'ALL' || item.type === type;
    const matchesYear = item.year >= yearMin && item.year <= yearMax;
    const matchesRating = item.rating >= ratingMin;
    const matchesStatus = status === 'ALL' || item.status === status;

    return matchesQuery && matchesType && matchesYear && matchesRating && matchesStatus;
  });
};

// تحويل الصورة إلى Base64
export const imageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};
