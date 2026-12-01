// Not on the page. `registry.tsx` imports `MetricCard` and
// `MetricCardComponentProps` from here; the page only says the demo's Code tab
// has them. Written to the catalog's prop schema. Hashbrown re-exports it.

export type MetricCardComponentProps = {
  label: string;
  value: string;
  trend?: string | null;
};

export function MetricCard({ label, value, trend }: MetricCardComponentProps) {
  return (
    <div
      data-testid="metric-card"
      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
    >
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
      {trend && <p className="mt-0.5 text-xs text-emerald-600">{trend}</p>}
    </div>
  );
}
