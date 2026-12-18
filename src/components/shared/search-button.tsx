'use client';

import { Search } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { cn } from '@/lib/cn';

/**
 * Opens the built-in Fumadocs search dialog. Keyboard shortcut is handled by
 * Fumadocs' SearchProvider (Cmd/Ctrl + K).
 */
export function SearchButton({ className }: { className?: string }) {
  const { enabled, setOpenSearch } = useSearchContext();

  if (!enabled) return null;

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      aria-label="Search documentation"
      className={cn(
        'group inline-flex h-11 w-full items-center gap-2.5 rounded-lg border bg-fd-background/80 px-3.5 text-sm text-fd-muted-foreground shadow-sm backdrop-blur transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring',
        className,
      )}
    >
      <Search className="size-4 shrink-0" aria-hidden="true" />
      <span className="flex-1 text-left">Search documentation...</span>
      <kbd className="hidden items-center gap-0.5 rounded border bg-fd-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-fd-muted-foreground sm:inline-flex">
        <span className="text-xs">⌘</span>K
      </kbd>
    </button>
  );
}
