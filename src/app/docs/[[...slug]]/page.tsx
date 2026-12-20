import { source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { appName, getPageImageUrl, githubBlobUrl } from '@/lib/shared';
import { absoluteUrl, docsJsonLd, pageSection, serializeJsonLd } from '@/lib/seo';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const markdownUrl = `${page.url}.md`;
  const image = getPageImageUrl(page);
  const jsonLd = docsJsonLd(page, absoluteUrl(image.url));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <DocsPage toc={toc} full={page.data.full}>
        <DocsTitle>{page.data.title}</DocsTitle>
        <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
        <div className="flex flex-row gap-2 items-center border-b pb-6">
          <MarkdownCopyButton markdownUrl={markdownUrl} />
          <ViewOptionsPopover
            markdownUrl={markdownUrl}
            githubUrl={githubBlobUrl(`content/docs/${encodeURI(page.path)}`)}
          />
        </div>
        <DocsBody>
          <MDX
            components={getMDXComponents({
              // this allows you to link to other pages with relative file paths
              a: createRelativeLink(source, page),
            })}
          />
        </DocsBody>
      </DocsPage>
    </>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const image = getPageImageUrl(page);
  const title = page.data.title;
  const description = page.data.description;
  const section = pageSection(page.url);
  const keywords = Array.from(
    new Set([title, section, 'Go', 'Golang', 'Go tutorial'].filter((value): value is string => Boolean(value))),
  );

  return {
    title,
    description,
    keywords,
    category: section,
    authors: [{ name: `${appName} contributors` }],
    alternates: {
      canonical: page.url,
      types: {
        'text/markdown': `${page.url}.md`,
        'text/plain': '/llms.txt',
      },
    },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      siteName: appName,
      title: `${title} | ${appName}`,
      description,
      url: page.url,
      ...(section ? { section } : {}),
      tags: keywords,
      images: [
        {
          url: image.url,
          width: 1200,
          height: 630,
          alt: description,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${appName}`,
      description,
      images: [image.url],
    },
  };
}
