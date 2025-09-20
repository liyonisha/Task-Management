import type { Metadata } from "next";
import './globals.css';
import { Inter } from "next/font/google";


const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: "Todo App",
  description: "Next.js + Tailwind + shadcn/ui",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} h-screen flex items-center justify-center bg-gray-100`}>
        {children}
      </body>
    </html>
  );
}