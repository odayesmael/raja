import React, { useState } from 'react';
import { Lock, Eye, EyeOff, LogIn, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginPageProps {
  onLogin: (password: string, username: string) => boolean;
  isLoading?: boolean;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, isLoading = false }) => {
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const success = onLogin(password, username);
      if (!success) {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة.');
        setPassword('');
      }
    } catch (err) {
      setError('حدث خطأ أثناء تسجيل الدخول.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060606] flex items-center justify-center px-4 relative overflow-hidden">
      {/* خلفية زخرفية */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-amber-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-700/[0.05] rounded-full blur-[100px]" />
        {/* زخرفة كوفية */}
        <div className="absolute top-8 right-8 text-amber-500/[0.06] text-[180px] leading-none select-none">ب</div>
        <div className="absolute bottom-8 left-8 text-amber-500/[0.06] text-[180px] leading-none select-none">ك</div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[420px] relative z-10"
      >
        {/* البطاقة */}
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/[0.06] rounded-3xl p-10 shadow-[0_0_80px_rgba(212,175,55,0.04)]">
          {/* الشعار */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-center mb-10"
          >
            <div className="w-20 h-20 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-amber-700/20 rounded-2xl rotate-45" />
              <div className="absolute inset-[3px] bg-[#0a0a0a] rounded-2xl rotate-45" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen className="text-amber-500" size={28} />
              </div>
            </div>
            <h1 className="text-[28px] font-bold text-white mb-2 tracking-wide">
              لوحة التحكم
            </h1>
            <div className="flex items-center justify-center gap-3 mt-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-amber-500/40" />
              <p className="outfit-font text-[11px] text-amber-500/60 tracking-[0.2em] uppercase">
                The Literary Sanctuary
              </p>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-amber-500/40" />
            </div>
          </motion.div>

          {/* رسالة الخطأ */}
          {error && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 p-4 bg-red-500/[0.08] border border-red-500/20 rounded-xl"
            >
              <p className="text-sm text-red-400">{error}</p>
            </motion.div>
          )}

          {/* النموذج */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[13px] font-semibold text-white/50 mb-2">
                اسم المستخدم
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="أدخل اسم المستخدم"
                autoComplete="off"
                className="w-full px-4 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl focus:outline-none focus:border-amber-500/40 focus:bg-white/[0.06] text-white placeholder-white/20 transition-all text-sm"
                disabled={isSubmitting || isLoading}
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-white/50 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="off"
                  className="w-full px-4 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl focus:outline-none focus:border-amber-500/40 focus:bg-white/[0.06] text-white placeholder-white/20 transition-all text-sm"
                  disabled={isSubmitting || isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting || isLoading || !password || !username}
              className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2.5 mt-2 ${
                isSubmitting || isLoading || !password || !username
                  ? 'bg-white/[0.04] text-white/20 cursor-not-allowed border border-white/[0.04]'
                  : 'bg-gradient-to-l from-amber-600 to-amber-500 text-black hover:from-amber-500 hover:to-amber-400 shadow-[0_4px_24px_rgba(212,175,55,0.25)]'
              }`}
            >
              {isSubmitting || isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  جارٍ الدخول...
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  تسجيل الدخول
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/[0.04]">
            <p className="text-[11px] text-center text-white/20">
              الدخول مخصص للمسؤول فقط
            </p>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center text-[10px] text-white/15"
        >
          محمي بكلمة مرور · الجلسة تنتهي بعد 24 ساعة
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
