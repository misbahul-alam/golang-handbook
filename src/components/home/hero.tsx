import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SearchButton } from '@/components/shared/search-button';

const codeLines: Array<Array<{ text: string; className?: string }>> = [
  [
    { text: 'package ', className: 'text-fd-primary' },
    { text: 'main' },
  ],
  [],
  [
    { text: 'import ', className: 'text-fd-primary' },
    { text: '(' },
  ],
  [{ text: '    "fmt"' }],
  [{ text: '    "sync"' }],
  [{ text: ')' }],
  [],
  [
    { text: 'func ', className: 'text-fd-primary' },
    { text: 'main() {' },
  ],
  [{ text: '    var wg sync.WaitGroup' }],
  [
    { text: '    for i := ' },
    { text: '0', className: 'text-amber-600 dark:text-amber-400' },
    { text: '; i < ' },
    { text: '3', className: 'text-amber-600 dark:text-amber-400' },
    { text: '; i++ {' },
  ],
  [
    { text: '        wg.Add(' },
    { text: '1', className: 'text-amber-600 dark:text-amber-400' },
    { text: ')' },
  ],
  [
    { text: '        go func(n ' },
    { text: 'int', className: 'text-fd-primary' },
    { text: ') {' },
  ],
  [{ text: '            defer wg.Done()' }],
  [
    { text: '            fmt.Printf(' },
    { text: '"worker %d\\n"', className: 'text-emerald-700 dark:text-emerald-400' },
    { text: ', n)' },
  ],
  [{ text: '        }(i)' }],
  [{ text: '    }' }],
  [{ text: '    wg.Wait()' }],
  [{ text: '}' }],
];

export function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="grid-pattern pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-fd-primary/25 bg-fd-primary/10 px-3 py-1 text-xs font-medium text-fd-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Open-source Go documentation
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
            GoLang <span className="text-fd-primary">Handbook</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            A comprehensive guide to Go programming, standard library packages, and modern Go
            development. From your first <code className="font-mono text-sm">go run</code> to
            production-grade concurrent services.
          </p>

          <div className="mt-8 w-full max-w-md">
            <SearchButton />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/docs/getting-started/introduction"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              Start learning
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex h-10 items-center rounded-lg border bg-fd-background/80 px-4 text-sm font-medium backdrop-blur transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              Browse all topics
            </Link>
          </div>

          <dl className="mt-10 grid w-full max-w-lg grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl border bg-fd-background/70 p-3 backdrop-blur">
              <dt className="text-fd-muted-foreground">Chapters</dt>
              <dd className="mt-0.5 text-xl font-semibold">7</dd>
            </div>
            <div className="rounded-xl border bg-fd-background/70 p-3 backdrop-blur">
              <dt className="text-fd-muted-foreground">Guides</dt>
              <dd className="mt-0.5 text-xl font-semibold">100+</dd>
            </div>
            <div className="rounded-xl border bg-fd-background/70 p-3 backdrop-blur">
              <dt className="text-fd-muted-foreground">Third-party deps</dt>
              <dd className="mt-0.5 text-xl font-semibold">0</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl border bg-fd-card shadow-2xl shadow-black/5">
            <div className="flex items-center gap-2 border-b bg-fd-muted/60 px-4 py-2.5">
              <span className="size-3 rounded-full bg-red-400/80" />
              <span className="size-3 rounded-full bg-amber-400/80" />
              <span className="size-3 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-xs text-fd-muted-foreground">main.go</span>
            </div>
            <pre className="overflow-x-auto p-4 text-[13px] leading-6 sm:text-sm">
              <code className="font-mono">
                {codeLines.map((line, i) => (
                  <span key={i} className="block">
                    {line.length === 0
                      ? '\u00A0'
                      : line.map((part, j) => (
                          <span key={j} className={part.className}>
                            {part.text}
                          </span>
                        ))}
                  </span>
                ))}
              </code>
            </pre>
            <div className="border-t bg-fd-muted/40 px-4 py-2.5 font-mono text-xs text-fd-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400">$</span> go run main.go
              <span className="ml-3 text-fd-foreground/80">worker 2 · worker 0 · worker 1</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
