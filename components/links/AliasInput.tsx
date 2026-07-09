"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { checkAlias } from "@/lib/linkApi";
import { AliasAvailabilityStatus } from "@/lib/enums";

type AliasInputProps = {
  token: string;
  value: string;
  onChange: (value: string) => void;
  excludeCode?: string;
  error?: string;
};

const aliasStatusConfig: Record<
  AliasAvailabilityStatus,
  { label: string; tone: "success" | "danger" | "neutral" } | null
> = {
  [AliasAvailabilityStatus.Idle]: null,
  [AliasAvailabilityStatus.Checking]: { label: "Checking availability...", tone: "neutral" },
  [AliasAvailabilityStatus.Available]: { label: "Alias is available", tone: "success" },
  [AliasAvailabilityStatus.Taken]: { label: "Alias is already taken", tone: "danger" },
  [AliasAvailabilityStatus.Invalid]: { label: "Invalid alias format", tone: "danger" },
};

function renderStatusBadge(status: AliasAvailabilityStatus) {
  const config = aliasStatusConfig[status];
  if (!config) return null;

  switch (status) {
    case AliasAvailabilityStatus.Checking:
    case AliasAvailabilityStatus.Available:
    case AliasAvailabilityStatus.Taken:
    case AliasAvailabilityStatus.Invalid:
      return <Badge tone={config.tone}>{config.label}</Badge>;
    default:
      return null;
  }
}

export function AliasInput({ token, value, onChange, excludeCode, error }: AliasInputProps) {
  const [status, setStatus] = useState<AliasAvailabilityStatus>(AliasAvailabilityStatus.Idle);

  useEffect(() => {
    if (!value.trim()) {
      setStatus(AliasAvailabilityStatus.Idle);
      return;
    }

    setStatus(AliasAvailabilityStatus.Checking);
    const timer = setTimeout(async () => {
      try {
        const result = await checkAlias(token, value.trim(), excludeCode);
        setStatus(result.available ? AliasAvailabilityStatus.Available : AliasAvailabilityStatus.Taken);
      } catch {
        setStatus(AliasAvailabilityStatus.Invalid);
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
        error={error}
      />
      {renderStatusBadge(status)}
    </div>
  );
}
