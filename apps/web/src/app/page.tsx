import { Book, Cpu, Activity, Plus, ExternalLink, GitMerge, FileCode, CheckCircle2, XCircle } from "lucide-react";
import { CopilotChat } from "@/components/ui/CopilotChat";

export default function DashboardPage() {
  return (
    <div className="flex w-full gap-8 h-full max-w-[1400px] mx-auto">
      
      {/* ----------------------------------------------------- */}
      {/* LEFT PANE: Repositories & Teams */}
      {/* ----------------------------------------------------- */}
      <div className="w-[300px] flex-shrink-0 flex flex-col gap-6">
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[13px] font-semibold text-[#fafafa]">Top Repositories</h2>
            <button className="bg-[#18181b] hover:bg-[#27272a] border border-[#27272a] text-[#fafafa] rounded-md px-2 py-1 flex items-center gap-1 text-xs transition-colors">
              <Plus size={12} /> New
            </button>
          </div>
          <div className="flex flex-col">
            <div className="group flex items-center gap-2 py-2 cursor-pointer hover:bg-[#18181b] rounded-md px-2 -mx-2 transition-colors">
              <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Cpu size={12} className="text-blue-500" />
              </div>
              <span className="text-[13px] font-medium flex-1">nodelab-org/flight-controller-v2</span>
            </div>
            <div className="group flex items-center gap-2 py-2 cursor-pointer hover:bg-[#18181b] rounded-md px-2 -mx-2 transition-colors">
              <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Cpu size={12} className="text-emerald-500" />
              </div>
              <span className="text-[13px] font-medium flex-1">nodelab-org/motor-driver</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#27272a]">
          <h2 className="text-[13px] font-semibold text-[#fafafa] mb-3">Recent Teams</h2>
          <div className="text-[13px] text-[#a1a1aa]">
             No teams found.
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------- */}
      {/* CENTER PANE: Activity Feed */}
      {/* ----------------------------------------------------- */}
      <div className="flex-1 flex flex-col gap-6 max-w-[800px]">
        {/* Post Input */}
        <div className="bg-[#0f0f11] border border-[#27272a] rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#27272a] flex items-center justify-center text-xs font-semibold text-[#fafafa]">AD</div>
            <input 
              type="text" 
              placeholder="Share an engineering update, or type @ to link a repository..."
              className="flex-1 bg-transparent border-none text-[14px] text-[#fafafa] focus:outline-none placeholder:text-[#52525b]"
            />
          </div>
        </div>

        {/* Feed */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[14px] font-semibold text-[#fafafa] mb-2 mt-4">Home</h2>
          
          <div className="bg-[#0f0f11] border border-[#27272a] rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-[#27272a] flex items-center justify-center text-[10px] font-semibold">AD</div>
              <p className="text-[13px] text-[#a1a1aa]"><span className="font-semibold text-[#fafafa]">Adhit</span> pushed to <span className="font-semibold text-[#fafafa]">main</span> in <span className="font-semibold text-[#fafafa]">FlightController-v2</span></p>
              <span className="text-xs text-[#52525b] ml-auto">2h ago</span>
            </div>
            
            <div className="ml-9 border border-[#27272a] rounded-lg p-4 bg-[#09090b]">
              <div className="flex items-center gap-2 mb-2">
                <GitMerge size={14} className="text-blue-400" />
                <span className="text-[13px] font-mono text-[#a1a1aa]">7a89b4c</span>
                <span className="text-[13px] font-medium text-[#fafafa]">Fix polygon pour thermal clearance</span>
              </div>
              <div className="flex items-center gap-4 mt-3">
                 <div className="flex items-center gap-1.5 text-emerald-500 text-xs font-medium">
                   <CheckCircle2 size={12} /> Passed ERC
                 </div>
                 <div className="flex items-center gap-1.5 text-emerald-500 text-xs font-medium">
                   <CheckCircle2 size={12} /> Passed DRC
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0f0f11] border border-[#27272a] rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-[10px]"><Activity size={12}/></div>
              <p className="text-[13px] text-[#a1a1aa]"><span className="font-semibold text-[#fafafa]">NodeLab Supply Chain</span> analyzed BOM for <span className="font-semibold text-[#fafafa]">MotorDriver</span></p>
              <span className="text-xs text-[#52525b] ml-auto">5h ago</span>
            </div>
            
            <div className="ml-9 border border-[#27272a] rounded-lg p-4 bg-[#09090b]">
              <div className="flex items-start gap-4">
                 <div className="flex items-center gap-1.5 text-red-400 text-xs font-medium mt-1">
                   <XCircle size={14} /> Critical
                 </div>
                 <div>
                   <p className="text-[13px] font-medium text-[#fafafa] mb-1">STM32G474RET6 is obsolete (DigiKey)</p>
                   <p className="text-xs text-[#a1a1aa]">The primary microcontroller lifecycle status changed to OBSOLETE. 0 units in stock. Recommend switching to STM32G474RET6TR.</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ----------------------------------------------------- */}
      {/* RIGHT PANE: Explore & Tools */}
      {/* ----------------------------------------------------- */}
      <div className="w-[300px] flex-shrink-0 flex flex-col gap-6">
        
        <CopilotChat />

        <div>
          <h2 className="text-[13px] font-semibold text-[#fafafa] mb-3">Explore NodeLab</h2>
          <ul className="flex flex-col gap-2">
            <li className="flex items-center gap-2 text-[13px] text-[#a1a1aa] hover:text-[#fafafa] cursor-pointer transition-colors">
              <FileCode size={14} /> API Documentation
            </li>
            <li className="flex items-center gap-2 text-[13px] text-[#a1a1aa] hover:text-[#fafafa] cursor-pointer transition-colors">
              <Book size={14} /> Open Source Hardware
            </li>
            <li className="flex items-center gap-2 text-[13px] text-[#a1a1aa] hover:text-[#fafafa] cursor-pointer transition-colors">
              <ExternalLink size={14} /> Download Desktop App
            </li>
          </ul>
        </div>
        
      </div>
      
    </div>
  );
}
