import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export function getFileIcon(type: string): string {
  const icons: Record<string, string> = {
    js: "📜", jsx: "⚛️", ts: "📘", tsx: "⚛️", py: "🐍",
    css: "🎨", html: "🌐", json: "📋", sh: "⚙️", md: "📝",
    rb: "💎", go: "🐹", rs: "🦀", sql: "🗄️",
    png: "🖼️", jpg: "🖼️", jpeg: "🖼️", gif: "🎞️", svg: "✏️",
    pdf: "📕", doc: "📄", docx: "📄", xls: "📊", xlsx: "📊",
    zip: "📦", tar: "📦", gz: "📦", rar: "📦",
    mp4: "🎬", mov: "🎬", avi: "🎬",
    mp3: "🎵", wav: "🎵",
    default: "📁",
  };
  return icons[type?.toLowerCase()] || icons.default;
}

export function getFileTypeColor(type: string): string {
  const colors: Record<string, string> = {
    js: "#f0db4f", jsx: "#61dafb", ts: "#3178c6", tsx: "#61dafb",
    py: "#3572a5", css: "#563d7c", html: "#e34c26", json: "#f5a623",
    sh: "#4eaa25", md: "#083fa1", rs: "#ce422b", go: "#00add8",
    png: "#3ecf8e", jpg: "#3ecf8e", jpeg: "#3ecf8e",
    pdf: "#ff5e7d", zip: "#6c63ff", mp4: "#ff8c00",
  };
  return colors[type?.toLowerCase()] || "#6b6b8a";
}

export const CODE_EXTENSIONS = [
  "js","jsx","ts","tsx","py","css","scss","html","json",
  "sh","bash","md","rb","go","rs","sql","yaml","yml",
  "toml","env","dockerfile","gitignore","c","cpp","java","php",
];

export function isCodeFile(type: string) {
  return CODE_EXTENSIONS.includes(type?.toLowerCase());
}
