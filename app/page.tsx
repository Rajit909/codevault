import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Cloud, Upload, Share2, Code2, Shield, Zap, ArrowRight } from "lucide-react";

export default async function LandingPage() {
  const session = await auth();
  if (session) redirect("/dashboard");

  const features = [
    { icon: Upload, title: "Drag & Drop Upload", desc: "Upload files instantly with our intuitive drag-and-drop interface. Supports up to 100MB per file.", color: "#6c63ff" },
    { icon: Share2, title: "Secure Sharing", desc: "Generate shareable links with custom permissions and expiry times. Control who sees your files.", color: "#3ecf8e" },
    { icon: Code2, title: "Code Snippets", desc: "Store and share code snippets with syntax highlighting. Copy to clipboard in one click.", color: "#f5a623" },
    { icon: Shield, title: "End-to-End Secure", desc: "Your files are stored securely on AWS S3 with presigned URLs and auth protection.", color: "#ff5e7d" },
    { icon: Zap, title: "Lightning Fast", desc: "Built on Next.js 15 with server components, edge routes, and optimized queries.", color: "#61dafb" },
    { icon: Cloud, title: "10GB Free Storage", desc: "Get started with 10GB of free storage. Organized by folders, tags, and file types.", color: "#a78bfa" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>
      {/* Nav */}
      <nav style={{ padding: "18px 60px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, background: "rgba(10,10,15,0.85)", backdropFilter: "blur(12px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: "linear-gradient(135deg, #6c63ff, #a78bfa)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Cloud size={18} color="#fff" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.3px" }}>CloudVault</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/login" style={{ textDecoration: "none", color: "var(--muted)", fontSize: 14, padding: "8px 18px", borderRadius: 9, border: "1px solid var(--border)" }}>Sign In</Link>
          <Link href="/login" style={{ textDecoration: "none", color: "#fff", fontSize: 14, padding: "8px 20px", borderRadius: 9, background: "linear-gradient(135deg, #6c63ff, #7c74ff)", fontWeight: 600 }}>Get Started Free</Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "100px 20px 80px" }}>
        <div style={{ display: "inline-block", background: "var(--accent-glow)", border: "1px solid rgba(108,99,255,0.4)", borderRadius: 100, padding: "6px 16px", fontSize: 12, color: "#a78bfa", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 28 }}>
          ✦ PRODUCTION-READY FILE STORAGE
        </div>
        <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 24, maxWidth: 900, margin: "0 auto 24px" }}>
          Store, Share & Manage<br />
          <span style={{ background: "linear-gradient(135deg, #6c63ff, #a78bfa, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Files at Scale</span>
        </h1>
        <p style={{ fontSize: 18, color: "var(--muted)", maxWidth: 580, margin: "0 auto 40px", lineHeight: 1.7 }}>
          A full-stack Google Drive alternative built with Next.js 15, PostgreSQL, Prisma, and AWS S3. Production-ready from day one.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/login" style={{ textDecoration: "none", color: "#fff", fontSize: 15, padding: "14px 32px", borderRadius: 12, background: "linear-gradient(135deg, #6c63ff, #7c74ff)", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
            Start for Free <ArrowRight size={16} />
          </Link>
          <a href="https://github.com" target="_blank" style={{ textDecoration: "none", color: "var(--text)", fontSize: 15, padding: "14px 32px", borderRadius: 12, border: "1px solid var(--border)", fontWeight: 600, background: "var(--card)" }}>
            View on GitHub
          </a>
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 18 }}>
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 40px ${color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: 44, height: 44, background: `${color}18`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon size={20} color={color} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{title}</h3>
              <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div style={{ borderTop: "1px solid var(--border)", padding: "48px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 24 }}>Built with</p>
        <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
          {["Next.js 15", "PostgreSQL", "Prisma ORM", "NextAuth v5", "AWS S3", "TypeScript", "Tailwind CSS"].map(t => (
            <span key={t} style={{ fontSize: 13, color: "var(--muted)", fontFamily: "var(--font-mono)", background: "var(--card)", border: "1px solid var(--border)", padding: "6px 14px", borderRadius: 7 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "24px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>
        © 2026 CloudVault · Built with ❤️ using Next.js and TypeScript
      </footer>
    </div>
  );
}
