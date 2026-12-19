import { createGetUrl } from "fumadocs-core/source";

export const appName = "Golang Handbook";
export const appDescription =
  "Learn Go from your first program to real services, with runnable examples and plain explanations.";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";

/**
 * Public URL of the deployed site. Used for metadata, sitemap and robots.
 * Override with `NEXT_PUBLIC_SITE_URL` when deploying to a custom domain.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://golang-handbook.pages.dev";

export const gitConfig = {
  user: "misbahul-alam",
  repo: "golang-handbook",
  branch: "main",
};

export const githubRepoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
export const contributingUrl = `${githubRepoUrl}/blob/${gitConfig.branch}/CONTRIBUTING.md`;

export function githubBlobUrl(path: string): string {
  return `${githubRepoUrl}/blob/${gitConfig.branch}/${path}`;
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
