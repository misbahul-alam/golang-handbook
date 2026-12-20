import { getBreadcrumbItems } from 'fumadocs-core/breadcrumb';
import { source } from './source';
import { appDescription, appName, githubRepoUrl, siteUrl } from './shared';

export const publisherId = `${siteUrl}/#publisher`;
export const websiteId = `${siteUrl}/#website`;

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteUrl}/`,
        name: appName,
        description: appDescription,
        inLanguage: 'en',
        publisher: { '@id': publisherId },
      },
      {
        '@type': 'Organization',
        '@id': publisherId,
        name: `${appName} contributors`,
        url: `${siteUrl}/`,
        description: 'Open-source contributors maintaining Golang Handbook.',
        sameAs: [githubRepoUrl],
      },
    ],
  };
}

type TreeLike = {
  type?: string;
  index?: { url: string };
  children?: TreeLike[];
  name?: unknown;
  url?: string;
};

function firstPageUrl(node: TreeLike | undefined): string | undefined {
  if (!node) return undefined;
  if (node.index?.url) return node.index.url;
  if (node.type === 'page' && node.url) return node.url;
  for (const child of node.children ?? []) {
    const nested = firstPageUrl(child);
    if (nested) return nested;
  }
  return undefined;
}

function folderUrlByName(name: string): string | undefined {
  const tree = source.getPageTree() as TreeLike;
  const folder = tree.children?.find(
    (node) => node.type === 'folder' && typeof node.name === 'string' && node.name === name,
  );
  return firstPageUrl(folder);
}

function breadcrumbTrail(pageUrl: string, pageTitle: string) {
  const trail = [{ name: 'Home', url: absoluteUrl('/') }];

  if (pageUrl === '/docs') {
    trail.push({ name: 'Documentation', url: absoluteUrl('/docs') });
    return trail;
  }

  trail.push({ name: 'Documentation', url: absoluteUrl('/docs') });

  const items = getBreadcrumbItems(pageUrl, source.getPageTree(), { includePage: false });

  for (const item of items) {
    const name = typeof item.name === 'string' ? item.name : '';
    if (!name) continue;

    const url = item.url ?? folderUrlByName(name);
    if (url) trail.push({ name, url: absoluteUrl(url) });
  }

  trail.push({ name: pageTitle, url: absoluteUrl(pageUrl) });
  return trail;
}

export function pageSection(pageUrl: string): string | undefined {
  if (pageUrl === '/docs') return undefined;
  const trail = breadcrumbTrail(pageUrl, '');
  return trail.length >= 4 ? trail[2].name : undefined;
}

export function docsJsonLd(
  page: {
    url: string;
    data: { title?: string; description?: string };
  },
  imageUrl: string,
) {
  const title = page.data.title ?? appName;
  const trail = breadcrumbTrail(page.url, title);
  const chapter = trail.length >= 4 ? trail[2].name : undefined;
  const url = absoluteUrl(page.url);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: title,
        description: page.data.description,
        image: imageUrl,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        author: { '@id': publisherId },
        publisher: { '@id': publisherId },
        ...(chapter ? { articleSection: chapter } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: trail.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      },
    ],
  };
}
