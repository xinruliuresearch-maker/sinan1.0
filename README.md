# 食以司南 / Food Compass

食以司南是一个面向胃肠健康、控糖与慢病饮食管理场景的 AI 闭环饮食决策平台 MVP。系统把用户画像、健康指标、饮食记录、症状反馈和可解释分析串成一条工作流，用规则引擎先识别风险，再由 AI 生成更自然、可追问的解释与建议。

Food Compass is an AI-assisted closed-loop diet decision MVP for gastrointestinal health, glucose control, and chronic-condition nutrition workflows. It combines user profiles, health metrics, meal logs, symptom feedback, explainable rule analysis, and AI follow-up Q&A into one demonstrable product flow.

```text
用户画像 + 健康数据 + 饮食记录 + 症状反馈
-> 规则分析 + AI 解释
-> 下一餐建议
-> 反馈回流与持续调整

Profile + health data + meal logs + symptom feedback
-> rule analysis + AI explanation
-> next-meal recommendation
-> feedback loop and continuous adjustment
```

## 截图 / Screenshots

### 平台首页 / Landing Page

![Landing Page](screenshots/a1503f9202708b827f0780900051820f.png)

### 能力、流程与演示入口 / Capabilities, Workflow, and Demo Entrances

![Capabilities and Workflow](screenshots/4755ee16e3eb94019b7820cda4fac329.png)

### 登录与演示账户 / Login and Demo Account

![Login](screenshots/221bbbb2f810c81c6b3c10e6e30c6f25.png)

### 系统总览 / System Overview

![Overview](screenshots/9cea6411592721c6e0b2c3ddcf729eaa.png)

### 用户画像 / User Profile

![User Profile](screenshots/ef415bd44307e6ebe7668f7dbd859e81.png)

### 健康数据 / Health Data

![Health Data](screenshots/5c7abf23cfbeda3db4640ee5024a7dce.png)

### 饮食记录 / Meal Log

![Meal Log](screenshots/de3ad0a8c4085c53671ed652de367a1a.png)

### 分析报告 / Analysis Reports

![Analysis Reports](screenshots/7dacdcf9d96b94e6703c4637d56ab885.png)

### 趋势看板 / Trend Dashboard

![Trend Dashboard](screenshots/8d2b03e71fabafd66c9457be5f910b5f.png)

### 智能饮食问答 / AI Nutrition Copilot

![AI Nutrition Copilot](screenshots/0998faf1352bfce186ae618cf601e8bf.png)

## 项目思路 / Product Thinking

### 中文

项目核心不是做一个单纯的饮食记录工具，而是围绕“为什么这顿饭适合或不适合我”建立可解释的决策链路。

- **输入层**：收集年龄、疾病背景、饮食偏好、忌口、健康目标、体检报告、健康指标、餐次结构和餐后症状。
- **决策层**：先用本地规则命中高风险模式，例如辛辣刺激、乳糖风险、冷饮刺激、高糖负荷或餐次结构失衡。
- **解释层**：把规则结果、用户画像和近期记录交给 AI 或 mock fallback，生成更自然的原因解释、替代建议和下一餐方向。
- **反馈层**：餐后症状和健康指标会回到系统中，帮助后续分析更贴近真实耐受情况。
- **演示优先**：默认使用内置 mock 数据，无需数据库和模型也能完整演示；接入本地 LLM 或 Prisma 后可扩展为更真实的产品原型。

### English

The project is not just a meal tracker. It is built around an explainable decision chain that answers “why this meal may or may not fit this person.”

- **Input layer**: captures profile, conditions, preferences, avoid-food rules, goals, reports, health metrics, meals, and post-meal symptoms.
- **Decision layer**: applies local rules to detect risk patterns such as spicy irritation, lactose risk, cold-trigger risk, high glycemic load, and meal imbalance.
- **Explanation layer**: passes rule results and recent context to an AI provider or mock fallback to generate readable explanations, alternatives, and next-meal suggestions.
- **Feedback layer**: symptoms and metrics flow back into the system so future recommendations can reflect actual tolerance.
- **Demo-first design**: built-in mock data keeps the MVP fully usable without a database or model; Prisma and local LLM providers can be enabled for more realistic deployments.

## 文件架构 / File Structure

