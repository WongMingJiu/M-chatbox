# AI Workspace

## Local development

1. `cp .env.example .env.local`
2. `corepack pnpm install`
3. `corepack pnpm prisma generate`
4. `corepack pnpm dev`

## Required env vars

- `DATABASE_URL`
- `DIRECT_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_STORAGE_BUCKET`
- `ENCRYPTION_KEY`

## Connect a real Supabase project

1. 在 Supabase Dashboard 打开你的项目。
2. 从 `Project Settings -> API` 复制：
   - `Project URL` -> `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public key` -> `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` -> `SUPABASE_SERVICE_ROLE_KEY`
3. 从 `Project Settings -> Database` 复制两条连接串：
   - `Transaction pooler` -> `DATABASE_URL`
   - `Direct connection` -> `DIRECT_URL`
4. 在 `Storage` 里创建一个 bucket，比如 `project-files`，填到 `SUPABASE_STORAGE_BUCKET`。
5. 在 `Authentication -> URL Configuration` 里把站点地址加上：
   - `http://127.0.0.1:3000`
   - 如果你习惯用 `localhost`，也加上 `http://localhost:3000`
6. 把邮件登录方式打开，确保 Magic Link 可用。
7. 如果你当前网络打不到 `DIRECT_URL`，可以先把 [supabase/bootstrap.sql](/C:/Users/MatthewWong/Documents/chatbox/supabase/bootstrap.sql) 里的 SQL 粘到 Supabase SQL Editor 里执行，先把 MVP 所需表建出来。

## Current auth flow

- `/auth/login` 使用 Supabase Magic Link
- `/auth/callback` 会交换 code 并建立 session
- `/workspace*` 在 middleware 中要求登录

## MVP scope

- Workspace home with recent conversations first
- Project chat shell
- Model Center with conversation model binding
- File upload shell
- Notes draft confirmation flow
