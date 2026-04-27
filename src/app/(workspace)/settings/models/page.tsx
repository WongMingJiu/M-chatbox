import Link from "next/link";
import { ModelCenterClient } from "@/components/settings/model-center-client";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function ModelsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
        <h1 className="text-3xl font-semibold">Model Center</h1>
        <p className="mt-4 text-slate-600">
          Sign in first to manage providers and credentials.
        </p>
        <Link
          href="/auth/login"
          className="mt-8 w-fit rounded-xl bg-slate-950 px-5 py-3 text-sm font-medium text-white"
        >
          Go to login
        </Link>
      </main>
    );
  }

  let providers: Array<{
    id: string;
    name: string;
    type: string;
    credentials: Array<{ id: string; displayName: string }>;
  }> = [];
  let dataError: string | null = null;

  try {
    providers = await db.provider.findMany({
      where: { userId: user.id },
      include: {
        credentials: {
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            displayName: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });
  } catch (cause) {
    dataError =
      cause instanceof Error
        ? cause.message
        : "Provider tables are not ready yet.";
  }

  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-6 py-10">
      <header>
        <h1 className="text-3xl font-semibold">Model Center</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Manage providers, encrypted API keys, and conversation-level model
          defaults.
        </p>
      </header>

      {dataError ? (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {dataError}
        </section>
      ) : null}

      <ModelCenterClient providers={providers} />

      <section className="grid gap-4">
        {providers.map((provider) => (
          <article
            key={provider.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              {provider.type}
            </div>
            <h2 className="mt-2 text-lg font-semibold text-slate-950">
              {provider.name}
            </h2>
            <ul className="mt-3 grid gap-1 text-sm text-slate-600">
              {provider.credentials.length ? (
                provider.credentials.map((credential) => (
                  <li key={credential.id}>{credential.displayName}</li>
                ))
              ) : (
                <li>No credentials saved yet.</li>
              )}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
