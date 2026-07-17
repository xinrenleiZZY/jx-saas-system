import WatermarkBanner from "@/components/WatermarkBanner";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <WatermarkBanner title="设置" />
      <div className="jx-card flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-6">⚙️</div>
        <h2 className="text-2xl font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
          系统设置
        </h2>
        <p className="text-base mb-2" style={{ color: "var(--text-secondary)" }}>
          该模块正在开发中，敬请期待。
        </p>
        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          系统配置、参数管理、邮箱设置等功能即将上线。
        </p>
        <div className="mt-8 flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "var(--endspace-accent)" }} />
          <span className="text-xs tracking-wider" style={{ color: "var(--endspace-accent)" }}>DEVELOPING</span>
        </div>
      </div>
    </div>
  );
}
