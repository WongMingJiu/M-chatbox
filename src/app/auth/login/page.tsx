export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Sign in to AI Workspace</h1>
      <p className="mt-4 text-base text-slate-600">
        Continue with Supabase Auth to resume your recent conversations.
      </p>
      <button className="mt-8 w-fit rounded-xl bg-slate-950 px-5 py-3 text-sm font-medium text-white">
        Continue with magic link
      </button>
    </main>
  );
}
