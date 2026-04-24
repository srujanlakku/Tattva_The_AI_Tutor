'use client';
import { motion } from 'framer-motion';

interface Props {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  label?: string;
  showText?: boolean;
}

export default function CircularProgress({
  percentage,
  size = 120,
  strokeWidth = 10,
  color = '#7C3AED',
  bgColor = '#EDE9FE',
  label,
  showText = true,
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={bgColor}
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>
        {showText && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="font-poppins font-bold text-[#1E293B]"
              style={{ fontSize: size * 0.18 }}
            >
              {percentage}%
            </span>
          </div>
        )}
      </div>
      {label && (
        <p className="text-xs text-[#64748B] mt-1 text-center leading-tight">{label}</p>
      )}
    </div>
  );
}
