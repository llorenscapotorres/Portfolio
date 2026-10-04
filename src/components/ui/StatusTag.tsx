import type { Status } from "@/content/types";

export function StatusTag({ status }: { status: Status }) {
  if (status === "Completed") {
    return (
      <span className="font-semibold text-accent">[Completed]</span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold text-accent-blue">
      <span
        aria-hidden
        className="h-2 w-2 rounded-full bg-accent-blue motion-safe:animate-pulse"
      />
      {status}
    </span>
  );
}
