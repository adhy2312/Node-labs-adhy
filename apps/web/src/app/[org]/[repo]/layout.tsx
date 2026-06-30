"use client";

import { use } from "react";
import { Code, CircleDot, GitPullRequest, Settings, Eye, GitFork, Star, Activity } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RepositoryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ org: string; repo: string }>;
}) {
  const pathname = usePathname();
  const unwrappedParams = use(params);

  return (
    <div className="flex flex-col w-full h-full">
      {/* REPOSITORY HEADER (GitHub Style) */}
      <div className="w-full bg-[#09090b] border-b border-[#27272a] pt-4 px-8">
        
        <div className="flex justify-between items-center mb-4 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2">
            <Link href={`/${unwrappedParams.org}`} className="text-[20px] text-blue-500 hover:underline">
              {unwrappedParams.org}
            </Link>
            <span className="text-[#52525b] text-[20px]">/</span>
            <Link href={`/${unwrappedParams.org}/${unwrappedParams.repo}`} className="text-[20px] font-semibold text-blue-500 hover:underline">
              {unwrappedParams.repo}
            </Link>
            <span className="ml-2 px-2 py-0.5 rounded-full border border-[#27272a] text-[#a1a1aa] text-[12px] font-medium">
              Public
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center bg-[#18181b] border border-[#27272a] rounded-md hover:bg-[#27272a] transition-colors text-[12px] font-medium overflow-hidden">
              <div className="flex items-center gap-1.5 px-3 py-1.5 border-r border-[#27272a] text-[#fafafa]">
                <Eye size={14} className="text-[#a1a1aa]" /> Watch
              </div>
              <div className="px-3 py-1.5 bg-[#0f0f11] text-[#fafafa]">42</div>
            </button>
            <button className="flex items-center bg-[#18181b] border border-[#27272a] rounded-md hover:bg-[#27272a] transition-colors text-[12px] font-medium overflow-hidden">
              <div className="flex items-center gap-1.5 px-3 py-1.5 border-r border-[#27272a] text-[#fafafa]">
                <GitFork size={14} className="text-[#a1a1aa]" /> Fork
              </div>
              <div className="px-3 py-1.5 bg-[#0f0f11] text-[#fafafa]">12</div>
            </button>
            <button className="flex items-center bg-[#18181b] border border-[#27272a] rounded-md hover:bg-[#27272a] transition-colors text-[12px] font-medium overflow-hidden">
              <div className="flex items-center gap-1.5 px-3 py-1.5 border-r border-[#27272a] text-[#fafafa]">
                <Star size={14} className="text-[#a1a1aa]" /> Star
              </div>
              <div className="px-3 py-1.5 bg-[#0f0f11] text-[#fafafa]">128</div>
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="flex gap-2 max-w-[1400px] mx-auto">
          <Link href={`/${unwrappedParams.org}/${unwrappedParams.repo}`}>
            <div className={`flex items-center gap-2 px-3 py-2 border-b-2 text-[14px] transition-colors ${pathname === `/${unwrappedParams.org}/${unwrappedParams.repo}` ? 'border-orange-500 text-[#fafafa] font-medium' : 'border-transparent text-[#a1a1aa] hover:text-[#fafafa]'}`}>
              <Code size={16} /> Code
            </div>
          </Link>
          <div className="flex items-center gap-2 px-3 py-2 border-b-2 border-transparent text-[14px] text-[#a1a1aa] hover:text-[#fafafa] transition-colors cursor-pointer">
            <CircleDot size={16} /> Issues <span className="bg-[#27272a] text-[#fafafa] px-1.5 py-0.5 rounded-full text-[11px]">3</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 border-b-2 border-transparent text-[14px] text-[#a1a1aa] hover:text-[#fafafa] transition-colors cursor-pointer">
            <GitPullRequest size={16} /> Pull requests <span className="bg-[#27272a] text-[#fafafa] px-1.5 py-0.5 rounded-full text-[11px]">1</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 border-b-2 border-transparent text-[14px] text-[#a1a1aa] hover:text-[#fafafa] transition-colors cursor-pointer">
            <Activity size={16} /> Actions
          </div>
          <div className="flex items-center gap-2 px-3 py-2 border-b-2 border-transparent text-[14px] text-[#a1a1aa] hover:text-[#fafafa] transition-colors cursor-pointer">
            <Settings size={16} /> Settings
          </div>
        </div>
      </div>

      {/* REPOSITORY CONTENT */}
      <div className="flex-1 w-full bg-[#09090b]">
        {children}
      </div>
    </div>
  );
}
