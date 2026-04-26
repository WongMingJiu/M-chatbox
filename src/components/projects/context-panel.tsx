type NoteItem = {
  id: string;
  title: string;
};

type FileItem = {
  id: string;
  name: string;
};

export function ContextPanel({
  notes,
  files,
}: {
  notes: NoteItem[];
  files: FileItem[];
}) {
  return (
    <aside className="border-l border-slate-200 bg-slate-50 p-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Notes</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-600">
          {notes.map((note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      </div>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Files</h2>
        <ul className="mt-3 grid gap-2 text-sm text-slate-600">
          {files.map((file) => (
            <li key={file.id}>{file.name}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
