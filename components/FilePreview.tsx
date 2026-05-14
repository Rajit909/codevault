"use client";
import { useState } from "react";
import { X, Copy, Download, Share2, Star, ExternalLink, Code2 } from "lucide-react";
import { formatBytes, getFileIcon, getFileTypeColor, isCodeFile } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";

interface Props {
  file: any;
  onClose: () => void;
  onStar: (id: string, val: boolean) => void;
  onShare: (file: any) => void;
}

export default function FilePreview({ file, onClose, onStar, onShare }: Props) {
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const color = getFileTypeColor(file.type);

  const loadContent = async () => {
    if (content || loading || !isCodeFile(file.type)) return;
    setLoading(true);
    try {
      const res = await fetch(file.url);
      const text = await res.text();
      setContent(text.slice(0, 50000));
    } catch {
      setContent("// Could not load file content");
    }
    setLoading(false);
  };

  // Auto-load for code files
  if (isCodeFile(file.type) && !content && !loading) loadContent();

  const copy = async () => {
    const text = content || file.url;
    await navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const isImage = ["png","jpg","jpeg","gif","webp","svg"].includes(file.type);

  return (
    <aside style={{ width: 380, background: "var(--surface)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", height: "100vh", position: "sticky", top: 0 }} className="animate-fadein">
      {/* Header */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 38, height: 38, background: `${color}15`, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
          {getFileIcon(file.type)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{file.name}</p>
          <p style={{ fontSize: 11, color, fontFamily: "var(--font-mono)", fontWeight: 600 }}>{file.type.toUpperCase()}</p>
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", padding: 6, borderRadius: 7, flexShrink: 0 }}>
          <X size={16} />
        </button>
      </div>

      {/* Actions */}
      <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", gap: 8 }}>
        {[
          { icon: Copy, label: "Copy", action: copy, color: "#6c63ff" },
          { icon: Star, label: file.starred ? "Unstar" : "Star", action: () => onStar(file.id, !file.starred), color: "#f5a623" },
          { icon: Share2, label: "Share", action: () => onShare(file), color: "#3ecf8e" },
          { icon: Download, label: "Download", action: () => window.open(file.url, "_blank"), color: "var(--muted)" },
        ].map(({ icon: Icon, label, action, color: c }) => (
          <button key={label} onClick={action}
            style={{ flex: 1, background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 4px", fontSize: 11, color: "var(--muted)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transition: "all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = c; e.currentTarget.style.color = c; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}>
            <Icon size={14} />{label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {isImage && (
          <div style={{ padding: 16 }}>
            <img src={file.url} alt={file.name} style={{ width: "100%", borderRadius: 10, border: "1px solid var(--border)" }} />
          </div>
        )}

        {isCodeFile(file.type) && (
          <div style={{ position: "relative" }}>
            {loading && (
              <div style={{ padding: 20, color: "var(--muted)", fontSize: 13, fontFamily: "var(--font-mono)" }}>Loading...</div>
            )}
            {content && (
              <pre style={{ padding: "16px", fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--text)", lineHeight: 1.7, whiteSpace: "pre-wrap", wordBreak: "break-all", margin: 0 }}>
                {content}
              </pre>
            )}
          </div>
        )}

        {!isImage && !isCodeFile(file.type) && (
          <div style={{ padding: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, paddingTop: 60 }}>
            <div style={{ fontSize: 60 }}>{getFileIcon(file.type)}</div>
            <p style={{ fontSize: 13, color: "var(--muted)", textAlign: "center" }}>Preview not available for this file type</p>
            <a href={file.url} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 6, color: "#6c63ff", fontSize: 13, textDecoration: "none" }}>
              <ExternalLink size={14} /> Open in new tab
            </a>
          </div>
        )}
      </div>

      {/* Meta */}
      <div style={{ padding: "14px 20px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { label: "Size", value: formatBytes(file.size) },
          { label: "Type", value: file.type.toUpperCase(), mono: true, color },
          { label: "Modified", value: formatDistanceToNow(new Date(file.createdAt), { addSuffix: true }) },
        ].map(({ label, value, mono, color: c }) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{label}</span>
            <span style={{ fontSize: 12, color: c || "var(--text)", fontFamily: mono ? "var(--font-mono)" : "inherit", fontWeight: 500 }}>{value}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
