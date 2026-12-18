import type { ReactNode } from 'react';
import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/cn';

const tones = {
  info: {
    icon: Info,
    className: 'border-fd-primary/25 bg-fd-primary/5',
    iconClassName: 'text-fd-primary',
  },
  tip: {
    icon: Lightbulb,
    className: 'border-emerald-500/25 bg-emerald-500/5',
    iconClassName: 'text-emerald-600 dark:text-emerald-400',
  },
  warning: {
    icon: TriangleAlert,
    className: 'border-amber-500/30 bg-amber-500/5',
    iconClassName: 'text-amber-600 dark:text-amber-400',
  },
} as const;

export interface InfoCardProps {
  title: string;
  tone?: keyof typeof tones;
  children: ReactNode;
  className?: string;
}

/**
 * Compact highlighted card for summaries, version notes and key takeaways in MDX.
 */
export function InfoCard({ title, tone = 'info', children, className }: InfoCardProps) {
  const { icon: Icon, className: toneClassName, iconClassName } = tones[tone];

  return (
    <aside
      className={cn(
        'not-prose my-6 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed',
        toneClassName,
        className,
      )}
    >
      <Icon className={cn('mt-0.5 size-5 shrink-0', iconClassName)} aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="font-semibold text-fd-foreground">{title}</p>
        <div className="text-fd-muted-foreground [&_a]:font-medium [&_a]:text-fd-primary [&_a]:underline [&_a]:underline-offset-2 [&_code]:font-mono [&_code]:text-xs [&_code]:text-fd-foreground">
          {children}
        </div>
      </div>
    </aside>
  );
}
