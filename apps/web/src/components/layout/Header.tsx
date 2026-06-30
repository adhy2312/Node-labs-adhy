"use client";

import React from "react";
import { useUI } from "@/context/UIContext";
import { Menu, Search, Bell } from "lucide-react";

export function Header() {
  const { toggleSidebar, setCommandPaletteOpen } = useUI();

  return (
    <header className="app-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button 
          onClick={toggleSidebar}
          style={{ background: "transparent", border: "none", color: "var(--text-secondary)", cursor: "pointer" }}
        >
          <Menu size={24} />
        </button>
        <div style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
          NodeLab / <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>FlightController-v2</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {/* Mock Command Palette Trigger */}
        <button 
          onClick={() => setCommandPaletteOpen(true)}
          style={{ 
            display: "flex", alignItems: "center", gap: "0.5rem", 
            background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", 
            padding: "0.4rem 0.75rem", borderRadius: "6px", color: "var(--text-secondary)",
            cursor: "pointer", fontSize: "0.85rem", width: "200px"
          }}
        >
          <Search size={16} />
          <span>Search or command...</span>
          <span style={{ marginLeft: "auto", background: "var(--bg-app)", padding: "2px 4px", borderRadius: "4px", fontSize: "0.7rem" }}>⌘K</span>
        </button>

        <button style={{ background: "transparent", border: "none", color: "var(--text-secondary)", cursor: "pointer" }}>
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
