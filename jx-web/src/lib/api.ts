/**
 * JX管理系统 - API 客户端（精简版）
 * 在 Server Components 中直接 fetch 后端 API
 */

const API_BASE = process.env.API_BASE_URL || "http://localhost:8501";

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    next: { revalidate: 5 },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// ── 类型定义 ──

export interface AppInfo {
  name: string;
  version: string;
  developer: string;
  phone: string;
}

export interface Settings {
  theme?: string;
  [key: string]: unknown;
}

// ── API Methods ──

export function getAppInfo(): Promise<AppInfo> {
  return fetchAPI("/api/info");
}

export function getSettings(): Promise<Settings> {
  return fetchAPI("/api/settings");
}
