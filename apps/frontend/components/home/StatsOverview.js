export default function StatsOverview() {
  const stats = [
    { label: 'Total Races', value: '1,100+', icon: '🏁' },
    { label: 'Drivers', value: '850+', icon: '🏎️' },
    { label: 'Constructors', value: '210+', icon: '🏆' },
    { label: 'Circuits', value: '77+', icon: '🗺️' },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-display font-bold racing-stripe pl-4">
        Platform Statistics
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card text-center group hover:border-f1-red transition-all">
            <div className="text-4xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-bold gradient-text">{stat.value}</div>
            <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
