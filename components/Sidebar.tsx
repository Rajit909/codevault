"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutGrid, Star, Code2, Trash2, FolderOpen,
  HardDrive, LogOut, Cloud, Settings, Plus, Share2
} from "lucide-react";

const NAV = [
  { href: "/dashboard", label: "All Files", icon: LayoutGrid },
  { href: "/dashboard/starred", label: "Starred", icon: Star },
  { href: "/dashboard/code", label: "Code Files", icon: Code2 },
  { href: "/dashboard/shared", label: "Shared", icon: Share2 },
  { href: "/dashboard/trash", label: "Trash", icon: Trash2 },
];

interface Props {
  storage?: { used: number; limit: number; percentage: string };
  onNewFolder?: () => void;
  onNewSnippet?: () => void;
}

export default function Sidebar({ storage, onNewFolder, onNewSnippet }: Props) {
  const pathname = usePathname();
  const pct = parseFloat(storage?.percentage || "0");

  return (
    <aside style={{
      width: 240, background: "var(--surface)", borderRight: "1px solid var(--border)",
      display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: "linear-gradient(135deg, #6c63ff, #a78bfa)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Cloud size={18} color="#fff" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.3px" }}>CloudVault</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: "14px 12px 10px", borderBottom: "1px solid var(--border)", display: "flex", gap: 8 }}>
        <button onClick={onNewFolder}
          style={{ flex: 1, background: "var(--accent-glow)", border: "1px solid rgba(108,99,255,0.3)", color: "#a78bfa", borderRadius: 8, padding: "7px 10px", fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
          <Plus size={13} /> Folder
        </button>
        <button onClick={onNewSnippet}
          style={{ flex: 1, background: "var(--card)", border: "1px solid var(--border)", color: "var(--muted)", borderRadius: 8, padding: "7px 10px", fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
          <Code2 size={13} /> Snippet
        </button>
      </div>

      {/* Nav */}
      <nav style={{ padding: "10px 10px", flex: 1, overflow: "auto" }}>
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 10, padding: "9px 12px",
                borderRadius: 9, marginBottom: 2, fontSize: 14, fontWeight: active ? 600 : 400,
                background: active ? "var(--accent-glow)" : "transparent",
                color: active ? "#a78bfa" : "var(--muted)",
                transition: "all 0.15s",
              }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = "var(--card)"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <Icon size={16} />
                {label}
              </div>
            </Link>
          );
        })}

        <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
          <p style={{ fontSize: 10, color: "var(--muted)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "0 12px", marginBottom: 8 }}>Folders</p>
          <Link href="/dashboard/folders" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 9, fontSize: 14, color: "var(--muted)" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--card)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <FolderOpen size={16} /> Browse Folders
            </div>
          </Link>
        </div>
      </nav>

      {/* Storage */}
      {storage && (
        <div style={{ padding: "14px 18px", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <HardDrive size={14} color="var(--muted)" />
            <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>Storage</span>
            <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{storage.percentage}%</span>
          </div>
          <div style={{ height: 4, background: "var(--border)", borderRadius: 2, marginBottom: 6 }}>
            <div style={{ height: "100%", width: `${Math.min(pct, 100)}%`, background: pct > 80 ? "#ff5e7d" : "linear-gradient(90deg, #6c63ff, #a78bfa)", borderRadius: 2, transition: "width 0.5s" }} />
          </div>
          <p style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
            {(storage.used / 1024 / 1024 / 1024).toFixed(2)} GB / {(storage.limit / 1024 / 1024 / 1024).toFixed(0)} GB
          </p>
        </div>
      )}

      {/* User actions */}
      <div style={{ padding: "10px 10px", borderTop: "1px solid var(--border)", display: "flex", gap: 4 }}>
        <Link href="/dashboard/settings" style={{ textDecoration: "none", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", borderRadius: 8, fontSize: 13, color: "var(--muted)" }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
            <Settings size={15} /> Settings
          </div>
        </Link>
        <button onClick={() => signOut({ callbackUrl: "/login" })}
          style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", borderRadius: 8, fontSize: 13, color: "var(--muted)", width: "100%" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#ff5e7d")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
          <LogOut size={15} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
