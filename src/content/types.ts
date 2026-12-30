export type Status = "Completed" | "In progress" | "Ongoing";

export type Bullet =
  | string
  | { text: string; subBlocks: { title: string; body: string }[] };

/**
 * The one shape behind every expandable row on the page (experience, projects,
 * education). To add something new, append an object to the matching file in
 * `src/content/`; no component needs to change.
 */
export type Entry = {
  title: string;
  meta?: string;
  status?: Status;
  /** One line, visible while the row is closed. */
  summary?: string;
  /** The outcome worth reading first, visible while the row is closed. */
  result?: string;
  tags?: string[];
  bullets: Bullet[];
  repoUrl?: string;
};
