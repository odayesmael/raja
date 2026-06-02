import React from 'react';
import { BarChart3, BookOpen, Settings, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'لوحة المعلومات',
      icon: BarChart3,
      description: 'عرض الإحصائيات والملخص'
    },
    {
      id: 'content',
      label: 'إدارة المحتوى',
      icon: BookOpen,
      description: 'إضافة وتعديل وحذف'
    },
    {
      id: 'settings',
      label: 'الإعدادات',
      icon: Settings,
      description: 'تخصيص الداشبورد'
    },
    {
      id: 'help',
      label: 'المساعدة',
      icon: HelpCircle,
      description: 'الدعم والتوثيق'
    }
  ];

  return (
    <aside className="hidden lg:block w-64 border-l border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-black/20 h-screen sticky top-0 overflow-y-auto">
      <div className="p-6 space-y-8">
        {/* الشعار */}
        <div>
          <h2 className="text-2xl font-black text-amber-600 dark:text-amber-400">
            📊
          </h2>
          <p className="text-xs font-bold text-slate-500 dark:text-gray-500 mt-1 uppercase tracking-widest">
            لوحة التحكم
          </p>
        </div>

        {/* قائمة الملاحة */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onTabChange(item.id)}
                className={`w-full text-right px-4 py-3 rounded-lg transition-all flex flex-col gap-1 ${
                  isActive
                    ? 'bg-amber-600/20 border border-amber-500/30 text-amber-600 dark:text-amber-400'
                    : 'text-slate-700 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3 justify-end">
                  <span className="font-bold text-sm">{item.label}</span>
                  <Icon size={18} />
                </div>
                <p className="text-[10px] text-slate-500 dark:text-gray-600">
                  {item.description}
                </p>
              </motion.button>
            );
          })}
        </nav>

        {/* معلومات مساعدة */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10">
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-right">
            <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-2">
              💡 نصيحة
            </p>
            <p className="text-[11px] text-blue-600 dark:text-blue-400 leading-relaxed">
              يمكنك إضافة وتعديل وحذف المحتوى مباشرة من هذه اللوحة
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
