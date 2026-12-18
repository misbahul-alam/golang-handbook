import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...baseOptions()}
      sidebar={{
        // Keep the sidebar compact; active branches open automatically.
        defaultOpenLevel: 0,
        prefetch: false,
      }}
    >
      {children}
    </DocsLayout>
  );
}
