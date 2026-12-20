import { generateOGImage } from 'fumadocs-ui/og';
import { appDescription, appName } from '@/lib/shared';

export const revalidate = false;

export function GET() {
  return generateOGImage({
    title: 'Learn Go one page at a time',
    description: appDescription,
    site: appName,
  });
}
