"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Command, CircleUser } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  const links = [
    { name: "Projects", path: "/projects" },
    { name: "Deployments", path: "/deployments" },
    { name: "Analytics", path: "/analytics" },
    { name: "Settings", path: "/settings" },
  ];

  const isActive = (path: string) => {
    if (path === "/projects" && (pathname === "/" || pathname === "/projects")) return true;
    return pathname.startsWith(path);
  };

  return (
    <header className="h-[52px] flex items-center justify-between px-6 border-b border-[#27272a] bg-[#09090b] sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-6 h-6 rounded-md bg-[#fafafa] flex items-center justify-center group-hover:scale-105 transition-transform">
             <div className="w-3 h-3 bg-[#09090b] rounded-sm"></div>
          </div>
          <span className="font-semibold tracking-tight text-[14px]">NodeLab Org</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#a1a1aa]">
          {links.map((link) => (
            <Link 
              key={link.path}
              href={link.path}
              className={`${isActive(link.path) ? "text-[#fafafa]" : "hover:text-[#fafafa]"} transition-colors`}
            >
              {link.name}
            </Link>
          ))}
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
        
        <Link href="/profile" className={`${pathname === '/profile' ? 'text-[#fafafa]' : 'text-[#a1a1aa]'} hover:text-[#fafafa] transition-colors`}>
          <CircleUser size={18}/>
        </Link>
      </div>
    </header>
  );
}
