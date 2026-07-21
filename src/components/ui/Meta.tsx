import type { ReactNode } from "react";

export function Meta({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.82rem] text-text-muted">
      {children}
    </div>
  );
}
