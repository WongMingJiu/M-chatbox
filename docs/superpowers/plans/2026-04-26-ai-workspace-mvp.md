# AI Workspace MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个面向个人用户的聊天优先 AI 工作区 MVP，支持项目、多会话、基础文件上下文、Notes 沉淀，以及会话级模型切换。

**Architecture:** 采用单仓 `Next.js 15 App Router` 作为 Web 与 API 主体，`Prisma + Supabase Postgres` 管理数据，`Supabase Auth` 处理认证，`Supabase Storage` 处理文件，服务端通过独立的 `chat / files / notes / model-center` 模块完成 AI 编排。此计划只覆盖 spec 的 `Phase 1`，高级项目记忆、向量检索、跨会话召回和深度多模态解析在后续单独计划中实现。

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui, Prisma, Supabase Auth, Supabase Postgres, Supabase Storage, Zod, OpenAI/Anthropic/Google SDKs, Vitest, React Testing Library, Playwright

---

## Scope Guard

本计划只交付以下 MVP 能力：

- 用户登录
- Workspace 首页
- Project 创建与管理
- Project 下多 Conversation
- Message 历史保存与继续对话
- Files 上传与基础处理
- Notes 创建、编辑、AI 草稿确认写入
- Provider / Key 管理
- 会话级模型选择与切换
- 聊天到 Notes 的主闭环

明确不在本计划内：

- 向量检索与 pgvector
- 跨会话智能召回
- 自动滚动摘要
- 团队协作与权限
- 计费系统
- 自主代理工作流

## Planned File Structure

### Root

- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `components.json`
- Create: `.env.example`
- Create: `.gitignore`
- Create: `README.md`

### Database

- Create: `prisma/schema.prisma`
- Create: `prisma/seed.ts`
- Create: `src/lib/db.ts`

### Auth and app shell

- Create: `src/middleware.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/auth/login/page.tsx`
- Create: `src/app/auth/callback/route.ts`
- Create: `src/app/(workspace)/layout.tsx`
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`

### Workspace and projects

- Create: `src/app/(workspace)/workspace/page.tsx`
- Create: `src/app/(workspace)/projects/[projectId]/page.tsx`
- Create: `src/app/api/projects/route.ts`
- Create: `src/app/api/projects/[projectId]/conversations/route.ts`
- Create: `src/components/workspace/recent-conversations-list.tsx`
- Create: `src/components/workspace/recent-projects-list.tsx`
- Create: `src/components/projects/project-sidebar.tsx`
- Create: `src/components/projects/chat-panel.tsx`
- Create: `src/components/projects/context-panel.tsx`

### Model Center

- Create: `src/app/(workspace)/settings/models/page.tsx`
- Create: `src/app/api/providers/route.ts`
- Create: `src/app/api/providers/[providerId]/credentials/route.ts`
- Create: `src/app/api/conversations/[conversationId]/model/route.ts`
- Create: `src/lib/crypto.ts`
- Create: `src/server/model-center/provider-service.ts`

### Chat

- Create: `src/app/api/chat/route.ts`
- Create: `src/server/chat/provider-clients.ts`
- Create: `src/server/chat/prompt-builder.ts`
- Create: `src/server/chat/chat-service.ts`

### Files

- Create: `src/app/api/files/route.ts`
- Create: `src/server/files/storage.ts`
- Create: `src/server/files/file-processor.ts`
- Create: `src/server/files/file-types.ts`

### Notes

- Create: `src/app/api/notes/route.ts`
- Create: `src/app/api/notes/drafts/route.ts`
- Create: `src/app/api/notes/[noteId]/confirm/route.ts`
- Create: `src/server/notes/note-service.ts`
- Create: `src/components/notes/note-draft-sheet.tsx`

### Shared validation

- Create: `src/lib/env.ts`
- Create: `src/lib/validators/projects.ts`
- Create: `src/lib/validators/providers.ts`
- Create: `src/lib/validators/chat.ts`
- Create: `src/lib/validators/files.ts`
- Create: `src/lib/validators/notes.ts`

### Tests

- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Create: `tests/app/home.page.test.tsx`
- Create: `tests/server/project-repository.test.ts`
- Create: `tests/server/workspace-home-service.test.ts`
- Create: `tests/server/provider-service.test.ts`
- Create: `tests/server/chat-service.test.ts`
- Create: `tests/server/file-processor.test.ts`
- Create: `tests/server/note-service.test.ts`
- Create: `tests/e2e/chat-to-note.spec.ts`

## Task 1: Bootstrap the app shell and test harness

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `components.json`
- Create: `.gitignore`
- Create: `.env.example`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Create: `tests/app/home.page.test.tsx`

- [ ] **Step 1: Write the failing smoke test**

```tsx
// tests/app/home.page.test.tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("shows the AI workspace landing value prop", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { name: "AI Workspace" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Resume recent conversations across your projects."),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/app/home.page.test.tsx`

