"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { Spinner } from "@/components/ui/Spinner";
import type { Link } from "@/lib/types";

type LinksTableProps = {
  links: Link[];
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
};

export function LinksTable({ links, hasMore, loading, onLoadMore }: LinksTableProps) {
  const router = useRouter();
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        onLoadMore();
      }
    });

    const node = sentinelRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, [hasMore, loading, onLoadMore]);

  if (!links.length && loading) {
    return <Spinner />;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-left text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Short URL</th>
            <th className="px-4 py-3 font-medium">Original URL</th>
            <th className="px-4 py-3 font-medium">Clicks</th>
            <th className="px-4 py-3 font-medium">Visitors</th>
            <th className="px-4 py-3 font-medium">Created</th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr
              key={link.id}
              className="cursor-pointer border-t border-slate-100 hover:bg-slate-50"
              onClick={() => router.push(`/dashboard/links/${link.code}`)}
            >
              <td className="px-4 py-3">
                <div className="font-medium text-brand-700">{link.shortUrl}</div>
                {link.aliasUrl && <div className="text-xs text-slate-500">{link.aliasUrl}</div>}
              </td>
              <td className="max-w-xs truncate px-4 py-3 text-slate-600">{link.originalUrl}</td>
              <td className="px-4 py-3">{link.clickCount}</td>
              <td className="px-4 py-3">{link.uniqueVisitorCount}</td>
              <td className="px-4 py-3 text-slate-500">
                {new Date(link.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!links.length && !loading && (
        <p className="p-8 text-center text-sm text-slate-500">No links yet. Create your first one.</p>
      )}

      <div ref={sentinelRef} className="h-8" />
      {loading && links.length > 0 && <Spinner />}
    </div>
  );
}
