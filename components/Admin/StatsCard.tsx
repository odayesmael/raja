import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color: 'amber' | 'blue' | 'green' | 'purple' | 'pink';
  index?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, color, index = 0 }) => {
  const colorMap = {
    amber:  { border: 'border-amber-500/10', glow: 'from-amber-500/10', icon: 'text-amber-500', iconBg: 'bg-amber-500/10', value: 'text-amber-400' },
    blue:   { border: 'border-blue-500/10', glow: 'from-blue-500/10', icon: 'text-blue-400', iconBg: 'bg-blue-500/10', value: 'text-blue-400' },
    green:  { border: 'border-emerald-500/10', glow: 'from-emerald-500/10', icon: 'text-emerald-400', iconBg: 'bg-emerald-500/10', value: 'text-emerald-400' },
    purple: { border: 'border-purple-500/10', glow: 'from-purple-500/10', icon: 'text-purple-400', iconBg: 'bg-purple-500/10', value: 'text-purple-400' },
    pink:   { border: 'border-pink-500/10', glow: 'from-pink-500/10', icon: 'text-pink-400', iconBg: 'bg-pink-500/10', value: 'text-pink-400' },
  };

  const c = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className={`relative group p-6 rounded-2xl bg-white/[0.02] border ${c.border} hover:bg-white/[0.04] transition-all duration-300 overflow-hidden`}
    >
      <div className={`absolute top-0 left-0 w-full h-px bg-gradient-to-r ${c.glow} to-transparent`} />
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[13px] font-medium text-white/35 mb-3">
            {title}
          </p>
          <p className={`text-3xl font-bold ${c.value}`}>
            {typeof value === 'number' ? value.toLocaleString('en-US') : value}
          </p>
        </div>
        <div className={`p-3 rounded-xl ${c.iconBg}`}>
          <Icon size={20} className={c.icon} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
