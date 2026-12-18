import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Tabs, Tab } from 'fumadocs-ui/components/tabs';
import { Steps, Step } from 'fumadocs-ui/components/steps';
import { Files, File, Folder } from 'fumadocs-ui/components/files';
import type { MDXComponents } from 'mdx/types';
import { InfoCard } from '@/components/docs/info-card';
import { PackageCard } from '@/components/docs/package-card';
import { RelatedTopics } from '@/components/docs/related-topics';
import { CodeExample } from '@/components/docs/code-example';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tabs,
    Tab,
    Steps,
    Step,
    Files,
    File,
    Folder,
    InfoCard,
    PackageCard,
    RelatedTopics,
    CodeExample,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
