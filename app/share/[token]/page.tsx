"use client";
import { useState, useEffect } from "react";
import { Download, Clock, Shield, AlertCircle, Cloud } from "lucide-react";
import { formatBytes, getFileIcon, getFileTypeColor } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

export default function SharedFilePage({ params }: { params: { token: string } }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/share/${params.token}`)
      .then(r => r.json())
      .then(d => { if (d.error) setError(d.error); else setData(d); })
      .catch(() => setError("Failed to load file"))
      .finally(() => setLoading(false));
  }, [params.token]);

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 32, height: 32, border: "3px solid #6c63ff", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
    </div>
  );

  if (error) return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ textAlign: "center" }}>
        <AlertCircle size={48} color="#ff5e7d" style={{ marginBottom: 16 }} />
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: "#ff5e7d" }}>{error === "Link expired" ? "Link Expired" : "File Not Found"}</h1>
        <p style={{ color: "var(--muted)", fontSize: 14 }}>{error === "Link expired" ? "This share link has expired." : "This file may have been removed or the link is invalid."}</p>
      </div>
    </div>
  );

  const { share, downloadUrl } = data;
  const { file, sharedBy } = share;
  const color = getFileTypeColor(file.type);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 480 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, #6c63ff, #a78bfa)", borderRadius: 13, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
            <Cloud size={24} color="#fff" />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.4px" }}>CloudVault</h1>
          <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>Shared file</p>
        </div>

        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 18, overflow: "hidden", boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
          {/* File info */}
          <div style={{ padding: "28px 28px 20px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <div style={{ width: 56, height: 56, background: `${color}18`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>
                {getFileIcon(file.type)}
              </div>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ fontSize: 16, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginBottom: 4 }}>{file.name}</h2>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color, fontFamily: "var(--font-mono)", fontWeight: 700, background: `${color}15`, padding: "2px 8px", borderRadius: 5 }}>{file.type.toUpperCase()}</span>
                  <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{formatBytes(file.size)}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { icon: Shield, label: "Permission", value: share.permission === "view" ? "View only" : "Can edit" },
                { icon: Clock, label: "Shared", value: formatDistanceToNow(new Date(share.createdAt), { addSuffix: true }) },
                { icon: Cloud, label: "Shared by", value: sharedBy.name || sharedBy.email },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                  <Icon size={14} color="var(--muted)" />
                  <span style={{ color: "var(--muted)" }}>{label}:</span>
                  <span style={{ color: "var(--text)", fontWeight: 500 }}>{value}</span>
                </div>
              ))}
              {share.expiresAt && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                  <Clock size={14} color="#f5a623" />
                  <span style={{ color: "var(--muted)" }}>Expires:</span>
                  <span style={{ color: "#f5a623", fontWeight: 500 }}>{formatDistanceToNow(new Date(share.expiresAt), { addSuffix: true })}</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div style={{ padding: "20px 28px" }}>
            <a href={downloadUrl} download={file.name}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: "linear-gradient(135deg, #6c63ff, #7c74ff)", color: "#fff", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, textDecoration: "none", transition: "opacity 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.9")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
              <Download size={18} /> Download File
            </a>
            <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: 12 }}>
              This file is shared via CloudVault · <a href="/" style={{ color: "#6c63ff", textDecoration: "none" }}>Sign up for free</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
