import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { docsRoute, siteUrl } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
  plugins: [lucideIconsPlugin({ defaultIcon: 'BookOpen' })],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    const url = new URL(page.url, siteUrl).toString();
    const description = page.data.description ? `\n\n> ${page.data.description}` : '';

    return `# ${page.data.title}${description}\n\nCanonical URL: ${url}\n\n${await page.data.getText('processed')}`;
  },
});
