import type { ReactNode } from "react";

export function SubBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-6 border-t border-dashed border-border pt-6">
      <h4 className="mb-1 font-display text-base text-accent-blue">{title}</h4>
      <p className="text-text-muted">{children}</p>
    </div>
  );
}
