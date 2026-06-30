"use client";

import { useState, useEffect } from "react";
import { Book, Cpu, Activity, Plus, ExternalLink, GitMerge, FileCode, CheckCircle2, XCircle, X, Loader2 } from "lucide-react";
import { CopilotChat } from "@/components/ui/CopilotChat";
import Link from "next/link";

type Repository = {
  id: string;
  name: string;
  description: string;
  is_private: boolean;
};

export default function DashboardPage() {
  const [repos, setRepos] = useState<Repository[]>([
    { id: "1", name: "nodelab-org/flight-controller-v2", description: "STM32 based flight controller", is_private: false },
    { id: "2", name: "nodelab-org/motor-driver", description: "BLDC motor driver for robotics", is_private: true },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [repoName, setRepoName] = useState("");
  const [repoDesc, setRepoDesc] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Fetch live repositories on mount
    fetch("http://localhost:8080/api/v1/repositories")
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setRepos(data);
        }
      })
      .catch(err => console.log("Go API offline, using fallback state."));
  }, []);

  const handleCreateRepo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoName.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      const res = await fetch("http://localhost:8080/api/v1/repositories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: repoName,
          description: repoDesc,
          is_private: isPrivate
        })
      });
      
      if (res.ok) {
        const newRepo = await res.json();
        setRepos(prev => [newRepo, ...prev]);
        setIsModalOpen(false);
        setRepoName("");
        setRepoDesc("");
      } else {
        // Fallback for demonstration if Go API is not running
        const mockRepo = {
          id: Math.random().toString(),
          name: `nodelab-org/${repoName}`,
          description: repoDesc,
          is_private: isPrivate
        };
        setRepos(prev => [mockRepo, ...prev]);
        setIsModalOpen(false);
        setRepoName("");
        setRepoDesc("");
      }
    } catch (e) {
      // Fallback
      const mockRepo = {
        id: Math.random().toString(),
        name: `nodelab-org/${repoName}`,
        description: repoDesc,
        is_private: isPrivate
      };
      setRepos(prev => [mockRepo, ...prev]);
      setIsModalOpen(false);
      setRepoName("");
      setRepoDesc("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="flex w-full gap-8 h-full max-w-[1400px] mx-auto">
        
        {/* ----------------------------------------------------- */}
        {/* LEFT PANE: Repositories & Teams */}
        {/* ----------------------------------------------------- */}
        <div className="w-[300px] flex-shrink-0 flex flex-col gap-6">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-[13px] font-semibold text-[#fafafa]">Top Repositories</h2>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#18181b] hover:bg-[#27272a] border border-[#27272a] text-[#fafafa] rounded-md px-2 py-1 flex items-center gap-1 text-xs transition-colors"
              >
                <Plus size={12} /> New
              </button>
            </div>
            <div className="flex flex-col">
              {repos.map(repo => {
                const [orgName, repoName] = repo.name.split('/');
                return (
                  <Link href={`/${orgName}/${repoName}`} key={repo.id}>
                    <div className="group flex items-center gap-2 py-2 cursor-pointer hover:bg-[#18181b] rounded-md px-2 -mx-2 transition-colors">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${repo.is_private ? 'bg-orange-500/10 border-orange-500/20 text-orange-500' : 'bg-blue-500/10 border-blue-500/20 text-blue-500'}`}>
                        <Cpu size={12} />
                      </div>
                      <span className="text-[13px] font-medium flex-1 truncate">{repo.name}</span>
                    </div>
                  </Link>
                );
              })}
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

      {/* CREATE REPOSITORY MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#0f0f11] border border-[#27272a] rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-5 py-4 border-b border-[#27272a] flex justify-between items-center bg-[#18181b]">
              <h2 className="text-lg font-semibold text-[#fafafa]">Create a new repository</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-[#a1a1aa] hover:text-[#fafafa] transition-colors">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleCreateRepo} className="p-5 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-medium text-[#fafafa]">Repository name *</label>
                <div className="flex items-center gap-2">
                  <span className="text-[#a1a1aa] text-[14px]">nodelab-org /</span>
                  <input 
                    autoFocus
                    type="text" 
                    value={repoName}
                    onChange={(e) => setRepoName(e.target.value)}
                    placeholder="name-your-hardware"
                    className="flex-1 bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46] focus:ring-1 focus:ring-[#3f3f46] transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-medium text-[#fafafa]">Description (optional)</label>
                <input 
                  type="text" 
                  value={repoDesc}
                  onChange={(e) => setRepoDesc(e.target.value)}
                  className="bg-[#09090b] border border-[#27272a] rounded-md px-3 py-1.5 text-[14px] text-[#fafafa] focus:outline-none focus:border-[#3f3f46] focus:ring-1 focus:ring-[#3f3f46] transition-all"
                />
              </div>

              <div className="border-t border-[#27272a] pt-4 flex flex-col gap-3">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5">
                    <input 
                      type="radio" 
                      name="visibility" 
                      checked={!isPrivate} 
                      onChange={() => setIsPrivate(false)}
                      className="w-4 h-4 accent-emerald-500" 
                    />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-medium text-[#fafafa] group-hover:text-emerald-400 transition-colors">Public</h3>
                    <p className="text-xs text-[#a1a1aa]">Anyone on the internet can see this repository. You choose who can commit.</p>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5">
                    <input 
                      type="radio" 
                      name="visibility" 
                      checked={isPrivate} 
                      onChange={() => setIsPrivate(true)}
                      className="w-4 h-4 accent-emerald-500" 
                    />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-medium text-[#fafafa] group-hover:text-emerald-400 transition-colors">Private</h3>
                    <p className="text-xs text-[#a1a1aa]">You choose who can see and commit to this repository.</p>
                  </div>
                </label>
              </div>

              <div className="border-t border-[#27272a] pt-5 mt-2 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-[13px] font-medium text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={!repoName.trim() || isSubmitting}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-md px-4 py-2 font-medium text-[13px] flex items-center gap-2 transition-colors disabled:opacity-50 shadow-sm"
                >
                  {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Book size={14} />}
                  Create repository
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
