"use client";

import { Input } from "@/components/ui/input";
import React from "react";

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}) => (
  <div>
    <Input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full bg-white/10 border-2 border-white/20 rounded-lg
             py-2 px-3 text-white placeholder-gray-300
             focus:border-gray-500 focus:ring-2 focus:ring-gray-500
             outline-none shadow-md"
               
    />
  </div>
);
