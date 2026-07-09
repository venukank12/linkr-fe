"use client";

import { useCallback, useEffect, useState } from "react";

import { AnalyticsCards } from "@/components/dashboard/AnalyticsCards";
import { CreateLinkModal } from "@/components/dashboard/CreateLinkModal";
import { LinksTable } from "@/components/dashboard/LinksTable";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/contexts/AuthContext";
import { fetchLinks, fetchOverview } from "@/lib/linkApi";
import type { AnalyticsOverview, Link } from "@/lib/types";

export default function DashboardPage() {
  const { token } = useAuth();
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [links, setLinks] = useState<Link[]>([]);
  const [cursor, setCursor] = useState<string | undefined>();
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const loadOverview = useCallback(async () => {
    if (!token) return;
    const data = await fetchOverview(token);
    setOverview(data);
  }, [token]);

  const loadLinks = useCallback(async (nextCursor?: string, append = false) => {
    if (!token) return;
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const data = await fetchLinks(token, nextCursor);
      setLinks((prev) => (append ? [...prev, ...data.items] : data.items));
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [token]);

  useEffect(() => {
    void Promise.all([loadOverview(), loadLinks()]);
  }, [loadOverview, loadLinks]);

  const handleCreated = (link: Link) => {
    setLinks((prev) => [link, ...prev]);
    void loadOverview();
  };

  if (!overview && loading) {
    return <Spinner />;
  }

  return (
    <>
      {overview && <AnalyticsCards data={overview} />}

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your links</h2>
        <Button onClick={() => setShowModal(true)}>Create link</Button>
      </div>

      <LinksTable
        links={links}
        hasMore={hasMore}
        loading={loading || loadingMore}
        onLoadMore={() => {
          if (cursor && hasMore && !loadingMore) {
            void loadLinks(cursor, true);
          }
        }}
      />

      {showModal && token && (
        <CreateLinkModal
          token={token}
          onClose={() => setShowModal(false)}
          onCreated={handleCreated}
        />
      )}
    </>
  );
}
