"use client";

import { Activity, GitCommit, ChevronRight, Cpu, CheckCircle2, XCircle, AlertCircle, Box, Clock } from "lucide-react";

export default function ProfessionalDashboard() {
  return (
    <div className="w-full flex flex-col gap-10">
      
      {/* -------------------------------------------------------------------
          HEADER: Clean, crisp, high-contrast
      ------------------------------------------------------------------- */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#fafafa]">Overview</h1>
        </div>
        <div className="flex gap-3">
          <button className="bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] text-[#fafafa] px-4 py-2 rounded-md text-[13px] font-medium transition-all">
            Import Repository
          </button>
          <button className="bg-[#fafafa] hover:bg-[#e4e4e7] text-[#09090b] px-4 py-2 rounded-md text-[13px] font-medium transition-all shadow-sm">
            New Project
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------
          HARDWARE PROJECTS LIST: Minimalist tables, zero gradients
      ------------------------------------------------------------------- */}
      <div className="flex flex-col gap-4">
        
        {/* Search / Filter Bar */}
        <div className="flex items-center justify-between border-b border-[#27272a] pb-4">
           <input 
             type="text" 
             placeholder="Search projects..." 
             className="bg-transparent border-none text-[14px] text-[#fafafa] focus:outline-none w-[300px] placeholder-[#52525b]"
           />
           <div className="text-[13px] font-medium text-[#a1a1aa] flex gap-4">
             <span className="hover:text-[#fafafa] cursor-pointer">Active</span>
             <span className="hover:text-[#fafafa] cursor-pointer">Archived</span>
           </div>
        </div>

        {/* Project Item: Success */}
        <div className="group flex items-center justify-between py-5 border-b border-[#27272a]/50 hover:bg-[#18181b]/50 -mx-4 px-4 rounded-lg transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-[#27272a] bg-[#09090b] flex items-center justify-center">
              <Cpu size={18} className="text-[#a1a1aa]" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[15px] text-[#fafafa]">FlightController-v2</span>
                <span className="px-2 py-0.5 rounded-full border border-[#27272a] bg-[#18181b] text-[11px] font-mono text-[#a1a1aa]">production</span>
              </div>
              <span className="text-[13px] text-[#71717a] flex items-center gap-2">
                nodelab-org/flight-controller-v2 <span className="w-1 h-1 rounded-full bg-[#3f3f46]"></span> 2d ago
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-8 text-[13px]">
             <div className="flex flex-col items-end gap-1">
               <span className="text-[#71717a]">CI/CD Pipeline</span>
               <div className="flex items-center gap-1.5 text-[#10b981]">
                 <CheckCircle2 size={14} /> <span className="font-medium">Passed</span>
               </div>
             </div>
             <div className="flex flex-col items-end gap-1">
               <span className="text-[#71717a]">BOM Status</span>
               <span className="text-[#fafafa] font-medium">Ready</span>
             </div>
             <ChevronRight size={16} className="text-[#3f3f46] group-hover:text-[#a1a1aa] transition-colors" />
          </div>
        </div>

        {/* Project Item: Failing */}
        <div className="group flex items-center justify-between py-5 border-b border-[#27272a]/50 hover:bg-[#18181b]/50 -mx-4 px-4 rounded-lg transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-[#27272a] bg-[#09090b] flex items-center justify-center">
              <Cpu size={18} className="text-[#a1a1aa]" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[15px] text-[#fafafa]">MotorDriver-BLDC</span>
                <span className="px-2 py-0.5 rounded-full border border-[#27272a] bg-[#18181b] text-[11px] font-mono text-[#a1a1aa]">staging</span>
              </div>
              <span className="text-[13px] text-[#71717a] flex items-center gap-2">
                nodelab-org/motor-driver <span className="w-1 h-1 rounded-full bg-[#3f3f46]"></span> 4h ago
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-8 text-[13px]">
             <div className="flex flex-col items-end gap-1">
               <span className="text-[#71717a]">CI/CD Pipeline</span>
               <div className="flex items-center gap-1.5 text-[#ef4444]">
                 <XCircle size={14} /> <span className="font-medium">DRC Failed</span>
               </div>
             </div>
             <div className="flex flex-col items-end gap-1">
               <span className="text-[#71717a]">BOM Status</span>
               <span className="text-[#f59e0b] font-medium flex items-center gap-1">
                 <AlertCircle size={12}/> Shortage
               </span>
             </div>
             <ChevronRight size={16} className="text-[#3f3f46] group-hover:text-[#a1a1aa] transition-colors" />
          </div>
        </div>

      </div>

      {/* -------------------------------------------------------------------
          ACTIVITY FEED: Clean, text-focused, monochromatic
      ------------------------------------------------------------------- */}
      <div className="mt-8">
        <h2 className="text-[15px] font-semibold text-[#fafafa] mb-6">Recent Activity</h2>
        
        <div className="border border-[#27272a] rounded-lg overflow-hidden bg-[#09090b]">
           
           <div className="p-4 border-b border-[#27272a] flex gap-4 items-start bg-[#18181b]/30">
              <div className="w-8 h-8 rounded-full border border-[#27272a] bg-[#18181b] flex items-center justify-center flex-shrink-0 mt-0.5">
                <GitCommit size={14} className="text-[#a1a1aa]" />
              </div>
              <div className="flex flex-col gap-1 w-full">
                <div className="flex justify-between items-start text-[13px]">
                  <p className="text-[#a1a1aa]">
                    <span className="font-medium text-[#fafafa]">adhit</span> pushed to <span className="font-mono text-[#fafafa]">main</span> in <span className="font-medium text-[#fafafa]">FlightController-v2</span>
                  </p>
                  <span className="text-[#71717a]">2h ago</span>
                </div>
                <div className="bg-[#09090b] border border-[#27272a] rounded-md p-3 mt-2 text-[13px]">
                   <p className="text-[#fafafa] font-mono text-[12px] mb-2">7a89b4c: Fix polygon pour thermal clearance</p>
                   <div className="flex items-center gap-4 text-[#71717a]">
                     <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-[#10b981]"/> Passed ERC</span>
                     <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-[#10b981]"/> Passed DRC</span>
                   </div>
                </div>
              </div>
           </div>

           <div className="p-4 flex gap-4 items-start bg-[#18181b]/30">
              <div className="w-8 h-8 rounded-full border border-[#27272a] bg-[#18181b] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Box size={14} className="text-[#a1a1aa]" />
              </div>
              <div className="flex flex-col gap-1 w-full">
                <div className="flex justify-between items-start text-[13px]">
                  <p className="text-[#a1a1aa]">
                    <span className="font-medium text-[#fafafa]">Octopart Integration</span> analyzed the BOM for <span className="font-medium text-[#fafafa]">MotorDriver-BLDC</span>
                  </p>
                  <span className="text-[#71717a]">5h ago</span>
                </div>
                <div className="bg-[#09090b] border border-[#27272a] border-l-[3px] border-l-[#f59e0b] rounded-md p-3 mt-2 text-[13px]">
                   <p className="text-[#fafafa] font-medium mb-1">Warning: Supply Chain Risk Detected</p>
                   <p className="text-[#a1a1aa] mb-2">Component <span className="font-mono text-[#fafafa]">STM32G474RET6</span> is nearing End-Of-Life (EOL). Lead times have increased to 52 weeks.</p>
                   <button className="text-[12px] font-medium text-[#fafafa] bg-[#27272a] hover:bg-[#3f3f46] px-3 py-1.5 rounded transition-colors">
                     View Alternatives
                   </button>
                </div>
              </div>
           </div>

        </div>
      </div>

    </div>
  );
}
