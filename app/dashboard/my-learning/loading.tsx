import SkeletonCard from '@/components/shared/SkeletonCard';
export default function Loading() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} lines={4} hasImage />)}
    </div>
  );
}
