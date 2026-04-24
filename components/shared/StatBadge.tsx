'use client';
import { TrendingUp, TrendingDown } from 'lucide-react';
import React from 'react';

interface Props {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: string;
  bgColor?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
}

export default function StatBadge({
  label,
  value,
  icon,
  color = '#7C3AED',
  bgColor = '#EDE9FE',
  trend = 'neutral',
  trendLabel,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 hover:shadow-md transition-all">
      {icon && (
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{ backgroundColor: bgColor }}
        >
          {icon}
        </div>
      )}
      <p className="text-2xl font-poppins font-bold text-[#1E293B]">{value}</p>
      <p className="text-xs text-[#64748B] mt-0.5">{label}</p>
      {trendLabel && (
        <div className="flex items-center gap-1 mt-1">
          {trend === 'up' && <TrendingUp size={12} className="text-[#10B981]" />}
          {trend === 'down' && <TrendingDown size={12} className="text-[#EF4444]" />}
          <span
            className={`text-xs font-medium ${
              trend === 'up'
                ? 'text-[#10B981]'
                : trend === 'down'
                ? 'text-[#EF4444]'
                : 'text-[#64748B]'
            }`}
          >
            {trendLabel}
          </span>
        </div>
      )}
    </div>
  );
}