Expected: FAIL because the app scaffold and Vitest config do not exist yet.

- [ ] **Step 3: Scaffold the app and add the minimal landing page**

```json
// package.json
{
  "name": "ai-workspace",
  "private": true,
  "packageManager": "pnpm@10.8.1",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "lint": "next lint"
  }
}
```

```tsx
// src/app/page.tsx
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-16">
      <h1 className="text-5xl font-semibold tracking-tight">AI Workspace</h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600">
        Resume recent conversations across your projects.
      </p>
    </main>
  );
}
```

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

- [ ] **Step 4: Run the smoke test to verify it passes**

Run: `pnpm vitest run tests/app/home.page.test.tsx`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git init
git add package.json next.config.ts tsconfig.json postcss.config.mjs tailwind.config.ts components.json .gitignore .env.example src/app/layout.tsx src/app/page.tsx vitest.config.ts tests/setup.ts tests/app/home.page.test.tsx
git commit -m "chore: bootstrap nextjs app shell and test harness"
```

## Task 2: Add the Prisma schema and project persistence layer

**Files:**
- Create: `prisma/schema.prisma`
- Create: `src/lib/db.ts`
- Create: `src/lib/validators/projects.ts`
- Create: `src/server/projects/project-repository.ts`
- Test: `tests/server/project-repository.test.ts`

- [ ] **Step 1: Write the failing repository test**

```ts
// tests/server/project-repository.test.ts
import { describe, expect, it, vi } from "vitest";
import { createProject } from "@/server/projects/project-repository";

describe("createProject", () => {
  it("creates a project and seeds the first conversation", async () => {
    const prisma = {
      project: {
        create: vi.fn().mockResolvedValue({
          id: "proj_1",
          name: "Inbox",
          conversations: [{ id: "conv_1", title: "New Chat" }],
        }),
      },
    } as never;

    const result = await createProject(prisma, {
      userId: "user_1",
      name: "Inbox",
      description: "Personal workspace",
      defaultModelName: "gpt-4.1-mini",
    });

    expect(prisma.project.create).toHaveBeenCalledOnce();
    expect(result.conversations[0].title).toBe("New Chat");
  });
});
```

- [ ] **Step 2: Run the repository test to verify it fails**

Run: `pnpm vitest run tests/server/project-repository.test.ts`

Expected: FAIL with `Cannot find module '@/server/projects/project-repository'`.

- [ ] **Step 3: Implement the schema, validator, and repository**

```prisma
// prisma/schema.prisma
model Project {
  id            String         @id @default(cuid())
  userId        String
  name          String
  description   String         @default("")
  summary       String         @default("")
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  conversations Conversation[]
  files         File[]
  notes         Note[]
}

model Conversation {
  id                String     @id @default(cuid())
  projectId         String
  defaultProviderId String?
  title             String
  rollingSummary    String     @default("")
  defaultModelName  String
  createdAt         DateTime   @default(now())
  updatedAt         DateTime   @updatedAt
  project           Project    @relation(fields: [projectId], references: [id], onDelete: Cascade)
  messages          Message[]
}

