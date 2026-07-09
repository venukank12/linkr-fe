import { forwardRef, type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, className = "", ...props }, ref) {
    return (
      <label className="block space-y-1.5">
        {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
        <input
          ref={ref}
          className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-600">{error}</span>}
      </label>
    );
  },
);
