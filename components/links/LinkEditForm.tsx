"use client";

import { useState } from "react";

import { AliasInput } from "@/components/links/AliasInput";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { updateLink } from "@/lib/linkApi";
import type { Link } from "@/lib/types";

type LinkEditFormProps = {
  token: string;
  link: Link;
  onUpdated: (link: Link) => void;
};

export function LinkEditForm({ token, link, onUpdated }: LinkEditFormProps) {
  const [originalUrl, setOriginalUrl] = useState(link.originalUrl);
  const [alias, setAlias] = useState(link.alias ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const updated = await updateLink(token, link.code, originalUrl, alias.trim() || undefined);
      onUpdated(updated);
      setMessage("Link updated successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Original URL"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        required
      />
      <AliasInput
        token={token}
        value={alias}
        onChange={setAlias}
        excludeCode={link.code}
      />
      {message && <p className="text-sm text-green-700">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
