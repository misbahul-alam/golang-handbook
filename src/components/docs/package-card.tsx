import { ArrowUpRight, Package, Terminal } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface PackageCardProps {
  name: string;
  description: string;
  /** Official source repository URL. */
  repo: string;
  /** Official documentation URL. */
  docs: string;
  /** Installation command, e.g. `go get example.com/pkg@latest`. */
  install: string;
  /** Minimum or supported Go version, only when verified from official sources. */
  goVersion?: string;
  /** Current stable major version or release channel, only when verified. */
  version?: string;
  /** Import path. */
  importPath?: string;
  tags?: string[];
  className?: string;
}

/**
 * Summary card for third-party packages. Keeps repository, docs, install command
 * and verified version metadata in one consistent place.
 */
export function PackageCard({
  name,
  description,
  repo,
  docs,
  install,
  goVersion,
  version,
  importPath,
  tags,
  className,
}: PackageCardProps) {
  return (
    <section
      className={cn(
        'not-prose my-6 overflow-hidden rounded-xl border bg-fd-card text-sm',
        className,
      )}
      aria-label={`${name} package summary`}
    >
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
            <Package className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-fd-foreground">{name}</h3>
            <p className="mt-0.5 leading-relaxed text-fd-muted-foreground">{description}</p>
          </div>
        </div>

        {tags && tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border bg-fd-muted/50 px-2 py-0.5 text-[11px] font-medium text-fd-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <dl className="grid gap-x-6 gap-y-2 border-t pt-4 sm:grid-cols-2">
          {importPath && (
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
                Import path
              </dt>
              <dd className="mt-1 font-mono text-xs text-fd-foreground">{importPath}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
              Repository
            </dt>
            <dd className="mt-1">
              <a
                href={repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-fd-primary hover:underline"
              >
                Official GitHub repository
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
              Documentation
            </dt>
            <dd className="mt-1">
              <a
                href={docs}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-fd-primary hover:underline"
              >
                Official documentation
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
          {(goVersion || version) && (
            <>
              {goVersion && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
                    Go version
                  </dt>
                  <dd className="mt-1 text-fd-foreground">{goVersion}</dd>
                </div>
              )}
              {version && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
                    Release channel
                  </dt>
                  <dd className="mt-1 text-fd-foreground">{version}</dd>
                </div>
              )}
            </>
          )}
        </dl>
      </div>

      <div className="border-t bg-fd-muted/40 px-5 py-3">
        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">
          <Terminal className="size-3.5" aria-hidden="true" />
          Installation
        </p>
        <code className="block overflow-x-auto whitespace-pre font-mono text-xs text-fd-foreground">
          {install}
        </code>
      </div>
    </section>
  );
}
