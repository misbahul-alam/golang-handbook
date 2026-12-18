import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Link2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface RelatedTopic {
  title: string;
  /** Internal docs route, for example `/docs/fundamentals/slices`. */
  href: string;
  description?: ReactNode;
}

/**
 * Grid of related documentation pages. Links are validated during build by the
 * internal-link checker.
 */
export function RelatedTopics({
  links,
  title = 'Related topics',
  className,
}: {
  links: RelatedTopic[];
  title?: string;
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <section
      aria-label={title}
      className={cn('not-prose my-8 rounded-xl border bg-fd-muted/30 p-5', className)}
    >
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-fd-foreground">
        <Link2 className="size-4 text-fd-primary" aria-hidden="true" />
        {title}
      </h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-start justify-between gap-3 rounded-lg border bg-fd-background p-3 transition-colors hover:border-fd-primary/40 hover:bg-fd-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
          >
            <span className="min-w-0">
              <span className="block text-sm font-medium text-fd-foreground group-hover:text-fd-primary">
                {link.title}
              </span>
              {link.description && (
                <span className="mt-0.5 block text-xs leading-relaxed text-fd-muted-foreground">
                  {link.description}
                </span>
              )}
            </span>
            <ArrowRight
              className="mt-0.5 size-4 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
