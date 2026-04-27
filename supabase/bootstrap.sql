create table if not exists public."Project" (
  id text primary key,
  "userId" text not null,
  name text not null,
  description text not null default '',
  summary text not null default '',
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

create table if not exists public."Conversation" (
  id text primary key,
  "projectId" text not null references public."Project"(id) on delete cascade,
  "defaultProviderId" text null,
  title text not null,
  "rollingSummary" text not null default '',
  "defaultModelName" text not null,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

create table if not exists public."Message" (
  id text primary key,
  "conversationId" text not null references public."Conversation"(id) on delete cascade,
  role text not null,
  content text not null,
  "providerId" text null,
  "modelName" text null,
  "createdAt" timestamptz not null default now()
);

create table if not exists public."File" (
  id text primary key,
  "projectId" text not null references public."Project"(id) on delete cascade,
  name text not null,
  kind text not null,
  "parseStatus" text not null,
  "storagePath" text null,
  bucket text null,
  "createdAt" timestamptz not null default now()
);

create table if not exists public."Note" (
  id text primary key,
  "projectId" text not null references public."Project"(id) on delete cascade,
  title text not null,
  content text not null,
  status text not null,
  "sourceRefs" jsonb null,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

create table if not exists public."Provider" (
  id text primary key,
  "userId" text not null,
  name text not null,
  type text not null
);

create table if not exists public."Credential" (
  id text primary key,
  "providerId" text not null references public."Provider"(id) on delete cascade,
  "displayName" text not null,
  "encryptedSecret" text not null,
  "createdAt" timestamptz not null default now()
);

create index if not exists idx_project_user_id on public."Project" ("userId");
create index if not exists idx_conversation_project_id on public."Conversation" ("projectId");
create index if not exists idx_message_conversation_id on public."Message" ("conversationId");
create index if not exists idx_file_project_id on public."File" ("projectId");
create index if not exists idx_note_project_id on public."Note" ("projectId");
create index if not exists idx_provider_user_id on public."Provider" ("userId");
create index if not exists idx_credential_provider_id on public."Credential" ("providerId");
