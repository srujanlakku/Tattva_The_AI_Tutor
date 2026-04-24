import SkeletonCard from '@/components/shared/SkeletonCard';

export default function Loading() {
  return (
    <div className="p-6 space-y-6">
      <div className="h-8 w-48 bg-gray-200 rounded-full animate-pulse" />
      <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full bg-gray-200 animate-pulse mb-4" />
        <div className="h-6 w-32 bg-gray-200 rounded-full animate-pulse mb-2" />
        <div className="h-4 w-24 bg-gray-200 rounded-full animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SkeletonCard lines={4} />
        <SkeletonCard lines={4} />
      </div>
    </div>
  );
}
