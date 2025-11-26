'use client';

export default function DriverSelector({ drivers, selectedDriver, onSelect, loading }) {
  if (loading) {
    return (
      <div className="card p-4">
        <div className="animate-pulse">
          <div className="h-10 bg-f1-gray-light rounded"></div>
        </div>
      </div>
    );
  }

  if (!drivers || drivers.length === 0) {
    return (
      <div className="card p-4">
        <p className="text-xs text-gray-400">No drivers available</p>
      </div>
    );
  }

  return (
    <div className="card p-4">
      <label className="text-sm font-bold mb-2 block">Select Driver for Details</label>
      <select
        className="input w-full"
        value={selectedDriver || ''}
        onChange={(e) => onSelect(e.target.value ? parseInt(e.target.value) : null)}
      >
        <option value="">-- Select Driver --</option>
        {drivers
          .sort((a, b) => (a.driver_number || 0) - (b.driver_number || 0))
          .map((driver) => (
            <option key={driver.driver_number} value={driver.driver_number}>
              #{driver.driver_number} {driver.first_name} {driver.last_name} ({driver.team_name})
            </option>
          ))}
      </select>
    </div>
  );
}
