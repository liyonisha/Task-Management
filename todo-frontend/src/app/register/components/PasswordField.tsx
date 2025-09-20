
"use client";

import React, { useState } from "react";
import { Lock, Unlock } from "lucide-react";
import { Input } from "@/components/ui/input";

interface PasswordFieldProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export const PasswordField: React.FC<PasswordFieldProps> = ({
  value,
  onChange,
  required = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        type={showPassword ? "text" : "password"}
        value={value}
        onChange={onChange}
        required={required}
        placeholder="Enter password"
        className="w-full bg-white/10 border-2 border-white/20 rounded-lg
                   py-2 px-3 pr-10 text-white placeholder-gray-300
                   focus:border-gray-500 focus:ring-2 focus:ring-gray-500
                   outline-none shadow-md"
      />
      <span
        className="absolute right-3 top-2.5 cursor-pointer text-gray-400 hover:text-gray-200"
        onClick={() => setShowPassword(!showPassword)}
        title={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? <Unlock size={20} /> : <Lock size={20} />}
      </span>
    </div>
  );
};
