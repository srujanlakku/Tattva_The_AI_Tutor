'use client';

interface Props {
  lines?: number;
  hasImage?: boolean;
  className?: string;
}

export default function SkeletonCard({ lines = 3, hasImage = false, className = '' }: Props) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm p-4 animate-pulse ${className}`}>
      {hasImage && <div className="w-12 h-12 bg-gray-200 rounded-xl mb-3" />}
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="h-3 bg-gray-200 rounded-full"
            style={{ width: i === lines - 1 ? '60%' : '100%' }}
          />
        ))}
      </div>
    </div>
  );
}
