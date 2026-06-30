import { HardwareViewer } from "@/components/ui/HardwareViewer";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end border-b border-[#27272a] pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Engineering Profile</h1>
          <p className="text-[#a1a1aa] text-sm mt-1">Manage your hardware engineering credentials, metrics, and activity.</p>
        </div>
        <button className="bg-[#fafafa] hover:bg-[#e4e4e7] text-[#09090b] px-4 py-2 rounded-md text-[13px] font-medium transition-all shadow-sm">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 flex flex-col gap-4 border border-[#27272a] rounded-xl p-6 bg-[#0f0f11]">
          <div className="w-24 h-24 bg-[#27272a] rounded-full mx-auto flex items-center justify-center text-3xl font-bold text-[#fafafa]">
            AD
          </div>
          <div className="text-center">
            <h2 className="text-lg font-semibold">Adhit</h2>
            <p className="text-[#a1a1aa] text-sm">Principal Hardware Engineer</p>
          </div>
          <div className="mt-4 pt-4 border-t border-[#27272a]">
            <p className="text-xs text-[#a1a1aa] uppercase font-semibold tracking-wider mb-2">Metrics</p>
            <div className="flex justify-between text-sm mb-1"><span>PCBs Designed</span> <span className="text-[#fafafa]">14</span></div>
            <div className="flex justify-between text-sm mb-1"><span>Layers Max</span> <span className="text-[#fafafa]">8</span></div>
            <div className="flex justify-between text-sm"><span>Components Placed</span> <span className="text-[#fafafa]">12,403</span></div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="text-lg font-medium">Recent Activity</h3>
          <div className="border border-[#27272a] rounded-xl bg-[#0f0f11] p-6 text-sm text-[#a1a1aa]">
            <p className="mb-4">Hardware visualization enabled.</p>
            <HardwareViewer />
          </div>
        </div>
      </div>
    </div>
  );
}
