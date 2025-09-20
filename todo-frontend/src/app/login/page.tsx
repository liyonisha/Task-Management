"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import Cookies from "js-cookie";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // setErr(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail);
      }

      const data = await res.json();
      if (!data.access_token) throw new Error("No access token received");

      Cookies.set("access_token", data.access_token, {
        expires: 1,
        secure: false,
        sameSite: "lax",
      });

      router.replace("/todos");
    } catch (e: any) {
      setErr(e.message || "Login failed");
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-animated"
        style={{
          backgroundImage: "url('/images/animated-bg.jpg')",
        }}
      ></div>

      <div className="relative z-10 flex items-center justify-center h-full w-full">
        <div className="bg-white/95 backdrop-blur-md w-full max-w-md rounded-2xl shadow-xl p-6 border border-gray-200 bg-gradient-to-b from-green-200 to-green-700/80 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6 tracking-wide">
            Sign in
          </h2>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1">
                Username
              </label>
              <Input
                type="text"
                value={username}
                placeholder="User name"
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-gray-100 text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-1">
                Password
              </label>
              <Input
                type="password"
                value={password}
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-gray-100 text-gray-900"
              />
            </div>
            {err && (
              <div className="p-2  text-red-700 text-sm text-center">
                {err}
              </div>
            )}


            <Button
              type="submit"
              className="px-12 py-3 rounded-xl mt-2  trsacking-widest font-bold
             text-white bg-gradient-to-b from-green-200 to-green-700/80
             backdrop-blur-md hover:from-green-300 hover:to-green-800 transition justify-center w-full"
            >
              Sign in
            </Button>
          </form>

          <p className="text-sm mt-5 text-center text-gray-700">
            No account?{" "}
            <Link
              className="underline text-gray-700 ml-3 hover:text-gray-900"
              href="/register"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
