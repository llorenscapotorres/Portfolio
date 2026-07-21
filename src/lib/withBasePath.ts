/**
 * Next's `basePath` config auto-prefixes `next/link`/`next/image`, but not
 * plain `<a href>`/`<img src>` values — use this for the few raw `/public`
 * asset references (e.g. the CV PDF) so they resolve under `/Portfolio` in
 * the deployed GitHub Pages build.
 */
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${path}`;
}
