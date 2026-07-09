import type { DailyClickStat } from "@/lib/types";

type LinkStatsChartProps = {
  data: DailyClickStat[];
};

export function LinkStatsChart({ data }: LinkStatsChartProps) {
  if (!data.length) {
    return <p className="text-sm text-slate-500">No click data yet.</p>;
  }

  const max = Math.max(...data.map((item) => item.count), 1);
  const sorted = [...data].reverse();

  return (
    <div className="space-y-3">
      {sorted.map((item) => (
        <div key={item.date} className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-xs text-slate-500">{item.date}</span>
          <div className="h-3 flex-1 rounded-full bg-slate-100">
            <div
              className="h-3 rounded-full bg-brand-600"
              style={{ width: `${(item.count / max) * 100}%` }}
            />
          </div>
          <span className="w-10 text-right text-xs font-medium">{item.count}</span>
        </div>
      ))}
    </div>
  );
}
