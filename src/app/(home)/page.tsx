import Link from "next/link";
import { githubRepoUrl } from "@/lib/shared";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col justify-center px-4 py-24 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl">Golang Handbook</h1>
      <p className="mx-auto mt-4 max-w-xl text-fd-muted-foreground">
        Learn Go from the basics to real-world services, with runnable examples
        and clear explanations.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/docs"
          className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
        >
          Read the documentation
        </Link>
        <Link
          href={githubRepoUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
        >
          GitHub
        </Link>
      </div>
    </div>
  );
}
