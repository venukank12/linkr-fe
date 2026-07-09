"use client";

import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { checkAlias } from "@/lib/linkApi";

type AliasInputProps = {
  token: string;
  value: string;
  onChange: (value: string) => void;
  excludeCode?: string;
};

export function AliasInput({ token, value, onChange, excludeCode }: AliasInputProps) {
  const [status, setStatus] = useState<"idle" | "checking" | "available" | "taken" | "invalid">("idle");

  useEffect(() => {
    if (!value.trim()) {
      setStatus("idle");
      return;
    }

    setStatus("checking");
    const timer = setTimeout(async () => {
      try {
        const result = await checkAlias(token, value.trim(), excludeCode);
        setStatus(result.available ? "available" : "taken");
      } catch {
        setStatus("invalid");
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [token, value, excludeCode]);

  return (
    <div className="space-y-2">
      <Input
        label="Custom alias (optional)"
        placeholder="my-link"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {status === "checking" && <Badge tone="neutral">Checking availability...</Badge>}
      {status === "available" && <Badge tone="success">Alias is available</Badge>}
      {status === "taken" && <Badge tone="danger">Alias is already taken</Badge>}
      {status === "invalid" && <Badge tone="danger">Invalid alias format</Badge>}
    </div>
  );
}
