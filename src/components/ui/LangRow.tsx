export function LangRow({ name, level }: { name: string; level: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-3 last:border-b-0">
      <span>{name}</span>
      <span className="rounded-full bg-accent-blue-soft px-3 py-1 font-mono text-sm font-semibold text-accent-blue">
        {level}
      </span>
    </div>
  );
}
