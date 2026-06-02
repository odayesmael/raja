import React from 'react';
import { ArrowLeft, LogOut, User, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminHeaderProps {
  onBack: () => void;
  onLogout?: () => void;
  username?: string;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ onBack, onLogout, username = 'المسؤول' }) => {
  return (
    <div className="border-b border-white/[0.04] bg-[#080808]/80 backdrop-blur-2xl sticky top-0 z-40">
      <div className="px-6 md:px-10 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* الشعار */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 relative hidden sm:block">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-amber-700/20 rounded-xl rotate-45" />
              <div className="absolute inset-[2px] bg-[#0a0a0a] rounded-xl rotate-45" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen className="text-amber-500" size={16} />
              </div>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                لوحة التحكم
              </h1>
              <p className="outfit-font text-[10px] text-white/25 tracking-[0.15em] uppercase mt-0.5">
                Dashboard · Literary Sanctuary
              </p>
            </div>
          </div>

          {/* الأزرار */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center">
                <User size={12} className="text-amber-500" />
              </div>
              <span className="text-[13px] font-medium text-white/70">
                {username}
              </span>
            </div>

            {onLogout && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/[0.08] hover:bg-red-500/15 border border-red-500/10 text-red-400 rounded-xl transition-all text-[13px] font-medium"
                title="تسجيل الخروج"
              >
                <LogOut size={14} />
                تسجيل الخروج
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBack}
              className="flex items-center gap-2 px-3 md:px-5 py-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] rounded-xl transition-all text-white/60 hover:text-white text-[13px] font-medium"
            >
              <ArrowLeft size={14} />
              <span className="hidden md:inline">الموقع</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;
