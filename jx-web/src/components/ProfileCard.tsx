import { getAppInfo, getSettings } from "@/lib/api";
import { ThemeToggle } from "./ThemeToggle";

export default async function ProfileCard() {
  const [info, settings] = await Promise.all([
    getAppInfo().catch(() => null),
    getSettings().catch(() => null),
  ]);

  if (!info) return null;

  return (
    <div className="jx-card">
      {/* Avatar */}
      <div className="flex flex-col items-center sm:items-start">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-3"
          style={{ backgroundColor: "var(--accent-green)", color: "#fff" }}
        >
          H
        </div>

        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          {info.name}
        </h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          V{info.version}
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
          @{info.developer}
        </p>
      </div>

      <div className="mt-4 space-y-2 text-xs" style={{ color: "var(--text-secondary)" }}>
        <div className="flex items-center gap-2">
          <span>📞</span>
          <span>{info.phone}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4" style={{ borderTop: "1px solid var(--border-color)" }} />

      {/* Theme Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
          🎨 主题切换
        </span>
        <ThemeToggle />
      </div>
    </div>
  );
}
