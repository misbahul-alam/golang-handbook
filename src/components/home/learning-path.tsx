import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { learningPath, tasks } from './sections';

export function LearningPath() {
  return (
    <ol className="border-t border-fd-border">
      {learningPath.map((item) => (
        <li key={item.step} className="border-b border-fd-border last:border-b-0">
          <Link
            href={item.href}
            className="group grid grid-cols-[2rem_1fr] gap-x-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fd-ring"
          >
            <span className="pt-1 font-mono text-[11px] text-fd-muted-foreground">
              {String(item.step).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-[15px] font-medium underline-offset-4 group-hover:underline">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">{item.description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function TaskList() {
  return (
    <ul className="mt-10 grid gap-x-12 border-t border-fd-border sm:grid-cols-2">
      {tasks.map((task) => (
        <li key={task.href} className="border-b border-fd-border">
          <Link
            href={task.href}
            className="group flex items-start justify-between gap-4 py-5 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fd-ring"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground/80">
                {task.category}
              </span>
              <h3 className="mt-1 font-serif text-xl leading-snug underline-offset-4 group-hover:underline">
                {task.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">
                {task.description}
              </p>
            </div>
            <ArrowRight
              className="mt-1.5 size-4 shrink-0 text-fd-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
