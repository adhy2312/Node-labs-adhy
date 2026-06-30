export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end border-b border-[#27272a] pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-[#a1a1aa] text-sm mt-1">All hardware repositories across NodeLab Org.</p>
        </div>
        <button className="bg-[#fafafa] hover:bg-[#e4e4e7] text-[#09090b] px-4 py-2 rounded-md text-[13px] font-medium transition-all shadow-sm">
          New Project
        </button>
      </div>
      
      <div className="border border-[#27272a] rounded-xl bg-[#0f0f11] p-6 text-sm text-[#a1a1aa]">
        <p>Project grid view (coming in Phase 8 data wiring).</p>
      </div>
    </div>
  );
}
