import { docsLlms } from '@/lib/source';
import { absolutizeDocsLinks } from '@/lib/llms';
import { appDescription, appName, githubRepoUrl, siteUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET() {
  const response = await docsLlms.serve('/llms.txt');
  const generated = (await response?.text()) ?? '';
  const list = generated.replace(/^# .*\n\n?/, '').trim();
  const markdownExample = new URL('/docs/getting-started/introduction.md', siteUrl).toString();

  const parts = [
    `# ${appName}`,
    '',
    `> ${appDescription}`,
    '',
    'Golang Handbook is a free, open-source guide to Go. It covers installation, the language fundamentals, concurrency, the standard library, essential third-party packages, testing and best practices.',
    '',
    `- Website: ${siteUrl}`,
    `- Full text: ${new URL('/llms-full.txt', siteUrl).toString()}`,
    `- Page Markdown: append \`.md\` to any page URL, for example ${markdownExample}`,
    `- Source: ${githubRepoUrl}`,
    '',
    'Every page is self-contained. Use the links below to find the page that answers a question, or fetch the full text when you need the whole handbook.',
    '',
    absolutizeDocsLinks(list),
    '',
  ];

  return new Response(parts.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
