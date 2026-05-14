"use client";
import { useState } from "react";
import { X, Copy, Link2, Clock, Eye, Edit3 } from "lucide-react";
import toast from "react-hot-toast";

interface Props {
  file: any;
  onClose: () => void;
}

export default function ShareModal({ file, onClose }: Props) {
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [permission, setPermission] = useState("view");
  const [expiry, setExpiry] = useState("0");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/share", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileId: file.id, permission,
          expiresIn: expiry !== "0" ? parseInt(expiry) : null,
        }),
      });
      const data = await res.json();
      setShareUrl(data.shareUrl);
    } catch {
      toast.error("Failed to generate share link");
    }
    setLoading(false);
  };

  const copy = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied!");
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(4px)" }}>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 18, width: "100%", maxWidth: 480, boxShadow: "0 32px 80px rgba(0,0,0,0.5)" }}>
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, background: "rgba(62,207,142,0.15)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Link2 size={17} color="#3ecf8e" />
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600 }}>Share File</h2>
            <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{file.name}</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", padding: 6, borderRadius: 7 }}><X size={17} /></button>
        </div>

        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Permission */}
          <div>
            <label style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, display: "block", marginBottom: 8 }}>Permission</label>
            <div style={{ display: "flex", gap: 8 }}>
              {[{ val: "view", icon: Eye, label: "View only" }, { val: "edit", icon: Edit3, label: "Can edit" }].map(({ val, icon: Icon, label }) => (
                <button key={val} onClick={() => setPermission(val)}
                  style={{ flex: 1, background: permission === val ? "var(--accent-glow)" : "var(--surface)", border: `1px solid ${permission === val ? "#6c63ff" : "var(--border)"}`, borderRadius: 9, padding: "10px", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontSize: 13, color: permission === val ? "#a78bfa" : "var(--muted)" }}>
                  <Icon size={14} />{label}
                </button>
              ))}
            </div>
          </div>

          {/* Expiry */}
          <div>
            <label style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, display: "block", marginBottom: 8 }}>
              <Clock size={12} style={{ display: "inline", marginRight: 5 }} />Link Expiry
            </label>
            <select value={expiry} onChange={e => setExpiry(e.target.value)}
              style={{ width: "100%", padding: "10px 12px", fontSize: 13, borderRadius: 9, cursor: "pointer" }}>
              <option value="0">Never expires</option>
              <option value="3600">1 hour</option>
              <option value="86400">24 hours</option>
              <option value="604800">7 days</option>
              <option value="2592000">30 days</option>
            </select>
          </div>

          {/* Share URL */}
          {shareUrl ? (
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ flex: 1, fontSize: 12, fontFamily: "var(--font-mono)", color: "#a78bfa", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{shareUrl}</span>
              <button onClick={copy} style={{ background: "var(--accent-glow)", border: "1px solid rgba(108,99,255,0.3)", borderRadius: 7, padding: "6px 12px", color: "#a78bfa", fontSize: 12, display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
                <Copy size={12} /> Copy
              </button>
            </div>
          ) : (
            <button onClick={generate} disabled={loading}
              style={{ background: "linear-gradient(135deg, #6c63ff, #7c74ff)", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontWeight: 600, fontSize: 14, opacity: loading ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Link2 size={15} />{loading ? "Generating..." : "Generate Share Link"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
