import SkeletonCard from '@/components/shared/SkeletonCard';
export default function Loading() {
  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} lines={3} />)}
      </div>
      <SkeletonCard lines={6} />
      <SkeletonCard lines={4} />
    </div>
  );
}
