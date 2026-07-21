import type { ReactNode } from "react";

export function ChipGroup({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2.5">{children}</div>;
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-lg border border-border bg-bg px-3.5 py-1.5 font-mono text-[0.82rem] text-text">
      {children}
    </span>
  );
}