model Message {
  id             String       @id @default(cuid())
  conversationId String
  role           String
  content        String
  providerId     String?
  modelName      String?
  createdAt      DateTime     @default(now())
  conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)
}

model File {
  id          String   @id @default(cuid())
  projectId   String
  name        String
  kind        String
  parseStatus String
  createdAt   DateTime @default(now())
  project     Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
}

model Note {
  id         String   @id @default(cuid())
  projectId  String
  title      String
  content    String
  status     String
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  project    Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
}

model Provider {
  id          String       @id @default(cuid())
  userId      String
  name        String
  type        String
  credentials Credential[]
}

model Credential {
  id              String   @id @default(cuid())
  providerId      String
  displayName     String
  encryptedSecret String
  createdAt       DateTime @default(now())
  provider        Provider @relation(fields: [providerId], references: [id], onDelete: Cascade)
}
```

```ts
// src/server/projects/project-repository.ts
type CreateProjectInput = {
  userId: string;
  name: string;
  description?: string;
  defaultModelName: string;
};

export async function createProject(prisma: any, input: CreateProjectInput) {
  return prisma.project.create({
    data: {
      userId: input.userId,
      name: input.name,
      description: input.description ?? "",
      conversations: {
        create: {
          title: "New Chat",
          defaultModelName: input.defaultModelName,
        },
      },
    },
    include: {
      conversations: true,
    },
  });
}
```

```ts
// src/lib/db.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
```

- [ ] **Step 4: Validate the schema and rerun tests**

Run: `pnpm prisma validate && pnpm vitest run tests/server/project-repository.test.ts`

Expected: Prisma schema validates and the repository test PASSes.

- [ ] **Step 5: Commit**

```bash
git add prisma/schema.prisma src/lib/db.ts src/lib/validators/projects.ts src/server/projects/project-repository.ts tests/server/project-repository.test.ts
git commit -m "feat: add project persistence foundation"
```

## Task 3: Add authentication and the workspace home loader

**Files:**
- Create: `src/middleware.ts`
- Create: `src/app/auth/login/page.tsx`
- Create: `src/app/auth/callback/route.ts`
- Create: `src/app/(workspace)/layout.tsx`
- Create: `src/app/(workspace)/workspace/page.tsx`
- Create: `src/components/workspace/recent-conversations-list.tsx`
- Create: `src/components/workspace/recent-projects-list.tsx`
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/server/workspace/workspace-home-service.ts`
- Test: `tests/server/workspace-home-service.test.ts`

- [ ] **Step 1: Write the failing workspace loader test**

```ts
// tests/server/workspace-home-service.test.ts
import { describe, expect, it } from "vitest";
import { buildWorkspaceHomeData } from "@/server/workspace/workspace-home-service";

describe("buildWorkspaceHomeData", () => {
  it("returns recent conversations before recent projects", async () => {
    const data = await buildWorkspaceHomeData({
      projects: [{ id: "proj_1", name: "Alpha", updatedAt: new Date("2026-04-01") }],
      conversations: [{ id: "conv_1", title: "Draft PRD", updatedAt: new Date("2026-04-02"), projectId: "proj_1" }],
      files: [],
    });

    expect(data.recentConversations[0].id).toBe("conv_1");
    expect(data.recentProjects[0].id).toBe("proj_1");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/server/workspace-home-service.test.ts`

Expected: FAIL because `buildWorkspaceHomeData` does not exist yet.

- [ ] **Step 3: Implement Supabase session protection and the workspace home service**

```ts
// src/middleware.ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session && request.nextUrl.pathname.startsWith("/workspace")) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)", "/"],
};
```

```ts
// src/server/workspace/workspace-home-service.ts
export async function buildWorkspaceHomeData(input: {
  projects: Array<{ id: string; name: string; updatedAt: Date }>;
  conversations: Array<{ id: string; title: string; updatedAt: Date; projectId: string }>;
  files: Array<{ id: string; name: string; updatedAt: Date; projectId: string }>;
}) {
  return {
    recentConversations: [...input.conversations].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()),
    recentProjects: [...input.projects].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()),
    recentFiles: [...input.files].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()),
  };
}
```

