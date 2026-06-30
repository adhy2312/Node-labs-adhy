import type { Metadata } from "next";
import { Mona_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";

const monaSans = Mona_Sans({ variable: "--font-mona-sans", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NodeLab",
  description: "Hardware Engineering Platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${monaSans.variable} ${jetbrains.variable} dark`} suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans" suppressHydrationWarning>
        
        <Header />
        
        <main className="flex-1 w-full max-w-full px-6 py-8 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