```text
.
├── ai/                         # AI 相关提示词与规划材料 / AI prompts and planning assets
├── app/                        # Next.js App Router 页面与 API / pages and API routes
│   ├── (app)/                  # 工作台页面组 / workspace pages
│   │   ├── analysis/           # 分析报告列表与详情 / analysis list and detail
│   │   ├── copilot/            # 智能饮食问答 / AI Nutrition Copilot
│   │   ├── dashboard/          # 趋势看板 / trend dashboard
│   │   ├── health-data/        # 健康指标与报告上传 / health metrics and reports
│   │   ├── meal-log/           # 餐次记录与详情 / meal logging and detail
│   │   ├── overview/           # 系统总览 / system overview
│   │   ├── profile/            # 用户画像 / user profile
│   │   ├── settings/           # 系统设置 / settings
│   │   └── symptom-feedback/   # 餐后症状反馈 / symptom feedback
│   ├── api/                    # 后端接口 / backend endpoints
│   ├── auth/                   # 登录与注册页 / auth page
│   ├── globals.css             # 全局样式 / global styles
│   ├── layout.tsx              # 根布局 / root layout
│   └── page.tsx                # 落地页 / landing page
├── components/                 # UI 与业务组件 / UI and feature components
├── lib/                        # 常量、类型、mock store、工具函数 / constants, types, mock store, utilities
├── prisma/                     # Prisma schema 与种子数据 / Prisma schema and seed
├── public/                     # 静态资源 / static assets
├── rules/                      # 饮食风险规则 / nutrition risk rules
├── screenshots/                # README 展示截图 / README screenshots
├── services/                   # 业务服务、规则分析、LLM 与聊天上下文 / domain services, rule analysis, LLM, chat context
├── middleware.ts               # 路径上下文中间件 / route context middleware
├── next.config.mjs             # Next.js 配置 / Next.js config
├── tailwind.config.ts          # Tailwind 配置 / Tailwind config
└── package.json                # 脚本与依赖 / scripts and dependencies
```

## 核心页面 / Core Pages

- `/`：产品首页 / landing page
- `/auth`：登录与注册 / login and registration
- `/overview`：系统总览 / workspace overview
- `/profile`：用户画像 / user profile
- `/health-data`：健康指标与报告 / health metrics and reports
- `/meal-log`：饮食记录 / meal log
- `/meal-log/[id]`：餐次详情 / meal detail
- `/symptom-feedback`：症状反馈 / symptom feedback
- `/analysis`：分析报告 / explainable analysis reports
- `/analysis/[id]`：报告详情 / report detail
- `/dashboard`：趋势看板 / trend dashboard
- `/copilot`：智能饮食问答 / AI Nutrition Copilot

## 部署方法 / Deployment

### 1. 环境要求 / Requirements

- Node.js LTS，推荐 Node 20 或 Node 22
- npm
- 可选：SQLite/PostgreSQL + Prisma
- 可选：Ollama、LM Studio、vLLM 或 OpenAI-compatible local model server

> Windows 注意：Next.js 需要写入 `.next` 缓存。如果项目目录是只读的，请复制到可写目录，或给当前用户授予目录修改权限。
>
> Windows note: Next.js must write to the `.next` cache. If the project folder is read-only, copy it to a writable folder or grant modify permission to the current user.

### 2. 安装依赖 / Install Dependencies

```bash
npm install
```

### 3. 配置环境变量 / Configure Environment Variables

复制 `.env.example` 为 `.env.local`，或直接使用仓库中已有的 `.env.local`。

Copy `.env.example` to `.env.local`, or use the included `.env.local`.

演示模式推荐配置 / Recommended demo mode:

```env
DATABASE_URL="file:./dev.db"
ENABLE_PRISMA="false"
NEXTAUTH_SECRET="replace-with-a-long-random-secret"

LOCAL_LLM_PROVIDER="mock"
LOCAL_LLM_BASE_URL="http://127.0.0.1:11434"
LOCAL_LLM_MODEL="deepseek-r1:8b"
LOCAL_LLM_API_KEY=""

OPENAI_API_KEY=""
OPENAI_BASE_URL="https://api.openai.com/v1"
```

### 4. 本地启动 / Run Locally

```bash
npm run dev
```

打开 / Open:

```text
http://localhost:3000
```

如果 3000 端口被占用 / If port 3000 is occupied:

```bash
npm run dev -- -p 3001
```

打开 / Open:

```text
http://localhost:3001
```

### 5. 生产构建 / Production Build

```bash
npm run build
npm run start
```

## 启用数据库 / Enable Database

默认 MVP 使用内存 mock store，方便演示。如果需要使用 Prisma + SQLite：

The default MVP uses an in-memory mock store for demos. To enable Prisma + SQLite:

```env
DATABASE_URL="file:./dev.db"
ENABLE_PRISMA="true"
NEXTAUTH_SECRET="replace-with-a-long-random-secret"
LOCAL_LLM_PROVIDER="mock"
```