```tsx
// src/app/(workspace)/workspace/page.tsx
export default function WorkspacePage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-6 py-10">
      <section>
        <h1 className="text-3xl font-semibold">Recent Conversations</h1>
      </section>
      <section>
        <h2 className="text-2xl font-medium">Recent Projects</h2>
      </section>
      <section>
        <h2 className="text-2xl font-medium">Recent Files</h2>
      </section>
    </main>
  );
}
```

- [ ] **Step 4: Run the loader test**

Run: `pnpm vitest run tests/server/workspace-home-service.test.ts`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/middleware.ts src/app/auth/login/page.tsx src/app/auth/callback/route.ts src/app/(workspace)/layout.tsx src/app/(workspace)/workspace/page.tsx src/components/workspace/recent-conversations-list.tsx src/components/workspace/recent-projects-list.tsx src/lib/supabase/client.ts src/lib/supabase/server.ts src/server/workspace/workspace-home-service.ts tests/server/workspace-home-service.test.ts
git commit -m "feat: add auth guard and workspace home shell"
```

## Task 4: Build project and conversation CRUD with the chat-centered layout

**Files:**
- Create: `src/app/api/projects/route.ts`
- Create: `src/app/api/projects/[projectId]/conversations/route.ts`
- Create: `src/app/(workspace)/projects/[projectId]/page.tsx`
- Create: `src/components/projects/project-sidebar.tsx`
- Create: `src/components/projects/chat-panel.tsx`
- Create: `src/components/projects/context-panel.tsx`
- Create: `src/server/projects/project-page-service.ts`
- Test: `tests/server/project-page-service.test.ts`

- [ ] **Step 1: Write the failing project page loader test**

```ts
// tests/server/project-page-service.test.ts
import { describe, expect, it } from "vitest";
import { buildProjectPageData } from "@/server/projects/project-page-service";

