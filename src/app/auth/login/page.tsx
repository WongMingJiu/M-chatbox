import { sendMagicLinkAction } from "@/app/auth/login/actions";
import { hasSupabaseAuthEnv } from "@/lib/env";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const errorParam = params.error;
  const sentParam = params.sent;
  const error =
    typeof errorParam === "string" ? decodeURIComponent(errorParam) : null;
  const sent = sentParam === "1";
  const configured = hasSupabaseAuthEnv();

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Sign in to AI Workspace</h1>
      <p className="mt-4 text-base text-slate-600">
        Continue with Supabase Auth to resume your recent conversations.
      </p>
      {configured ? (
        <p className="mt-4 text-sm text-emerald-700">
          Supabase Auth is configured. Send yourself a magic link to continue.
        </p>
      ) : (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Supabase environment variables are missing. Add them in `.env.local`
          before testing login.
        </p>
      )}
      {error ? (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Magic link sent. Open the email and return here to finish sign-in.
        </p>
      ) : null}
      <form action={sendMagicLinkAction} className="mt-8 grid gap-3">
        <label className="text-sm font-medium text-slate-700" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
        />
        <button
          type="submit"
          className="w-fit rounded-xl bg-slate-950 px-5 py-3 text-sm font-medium text-white"
        >
          Continue with magic link
        </button>
      </form>
    </main>
  );
}
