"use client";
import { useState } from "react";
import { X, Copy, Save, Code2 } from "lucide-react";
import toast from "react-hot-toast";

const LANGS = ["js","jsx","ts","tsx","py","css","scss","html","json","sh","md","rb","go","rs","sql","yaml","c","cpp","java","php","text"];

interface Props {
  onClose: () => void;
  onSaved: () => void;
}

export default function SnippetModal({ onClose, onSaved }: Props) {
  const [form, setForm] = useState({ title: "", language: "js", content: "" });
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!form.content.trim()) { toast.error("Content is required"); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/snippets", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success("Snippet saved!");
      onSaved();
      onClose();
    } catch {
      toast.error("Failed to save snippet");
    }
    setSaving(false);
  };

  const copy = async () => {
    if (!form.content) return;
    await navigator.clipboard.writeText(form.content);
    toast.success("Copied to clipboard!");
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(4px)" }}>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 18, width: "100%", maxWidth: 640, boxShadow: "0 32px 80px rgba(0,0,0,0.6)", display: "flex", flexDirection: "column", maxHeight: "90vh" }}>
        {/* Header */}
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, background: "var(--accent-glow)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Code2 size={17} color="#a78bfa" />
          </div>
          <h2 style={{ fontSize: 16, fontWeight: 600, flex: 1 }}>New Code Snippet</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", padding: 6, borderRadius: 7 }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 14, flex: 1, overflow: "auto" }}>
          <div style={{ display: "flex", gap: 12 }}>
            <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
              placeholder="Snippet title (optional)" style={{ flex: 1, padding: "10px 12px", fontSize: 14, borderRadius: 9 }} />
            <select value={form.language} onChange={e => setForm(p => ({ ...p, language: e.target.value }))}
              style={{ padding: "10px 14px", fontSize: 13, borderRadius: 9, fontFamily: "var(--font-mono)", cursor: "pointer" }}>
              {LANGS.map(l => <option key={l} value={l}>{l.toUpperCase()}</option>)}
            </select>
          </div>

          <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
            placeholder="Paste your code here..." rows={16}
            style={{ width: "100%", padding: "14px", fontSize: 13, fontFamily: "var(--font-mono)", lineHeight: 1.7, resize: "vertical", borderRadius: 10 }} />
        </div>

        <div style={{ padding: "14px 24px", borderTop: "1px solid var(--border)", display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={copy}
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--muted)", borderRadius: 9, padding: "9px 18px", fontSize: 13, fontFamily: "var(--font-sans)", display: "flex", alignItems: "center", gap: 7 }}>
            <Copy size={14} /> Copy
          </button>
          <button onClick={save} disabled={saving}
            style={{ background: "linear-gradient(135deg, #6c63ff, #7c74ff)", color: "#fff", border: "none", borderRadius: 9, padding: "9px 22px", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-sans)", display: "flex", alignItems: "center", gap: 7, opacity: saving ? 0.7 : 1 }}>
            <Save size={14} /> {saving ? "Saving..." : "Save Snippet"}
          </button>
        </div>
      </div>
    </div>
  );
}
