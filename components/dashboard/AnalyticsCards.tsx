import { Card } from "@/components/ui/Card";
import type { AnalyticsOverview } from "@/lib/types";

type AnalyticsCardsProps = {
  data: AnalyticsOverview;
};

const metrics = [
  { key: "totalLinks", label: "Links" },
  { key: "totalClicks", label: "Clicks" },
  { key: "totalVisitors", label: "Visitors" },
  { key: "totalReferrers", label: "Referrers" },
] as const;

export function AnalyticsCards({ data }: AnalyticsCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.key}>
          <p className="text-sm text-slate-500">{metric.label}</p>
          <p className="mt-2 text-3xl font-semibold">{data[metric.key].toLocaleString()}</p>
        </Card>
      ))}
    </div>
  );
}
