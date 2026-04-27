# 项目背景
这是一个面向个人用户的 AI 工作区 Web 应用，产品形态是聊天优先的 `ChatGPT + Projects`。  
当前目标是完成 MVP：用户登录后，可以进入 Workspace，按 Project 组织多个 Conversation，保存 Notes，管理多模型 Provider / Credential，并把文件上传到项目上下文里。

# 当前进度
- 已完成：
  - 基础前端脚手架已搭好：Next.js 15 + React 19 + TypeScript + Tailwind + Vitest + Playwright。
  - Supabase 方向已确定并接入：
    - `Supabase Auth` 已接好 Magic Link 登录页与 callback。
    - `Supabase Postgres` 运行时连接已验证可用，应用通过 `DATABASE_URL` 能执行真实查询。
    - `Supabase Storage` 已验证可用，`project-files` bucket 可真实上传/删除探针文件。
  - Prisma schema 已建立，MVP 所需表结构已整理；另提供 `supabase/bootstrap.sql` 供在 SQL Editor 中建表。
  - Workspace / Project 基础页面已完成，并支持真实数据读取的兜底逻辑。
  - 真实 API 方向已接上：
    - Project 创建
    - Conversation 创建
    - Provider 创建
    - Credential 创建
    - Note draft 创建与确认
    - File 上传
  - 前端交互已接到真实 API：
    - `CreateProjectCard`
    - `ProjectChatWorkbench`
    - `ModelCenterClient`
    - `ContextPanel` 文件上传
  - 当前测试状态良好：
    - 组件/服务层 Vitest 已通过
    - 之前的 `chat-to-note` Playwright 用例已跑通过
- 进行中：
  - 把 Workspace / Project 页面从“能读真实数据”推进到“真实联调顺畅可用”。
  - 真实登录后的端到端联调还没完整手工走完。
  - Prisma `DIRECT_URL` 直连库在当前网络下仍不可达，数据库工具链仍依赖替代方案。
- 未开始：
  - 真实聊天模型调用（OpenAI / Anthropic / Google / OpenRouter）还未接成生产可用链路。
  - 项目级记忆增强、向量检索、跨会话召回未开始。
  - 更完整的文件解析、多模态处理、正式知识库能力未开始。

# 当前任务
优先完成真实 Supabase 联调闭环：登录后真实创建 Project、进入 Project、创建 Provider/Credential、上传 File、生成并确认 Note draft，并修正联调中暴露的问题。

# 下一步计划
1. 真实手工联调 `Workspace -> Project -> Provider/Credential -> File Upload -> Note Draft` 全流程。
2. 根据联调结果补缺失的数据库字段、错误提示与页面刷新逻辑。
3. 开始把聊天发送与真实模型调用链路接到后端，不再停留在 stub。
4. 评估并处理 `DIRECT_URL` 直连不可达问题，决定是换网络环境还是继续依赖 SQL Editor / pooler 方案。

# 关键约束 / 技术栈
- 使用：Next.js 15、React 19、TypeScript、Tailwind CSS、Prisma、Supabase Auth、Supabase Postgres、Supabase Storage、Vitest、Playwright。
- 使用：`DATABASE_URL` 走 Supabase pooler，应用运行时可正常访问数据库。
- 使用：`supabase/bootstrap.sql` 作为当前网络环境下的建表兜底方案。
- 不使用：Clerk、Docker 本地 Postgres、S3/MinIO 方案。
- 当前约束：`DIRECT_URL` 指向的 Supabase 直连库在当前网络下不可达，因此 `prisma db pull / migrate` 这类动作不稳定。

# 重要代码位置
- `src/app/auth/login/page.tsx`
- `src/app/auth/login/actions.ts`
- `src/app/auth/callback/route.ts`
- `src/middleware.ts`
- `src/app/(workspace)/workspace/page.tsx`
- `src/app/(workspace)/projects/[projectId]/page.tsx`
- `src/app/(workspace)/settings/models/page.tsx`
- `src/components/workspace/create-project-card.tsx`
- `src/components/projects/project-chat-workbench.tsx`
- `src/components/projects/context-panel.tsx`
- `src/components/settings/model-center-client.tsx`
- `src/app/api/projects/route.ts`
- `src/app/api/projects/[projectId]/conversations/route.ts`
- `src/app/api/providers/route.ts`
- `src/app/api/providers/[providerId]/credentials/route.ts`
- `src/app/api/notes/route.ts`
- `src/app/api/notes/[noteId]/confirm/route.ts`
- `src/app/api/files/route.ts`
- `src/lib/db.ts`
- `src/lib/env.ts`
- `src/lib/auth.ts`
- `src/lib/supabase/server.ts`
- `src/lib/supabase/admin.ts`
- `prisma/schema.prisma`
- `supabase/bootstrap.sql`
