import type { Metadata } from "next";
import { Mona_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Search, Command, LayoutGrid, Zap, Book, CircleUser, Settings, Box, Database, Cpu } from "lucide-react";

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
        
        {/* VERCEL / LINEAR STYLE TOP NAV */}
        <header className="h-[52px] flex items-center justify-between px-6 border-b border-[#27272a] bg-[#09090b] sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-md bg-[#fafafa] flex items-center justify-center">
                 <div className="w-3 h-3 bg-[#09090b] rounded-sm"></div>
              </div>
              <span className="font-semibold tracking-tight text-[14px]">NodeLab Org</span>
              <span className="text-[#52525b] mx-1">/</span>
              <span className="text-[14px] text-[#a1a1aa] font-medium hover:text-[#fafafa] cursor-pointer transition-colors">Overview</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#a1a1aa]">
              <a href="#" className="text-[#fafafa] transition-colors">Projects</a>
              <a href="#" className="hover:text-[#fafafa] transition-colors">Deployments</a>
              <a href="#" className="hover:text-[#fafafa] transition-colors">Analytics</a>
              <a href="#" className="hover:text-[#fafafa] transition-colors">Settings</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Minimal Command Palette */}
            <button className="flex items-center gap-2 bg-[#18181b] border border-[#27272a] rounded-md px-3 py-1.5 text-[12px] text-[#71717a] hover:border-[#3f3f46] hover:text-[#a1a1aa] transition-colors w-[220px]">
              <Search size={14} />
              <span className="flex-1 text-left">Search...</span>
              <div className="flex items-center gap-1">
                <Command size={12} /><span>K</span>
              </div>
            </button>
            
            <button className="text-[#a1a1aa] hover:text-[#fafafa] transition-colors"><CircleUser size={18}/></button>
          </div>
        </header>
        
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-10 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
