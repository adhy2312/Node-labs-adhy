export default function DeploymentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end border-b border-[#27272a] pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Deployments</h1>
          <p className="text-[#a1a1aa] text-sm mt-1">Manufacturing outputs, Gerber files, and release assets.</p>
        </div>
      </div>
      <div className="border border-[#27272a] rounded-xl bg-[#0f0f11] p-6 text-sm text-[#a1a1aa]">
        <p>No active deployments.</p>
      </div>
    </div>
  );
}
