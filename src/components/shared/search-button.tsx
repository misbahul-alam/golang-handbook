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
        'group inline-flex h-10 w-full items-center gap-2.5 rounded-md border border-fd-border bg-transparent px-3 text-left text-sm text-fd-muted-foreground transition-colors hover:border-fd-primary/40 hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring',
        className,
      )}
    >
      <Search className="size-4 shrink-0" aria-hidden="true" />
      <span className="flex-1">Search the handbook...</span>
      <kbd className="hidden items-center gap-0.5 rounded-sm border border-fd-border bg-fd-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-fd-muted-foreground sm:inline-flex">
        <span className="text-[11px]">⌘</span>K
      </kbd>
    </button>
  );
}
