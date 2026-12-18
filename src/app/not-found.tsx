import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-sm font-semibold text-fd-primary">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
        The page you are looking for does not exist or may have been moved. Try searching the handbook or
        return to the documentation overview.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
        >
          <Home className="size-4" aria-hidden="true" />
          Back to home
        </Link>
        <Link
          href="/docs"
          className="inline-flex h-10 items-center gap-2 rounded-lg border bg-fd-background px-4 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
        >
          <Search className="size-4" aria-hidden="true" />
          Browse documentation
        </Link>
      </div>
    </main>
  );
}
