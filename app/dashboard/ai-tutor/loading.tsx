import SkeletonCard from '@/components/shared/SkeletonCard';

export default function Loading() {
  return (
    <div className="p-6 space-y-6">
      <div className="h-8 w-48 bg-gray-200 rounded-full animate-pulse" />
      <div className="grid grid-cols-1 gap-6">
        <SkeletonCard lines={10} className="h-[500px]" />
      </div>
    </div>
  );
}
