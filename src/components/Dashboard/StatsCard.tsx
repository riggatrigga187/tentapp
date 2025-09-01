import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  onClick?: () => void;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  change,
  changeType = 'neutral',
  onClick
}) => {
  const changeColors = {
    increase: 'text-green-400',
    decrease: 'text-red-400',
    neutral: 'text-gray-400'
  };

  return (
    <div
      className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 leaf-pattern relative overflow-hidden ${
        onClick ? 'cursor-pointer hover:border-green-500/50 hover:cannabis-glow transition-all duration-300 hover:scale-105 transform' : ''
      }`}
      onClick={onClick}
    >
      <div className="absolute inset-0 shimmer-effect opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold cannabis-gradient-text mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 font-medium ${changeColors[changeType]}`}>
              {change}
            </p>
          )}
        </div>
        <div className="ml-4">
          <div className="bg-gradient-to-br from-green-400/20 to-emerald-500/20 p-4 rounded-xl cannabis-glow leaf-sway border border-green-500/30">
            <Icon className="text-green-400" size={28} />
          </div>
        </div>
      </div>
    </div>
  );
};
