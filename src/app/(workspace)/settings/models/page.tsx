const providers = [
  { id: "prov_1", name: "OpenAI", type: "openai" },
  { id: "prov_2", name: "OpenRouter", type: "openrouter" },
];

export default function ModelsPage() {
  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-6 py-10">
      <header>
        <h1 className="text-3xl font-semibold">Model Center</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Manage providers, encrypted API keys, and conversation-level model
          defaults.
        </p>
      </header>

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
          </article>
        ))}
      </section>
    </main>
  );
}
