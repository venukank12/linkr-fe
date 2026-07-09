"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { LinkEditForm } from "@/components/links/LinkEditForm";
import { LinkStatsChart } from "@/components/links/LinkStatsChart";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/contexts/AuthContext";
import { fetchLink, fetchLinkStats } from "@/lib/linkApi";
import type { Link, LinkStats } from "@/lib/types";

export default function LinkDetailPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const { token } = useAuth();
  const [link, setLink] = useState<Link | null>(null);
  const [stats, setStats] = useState<LinkStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token || !params.code) return;

    const load = async () => {
      setLoading(true);
      try {
        const [linkData, statsData] = await Promise.all([
          fetchLink(token, params.code),
          fetchLinkStats(token, params.code),
        ]);
        setLink(linkData);
        setStats(statsData);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [token, params.code]);

  if (loading || !link || !stats) {
    return <Spinner />;
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => router.push("/dashboard")}>
        ← Back to dashboard
      </Button>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Total clicks">
          <p className="text-3xl font-semibold">{stats.totalClicks}</p>
        </Card>
        <Card title="Unique visitors">
          <p className="text-3xl font-semibold">{stats.uniqueVisitors}</p>
        </Card>
      </div>

      <Card title="Clicks by day">
        <LinkStatsChart data={stats.clicksByDay} />
      </Card>

      <Card title="Short URLs">
        <div className="space-y-2 text-sm">
          <CopyLine label="Code URL" value={link.shortUrl} />
          {link.aliasUrl && <CopyLine label="Alias URL" value={link.aliasUrl} />}
        </div>
      </Card>

      <Card title="Edit link">
        {token && (
          <LinkEditForm
            token={token}
            link={link}
            onUpdated={(updated) => {
              setLink(updated);
            }}
          />
        )}
      </Card>
    </div>
  );
}

function CopyLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3">
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <code>{value}</code>
      </div>
      <Button variant="secondary" onClick={() => navigator.clipboard.writeText(value)}>
        Copy
      </Button>
    </div>
  );
}
