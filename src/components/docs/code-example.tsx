import type { ReactNode } from 'react';
import { FileCode } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * Titled wrapper for a runnable example. The child is typically a fenced Go
 * code block, which keeps Fumadocs' syntax highlighting and copy button.
 */
export function CodeExample({
  title,
  filename,
  children,
  className,
}: {
  title?: string;
  filename?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'not-prose my-6 overflow-hidden rounded-xl border bg-fd-card',
        className,
      )}
    >
      {(title || filename) && (
        <figcaption className="flex flex-wrap items-center gap-2 border-b bg-fd-muted/40 px-4 py-2.5 text-xs">
          <FileCode className="size-3.5 text-fd-primary" aria-hidden="true" />
          {title && <span className="font-semibold text-fd-foreground">{title}</span>}
          {filename && (
            <span className="ml-auto font-mono text-fd-muted-foreground">{filename}</span>
          )}
        </figcaption>
      )}
      <div className="[&>figure]:my-0 [&>figure]:rounded-none [&>figure]:border-0">
        {children}
      </div>
    </figure>
  );
}
