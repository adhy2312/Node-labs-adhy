"use client";

import { use } from "react";
import { File, Folder, GitCommit, FileCode2, History, ChevronRight, HardDrive, Cpu, Activity, Link as LinkIcon, Download, Star, Eye } from "lucide-react";

export default function RepositoryPage({ params }: { params: Promise<{ org: string; repo: string }> }) {
  
  const unwrappedParams = use(params);

  // Mock file tree data
  const files = [
    { name: ".github", type: "folder", message: "Update CI/CD for KiCad 7", time: "2 months ago" },
    { name: "hardware", type: "folder", message: "Fix thermal relief on MOSFETs", time: "2 hours ago" },
    { name: "src", type: "folder", message: "Update flight controller firmware", time: "4 days ago" },
    { name: ".gitignore", type: "file", message: "Initial commit", time: "1 year ago" },
    { name: "README.md", type: "file", message: "Update documentation", time: "1 month ago" },
    { name: "bom.csv", type: "file", message: "Update bill of materials", time: "2 hours ago" },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto py-8 px-8 flex gap-8">
      
      {/* ----------------------------------------------------- */}
      {/* LEFT COLUMN: CODE BROWSER & README */}
      {/* ----------------------------------------------------- */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Branch / Action Bar */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-[#18181b] border border-[#27272a] hover:bg-[#27272a] text-[#fafafa] rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors shadow-sm">
              <GitCommit size={14} className="text-[#a1a1aa]" />
              main
              <ChevronRight size={14} className="text-[#a1a1aa] ml-1" />
            </button>
            <div className="flex items-center gap-2 text-[13px] text-[#a1a1aa]">
              <GitCommit size={14} /> <span className="font-medium text-[#fafafa]">42</span> Commits
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 bg-[#18181b] border border-[#27272a] hover:bg-[#27272a] text-[#fafafa] rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors shadow-sm">
              <History size={14} /> History
            </button>
            <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors shadow-sm">
              <CodeIcon width={14} height={14} /> Code
            </button>
          </div>
        </div>

        {/* File Tree */}
        <div className="border border-[#27272a] rounded-lg overflow-hidden bg-[#09090b]">
          <div className="bg-[#18181b] px-4 py-3 border-b border-[#27272a] flex items-center justify-between text-[13px]">
            <div className="flex items-center gap-2 text-[#fafafa] font-medium">
              <div className="w-5 h-5 rounded-full bg-[#27272a] flex items-center justify-center text-[10px]">AD</div>
              <span>Adhit</span>
              <span className="text-[#a1a1aa] font-normal mx-1">Fix thermal relief on MOSFETs</span>
            </div>
            <div className="flex items-center gap-4 text-[#a1a1aa]">
              <span className="font-mono text-xs">7a89b4c</span>
              <span>2 hours ago</span>
            </div>
          </div>
          
          <div className="flex flex-col">
            {files.map((file, idx) => (
              <div key={idx} className="flex items-center px-4 py-2 border-b border-[#27272a] last:border-b-0 hover:bg-[#18181b] cursor-pointer transition-colors group">
                <div className="w-[30%] flex items-center gap-3">
                  {file.type === "folder" ? (
                    <Folder size={16} className="text-blue-400" fill="currentColor" fillOpacity={0.2} />
                  ) : (
                    <File size={16} className="text-[#a1a1aa]" />
                  )}
                  <span className="text-[13px] font-medium text-[#fafafa] group-hover:text-blue-400 transition-colors">{file.name}</span>
                </div>
                <div className="flex-1 text-[13px] text-[#a1a1aa] truncate pr-4">
                  {file.message}
                </div>
                <div className="w-[120px] text-right text-[13px] text-[#52525b]">
                  {file.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* README Render */}
        <div className="border border-[#27272a] rounded-lg overflow-hidden bg-[#0f0f11]">
          <div className="px-4 py-3 border-b border-[#27272a] bg-[#18181b] flex items-center gap-2">
            <FileCode2 size={16} className="text-[#fafafa]" />
            <h2 className="text-[14px] font-semibold text-[#fafafa]">README.md</h2>
          </div>
          <div className="p-8 prose prose-invert max-w-none">
            <h1 className="text-3xl font-bold text-[#fafafa] mb-6">{unwrappedParams.repo}</h1>
            <p className="text-[#a1a1aa] text-[15px] leading-relaxed mb-6">
              This repository contains the KiCad schematic and PCB layout for the open-source hardware project. 
              Built with precision and optimized for thermal dissipation, the board operates seamlessly in high-stress environments.
            </p>
            <h2 className="text-xl font-semibold text-[#fafafa] mt-8 mb-4 border-b border-[#27272a] pb-2">Hardware Specifications</h2>
            <ul className="space-y-2 text-[#a1a1aa] list-disc pl-5">
              <li><strong>Microcontroller:</strong> STM32G474RET6</li>
              <li><strong>Layers:</strong> 4-Layer Stackup (Sig-GND-VCC-Sig)</li>
              <li><strong>Power:</strong> 12V-24V Input, Dual 5V/3.3V LDO</li>
              <li><strong>Impedance:</strong> 90-ohm differential routing for USB</li>
            </ul>
            
            <h2 className="text-xl font-semibold text-[#fafafa] mt-8 mb-4 border-b border-[#27272a] pb-2">Getting Started</h2>
            <div className="bg-[#09090b] border border-[#27272a] rounded-md p-4 mt-4 font-mono text-[13px] text-blue-400">
              git clone https://nodelab.org/{unwrappedParams.org}/{unwrappedParams.repo}.git
            </div>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------- */}
      {/* RIGHT COLUMN: ABOUT & METRICS */}
      {/* ----------------------------------------------------- */}
      <div className="w-[300px] flex-shrink-0 flex flex-col gap-8">
        
        {/* About */}
        <div>
          <h2 className="text-[15px] font-semibold text-[#fafafa] mb-3">About</h2>
          <p className="text-[14px] text-[#a1a1aa] leading-relaxed mb-4">
            Advanced hardware design for robotics and drones. Includes full KiCad 7 source files and BOM.
          </p>
          <div className="flex items-center gap-2 text-[13px] text-blue-500 hover:underline cursor-pointer mb-4">
            <LinkIcon size={14} />
            <span>nodelab.org/docs/flight-controller</span>
          </div>
          <div className="flex items-center gap-4 text-[13px] text-[#a1a1aa]">
            <span className="flex items-center gap-1 hover:text-[#fafafa] cursor-pointer"><Star size={14} /> 128 stars</span>
            <span className="flex items-center gap-1 hover:text-[#fafafa] cursor-pointer"><Eye size={14} /> 42 watching</span>
          </div>
        </div>

        {/* Hardware Analytics */}
        <div className="pt-6 border-t border-[#27272a]">
          <h2 className="text-[15px] font-semibold text-[#fafafa] mb-4">Hardware Analytics</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <HardDrive size={16} />
              </div>
              <div>
                <div className="text-[13px] font-medium text-[#fafafa]">4 Layers</div>
                <div className="text-[12px] text-[#a1a1aa]">PCB Stackup</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Cpu size={16} />
              </div>
              <div>
                <div className="text-[13px] font-medium text-[#fafafa]">142 Components</div>
                <div className="text-[12px] text-[#a1a1aa]">Active BOM size</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Activity size={16} />
              </div>
              <div>
                <div className="text-[13px] font-medium text-[#fafafa]">0 Errors</div>
                <div className="text-[12px] text-[#a1a1aa]">ERC/DRC Status</div>
              </div>
            </div>
          </div>
        </div>

        {/* Releases */}
        <div className="pt-6 border-t border-[#27272a]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-[#fafafa]">Releases</h2>
            <span className="bg-[#27272a] text-[#fafafa] px-2 py-0.5 rounded-full text-[12px]">3</span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-2">
              <Download size={16} className="text-emerald-500 mt-0.5" />
              <div>
                <h3 className="text-[14px] font-medium text-[#fafafa]">v2.1.0-RC1 <span className="ml-2 text-xs border border-emerald-500/30 text-emerald-500 rounded-full px-2 py-0.5">Latest</span></h3>
                <p className="text-[12px] text-[#a1a1aa] mt-0.5">Manufacturable Gerbers & Pick/Place</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function CodeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
