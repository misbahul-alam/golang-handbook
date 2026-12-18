import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { learningPath } from './sections';

export function LearningPath() {
  return (
    <ol className="relative grid gap-4 md:grid-cols-5">
      {learningPath.map((item) => (
        <li key={item.step} className="relative flex">
          <Link
            href={item.href}
            className="group flex w-full flex-col gap-3 rounded-xl border bg-fd-background p-5 transition-colors hover:border-fd-primary/40 hover:bg-fd-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-full border border-fd-primary/30 bg-fd-primary/10 font-mono text-sm font-semibold text-fd-primary">
              {item.step}
            </span>
            <span className="text-sm font-semibold leading-snug">{item.title}</span>
            <span className="text-xs leading-relaxed text-fd-muted-foreground">
              {item.description}
            </span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-medium text-fd-primary opacity-0 transition-opacity group-hover:opacity-100">
              Continue
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
