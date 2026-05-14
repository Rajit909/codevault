"use client";
import { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import Sidebar from "@/components/Sidebar";
import FileCard from "@/components/FileCard";
import FilePreview from "@/components/FilePreview";
import ShareModal from "@/components/ShareModal";

const TYPE = "starred" as const;
const TITLES: Record<string, string> = {
  starred: "Starred Files",
  code: "Code Files",
  trash: "Trash",
  shared: "Shared Files",
};

export default function Page() {
  const [files, setFiles] = useState<any[]>([]);
  const [storage, setStorage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<any>(null);
  const [shareFile, setShareFile] = useState<any>(null);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      const [fRes, sRes] = await Promise.all([
        fetch(`/api/files?type=${TYPE}`),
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

  const handleStar = async (id: string, val: boolean) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, starred: val } : f)));
    await fetch(`/api/files/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ starred: val }),
    });
  };

  const handleTrash = async (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    await fetch(`/api/files/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trashed: true }),
    });
    toast.success("Moved to trash");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar storage={storage} />
      <main style={{ flex: 1, padding: "28px 32px" }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>{TITLES[TYPE]}</h1>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 24 }}>{files.length} items</p>
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 200, color: "var(--muted)" }}>
            <RefreshCw size={20} style={{ animation: "spin 1s linear infinite", marginRight: 10 }} />
            Loading...
          </div>
        ) : files.length === 0 ? (
          <div style={{ textAlign: "center", color: "var(--muted)", paddingTop: 80 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
            <p>Nothing here yet</p>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))", gap: 14 }}>
              {files.map((file) => (
                <FileCard
                  key={file.id}
                  file={file}
                  view="grid"
                  onStar={handleStar}
                  onTrash={handleTrash}
                  onPreview={setPreview}
                  onShare={setShareFile}
                />
              ))}
            </div>
            {preview && (
              <FilePreview
                file={preview}
                onClose={() => setPreview(null)}
                onStar={handleStar}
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
