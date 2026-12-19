# GoLang Handbook

A comprehensive, open-source Go documentation site built with [Next.js](https://nextjs.org) and
[Fumadocs](https://fumadocs.dev). It covers Go fundamentals, concurrency, the standard library, essential
third-party packages, testing, and best practices — with practical, runnable examples throughout.

## Features

- **100+ documentation pages** organized into seven chapters:
  Getting Started, Fundamentals, Concurrency, Standard Library, Essential Packages, Testing, and Best Practices.
- **Built-in search** powered by Fumadocs (`createFromSource` + `zbsearch`), searching titles, descriptions, and
  documentation content. Press `⌘K` / `Ctrl K`.
- **Homepage** with a minimal landing page under the default Fumadocs home layout.
- **Documentation UX** with Fumadocs sidebar navigation, table of contents, previous/next links, copy
  markdown, view-on-GitHub, and default syntax highlighting.
- **Light and dark themes**, responsive layout, accessible contrast.
- **SEO** metadata, Open Graph and Twitter cards, generated OG images, `sitemap.xml`, and `robots.txt`.
- **LLM-friendly endpoints** (`/llms.txt`, `/llms-full.txt`, `/docs/<page>.md`) via Fumadocs.

## Tech stack

- Next.js 16 (App Router)
- Fumadocs 17 (`fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx`)
- React 19, TypeScript, Tailwind CSS 4
- `lucide-react` icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Documentation starts at `/docs`.

Other scripts:

```bash
npm run build         # Production build
npm run start         # Serve the production build
npm run types:check   # Generate Next.js types and run tsc --noEmit
```

## Project structure

```text
content/docs/                 Documentation content (MDX + meta.json navigation)
├── index.mdx                 Documentation overview page
├── getting-started/          Installation, toolchain, modules, project structure
├── fundamentals/             Language basics: types, functions, slices, interfaces, generics, ...
├── concurrency/              Goroutines, channels, sync primitives, context, patterns
├── standard-library/         Practical guides to Go's standard library
├── essential-packages/       Third-party packages for production Go
├── testing/                  Unit, integration, benchmark, fuzz, mocking, coverage
└── best-practices/           Idiomatic Go, naming, performance, memory, code review

src/
├── app/
│   ├── (home)/               Homepage layout and page
│   ├── api/search/route.ts   Search route handler
│   ├── docs/                 Docs layout and catch-all page route
│   ├── og/docs/[...slug]/    Generated Open Graph images
│   ├── llms*.txt, llms.mdx/  LLM-friendly markdown endpoints
│   ├── layout.tsx            Root layout, Inter font, metadata
│   ├── global.css            Tailwind + default Fumadocs styles
│   ├── sitemap.ts            Sitemap
│   └── robots.ts             robots.txt
├── components/
│   ├── docs/                 InfoCard, PackageCard, RelatedTopics, CodeExample
│   └── mdx.tsx               Global MDX component registry
└── lib/
    ├── source.ts             Fumadocs source loader + LLM text generation
    ├── shared.ts             Site metadata, GitHub config, image URLs
    ├── layout.shared.tsx     Shared navigation options
    └── cn.ts                 Class name helper
```

## Site configuration

- **GitHub repository**: edit `gitConfig` in `src/lib/shared.ts`.
- **Public site URL** (metadata, sitemap, robots): set the `NEXT_PUBLIC_SITE_URL` environment variable.
  Defaults to `https://golang-handbook.pages.dev`.

## Deployment

The site is a standard Next.js App Router application. It can be deployed to Vercel, or to Cloudflare Workers
with the OpenNext adapter. The search API route, OG image route, and LLM endpoints require a Next.js server
runtime (or a platform that supports route handlers); they are not compatible with `output: 'export'` as-is.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for writing guidelines and the checks to run before opening a pull
request.

## License

See the repository for license details.
