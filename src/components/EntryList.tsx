import type { Bullet, Entry } from "@/content/types";
import { slug } from "@/lib/slug";

/** Expandable rows. Plain <details>, so all the content is in the HTML. */
export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="border-b border-line">
      {entries.map((entry) => (
        <EntryRow key={entry.title} entry={entry} />
      ))}
    </div>
  );
}

function EntryRow({ entry }: { entry: Entry }) {
  const aside = [entry.meta, entry.status].filter(Boolean).join(", ");

  return (
    <details id={slug(entry.title)} className="group scroll-mt-6 border-t border-line">
      <summary className="flex cursor-pointer list-none items-start gap-4 py-5 hover:text-accent">
        <span className="min-w-0 flex-1">
          <h3 className="text-lg leading-snug font-semibold">{entry.title}</h3>
          {entry.summary && <span className="mt-1 block text-muted">{entry.summary}</span>}
          {entry.result && (
            <span className="mt-1 block font-semibold text-accent">{entry.result}</span>
          )}
          {aside && <span className="mt-1 block text-sm text-muted">{aside}</span>}
        </span>
        <span
          aria-hidden
          className="text-2xl leading-none text-accent before:content-['+'] group-open:before:content-['−']"
        />
      </summary>

      <div className="max-w-3xl pb-8">
        {entry.tags && <p className="mb-4 text-sm text-muted">{entry.tags.join(", ")}</p>}
        <ul className="list-disc space-y-3 pl-5 marker:text-accent">
          {entry.bullets.map((bullet, i) => (
            <BulletItem key={i} bullet={bullet} />
          ))}
        </ul>
        {entry.repoUrl && (
          <a
            href={entry.repoUrl}
            target="_blank"
            rel="noopener"
            className="mt-5 inline-block font-semibold text-accent underline underline-offset-4"
          >
            Code on GitHub
          </a>
        )}
      </div>
    </details>
  );
}

function BulletItem({ bullet }: { bullet: Bullet }) {
  if (typeof bullet === "string") return <li>{bullet}</li>;

  return (
    <li>
      {bullet.text}
      <dl className="mt-3 space-y-3">
        {bullet.subBlocks.map((block) => (
          <div key={block.title}>
            <dt className="font-semibold">{block.title}</dt>
            <dd>{block.body}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}
