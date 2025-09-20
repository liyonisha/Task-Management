// components/ui/button.tsx
import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "destructive";
};

export function Button({ className = "", variant = "default", ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium border";
  const variants: Record<string, string> = {
    default: "bg-black text-white border-black hover:opacity-90",
    secondary: "bg-gray-100 text-gray-900 border-gray-200 hover:bg-gray-200",
    destructive: "bg-red-600 text-white border-red-700 hover:bg-red-700",
  };
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
