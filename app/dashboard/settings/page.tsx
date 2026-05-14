"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { User, Lock, Bell, Database, Shield } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    toast.success("Settings saved!");
    setSaving(false);
  };

  const sections = [
    { icon: User, label: "Profile" },
    { icon: Lock, label: "Security" },
    { icon: Bell, label: "Notifications" },
    { icon: Database, label: "Storage" },
    { icon: Shield, label: "Privacy" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "28px 40px", maxWidth: 800 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Settings</h1>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 32 }}>Manage your account and preferences</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Profile */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <User size={17} color="#a78bfa" />
              <h2 style={{ fontSize: 15, fontWeight: 600 }}>Profile</h2>
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20 }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #6c63ff, #ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700 }}>
                {session?.user?.name?.[0] || session?.user?.email?.[0] || "U"}
              </div>
              <div>
                <p style={{ fontWeight: 600, marginBottom: 2 }}>{session?.user?.name || "User"}</p>
                <p style={{ fontSize: 13, color: "var(--muted)" }}>{session?.user?.email}</p>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, display: "block", marginBottom: 6 }}>Display Name</label>
                <input value={name} onChange={e => setName(e.target.value)} style={{ width: "100%", padding: "10px 12px", fontSize: 14, borderRadius: 9 }} />
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, display: "block", marginBottom: 6 }}>Email Address</label>
                <input value={session?.user?.email || ""} disabled style={{ width: "100%", padding: "10px 12px", fontSize: 14, borderRadius: 9, opacity: 0.5 }} />
              </div>
            </div>
            <button onClick={save} disabled={saving}
              style={{ marginTop: 16, background: "linear-gradient(135deg, #6c63ff, #7c74ff)", color: "#fff", border: "none", borderRadius: 9, padding: "10px 24px", fontWeight: 600, fontSize: 14, opacity: saving ? 0.7 : 1 }}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>

          {/* Danger zone */}
          <div style={{ background: "rgba(255,94,125,0.05)", border: "1px solid rgba(255,94,125,0.3)", borderRadius: 14, padding: 24 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: "#ff5e7d", marginBottom: 12 }}>Danger Zone</h2>
            <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>These actions are permanent and cannot be undone.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => toast.error("This would delete all files")}
                style={{ background: "transparent", border: "1px solid #ff5e7d", color: "#ff5e7d", borderRadius: 9, padding: "9px 18px", fontSize: 13, fontWeight: 500 }}>
                Empty Trash
              </button>
              <button onClick={() => toast.error("Account deletion requires confirmation")}
                style={{ background: "#ff5e7d", border: "none", color: "#fff", borderRadius: 9, padding: "9px 18px", fontSize: 13, fontWeight: 600 }}>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
