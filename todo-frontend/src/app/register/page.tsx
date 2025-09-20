
"use client";

import { RegisterCard } from "./components/RegisterCard";


export default function RegisterPage() {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-animated"
        style={{ backgroundImage: "url('/images/black-bg.jpg')" }}
      ></div>

      <div className="relative z-10 flex items-center justify-center h-full w-full">
        <RegisterCard />
      </div>
    </div>
  );
}
