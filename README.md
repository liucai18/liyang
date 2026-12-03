# 暖爪领养 · 前后端一体全栈应用 (React + Express + Supabase)

温暖治愈风与清新自然风双主题宠物领养平台，前后端一体化架构，使用 **Supabase (PostgreSQL)** 作为持久化数据库。

## 技术栈

- **前端**：React 19 + Vite + Tailwind CSS v4 + TypeScript
- **后端**：Express (`server/index.ts`)，开发环境自动挂载 Vite 中间件，生产环境直接托管 `dist/` 静态资源（单端口前后端一体）
- **数据库**：Supabase PostgreSQL (`@supabase/supabase-js`)

## 快速开始

### 1. 创建并初始化 Supabase 数据库

1. 在 [Supabase](https://supabase.com) 创建一个新项目。
2. 打开项目控制台 **SQL Editor**，依次执行以下 SQL 文件：
   - [supabase/schema.sql](./supabase/schema.sql) — 创建 9 张业务表、索引与 RLS 策略
   - [supabase/seed.sql](./supabase/seed.sql) — 写入初始演示数据（也可跳过此步，后端首次启动检测到空表时会自动初始化）

### 2. 配置环境变量

复制 `.env.example` 为 `.env.local`（或 `.env`），填入你的 Supabase 项目配置：

```bash
cp .env.example .env.local
```

```env
PORT=3000
SUPABASE_URL="https://your-project-ref.supabase.co"
SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
```

### 3. 安装依赖并启动

```bash
npm install --legacy-peer-deps

# 可选：手动触发一次种子数据写入
npm run db:seed

# 启动前后端一体开发服务 (默认 http://localhost:3000)
npm run dev
```

### 4. 生产构建与运行

```bash
npm run build
npm start
```

## 后端 API 接口概览

| 方法与路径 | 说明 |
| --- | --- |
| `GET /api/health` | 检查 Supabase 连接与建表状态 |
| `GET /api/bootstrap` | 获取当前用户、救助站、宠物、收藏、申请、预约与会话数据 |
| `POST /api/auth/login` | 手机号一键登录 / 自动注册并初始化会话 |
| `PATCH /api/user/profile` | 更新昵称、签名、区域、主题风格与消息提醒设置 |
| `GET /api/pets` | 查询待领养宠物列表（支持 `species`、`q` 筛选） |
| `POST /api/favorites/toggle` | 收藏 / 取消收藏宠物 |
| `POST /api/applications` | 提交领养申请，自动创建线下见面预约并推送系统通知 |
| `PATCH /api/appointments/:id/confirm` | 确认线下见面预约 |
| `POST /api/conversations/:id/read` | 标记会话已读 |
| `POST /api/conversations/contact` | 发起或打开与救助站/救助人的对话 |
| `POST /api/conversations/:id/messages` | 发送消息并保存救助站回复 |
| `POST /api/shelter-requests` | 提交救助站入驻申请 |
