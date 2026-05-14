"use client";
import { useState } from "react";
import { Star, Trash2, Share2, Copy, Eye, MoreHorizontal, Download } from "lucide-react";
import { formatBytes, getFileIcon, getFileTypeColor, isCodeFile } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";

interface File {
  id: string; name: string; type: string; size: number;
  starred: boolean; url: string; createdAt: string;
  mimeType: string; key: string;
}

interface Props {
  file: File;
  view: "grid" | "list";
  onStar: (id: string, val: boolean) => void;
  onTrash: (id: string) => void;
  onPreview: (file: File) => void;
  onShare: (file: File) => void;
}

export default function FileCard({ file, view, onStar, onTrash, onPreview, onShare }: Props) {
  const [menu, setMenu] = useState(false);
  const color = getFileTypeColor(file.type);

  const copyUrl = async () => {
    await navigator.clipboard.writeText(file.url);
    toast.success("Link copied!");
    setMenu(false);
  };

  if (view === "list") {
    return (
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 14, transition: "border-color 0.15s, transform 0.15s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(108,99,255,0.4)"; e.currentTarget.style.transform = "translateX(2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}>
        <div style={{ width: 36, height: 36, background: `${color}15`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
          {getFileIcon(file.type)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: 2 }}>{file.name}</p>
          <p style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
            {formatBytes(file.size)} · {formatDistanceToNow(new Date(file.createdAt), { addSuffix: true })}
          </p>
        </div>
        <span style={{ fontSize: 11, color, fontFamily: "var(--font-mono)", fontWeight: 600, background: `${color}15`, padding: "3px 8px", borderRadius: 5 }}>{file.type.toUpperCase()}</span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {isCodeFile(file.type) && (
            <button onClick={copyUrl} title="Copy URL" style={{ background: "none", border: "none", color: "var(--muted)", padding: 5, borderRadius: 6, transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
              <Copy size={14} />
            </button>
          )}
          <button onClick={() => onStar(file.id, !file.starred)} style={{ background: "none", border: "none", color: file.starred ? "#f5a623" : "var(--muted)", padding: 5, borderRadius: 6, transition: "color 0.15s" }}>
            <Star size={14} fill={file.starred ? "#f5a623" : "none"} />
          </button>
          <button onClick={() => onPreview(file)} style={{ background: "none", border: "none", color: "var(--muted)", padding: 5, borderRadius: 6, transition: "color 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#6c63ff")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
            <Eye size={14} />
          </button>
          <button onClick={() => onShare(file)} style={{ background: "none", border: "none", color: "var(--muted)", padding: 5, borderRadius: 6, transition: "color 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#3ecf8e")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
            <Share2 size={14} />
          </button>
          <button onClick={() => onTrash(file.id)} style={{ background: "none", border: "none", color: "var(--muted)", padding: 5, borderRadius: 6, transition: "color 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#ff5e7d")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 14px", cursor: "pointer", transition: "all 0.18s", position: "relative" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(108,99,255,0.15)"; e.currentTarget.style.borderColor = "rgba(108,99,255,0.4)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--border)"; }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ width: 42, height: 42, background: `${color}15`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
          {getFileIcon(file.type)}
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {isCodeFile(file.type) && (
            <button onClick={e => { e.stopPropagation(); copyUrl(); }} title="Copy URL"
              style={{ background: "none", border: "none", color: "var(--muted)", padding: "4px 5px", borderRadius: 6 }}
              onMouseEnter={e => (e.currentTarget.style.color = "#6c63ff")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
              <Copy size={13} />
            </button>
          )}
          <button onClick={e => { e.stopPropagation(); onStar(file.id, !file.starred); }}
            style={{ background: "none", border: "none", color: file.starred ? "#f5a623" : "var(--muted)", padding: "4px 5px", borderRadius: 6 }}>
            <Star size={13} fill={file.starred ? "#f5a623" : "none"} />
          </button>
          <button onClick={e => { e.stopPropagation(); setMenu(!menu); }}
            style={{ background: "none", border: "none", color: "var(--muted)", padding: "4px 5px", borderRadius: 6 }}>
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      <p style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: 4 }}>{file.name}</p>
      <p style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--font-mono)", marginBottom: 10 }}>{formatBytes(file.size)}</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 10, color, fontFamily: "var(--font-mono)", fontWeight: 700, background: `${color}15`, padding: "2px 7px", borderRadius: 4 }}>{file.type.toUpperCase()}</span>
        <span style={{ fontSize: 10, color: "var(--muted)" }}>{formatDistanceToNow(new Date(file.createdAt), { addSuffix: true })}</span>
      </div>

      {/* Context menu */}
      {menu && (
        <div style={{ position: "absolute", top: 44, right: 8, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: 6, zIndex: 50, minWidth: 160, boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
          onMouseLeave={() => setMenu(false)}>
          {[
            { icon: Eye, label: "Preview", action: () => { onPreview(file); setMenu(false); } },
            { icon: Share2, label: "Share", action: () => { onShare(file); setMenu(false); } },
            { icon: Copy, label: "Copy URL", action: copyUrl },
            { icon: Download, label: "Download", action: () => { window.open(file.url, "_blank"); setMenu(false); } },
            { icon: Trash2, label: "Move to Trash", action: () => { onTrash(file.id); setMenu(false); }, danger: true },
          ].map(({ icon: Icon, label, action, danger }) => (
            <button key={label} onClick={action}
              style={{ width: "100%", background: "none", border: "none", display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 7, fontSize: 13, color: danger ? "#ff5e7d" : "var(--muted)", textAlign: "left" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--card)")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}>
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>
      )}

      {/* Click area for preview */}
      <div style={{ position: "absolute", inset: 0, cursor: "pointer", zIndex: -1 }} onClick={() => onPreview(file)} />
    </div>
  );
}
