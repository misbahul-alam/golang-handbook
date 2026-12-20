import { siteUrl } from './shared';

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export function absolutizeDocsLinks(text: string): string {
  return text
    .replace(/\]\(\/docs(?=[/)#])/g, `](${siteUrl}/docs`)
    .replace(/href="\/docs(?=[/)#])/g, `href="${siteUrl}/docs`);
}
