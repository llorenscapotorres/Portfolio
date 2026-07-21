import type { ReactNode } from "react";

export function MotivationBlock({
  title,
  signoff,
  children,
}: {
  title: string;
  signoff: string;
  children: ReactNode;
}) {
  return (
    <div
      className="mt-4 rounded-xl border border-border p-8"
      style={{
        background:
          "linear-gradient(160deg, var(--color-accent-soft), var(--color-accent-blue-soft) 65%, transparent 100%)",
      }}
    >
      <h3 className="mb-4 font-display text-xl text-text">{title}</h3>
      <div className="space-y-4 text-text">{children}</div>
      <p className="mt-6 font-semibold text-accent">{signoff}</p>
    </div>
  );
}