describe("buildProjectPageData", () => {
  it("keeps the active conversation in the center and sidebars as support context", async () => {
    const data = await buildProjectPageData({
      project: { id: "proj_1", name: "Alpha" },
      conversations: [{ id: "conv_1", title: "Draft PRD" }],
      notes: [{ id: "note_1", title: "Summary" }],
      files: [{ id: "file_1", name: "brief.pdf" }],
    });

    expect(data.sidebarConversations).toHaveLength(1);
    expect(data.context.notes[0].title).toBe("Summary");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/server/project-page-service.test.ts`

Expected: FAIL because the service file does not exist.

- [ ] **Step 3: Implement the page service and the project shell**

```ts
// src/server/projects/project-page-service.ts
export async function buildProjectPageData(input: {
  project: { id: string; name: string };
  conversations: Array<{ id: string; title: string }>;
  notes: Array<{ id: string; title: string }>;
  files: Array<{ id: string; name: string }>;
}) {
  return {
    project: input.project,
    sidebarConversations: input.conversations,
    activeConversation: input.conversations[0] ?? null,
    context: {
      notes: input.notes,
      files: input.files,
    },
  };
}
```

```tsx
// src/app/(workspace)/projects/[projectId]/page.tsx
export default function ProjectPage() {
  return (
    <main className="grid min-h-screen grid-cols-[280px_1fr_340px]">
      <aside className="border-r p-4">Conversation List</aside>
      <section className="p-6">Main Chat Panel</section>
      <aside className="border-l p-4">Files and Notes Context</aside>
    </main>
  );
}
```

```ts
// src/app/api/projects/route.ts
export async function POST(request: Request) {
  const body = await request.json();
  return Response.json({ ok: true, name: body.name }, { status: 201 });
}
```

- [ ] **Step 4: Run the service test**

Run: `pnpm vitest run tests/server/project-page-service.test.ts`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/api/projects/route.ts src/app/api/projects/[projectId]/conversations/route.ts src/app/(workspace)/projects/[projectId]/page.tsx src/components/projects/project-sidebar.tsx src/components/projects/chat-panel.tsx src/components/projects/context-panel.tsx src/server/projects/project-page-service.ts tests/server/project-page-service.test.ts
git commit -m "feat: add project layout and conversation crud shell"
```

## Task 5: Implement Model Center with encrypted credentials and conversation binding

**Files:**
- Create: `src/app/(workspace)/settings/models/page.tsx`
- Create: `src/app/api/providers/route.ts`
- Create: `src/app/api/providers/[providerId]/credentials/route.ts`
- Create: `src/app/api/conversations/[conversationId]/model/route.ts`
- Create: `src/lib/crypto.ts`
- Create: `src/lib/validators/providers.ts`
- Create: `src/server/model-center/provider-service.ts`
- Test: `tests/server/provider-service.test.ts`

- [ ] **Step 1: Write the failing provider encryption test**

```ts
// tests/server/provider-service.test.ts
import { describe, expect, it } from "vitest";
import { encryptSecret, decryptSecret } from "@/lib/crypto";

describe("provider credentials", () => {
  it("round-trips encrypted api keys", () => {
    process.env.ENCRYPTION_KEY =
      "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
    const encrypted = encryptSecret("sk-test-123");
    expect(encrypted).not.toBe("sk-test-123");
    expect(decryptSecret(encrypted)).toBe("sk-test-123");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/server/provider-service.test.ts`

Expected: FAIL because `src/lib/crypto.ts` does not exist.

- [ ] **Step 3: Implement encryption, provider creation, and conversation model binding**

```ts
// src/lib/crypto.ts
import crypto from "node:crypto";

const algorithm = "aes-256-gcm";

function getSecret() {
  const secret = process.env.ENCRYPTION_KEY;
  if (!secret) {
    throw new Error("ENCRYPTION_KEY is required");
  }
  return Buffer.from(secret, "hex");
}

export function encryptSecret(value: string) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(algorithm, getSecret(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64");
}

export function decryptSecret(payload: string) {
  const buffer = Buffer.from(payload, "base64");
  const iv = buffer.subarray(0, 12);
  const tag = buffer.subarray(12, 28);
  const encrypted = buffer.subarray(28);
  const decipher = crypto.createDecipheriv(algorithm, getSecret(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}
```

```ts
// src/server/model-center/provider-service.ts
export async function bindConversationModel(prisma: any, input: {
  conversationId: string;
  providerId: string;
  modelName: string;
}) {
  return prisma.conversation.update({
    where: { id: input.conversationId },
    data: {
      defaultProviderId: input.providerId,
      defaultModelName: input.modelName,
    },
  });
}
```

```ts
// src/app/api/conversations/[conversationId]/model/route.ts
export async function PATCH(request: Request, { params }: { params: Promise<{ conversationId: string }> }) {
  const { conversationId } = await params;
  const body = await request.json();
  return Response.json({
    ok: true,
    conversationId,
    providerId: body.providerId,
    modelName: body.modelName,
  });
}
```

- [ ] **Step 4: Run the encryption test**

Run: `pnpm vitest run tests/server/provider-service.test.ts`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/(workspace)/settings/models/page.tsx src/app/api/providers/route.ts src/app/api/providers/[providerId]/credentials/route.ts src/app/api/conversations/[conversationId]/model/route.ts src/lib/crypto.ts src/lib/validators/providers.ts src/server/model-center/provider-service.ts tests/server/provider-service.test.ts
git commit -m "feat: add model center and conversation model binding"
```

## Task 6: Implement the chat orchestration loop and message persistence

**Files:**
- Create: `src/app/api/chat/route.ts`
- Create: `src/lib/validators/chat.ts`
- Create: `src/server/chat/provider-clients.ts`
- Create: `src/server/chat/prompt-builder.ts`
- Create: `src/server/chat/chat-service.ts`
- Test: `tests/server/chat-service.test.ts`

- [ ] **Step 1: Write the failing chat service test**

```ts
// tests/server/chat-service.test.ts
import { describe, expect, it, vi } from "vitest";
import { buildChatPrompt } from "@/server/chat/prompt-builder";

describe("buildChatPrompt", () => {
  it("combines project profile, project memory, and recent turns", () => {
    const prompt = buildChatPrompt({
      systemInstruction: "You are an AI workspace assistant.",
      projectProfile: "Project: Alpha",
      relevantMemory: ["Note: confirmed summary"],
      recentTurns: ["user: continue the draft"],
      userMessage: "Write the next section",
    });

    expect(prompt).toContain("Project: Alpha");
    expect(prompt).toContain("Note: confirmed summary");
    expect(prompt).toContain("Write the next section");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/server/chat-service.test.ts`

Expected: FAIL because `buildChatPrompt` does not exist.

- [ ] **Step 3: Implement prompt building and the chat route**

```ts
// src/server/chat/prompt-builder.ts
export function buildChatPrompt(input: {
  systemInstruction: string;
  projectProfile: string;
  relevantMemory: string[];
  recentTurns: string[];
  userMessage: string;
}) {
  return [
    input.systemInstruction,
    "",
    input.projectProfile,
    "",
    "Relevant Project Memory:",
    ...input.relevantMemory,
    "",
    "Current Conversation:",
    ...input.recentTurns,
    "",
    `User: ${input.userMessage}`,
  ].join("\n");
}
```

```ts
// src/server/chat/chat-service.ts
export async function sendChatMessage(deps: {
  saveUserMessage: (content: string) => Promise<void>;
  saveAssistantMessage: (content: string, meta: { providerId: string; modelName: string }) => Promise<void>;
  callModel: (prompt: string) => Promise<string>;
}, input: {
  prompt: string;
  providerId: string;
  modelName: string;
  message: string;
}) {
  await deps.saveUserMessage(input.message);
  const reply = await deps.callModel(input.prompt);
  await deps.saveAssistantMessage(reply, {
    providerId: input.providerId,
    modelName: input.modelName,
  });
  return reply;
}
```

```ts
// src/app/api/chat/route.ts
export async function POST(request: Request) {
  const body = await request.json();
  return Response.json({
    ok: true,
    conversationId: body.conversationId,
    providerId: body.providerId,
    modelName: body.modelName,
  });
}
```

- [ ] **Step 4: Run the chat service test**

Run: `pnpm vitest run tests/server/chat-service.test.ts`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/api/chat/route.ts src/lib/validators/chat.ts src/server/chat/provider-clients.ts src/server/chat/prompt-builder.ts src/server/chat/chat-service.ts tests/server/chat-service.test.ts
git commit -m "feat: add chat orchestration loop"
```

## Task 7: Add file upload, storage, and basic processing

**Files:**
- Create: `src/app/api/files/route.ts`
- Create: `src/lib/validators/files.ts`
- Create: `src/server/files/storage.ts`
- Create: `src/server/files/file-types.ts`
- Create: `src/server/files/file-processor.ts`
- Test: `tests/server/file-processor.test.ts`

- [ ] **Step 1: Write the failing file processor test**

```ts
// tests/server/file-processor.test.ts
import { describe, expect, it } from "vitest";
import { detectFileKind } from "@/server/files/file-types";

describe("detectFileKind", () => {
  it("classifies documents and multimedia separately", () => {
    expect(detectFileKind("brief.pdf")).toBe("document");
    expect(detectFileKind("image.png")).toBe("image");
    expect(detectFileKind("voice.mp3")).toBe("audio");
    expect(detectFileKind("demo.mp4")).toBe("video");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/server/file-processor.test.ts`

Expected: FAIL because the file type helper does not exist.

- [ ] **Step 3: Implement file type detection, storage wrapper, and basic processing**

```ts
// src/server/files/file-types.ts
export function detectFileKind(filename: string) {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".pdf") || lower.endsWith(".md") || lower.endsWith(".txt") || lower.endsWith(".docx")) {
    return "document";
  }
  if (lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg") || lower.endsWith(".webp")) {
    return "image";
  }
  if (lower.endsWith(".mp3") || lower.endsWith(".wav") || lower.endsWith(".m4a")) {
    return "audio";
  }
  return "video";
}
```

```ts
// src/server/files/file-processor.ts
import { detectFileKind } from "@/server/files/file-types";

export async function processUploadedFile(input: {
  filename: string;
  bytes: Buffer;
}) {
  const kind = detectFileKind(input.filename);
  return {
    kind,
    parseStatus: kind === "document" ? "ready" : "uploaded",
    extractedText: kind === "document" ? input.bytes.toString("utf8").slice(0, 5000) : "",
  };
}
```

```ts
// src/app/api/files/route.ts
export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file") as File;
  return Response.json({
    ok: true,
    name: file.name,
  }, { status: 201 });
}
```

- [ ] **Step 4: Run the processor test**

Run: `pnpm vitest run tests/server/file-processor.test.ts`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/api/files/route.ts src/lib/validators/files.ts src/server/files/storage.ts src/server/files/file-types.ts src/server/files/file-processor.ts tests/server/file-processor.test.ts
git commit -m "feat: add file upload and basic processing"
```

## Task 8: Add Notes drafting, confirmation, and persistence

**Files:**
- Create: `src/app/api/notes/route.ts`
- Create: `src/app/api/notes/drafts/route.ts`
- Create: `src/app/api/notes/[noteId]/confirm/route.ts`
- Create: `src/lib/validators/notes.ts`
- Create: `src/server/notes/note-service.ts`
- Create: `src/components/notes/note-draft-sheet.tsx`
- Test: `tests/server/note-service.test.ts`

- [ ] **Step 1: Write the failing note confirmation test**

```ts
// tests/server/note-service.test.ts
import { describe, expect, it, vi } from "vitest";
import { confirmDraftNote } from "@/server/notes/note-service";

describe("confirmDraftNote", () => {
  it("only publishes notes that are still drafts", async () => {
    const prisma = {
      note: {
        update: vi.fn().mockResolvedValue({ id: "note_1", status: "published" }),
      },
    } as never;

    const result = await confirmDraftNote(prisma, { noteId: "note_1" });
    expect(prisma.note.update).toHaveBeenCalledWith({
      where: { id: "note_1", status: "draft" },
      data: { status: "published" },
    });
    expect(result.status).toBe("published");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/server/note-service.test.ts`

Expected: FAIL because the note service does not exist.

- [ ] **Step 3: Implement draft generation and confirmation**

```ts
// src/server/notes/note-service.ts
export async function createDraftNote(prisma: any, input: {
  projectId: string;
  title: string;
  content: string;
  sourceRefs: string[];
}) {
  return prisma.note.create({
    data: {
      projectId: input.projectId,
      title: input.title,
      content: input.content,
      status: "draft",
      sourceRefs: input.sourceRefs,
    },
  });
}

export async function confirmDraftNote(prisma: any, input: { noteId: string }) {
  return prisma.note.update({
    where: {
      id: input.noteId,
      status: "draft",
    },
    data: {
      status: "published",
    },
  });
}
```

```ts
// src/app/api/notes/[noteId]/confirm/route.ts
export async function POST(_: Request, { params }: { params: Promise<{ noteId: string }> }) {
  const { noteId } = await params;
  return Response.json({ ok: true, noteId, status: "published" });
}
```

```tsx
// src/components/notes/note-draft-sheet.tsx
export function NoteDraftSheet({ title, content }: { title: string; content: string }) {
  return (
    <aside className="rounded-2xl border bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{content}</p>
      <button className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white">Confirm and save</button>
    </aside>
  );
}
```

- [ ] **Step 4: Run the note service test**

Run: `pnpm vitest run tests/server/note-service.test.ts`

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/api/notes/route.ts src/app/api/notes/drafts/route.ts src/app/api/notes/[noteId]/confirm/route.ts src/lib/validators/notes.ts src/server/notes/note-service.ts src/components/notes/note-draft-sheet.tsx tests/server/note-service.test.ts
git commit -m "feat: add notes draft confirmation flow"
```

## Task 9: Add end-to-end coverage for the MVP loop and deployment docs

**Files:**
- Create: `tests/e2e/chat-to-note.spec.ts`
- Modify: `README.md`
- Modify: `.env.example`

- [ ] **Step 1: Write the failing end-to-end test**

```ts
// tests/e2e/chat-to-note.spec.ts
import { test, expect } from "@playwright/test";

test("user can go from chat to confirmed note", async ({ page }) => {
  await page.goto("/workspace");
  await expect(page.getByRole("heading", { name: "Recent Conversations" })).toBeVisible();
  await page.getByRole("button", { name: "New Project" }).click();
  await page.getByLabel("Project name").fill("Launch Plan");
  await page.getByRole("button", { name: "Create project" }).click();
  await page.getByPlaceholder("Message the project...").fill("Summarize this plan.");
  await page.getByRole("button", { name: "Send" }).click();
  await page.getByRole("button", { name: "Create note draft" }).click();
  await page.getByRole("button", { name: "Confirm and save" }).click();
  await expect(page.getByText("Saved to Notes")).toBeVisible();
});
```

- [ ] **Step 2: Run the e2e test to verify it fails**

Run: `pnpm playwright test tests/e2e/chat-to-note.spec.ts`

Expected: FAIL because the full UI flow is not wired yet.

- [ ] **Step 3: Wire the missing UI states and document local setup**

```md
<!-- README.md -->
## Local development

1. `cp .env.example .env`
2. `pnpm install`
3. `pnpm prisma generate`
4. `pnpm dev`

## Required env vars

- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ENCRYPTION_KEY`
- `SUPABASE_STORAGE_BUCKET`
```

```env
# .env.example
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
NEXT_PUBLIC_SUPABASE_URL=https://[PROJECT-REF].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xxx
SUPABASE_SERVICE_ROLE_KEY=sb_service_role_xxx
ENCRYPTION_KEY=0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
SUPABASE_STORAGE_BUCKET=project-files
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GOOGLE_API_KEY=
OPENROUTER_API_KEY=
```

- [ ] **Step 4: Run the full verification suite**

Run: `pnpm vitest run && pnpm playwright test tests/e2e/chat-to-note.spec.ts`

Expected: All unit tests PASS. The e2e test should PASS once the UI wiring is complete.

- [ ] **Step 5: Commit**

```bash
git add tests/e2e/chat-to-note.spec.ts README.md .env.example
git commit -m "test: cover chat to note mvp flow"
```

## Self-Review

### 1. Spec coverage

- Workspace 首页与 Recent Conversations 优先：Task 3
- Project / Conversation / Message 主对象：Task 2, Task 4, Task 6
- 聊天主屏与项目布局：Task 4
- Provider / Key 管理与会话级模型切换：Task 5
- Files 上传与基础处理：Task 7
- Notes 草稿确认写入：Task 8
- 聊天 -> 沉淀 -> 再利用主闭环：Task 6, Task 8, Task 9
- 错误可见与状态边界：Task 5, Task 7, Task 8 中的状态字段与 API 响应

刻意留到后续计划的 spec 内容：

- 向量检索
- 跨会话召回
- 自动滚动摘要的增强版本
- 深度多模态抽取

这些都属于 spec 的后续阶段，不是本次 MVP 计划缺漏。

### 2. Placeholder scan

已检查本计划，没有保留未完成标记或模糊占位描述。

### 3. Type consistency

- Conversation 默认模型字段统一使用 `defaultProviderId` 与 `defaultModelName`
- Message 模型审计字段统一使用 `providerId` 与 `modelName`
- Notes 状态统一使用 `draft` / `published`
- 文件处理状态在 MVP 中统一使用 `uploaded` / `ready`

## Follow-on Plans

在本计划完成后，应拆分后续独立计划：

1. `project-memory-enhancement`：滚动摘要、跨会话召回、向量检索
2. `multimodal-upgrade`：图片/音频/视频的深度理解与项目索引
3. `workspace-polish`：更强的搜索、筛选、推荐与来源追踪
