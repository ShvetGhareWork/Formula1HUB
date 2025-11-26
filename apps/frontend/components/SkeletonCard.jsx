export default function SkeletonCard() {
  return (
    <div className="animate-pulse bg-f1-gray-dark border border-f1-gray-medium rounded-lg overflow-hidden">
      <div className="h-48 bg-gray-700"></div>
      <div className="p-4 text-center space-y-2">
        <div className="h-4 bg-gray-700 rounded w-3/4 mx-auto"></div>
        <div className="h-3 bg-gray-600 rounded w-1/2 mx-auto"></div>
      </div>
    </div>
  );
}
