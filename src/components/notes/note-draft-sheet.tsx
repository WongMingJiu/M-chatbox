export function NoteDraftSheet({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
        {content}
      </p>
      <button className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white">
        Confirm and save
      </button>
    </aside>
  );
}
