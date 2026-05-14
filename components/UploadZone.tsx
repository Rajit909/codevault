"use client";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, CheckCircle, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { formatBytes } from "@/lib/utils";

interface UploadFile {
  file: File;
  progress: number;
  status: "pending" | "uploading" | "done" | "error";
  error?: string;
}

interface Props {
  onUploaded: () => void;
  folderId?: string;
}

export default function UploadZone({ onUploaded, folderId }: Props) {
  const [queue, setQueue] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const uploadFile = async (uf: UploadFile, index: number) => {
    const update = (patch: Partial<UploadFile>) =>
      setQueue(q => q.map((x, i) => (i === index ? { ...x, ...patch } : x)));

    update({ status: "uploading", progress: 10 });

    try {
      // 1. Get presigned URL
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: uf.file.name,
          fileType: uf.file.type || "application/octet-stream",
          fileSize: uf.file.size,
          folderId,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Upload failed");
      }

      const { uploadUrl } = await res.json();
      update({ progress: 40 });

      // 2. Upload to S3
      await fetch(uploadUrl, {
        method: "PUT",
        body: uf.file,
        headers: { "Content-Type": uf.file.type || "application/octet-stream" },
      });

      update({ progress: 100, status: "done" });
    } catch (err: any) {
      update({ status: "error", error: err.message });
    }
  };

  const onDrop = useCallback(async (accepted: File[]) => {
    const newQueue: UploadFile[] = accepted.map(file => ({
      file, progress: 0, status: "pending",
    }));
    setQueue(prev => [...prev, ...newQueue]);
    setUploading(true);

    const startIdx = queue.length;
    await Promise.all(newQueue.map((uf, i) => uploadFile(uf, startIdx + i)));

    setUploading(false);
    onUploaded();
    toast.success(`${accepted.length} file(s) uploaded!`);
  }, [queue.length, folderId]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, maxSize: 100 * 1024 * 1024,
  });

  const clear = () => setQueue([]);

  return (
    <div>
      <div {...getRootProps()} style={{
        border: `2px dashed ${isDragActive ? "#6c63ff" : "var(--border)"}`,
        borderRadius: 14, padding: "24px 20px", textAlign: "center", cursor: "pointer",
        background: isDragActive ? "var(--accent-glow)" : "transparent",
        transition: "all 0.2s",
      }}>
        <input {...getInputProps()} />
        <Upload size={28} color={isDragActive ? "#6c63ff" : "var(--muted)"} style={{ marginBottom: 10 }} />
        <p style={{ fontSize: 14, color: isDragActive ? "#a78bfa" : "var(--muted)", fontWeight: 500 }}>
          {isDragActive ? "Drop files here..." : "Drop files or click to upload"}
        </p>
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>Max 100 MB per file</p>
      </div>

      {queue.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>{queue.length} file(s)</span>
            {!uploading && <button onClick={clear} style={{ background: "none", border: "none", color: "var(--muted)", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}><X size={12} /> Clear</button>}
          </div>
          {queue.map((uf, i) => (
            <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 12px", marginBottom: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: uf.status === "uploading" ? 8 : 0 }}>
                {uf.status === "done" && <CheckCircle size={14} color="#3ecf8e" />}
                {uf.status === "error" && <AlertCircle size={14} color="#ff5e7d" />}
                {(uf.status === "pending" || uf.status === "uploading") && (
                  <div style={{ width: 14, height: 14, border: "2px solid var(--accent)", borderTopColor: "transparent", borderRadius: "50%", animation: uf.status === "uploading" ? "spin 0.8s linear infinite" : "none" }} />
                )}
                <span style={{ fontSize: 12, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{uf.file.name}</span>
                <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{formatBytes(uf.file.size)}</span>
              </div>
              {uf.status === "uploading" && (
                <div style={{ height: 3, background: "var(--border)", borderRadius: 2 }}>
                  <div style={{ height: "100%", width: `${uf.progress}%`, background: "linear-gradient(90deg, #6c63ff, #a78bfa)", borderRadius: 2, transition: "width 0.3s" }} />
                </div>
              )}
              {uf.status === "error" && <p style={{ fontSize: 11, color: "#ff5e7d", marginTop: 4 }}>{uf.error}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
