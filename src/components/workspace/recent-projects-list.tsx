import Link from "next/link";

type RecentProject = {
  id: string;
  name: string;
};

export function RecentProjectsList({
  projects,
}: {
  projects: RecentProject[];
}) {
  return (
    <ul className="grid gap-3">
      {projects.map((project) => (
        <li key={project.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <Link href={`/projects/${project.id}`} className="block">
            <div className="text-base font-medium text-slate-900">{project.name}</div>
            <div className="mt-1 text-sm text-slate-500">{project.id}</div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
