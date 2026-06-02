import { useState, useEffect } from 'react';
import { ContentItem, PublishStatus } from '../types';
import { storage, generateId } from '../utils';

export const useContent = () => {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  // تحميل البيانات من localStorage عند الدخول
  useEffect(() => {
    const savedItems = storage.getContent();
    setItems(savedItems);
    setLoading(false);
  }, []);

  // إضافة محتوى جديد
  const addContent = (newItem: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>): ContentItem => {
    const item: ContentItem = {
      ...newItem,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: newItem.status || PublishStatus.PUBLISHED
    };

    const updated = [...items, item];
    setItems(updated);
    storage.saveContent(updated);
    return item;
  };

  // تحديث محتوى
  const updateContent = (id: string, updates: Partial<ContentItem>): void => {
    const updated = items.map(item =>
      item.id === id
        ? { ...item, ...updates, updatedAt: new Date() }
        : item
    );
    setItems(updated);
    storage.saveContent(updated);
  };

  // حذف محتوى
  const deleteContent = (id: string): void => {
    const updated = items.filter(item => item.id !== id);
    setItems(updated);
    storage.saveContent(updated);
  };

  // الحصول على محتوى واحد
  const getContentById = (id: string): ContentItem | undefined => {
    return items.find(item => item.id === id);
  };

  // الحصول على المحتوى المنشور فقط
  const getPublishedContent = (): ContentItem[] => {
    return items.filter(item => item.status === PublishStatus.PUBLISHED);
  };

  // البحث
  const search = (query: string): ContentItem[] => {
    return items.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
  };

  // التصفية
  const filter = (
    type?: string,
    yearMin?: number,
    yearMax?: number,
    ratingMin?: number,
    status?: string
  ): ContentItem[] => {
    return items.filter(item => {
      if (type && type !== 'ALL' && item.type !== type) return false;
      if (yearMin && item.year < yearMin) return false;
      if (yearMax && item.year > yearMax) return false;
      if (ratingMin && item.rating < ratingMin) return false;
      if (status && status !== 'ALL' && item.status !== status) return false;
      return true;
    });
  };

  // الفرز
  const sort = (items: ContentItem[], by: 'newest' | 'oldest' | 'rating' | 'title'): ContentItem[] => {
    const copy = [...items];
    switch (by) {
      case 'newest':
        return copy.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'oldest':
        return copy.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case 'rating':
        return copy.sort((a, b) => b.rating - a.rating);
      case 'title':
        return copy.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return copy;
    }
  };

  return {
    items,
    loading,
    addContent,
    updateContent,
    deleteContent,
    getContentById,
    getPublishedContent,
    search,
    filter,
    sort
  };
};
