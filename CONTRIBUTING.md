# Contributing to GoLang Handbook

Thanks for your interest in improving GoLang Handbook! This site is a community-maintained, open-source
reference for Go programming. Contributions of all sizes are welcome — fixing a typo, correcting a code
example, or writing a new guide.

## Ways to contribute

- **Report an issue** for incorrect, outdated, or unclear content.
- **Fix small problems directly** with a pull request (typos, broken links, clarified sentences).
- **Write or expand documentation pages** using the structure and style described below.
- **Suggest new topics** by opening an issue before writing a large page.

## Repository layout

- `content/docs/<chapter>/<page>.mdx` — documentation pages written in MDX.
- `content/docs/<chapter>/meta.json` — sidebar order and folder titles.
- `src/components/` — React components used on the homepage and inside MDX.
- `src/lib/` — source loader, shared site configuration, and layout options.
- `src/app/` — Next.js routes, metadata, search API, sitemap, robots, and OG images.

## Writing guidelines

1. **Use the existing page structure.** Most pages follow: overview, core concepts, syntax/API, practical
   examples, common mistakes, best practices, related topics, official references. Adapt when a topic does
   not need every section.
2. **Start with YAML frontmatter** containing `title` and a specific one-sentence `description`.
3. **No placeholder content.** Every page must be technically accurate and useful.
4. **Code examples must be valid Go.** Follow `gofmt` formatting and modern Go conventions:
   - Include imports and complete runnable `package main` examples where possible.
   - Prefer `any` over `interface{}`, `errors.Is`/`As`/`Join`, and the `slices`/`maps` packages.
   - Avoid deprecated APIs and unused imports or variables (Go treats them as compile errors).
   - Explain why code does something, not just what each line does.
5. **Verify third-party package information** against official repositories and documentation. Never invent
   APIs, versions, flags, or installation commands.
6. **Link only to existing routes.** Internal links use the path `/docs/<chapter>/<page>`. Run the link
   checker described below before opening a pull request.
7. **Use components already registered for MDX:** `Callout`, `Cards`, `Card`, `Tabs`, `Tab`, `Files`,
   `InfoCard`, `PackageCard`, `RelatedTopics`, and `CodeExample`.

## Adding a new page

1. Create `content/docs/<chapter>/<slug>.mdx` with frontmatter and content.
2. Add `<slug>` to the `pages` array in `content/docs/<chapter>/meta.json` at the desired position.
3. Add the page to any relevant `<RelatedTopics>` lists in nearby pages.
4. Run the checks below.

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The documentation is served at `/docs`.

## Checks before submitting a pull request

```bash
npm run types:check   # Next.js type generation + TypeScript checks
npm run build         # Production build (validates MDX, routes, and static params)
```

Additional checks:

- Verify internal links in any page you added or changed.
- Confirm code examples compile and follow `gofmt`.
- Test light and dark modes and a narrow mobile viewport if you changed UI components.
- Confirm search still finds your new page (search the title after a production build or in dev).

## Style conventions

- Use sentence case for headings unless a proper noun or product name requires capitalization.
- Use **bold** for UI labels and key terms on first mention.
- Keep paragraphs short and focused.
- Use tables for comparisons and common-mistakes lists.
- Write code comments sparingly and meaningfully.
- Do not use emojis in documentation content.

## Code of conduct

Be respectful, constructive, and generous with context in reviews. Feedback should focus on the content and
the code, never the person. Contributors of all experience levels are welcome.

## License

By contributing, you agree that your contributions are licensed under the same license as this repository.
