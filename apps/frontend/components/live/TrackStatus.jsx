'use client';

import { TRACK_STATUS_COLORS, TRACK_STATUS_LABELS } from '@/lib/teamColors';

export default function TrackStatus({ data, loading }) {
  if (loading) {
    return (
      <div className="card p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-f1-gray-light rounded w-24 mb-2"></div>
          <div className="h-8 bg-f1-gray-light rounded"></div>
        </div>
      </div>
    );
  }

  const status = data?.status || '1';
  const message = data?.message || TRACK_STATUS_LABELS[status] || 'Unknown';
  const color = TRACK_STATUS_COLORS[status] || '#6B7280';

  return (
    <div className="card p-4">
      <div className="text-xs text-gray-400 mb-1">Track Status</div>
      <div className="flex items-center gap-3">
        <div
          className="w-4 h-4 rounded-full animate-pulse"
          style={{ backgroundColor: color }}
        ></div>
        <div className="flex-1">
          <div className="font-bold" style={{ color }}>
            {message}
          </div>
        </div>
      </div>
    </div>
  );
}
