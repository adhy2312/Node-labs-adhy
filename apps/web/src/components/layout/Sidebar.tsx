"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useUI } from "@/context/UIContext";
import { FolderGit2, Cpu, HardDrive, GitPullRequest, Settings, TerminalSquare, Library } from "lucide-react";

export function Sidebar() {
  const { sidebarOpen } = useUI();
  const sidebarRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(sidebarRef.current, {
      width: sidebarOpen ? 260 : 70,
      duration: 0.4,
      ease: "power3.inOut"
    });
  }, [sidebarOpen]);

  const navItems = [
    { icon: <FolderGit2 size={20} />, label: "Repositories", active: true },
    { icon: <Cpu size={20} />, label: "Engineering Graph", active: false },
    { icon: <GitPullRequest size={20} />, label: "Spatial Reviews", active: false },
    { icon: <HardDrive size={20} />, label: "Simulation Runs", active: false },
    { icon: <Library size={20} />, label: "Knowledge Base", active: false },
    { icon: <TerminalSquare size={20} />, label: "CI/CD Pipelines", active: false },
  ];

  return (
    <div 
      ref={sidebarRef} 
      style={{
        height: "100vh",
        background: "var(--bg-sidebar)",
        borderRight: "1px solid var(--border-subtle)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        zIndex: 20
      }}
    >
      {/* Logo Area */}
      <div style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ width: "32px", height: "32px", background: "var(--text-primary)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--bg-app)", fontWeight: "bold" }}>
          N
        </div>
        <div style={{ fontWeight: 600, fontSize: "1.2rem", whiteSpace: "nowrap", opacity: sidebarOpen ? 1 : 0, transition: "opacity 0.2s" }}>
          NodeLab
        </div>
      </div>

      {/* Nav Links */}
      <div style={{ padding: "1rem 0.75rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {navItems.map((item, idx) => (
          <div 
            key={idx}
            className="sidebar-item"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "0.75rem",
              borderRadius: "8px",
              cursor: "pointer",
              background: item.active ? "var(--bg-surface-hover)" : "transparent",
              color: item.active ? "var(--text-primary)" : "var(--text-secondary)",
              transition: "background 0.2s, color 0.2s"
            }}
          >
            <div style={{ flexShrink: 0 }}>{item.icon}</div>
            <div style={{ whiteSpace: "nowrap", opacity: sidebarOpen ? 1 : 0, transition: "opacity 0.2s", fontWeight: item.active ? 600 : 400 }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Footer / Settings */}
      <div style={{ padding: "1rem 0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
        <div 
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "0.75rem",
            borderRadius: "8px",
            cursor: "pointer",
            color: "var(--text-secondary)",
          }}
        >
          <Settings size={20} />
          <div style={{ whiteSpace: "nowrap", opacity: sidebarOpen ? 1 : 0 }}>Settings</div>
        </div>
      </div>
    </div>
  );
}
