'use client';
import { motion } from 'framer-motion';

interface Props {
  progress: number;
  color?: string;
  bgColor?: string;
  height?: string;
  showLabel?: boolean;
}

export default function ProgressBar({
  progress,
  color = '#7C3AED',
  bgColor = '#EDE9FE',
  height = 'h-1.5',
  showLabel = false,
}: Props) {
  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-end mb-1">
          <span className="text-xs font-medium" style={{ color }}>
            {progress}%
          </span>
        </div>
      )}
      <div
        className={`w-full ${height} rounded-full overflow-hidden`}
        style={{ backgroundColor: bgColor }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
