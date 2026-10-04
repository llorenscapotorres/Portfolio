import { withBasePath } from "@/lib/withBasePath";

export function ProjectImage({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, raw /public asset
    <img
      src={withBasePath(src)}
      alt={alt}
      loading="lazy"
      className="mb-6 aspect-video w-full rounded-lg border border-border bg-bg-elevated object-contain"
    />
  );
}
