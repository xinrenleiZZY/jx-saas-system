# JX管理系统（框架版）

基于 JX 管理系统架构的多部门协作管理平台，保留完整的 UI/UX 框架层，各部门模块待开发接入。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Next.js 15 + React 19 + TypeScript + TailwindCSS 4 |
| 后端 | Python 3.12 + FastAPI |
| 数据库 | PostgreSQL 16 |
| 部署 | Docker Compose |

## 项目结构

```
├── docker-compose.yml          # 容器编排
├── jx-web/                    # 前端（Next.js 15）
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── app/
│       │   ├── layout.tsx      # 根布局（主题、动画、特效）
│       │   ├── globals.css     # 科技感主题（亮/暗模式）
│       │   ├── dashboard/      # 仪表盘
│       │   ├── procurement/    # 采购部（待开发）
│       │   ├── product/        # 产品部（待开发）
│       │   ├── operations/     # 运营部（待开发）
│       │   ├── hr/             # 人事部（待开发）
│       │   ├── logs/           # 系统日志（待开发）
│       │   └── settings/       # 系统设置（待开发）
│       ├── components/         # 公共组件
│       └── lib/                # 工具函数
├── jx-api/                    # 后端（FastAPI）
│   ├── Dockerfile
│   ├── main.py                 # API 入口
│   └── email_sender.py         # 邮件发送
└── jx-monitor/                # 监控服务（待开发）
    ├── Dockerfile
    └── main.py
```

## 端口规划

| 服务 | 端口 |
|------|------|
| Web 前端 | `8500` |
| API 后端 | `8501` |
| PostgreSQL | `8502` |

访问地址：`http://localhost:8500`

## 快速开始

### 开发模式（仅前端）

```bash
cd jx-web
npm install
npm run dev
```

### Docker 部署

```bash
# 启动所有服务
docker-compose up -d

# 停止
docker-compose down

# 重建
docker-compose up -d --build
```

## API 接口

| 路径 | 说明 |
|------|------|
| `GET /api/health` | 健康检查 |
| `GET /api/info` | 应用信息 |
| `GET /api/settings` | 获取设置 |
| `PUT /api/settings` | 更新设置 |
| `POST /api/email/send` | 发送邮件 |

## 界面特性

- 启动加载动画（JX Logo + 进度条 + 扫屏）
- 视频背景（日间/夜间自适应）
- HUD 四角标记 + 扫描线
- 自定义光标
- 科技网格背景
- 亮/暗双模式切换
- 响应式侧边导航（部门可折叠）
- 水印滚动横幅
- 卡片悬浮动效

## 开发指南

各部门页面位于 `jx-web/src/app/<部门名>/page.tsx`，当前为占位页面。修改对应文件即可接入功能：

1. 编辑部门 `page.tsx` 替换占位内容
2. 如需 API，在 `jx-api/main.py` 中添加路由
3. 前端 API 调用封装在 `jx-web/src/lib/api.ts`
