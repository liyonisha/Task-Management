// components/ui/input.tsx
import * as React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = "", ...props },
  ref
) {
  const base =
    "w-full rounded-2xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900";
  return <input ref={ref} className={`${base} ${className}`} {...props} />;
});
