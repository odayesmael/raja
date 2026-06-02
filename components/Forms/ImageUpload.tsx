import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { imageToBase64 } from '../../utils';

interface ImageUploadProps {
  onImageSelect: (imageUrl: string) => void;
  currentImage?: string;
  label?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, currentImage, label = 'صورة الغلاف' }) => {
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = async (file: File) => {
    setError(null);
    setIsLoading(true);

    try {
      // التحقق من نوع الملف
      if (!file.type.startsWith('image/')) {
        setError('يجب اختيار صورة');
        setIsLoading(false);
        return;
      }

      // التحقق من حجم الملف (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError('حجم الصورة يجب أن يكون أقل من 5MB');
        setIsLoading(false);
        return;
      }

      // تحويل إلى Base64
      const base64 = await imageToBase64(file);
      setPreview(base64);
      onImageSelect(base64);
    } catch (err) {
      setError('خطأ في رفع الصورة');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleImageSelect(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleImageSelect(files[0]);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-bold mb-3 text-slate-900 dark:text-white">
        {label} *
      </label>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-amber-500 bg-amber-500/10'
            : 'border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5 hover:border-amber-500'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />

        {/* معاينة الصورة */}
        {preview ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="relative inline-block">
              <img
                src={preview}
                alt="معاينة"
                className="max-h-48 rounded-lg shadow-lg"
              />
              <button
                onClick={() => {
                  setPreview(null);
                  onImageSelect('');
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="absolute -top-2 -right-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-amber-600 dark:text-amber-400 text-sm font-bold hover:underline"
            >
              تغيير الصورة
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="flex justify-center">
              {isLoading ? (
                <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <div className="p-4 bg-amber-600/20 rounded-full">
                  <Upload className="text-amber-600 dark:text-amber-400" size={32} />
                </div>
              )}
            </div>
            <div>
              <p className="text-slate-900 dark:text-white font-bold">
                {isLoading ? 'جاري الرفع...' : 'اسحب الصورة هنا أو انقر للاختيار'}
              </p>
              <p className="text-xs text-slate-600 dark:text-gray-400 mt-1">
                JPG, PNG, GIF - بحد أقصى 5MB
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* رسالة الخطأ */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 dark:text-red-400 text-sm"
          >
            ❌ {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ImageUpload;
