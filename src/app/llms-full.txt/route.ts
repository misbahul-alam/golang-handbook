import { docsLlms } from '@/lib/source';
import { absolutizeDocsLinks } from '@/lib/llms';

export const revalidate = false;

export async function GET() {
  const response = await docsLlms.serve('/llms-full.txt');
  const body = (await response?.text()) ?? '';

  return new Response(absolutizeDocsLinks(body), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
