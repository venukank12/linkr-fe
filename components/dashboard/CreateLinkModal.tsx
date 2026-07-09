"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { AliasInput } from "@/components/links/AliasInput";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createLink } from "@/lib/linkApi";
import type { Link } from "@/lib/types";
import { createLinkSchema, type CreateLinkFormValues } from "@/lib/validation/schemas";

type CreateLinkModalProps = {
  token: string;
  onClose: () => void;
  onCreated: (link: Link) => void;
};

export function CreateLinkModal({ token, onClose, onCreated }: CreateLinkModalProps) {
  const [submitError, setSubmitError] = useState("");
  const [createdLink, setCreatedLink] = useState<Link | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateLinkFormValues>({
    resolver: yupResolver(createLinkSchema),
    defaultValues: { originalUrl: "", alias: "" },
  });

  const aliasValue = watch("alias") ?? "";

  const onSubmit = handleSubmit(async (data) => {
    setSubmitError("");
    try {
      const link = await createLink(
        token,
        data.originalUrl,
        data.alias?.trim() || undefined,
      );
      setCreatedLink(link);
      onCreated(link);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to create link");
    }
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Create short link</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        {createdLink ? (
          <div className="space-y-3 text-sm">
            <p className="text-green-700">Link created successfully.</p>
            <CopyRow label="Short URL" value={createdLink.shortUrl} />
            {createdLink.aliasUrl && <CopyRow label="Alias URL" value={createdLink.aliasUrl} />}
            <Button className="w-full" onClick={onClose}>Done</Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              label="Original URL"
              placeholder="https://example.com/long-page"
              error={errors.originalUrl?.message}
              {...register("originalUrl")}
            />
            <AliasInput
              token={token}
              value={aliasValue}
              onChange={(value) => setValue("alias", value, { shouldValidate: true })}
              error={errors.alias?.message}
            />
            {submitError && <p className="text-sm text-red-600">{submitError}</p>}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create link"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <code className="truncate text-sm">{value}</code>
        <Button variant="secondary" onClick={() => navigator.clipboard.writeText(value)}>
          Copy
        </Button>
      </div>
    </div>
  );
}
