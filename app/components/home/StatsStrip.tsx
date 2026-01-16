type Stat = {
  value: string;
  label: string;
};

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section aria-label="Số liệu nổi bật" className="bg-white">
      <div className="mx-auto w-full px-4 md:px-6">
        <div className="-mt-8 rounded-3xl border border-zinc-200 bg-white shadow-sm">
          <div className="grid grid-cols-2 gap-0 divide-x divide-y divide-zinc-200 sm:grid-cols-4 sm:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="p-5 sm:p-6">
                <div className="text-2xl font-semibold tracking-tight text-zinc-950">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-zinc-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

