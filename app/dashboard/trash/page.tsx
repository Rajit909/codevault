"use client";
import { useState, useEffect } from "react";
import { RefreshCw, Trash2, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import Sidebar from "@/components/Sidebar";
import FileCard from "@/components/FileCard";
import FilePreview from "@/components/FilePreview";
import ShareModal from "@/components/ShareModal";

export default function TrashPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [storage, setStorage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<any>(null);
  const [shareFile, setShareFile] = useState<any>(null);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      const [fRes, sRes] = await Promise.all([
        fetch("/api/files?type=trashed"),
        fetch("/api/storage"),
      ]);
      const { files } = await fRes.json();
      setFiles(files || []);
      setStorage(await sRes.json());
    } catch {
      toast.error("Failed to load");
    }
    setLoading(false);
  };

  useEffect(() => { fetchFiles(); }, []);

  const handleRestore = async (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    await fetch(`/api/files/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trashed: false }),
    });
    toast.success("File restored");
  };

  const handleDelete = async (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    await fetch(`/api/files/${id}`, { method: "DELETE" });
    toast.success("Permanently deleted");
  };

  const emptyTrash = async () => {
    const ids = files.map((f) => f.id);
    if (!ids.length) return;
    await Promise.all(ids.map((id) => fetch(`/api/files/${id}`, { method: "DELETE" })));
    setFiles([]);
    toast.success("Trash emptied");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar storage={storage} />
      <main style={{ flex: 1, padding: "28px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700 }}>Trash</h1>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{files.length} items</p>
          </div>
          {files.length > 0 && (
            <button
              onClick={emptyTrash}
              style={{ background: "rgba(255,94,125,0.12)", border: "1px solid rgba(255,94,125,0.4)", color: "#ff5e7d", borderRadius: 9, padding: "8px 18px", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 7 }}
            >
              <Trash2 size={14} /> Empty Trash
            </button>
          )}
        </div>

        {files.length > 0 && (
          <div style={{ background: "rgba(245,166,35,0.07)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: 10, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "#f5a623" }}>
            ⚠️ Files in trash are permanently deleted after 30 days.
          </div>
        )}

        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200, color: "var(--muted)" }}>
            <RefreshCw size={20} style={{ animation: "spin 1s linear infinite", marginRight: 10 }} />
            Loading...
          </div>
        ) : files.length === 0 ? (
          <div style={{ textAlign: "center", color: "var(--muted)", paddingTop: 80 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🗑️</div>
            <p style={{ fontSize: 15 }}>Trash is empty</p>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: 14 }}>
              {files.map((file) => (
                <div key={file.id} style={{ position: "relative" }}>
                  <FileCard
                    file={file}
                    view="grid"
                    onStar={() => {}}
                    onTrash={handleDelete}
                    onPreview={setPreview}
                    onShare={setShareFile}
                  />
                  <button
                    onClick={() => handleRestore(file.id)}
                    title="Restore"
                    style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", background: "var(--accent-glow)", border: "1px solid rgba(108,99,255,0.4)", color: "#a78bfa", borderRadius: 7, padding: "5px 12px", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}
                  >
                    <RotateCcw size={11} /> Restore
                  </button>
                </div>
              ))}
            </div>
            {preview && (
              <FilePreview
                file={preview}
                onClose={() => setPreview(null)}
                onStar={() => {}}
                onShare={setShareFile}
              />
            )}
          </div>
        )}
      </main>
      {shareFile && <ShareModal file={shareFile} onClose={() => setShareFile(null)} />}
    </div>
  );
}
