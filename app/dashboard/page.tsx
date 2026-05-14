"use client";
import { useState, useEffect, useCallback } from "react";
import { LayoutGrid, List, Search, SlidersHorizontal, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import Sidebar from "@/components/Sidebar";
import FileCard from "@/components/FileCard";
import FilePreview from "@/components/FilePreview";
import UploadZone from "@/components/UploadZone";
import SnippetModal from "@/components/SnippetModal";
import ShareModal from "@/components/ShareModal";

export default function Dashboard() {
  const [files, setFiles] = useState<any[]>([]);
  const [storage, setStorage] = useState<any>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdAt");
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<any>(null);
  const [shareFile, setShareFile] = useState<any>(null);
  const [showSnippet, setShowSnippet] = useState(false);
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [folderName, setFolderName] = useState("");

  const fetchFiles = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ type: "all", sort, ...(search && { search }) });
      const [fRes, sRes] = await Promise.all([
        fetch(`/api/files?${params}`),
        fetch("/api/storage"),
      ]);
      const { files } = await fRes.json();
      const storageData = await sRes.json();
      setFiles(files || []);
      setStorage(storageData);
    } catch {
      toast.error("Failed to load files");
    }
    setLoading(false);
  }, [search, sort]);

  useEffect(() => { fetchFiles(); }, [fetchFiles]);

  const handleStar = async (id: string, val: boolean) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, starred: val } : f));
    await fetch(`/api/files/${id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ starred: val }),
    });
  };

  const handleTrash = async (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    if (preview?.id === id) setPreview(null);
    await fetch(`/api/files/${id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trashed: true }),
    });
    toast.success("Moved to trash");
  };

  const createFolder = async () => {
    if (!folderName.trim()) return;
    await fetch("/api/folders", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: folderName }),
    });
    toast.success("Folder created!");
    setShowNewFolder(false);
    setFolderName("");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      <Sidebar
        storage={storage}
        onNewFolder={() => setShowNewFolder(true)}
        onNewSnippet={() => setShowSnippet(true)}
      />

      <main style={{ flex: 1, overflow: "auto" }}>
        {/* Top bar */}
        <div style={{ padding: "20px 28px 0", display: "flex", alignItems: "center", gap: 14, marginBottom: 24, flexWrap: "wrap" }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.4px" }}>My Files</h1>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{files.length} items</p>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <Search size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search files..." style={{ padding: "8px 12px 8px 32px", fontSize: 13, borderRadius: 9, width: 220 }} />
            </div>
            {/* Sort */}
            <select value={sort} onChange={e => setSort(e.target.value)}
              style={{ padding: "8px 12px", fontSize: 13, borderRadius: 9, cursor: "pointer" }}>
              <option value="createdAt">Newest</option>
              <option value="name">Name</option>
              <option value="size">Size</option>
            </select>
            {/* View toggle */}
            <div style={{ display: "flex", gap: 4 }}>
              {([["grid", LayoutGrid], ["list", List]] as const).map(([v, Icon]) => (
                <button key={v} onClick={() => setView(v as "grid" | "list")}
                  style={{ background: view === v ? "var(--accent-glow)" : "var(--surface)", border: `1px solid ${view === v ? "#6c63ff" : "var(--border)"}`, borderRadius: 8, padding: "7px 10px", color: view === v ? "#a78bfa" : "var(--muted)" }}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
            <button onClick={fetchFiles} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "7px 10px", color: "var(--muted)" }}>
              <RefreshCw size={15} />
            </button>
          </div>
        </div>

        <div style={{ padding: "0 28px 28px", display: "flex", gap: 24 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Upload */}
            <div style={{ marginBottom: 24 }}>
              <UploadZone onUploaded={fetchFiles} />
            </div>

            {/* New folder modal inline */}
            {showNewFolder && (
              <div style={{ background: "var(--card)", border: "1px solid #6c63ff", borderRadius: 12, padding: "16px 18px", marginBottom: 18, display: "flex", gap: 10, alignItems: "center" }}>
                <input autoFocus value={folderName} onChange={e => setFolderName(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") createFolder(); if (e.key === "Escape") setShowNewFolder(false); }}
                  placeholder="Folder name..." style={{ flex: 1, padding: "8px 12px", fontSize: 14, borderRadius: 8 }} />
                <button onClick={createFolder} style={{ background: "#6c63ff", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600 }}>Create</button>
                <button onClick={() => setShowNewFolder(false)} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "var(--muted)" }}>Cancel</button>
              </div>
            )}

            {/* Files */}
            {loading ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200, color: "var(--muted)" }}>
                <RefreshCw size={20} style={{ animation: "spin 1s linear infinite", marginRight: 10 }} /> Loading files...
              </div>
            ) : files.length === 0 ? (
              <div style={{ textAlign: "center", color: "var(--muted)", paddingTop: 80 }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>📁</div>
                <p style={{ fontSize: 15, marginBottom: 6 }}>No files yet</p>
                <p style={{ fontSize: 13 }}>Upload files above to get started</p>
              </div>
            ) : (
              <div style={view === "grid" ? {
                display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: 14,
              } : { display: "flex", flexDirection: "column", gap: 8 }}>
                {files.map(file => (
                  <FileCard key={file.id} file={file} view={view}
                    onStar={handleStar} onTrash={handleTrash}
                    onPreview={setPreview} onShare={setShareFile} />
                ))}
              </div>
            )}
          </div>

          {/* Preview panel */}
          {preview && (
            <FilePreview file={preview} onClose={() => setPreview(null)}
              onStar={handleStar} onShare={setShareFile} />
          )}
        </div>
      </main>

      {showSnippet && <SnippetModal onClose={() => setShowSnippet(false)} onSaved={fetchFiles} />}
      {shareFile && <ShareModal file={shareFile} onClose={() => setShareFile(null)} />}
    </div>
  );
}
