import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, contributingUrl, githubRepoUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
      url: '/',
    },
    githubUrl: githubRepoUrl,
    links: [
      {
        text: 'Documentation',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Contributing',
        url: contributingUrl,
        external: true,
      },
    ],
  };
}
