'use client';

export default function SessionInfo({ session }) {
  if (!session) {
    return (
      <div className="card p-4">
        <div className="text-xs text-gray-400">No Active Session</div>
      </div>
    );
  }

  const sessionDate = session.date_start ? new Date(session.date_start) : null;

  return (
    <div className="card p-4">
      <div className="text-xs text-gray-400 mb-1">Current Session</div>
      <div className="font-bold text-lg">{session.session_name || 'Unknown'}</div>
      {session.country_name && (
        <div className="text-sm text-gray-400">{session.country_name}</div>
      )}
      {sessionDate && (
        <div className="text-xs text-gray-500 mt-1">
          {sessionDate.toLocaleDateString()} {sessionDate.toLocaleTimeString()}
        </div>
      )}
    </div>
  );
}
