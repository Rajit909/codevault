"use client";
import { useState, useEffect } from "react";
import { Folder, Plus, Trash2, RefreshCw, FolderOpen } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import toast from "react-hot-toast";

export default function FoldersPage() {
  const [folders, setFolders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [storage, setStorage] = useState<any>(null);

  const fetchFolders = async () => {
    setLoading(true);
    try {
      const [fRes, sRes] = await Promise.all([
        fetch("/api/folders"),
        fetch("/api/storage"),
      ]);
      const { folders } = await fRes.json();
      setFolders(folders || []);
      setStorage(await sRes.json());
    } catch { toast.error("Failed to load folders"); }
    setLoading(false);
  };

  useEffect(() => { fetchFolders(); }, []);

  const createFolder = async () => {
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/folders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      });
      const { folder } = await res.json();
      setFolders(prev => [folder, ...prev]);
      setNewName("");
      toast.success("Folder created!");
    } catch { toast.error("Failed to create folder"); }
    setCreating(false);
  };

  const deleteFolder = async (id: string) => {
    setFolders(prev => prev.filter(f => f.id !== id));
    await fetch(`/api/folders/${id}`, { method: "DELETE" });
    toast.success("Folder deleted");
  };

  const FOLDER_COLORS = ["#6c63ff","#3ecf8e","#f5a623","#ff5e7d","#61dafb","#f97316","#a78bfa"];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar storage={storage} />
      <main style={{ flex: 1, padding: "28px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.4px" }}>Folders</h1>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{folders.length} folders</p>
          </div>
        </div>

        {/* Create folder */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "18px 20px", marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === "Enter" && createFolder()}
            placeholder="New folder name..."
            style={{ flex: 1, padding: "10px 14px", fontSize: 14, borderRadius: 9 }}
          />
          <button
            onClick={createFolder}
            disabled={creating || !newName.trim()}
            style={{ background: "linear-gradient(135deg, #6c63ff, #7c74ff)", color: "#fff", border: "none", borderRadius: 9, padding: "10px 20px", fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 7, opacity: (creating || !newName.trim()) ? 0.6 : 1 }}
          >
            <Plus size={15} /> {creating ? "Creating..." : "Create"}
          </button>
        </div>

        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200, color: "var(--muted)" }}>
            <RefreshCw size={20} style={{ animation: "spin 1s linear infinite", marginRight: 10 }} /> Loading...
          </div>
        ) : folders.length === 0 ? (
          <div style={{ textAlign: "center", color: "var(--muted)", paddingTop: 80 }}>
            <FolderOpen size={52} style={{ margin: "0 auto 16px", opacity: 0.3 }} />
            <p style={{ fontSize: 15 }}>No folders yet</p>
            <p style={{ fontSize: 13, marginTop: 4 }}>Create a folder above to organize your files</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            {folders.map((folder, i) => {
              const color = folder.color || FOLDER_COLORS[i % FOLDER_COLORS.length];
              return (
                <div key={folder.id}
                  style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "18px 16px", cursor: "pointer", transition: "all 0.18s", position: "relative" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = `0 8px 28px ${color}20`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 46, height: 46, background: `${color}18`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                    <Folder size={22} color={color} fill={`${color}30`} />
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{folder.name}</p>
                  <p style={{ fontSize: 12, color: "var(--muted)" }}>
                    {folder._count?.files || 0} files · {folder._count?.children || 0} subfolders
                  </p>
                  <button
                    onClick={e => { e.stopPropagation(); deleteFolder(folder.id); }}
                    style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", color: "var(--muted)", padding: 5, borderRadius: 6, opacity: 0, transition: "opacity 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#ff5e7d")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
                    ref={el => {
                      if (el) {
                        el.closest('[style]')?.addEventListener('mouseenter', () => el.style.opacity = "1");
                        el.closest('[style]')?.addEventListener('mouseleave', () => el.style.opacity = "0");
                      }
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
