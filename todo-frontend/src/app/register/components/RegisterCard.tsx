"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { InputField } from "./InputField";
import { PasswordField } from "./PasswordField";

export const RegisterCard = () => {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (!agree) return setErr("You must agree to the terms.");

    const payload = { username, first_name: firstName, last_name: lastName, email, password };

    try {
      const res = await fetch("http://127.0.0.1:8000/auth/users/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setErr(errorData.detail || "Registration failed");
        return;
      }

      router.replace("/login");
    } catch (e: any) {
      setErr(e.message || "Something went wrong");
    }
  };

  return (
    <div
    className="w-full max-w-md rounded-3xl p-6  bg-white/10 border-2 border-white/20 shadow-md">                  
      <h2 className="text-2xl font-bold text-center text-white mb-6 tracking-wide">Register</h2>

      <form className="space-y-4" onSubmit={onSubmit}>
        <InputField label="User Name" placeholder="Enter User Name" value={username} onChange={e => setUsername(e.target.value)} required />
        <InputField label="First Name" placeholder=" Enter First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required />
        <InputField label="Last Name"  placeholder = "Enter Last Name "value={lastName} onChange={e => setLastName(e.target.value)} required />
        <InputField label="Email" type="email" placeholder="Enter Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <PasswordField label="Pass word" value={password} onChange={e => setPassword(e.target.value)} required />

        <div className="flex items-start mt-1">
          <input
            type="checkbox"
            checked={agree}
            onChange={e => setAgree(e.target.checked)}
            className="mr-2 mt-1 accent-blue-600"
            id="agree"
          />
          <label htmlFor="agree" className="text-sm text-white  " >
            I agree to the terms and conditions
          </label>
        </div>

        {err && <p className="text-red-400 text-xs mt-2">{err}</p>}

        <Button
          type="submit"
          className="w-full py-3 rounded-xl mt-2 tracking-widest font-bold 
             text-white bg-gray-700 hover:bg-gray-800 transition block mx-auto"
        >
          Sign up
        </Button>
      </form>

      <p className="text-sm mt-4 text-center text-white">
        Already have an account?{" "}
        <Link href="/login" className="text-white hover:underline ml-3">Sign in</Link>
      </p>
    </div>
  );
};