初始化 / Initialize:

```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
```

如需切换 PostgreSQL，将 `prisma/schema.prisma` 中的 provider 改为 `postgresql`，并把 `DATABASE_URL` 改成 PostgreSQL 连接串。

To switch to PostgreSQL, change the provider in `prisma/schema.prisma` to `postgresql` and update `DATABASE_URL` to a PostgreSQL connection string.

## 本地模型接入 / Local LLM Integration

系统通过 `services/llm/` 做模型供应商抽象，支持 mock、Ollama 和 OpenAI-compatible 接口。

The system uses `services/llm/` as a provider abstraction and supports mock, Ollama, and OpenAI-compatible APIs.

相关文件 / Related files:

- `services/llm/index.ts`
- `services/llm/providers/deepseek-local.ts`
- `services/llm/providers/mock.ts`
- `services/chat/context-builder.ts`
- `services/chat/chat-service.ts`

Ollama 示例 / Ollama example:

```env
LOCAL_LLM_PROVIDER="ollama"
LOCAL_LLM_BASE_URL="http://127.0.0.1:11434"
LOCAL_LLM_MODEL="deepseek-r1:8b"
```

OpenAI-compatible 示例 / OpenAI-compatible example:

```env
LOCAL_LLM_PROVIDER="openai-compatible"
LOCAL_LLM_BASE_URL="http://127.0.0.1:8000/v1"
LOCAL_LLM_MODEL="deepseek-r1"
LOCAL_LLM_API_KEY=""
```

如果模型不可用，`/api/chat` 会自动回退到 mock provider，保证演示不中断。

If the model is unavailable, `/api/chat` falls back to the mock provider so the demo remains usable.

## 使用方法 / Usage

### 中文

1. 打开首页 `/`，了解平台定位和闭环机制。
2. 进入 `/auth`，使用演示账户登录，或点击直接进入工作台。
3. 在 `/profile` 维护用户画像，包括疾病背景、饮食偏好、过敏原、忌口和目标。
4. 在 `/health-data` 录入血糖、睡眠、压力、排便、炎症指标等健康数据，也可以上传体检报告占位文件。
5. 在 `/meal-log` 记录餐次、食物、份量、烹饪方式和备注。
6. 在 `/symptom-feedback` 填写餐后腹胀、腹痛、恶心、腹泻、饱腹感、精力状态等反馈。
7. 在 `/analysis` 生成或查看可解释饮食分析报告，关注评分、风险标签、命中规则、原因解释、替代建议和下一餐建议。
8. 在 `/dashboard` 查看近 7 天适配评分、症状波动、食物类别和风险标签分布。
9. 在 `/copilot` 围绕近期记录继续追问，例如“为什么最近午餐容易腹胀？”或“下一餐怎么调整？”。

### English

1. Open `/` to understand the product concept and closed-loop mechanism.
2. Go to `/auth`, sign in with the demo account, or enter the workspace directly.
3. Maintain the user profile in `/profile`, including conditions, preferences, allergies, avoid-food rules, and goals.
4. Add health metrics in `/health-data`, such as glucose, sleep, stress, bowel movement, and inflammation markers. Report upload is available as a demo placeholder.
5. Log meals in `/meal-log`, including meal type, foods, amount, cooking method, and notes.
6. Submit post-meal tolerance feedback in `/symptom-feedback`.
7. Generate or review explainable reports in `/analysis`, including score, risk tags, matched rules, explanations, alternatives, and next-meal suggestions.
8. Use `/dashboard` to review 7-day score trends, symptom changes, category frequency, and risk distribution.
9. Ask follow-up questions in `/copilot`, such as “Why did my recent lunch cause bloating?” or “How should I adjust the next meal?”

## 演示账号 / Demo Credentials

```text
crohn@example.com / demo1234
glucose@example.com / demo1234
```

未登录时，系统也会默认使用 Crohn's disease 演示用户，方便快速展示完整流程。

When no user is signed in, the app uses the default Crohn's disease demo user so the full workflow remains immediately demonstrable.

## 主要脚本 / Scripts

```bash
npm run dev              # 启动开发服务 / start dev server
npm run build            # 生产构建 / production build
npm run start            # 启动生产服务 / start production server
npm run lint             # 代码检查 / lint
npm run prisma:generate  # 生成 Prisma Client / generate Prisma Client
npm run prisma:migrate   # 开发迁移 / development migration
npm run prisma:seed      # 写入演示数据 / seed demo data
```
