import { Suspense } from "react";
import ProfileCard from "@/components/ProfileCard";
import WatermarkBanner from "@/components/WatermarkBanner";

function CardFallback() {
  return (
    <div className="jx-card animate-pulse">
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3 mb-4" />
      <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <WatermarkBanner title="仪表盘" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Profile */}
        <div className="space-y-6">
          <Suspense fallback={<CardFallback />}>
            <ProfileCard />
          </Suspense>

          {/* Quick links card */}
          <div className="jx-card">
            <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
              📎 快捷入口
            </h3>
            <div className="space-y-2">
              {[
                { href: "/procurement", label: "采购部", icon: "🏭", desc: "采购任务与监控管理" },
                { href: "/product", label: "产品部", icon: "📦", desc: "产品提醒与数据管理" },
                { href: "/operations", label: "运营部", icon: "⚙️", desc: "运营任务与日志管理" },
                { href: "/hr", label: "人事部", icon: "👥", desc: "人事信息管理" },
                { href: "/logs", label: "系统日志", icon: "📜", desc: "查看系统运行日志" },
                { href: "/settings", label: "系统设置", icon: "⚙️", desc: "系统配置与参数管理" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-3 rounded-md text-sm transition-all duration-200 hover:bg-[var(--hover-bg)] border border-transparent hover:border-[var(--border-color)]"
                  style={{ color: "var(--text-primary)" }}
                >
                  <span className="text-xl">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{item.label}</p>
                    <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{item.desc}</p>
                  </div>
                  <span style={{ color: "var(--text-tertiary)" }}>→</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right column - Welcome & Status */}
        <div className="lg:col-span-2 space-y-6">
          {/* 系统概览卡片 */}
          <div className="jx-card">
            <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              📊 系统概览
            </h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              当前共有 <strong style={{ color: "var(--text-primary)" }}>4</strong> 个部门模块就绪，更多功能模块正在开发中。
            </p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "采购部", icon: "🏭", status: "准备中" },
                { label: "产品部", icon: "📦", status: "准备中" },
                { label: "运营部", icon: "⚙️", status: "准备中" },
                { label: "人事部", icon: "👥", status: "准备中" },
              ].map((dept) => (
                <div
                  key={dept.label}
                  className="rounded-lg p-3 text-center"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                >
                  <span className="text-2xl">{dept.icon}</span>
                  <p className="text-xs mt-1 font-medium" style={{ color: "var(--text-primary)" }}>{dept.label}</p>
                  <p className="text-xs" style={{ color: "var(--accent-orange)" }}>{dept.status}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 近期动态 */}
          <div className="jx-card">
            <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              📝 近期动态
            </h3>
            <div className="space-y-3">
              {[
                { time: "2026-07-16", content: "系统框架搭建完成，各部门模块待开发", type: "info" },
                { time: "2026-07-16", content: "基础设施：前端框架、API服务、数据库已就绪", type: "success" },
                { time: "2026-07-16", content: "界面主题、动画特效、夜间模式已完整保留", type: "success" },
                { time: "2026-07-16", content: "各部门功能模块等待接入开发", type: "warning" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor:
                          item.type === "success" ? "var(--accent-green)" :
                          item.type === "warning" ? "var(--accent-orange)" :
                          "var(--accent-blue)"
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm" style={{ color: "var(--text-primary)" }}>{item.content}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
