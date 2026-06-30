"use client";

import { useState } from "react";
import { User, Shield, Palette, Cpu, Webhook, Trash2, Save, ExternalLink } from "lucide-react";

type Tab = "profile" | "account" | "appearance" | "copilot" | "developer";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <div className="flex w-full gap-10 max-w-[1200px] mx-auto min-h-[80vh]">
      
      {/* ----------------------------------------------------- */}
      {/* LEFT SIDEBAR NAVIGATION */}
      {/* ----------------------------------------------------- */}
      <div className="w-[240px] flex-shrink-0 flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-[#fafafa] mb-3 px-2">Settings</h2>
        
        <button 
          onClick={() => setActiveTab("profile")}
          className={`flex items-center gap-2 px-3 py-2 text-[13px] rounded-md transition-colors ${activeTab === 'profile' ? 'bg-[#27272a] text-[#fafafa] font-medium' : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'}`}
        >
          <User size={14} /> Public profile
        </button>
        
        <button 
          onClick={() => setActiveTab("account")}
          className={`flex items-center gap-2 px-3 py-2 text-[13px] rounded-md transition-colors ${activeTab === 'account' ? 'bg-[#27272a] text-[#fafafa] font-medium' : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'}`}
        >
          <Shield size={14} /> Account security
        </button>
        
        <button 
          onClick={() => setActiveTab("appearance")}
          className={`flex items-center gap-2 px-3 py-2 text-[13px] rounded-md transition-colors ${activeTab === 'appearance' ? 'bg-[#27272a] text-[#fafafa] font-medium' : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'}`}
        >
          <Palette size={14} /> Appearance
        </button>
        
        <div className="my-2 border-t border-[#27272a] mx-2"></div>
        <h2 className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-wider mb-2 px-2 mt-2">NodeLab Engine</h2>
        
        <button 
          onClick={() => setActiveTab("copilot")}
          className={`flex items-center gap-2 px-3 py-2 text-[13px] rounded-md transition-colors ${activeTab === 'copilot' ? 'bg-[#27272a] text-[#fafafa] font-medium' : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'}`}
        >
          <Cpu size={14} /> Hardware AI & CI/CD
        </button>
        
        <button 
          onClick={() => setActiveTab("developer")}
          className={`flex items-center gap-2 px-3 py-2 text-[13px] rounded-md transition-colors ${activeTab === 'developer' ? 'bg-[#27272a] text-[#fafafa] font-medium' : 'text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#fafafa]'}`}
        >
          <Webhook size={14} /> Developer settings
        </button>
      </div>

      {/* ----------------------------------------------------- */}
      {/* RIGHT CONTENT PANE */}
      {/* ----------------------------------------------------- */}
      <div className="flex-1 flex flex-col max-w-[700px]">
        
        {/* === PROFILE TAB === */}
        {activeTab === "profile" && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="border-b border-[#27272a] pb-4">
              <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Public profile</h1>
            </div>
            
            <div className="flex gap-8">
              <div className="flex-1 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#fafafa]">Name</label>
                  <input type="text" defaultValue="Adhit" className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46] focus:ring-1 focus:ring-[#3f3f46] transition-all" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#fafafa]">Public email</label>
                  <select className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46] focus:ring-1 focus:ring-[#3f3f46] transition-all appearance-none">
                    <option>Select a verified email to display</option>
                    <option>adhit@nodelab.org</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#fafafa]">Bio</label>
                  <textarea rows={4} placeholder="Tell us a little bit about yourself" className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-2 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46] focus:ring-1 focus:ring-[#3f3f46] transition-all resize-y"></textarea>
                  <p className="text-xs text-[#a1a1aa]">You can @mention other users and organizations to link to them.</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#fafafa]">Company</label>
                  <input type="text" defaultValue="NodeLab Engineering" className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46] focus:ring-1 focus:ring-[#3f3f46] transition-all" />
                </div>
                
                <button className="bg-[#18181b] hover:bg-[#27272a] border border-[#27272a] text-[#fafafa] rounded-md px-4 py-1.5 font-medium text-[13px] w-fit mt-2 transition-colors flex items-center gap-2 shadow-sm">
                  <Save size={14} /> Update profile
                </button>
              </div>

              <div className="w-[200px] flex flex-col gap-3">
                <label className="text-[13px] font-medium text-[#fafafa]">Profile picture</label>
                <div className="w-full aspect-square bg-[#18181b] border border-[#27272a] rounded-full flex items-center justify-center text-4xl font-bold text-[#fafafa] overflow-hidden group relative cursor-pointer shadow-inner">
                  AD
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-medium text-white">Edit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === COPILOT & CI/CD TAB === */}
        {activeTab === "copilot" && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="border-b border-[#27272a] pb-4">
              <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Hardware AI & CI/CD</h1>
              <p className="text-sm text-[#a1a1aa] mt-1">Configure how the autonomous Python Engineering Engine interacts with your repositories.</p>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-medium text-[#fafafa]">Agentic Rules Enforcement</h2>
              
              <div className="border border-[#27272a] rounded-lg overflow-hidden bg-[#09090b]">
                <div className="p-4 border-b border-[#27272a] flex justify-between items-center bg-[#0f0f11]">
                  <div>
                    <h3 className="text-[14px] font-medium text-[#fafafa]">Block on Obsolete Components</h3>
                    <p className="text-xs text-[#a1a1aa] mt-0.5">Automatically fail CI/CD and open a PR if a part is marked OBSOLETE by DigiKey.</p>
                  </div>
                  <div className="w-10 h-5 bg-emerald-500/20 rounded-full flex items-center px-0.5 cursor-pointer border border-emerald-500/30">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full transform translate-x-5 shadow-sm"></div>
                  </div>
                </div>
                
                <div className="p-4 border-b border-[#27272a] flex justify-between items-center bg-[#0f0f11]">
                  <div>
                    <h3 className="text-[14px] font-medium text-[#fafafa]">Strict DRC/ERC Validation</h3>
                    <p className="text-xs text-[#a1a1aa] mt-0.5">Block deployments if there are any unapproved Design Rule Check violations.</p>
                  </div>
                  <div className="w-10 h-5 bg-emerald-500/20 rounded-full flex items-center px-0.5 cursor-pointer border border-emerald-500/30">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full transform translate-x-5 shadow-sm"></div>
                  </div>
                </div>

                <div className="p-4 flex justify-between items-center bg-[#0f0f11]">
                  <div>
                    <h3 className="text-[14px] font-medium text-[#fafafa]">Auto-Generate Board Analytics</h3>
                    <p className="text-xs text-[#a1a1aa] mt-0.5">Allow the Copilot to extract layer counts, trace lengths, and BOM costs on every push.</p>
                  </div>
                  <div className="w-10 h-5 bg-[#27272a] rounded-full flex items-center px-0.5 cursor-pointer border border-[#3f3f46]">
                    <div className="w-4 h-4 bg-[#a1a1aa] rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-medium text-[#fafafa]">Copilot Access</h2>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Cpu className="text-blue-400 mt-0.5" size={18} />
                  <div>
                    <h3 className="text-[14px] font-medium text-blue-100">Copilot is Active</h3>
                    <p className="text-xs text-blue-200/70 mt-1 mb-3">Your account currently has access to the NodeLab Hardware Copilot. It is permitted to analyze your schematics and query your organization's Knowledge Graph.</p>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-3 py-1.5 text-xs font-medium transition-colors shadow-sm">
                      Manage permissions <ExternalLink size={12} className="inline ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* === ACCOUNT / DANGER ZONE TAB === */}
        {activeTab === "account" && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="border-b border-[#27272a] pb-4">
              <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa]">Account security</h1>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-medium text-[#fafafa]">Change password</h2>
              <div className="flex flex-col gap-3 max-w-[400px]">
                <input type="password" placeholder="Old password" className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46]" />
                <input type="password" placeholder="New password" className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46]" />
                <input type="password" placeholder="Confirm new password" className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46]" />
                <button className="bg-[#fafafa] hover:bg-[#e4e4e7] text-[#09090b] rounded-md px-4 py-1.5 font-medium text-[13px] w-fit mt-1 transition-colors shadow-sm">
                  Update password
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-8">
              <h2 className="text-lg font-medium text-red-500">Danger Zone</h2>
              <div className="border border-red-500/30 rounded-lg overflow-hidden bg-red-500/5">
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#fafafa]">Delete account</h3>
                    <p className="text-xs text-[#a1a1aa] mt-0.5">Once you delete your account, there is no going back. Please be certain.</p>
                  </div>
                  <button className="bg-[#09090b] hover:bg-red-500 hover:text-white border border-red-500/50 text-red-500 rounded-md px-4 py-2 font-medium text-[13px] transition-all shadow-sm flex items-center gap-2">
                    <Trash2 size={14} /> Delete your account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* === PLACEHOLDER TABS === */}
        {(activeTab === "appearance" || activeTab === "developer") && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="border-b border-[#27272a] pb-4">
              <h1 className="text-2xl font-semibold tracking-tight text-[#fafafa] capitalize">{activeTab}</h1>
            </div>
            <div className="border border-[#27272a] rounded-xl bg-[#0f0f11] p-6 text-sm text-[#a1a1aa] flex flex-col items-center justify-center h-[200px]">
              <Webhook size={32} className="mb-4 text-[#52525b]" />
              <p>These settings are managed by the NodeLab API Gateway.</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
