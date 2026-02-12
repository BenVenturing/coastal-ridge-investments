interface Stat {
  label: string;
  value: string;
}

interface StatStripProps {
  stats: Stat[];
}

export function StatStrip({ stats }: StatStripProps) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-white/80 backdrop-blur">
      <div className="grid gap-6 p-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-2">
            <p className="text-3xl font-display text-ink">{stat.value}</p>
            <p className="text-sm uppercase tracking-[0.2em] text-slate">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
