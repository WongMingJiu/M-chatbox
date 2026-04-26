# AI Workspace

## Local development

1. `cp .env.example .env`
2. `corepack pnpm install`
3. `corepack pnpm prisma generate`
4. `corepack pnpm dev`

## Required env vars

- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_STORAGE_BUCKET`
- `ENCRYPTION_KEY`

## MVP scope

- Workspace home with recent conversations first
- Project chat shell
- Model Center with conversation model binding
- File upload shell
- Notes draft confirmation flow
