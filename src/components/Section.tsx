import type { ReactNode } from "react";

/** Title on the left, content on the right. Every section uses it. */
export function Section({
  id,
  title,
  note,
  board = false,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  board?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`bg-paper text-ink ${board ? "board" : ""}`}>
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 px-5 py-16 md:grid-cols-[13rem_minmax(0,1fr)] md:px-8 md:py-24">
        <div className="self-start md:sticky md:top-32 lg:top-24">
          <h2 className="text-3xl leading-tight font-bold tracking-tight md:text-2xl">{title}</h2>
          {note && <p className="mt-1 text-muted">{note}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
