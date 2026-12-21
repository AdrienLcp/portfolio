# Operations

Everything needed to run this site without help: one page per action, each
with its prerequisites, the exact command, what a good run prints, and the
errors met most often.

| Action                  | Command             | Page                                                 |
| ----------------------- | ------------------- | ---------------------------------------------------- |
| Deploy                  | `pnpm ship`         | [deploying.md](deploying.md)                         |
| Update the dependencies | `pnpm deps:upgrade` | [updating-dependencies.md](updating-dependencies.md) |
| Look up the hosting     | —                   | [hosting.md](hosting.md)                             |
| Secrets                 | —                   | [secrets.md](secrets.md)                             |
| A step broke            | —                   | [troubleshooting.md](troubleshooting.md)             |

## Scripts

Every operation is one command; `--help` on `cv:pdf`, `share:images` and
`coverage:read` says what each does, what it needs and how it exits; `ship`
and `lighthouse` take no `--help` (on `ship` it pushes). Exit codes: `0` done, `1` a step
failed or the state was refused (the message says which).

| Command                     | What it is for, and when                                                                                     | Writes                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `pnpm ship`                 | Push `main` and follow the CI run and the Cloudflare Pages deploy; to deploy                                 | pushes `main`                                         |
| `pnpm deps:upgrade`         | Every dependency, pnpm and Biome's config to their latest; when updating them                                | `package.json`, the lockfile                          |
| `pnpm lighthouse [<path>…]` | Accessibility, best practices and SEO at 100 on every page of the built `dist`; before shipping a UI change  | `lighthouse-reports/` (ignored)                       |
| `pnpm cv:pdf`               | The CV's four PDFs, each checked to fit one A4 sheet; after a change to the CV's content, layout or photo    | `public/cv/*.pdf`                                     |
| `pnpm share:images`         | The link-preview card and the bitmap icons; after a change to `scripts/share-card.*` or `public/favicon.svg` | `public/og.png`, the touch icon, `favicon-96`, `.ico` |
| `pnpm coverage:read`        | Each showcased project's line coverage, read by running its `test:coverage` in the clone beside this one     | `src/features/projects/test-coverage-figures.ts`      |

## Where things live

| What                | Where                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| The site            | https://adrienlcp.com — Cloudflare Pages project `portfolio`, built and deployed by Cloudflare ([hosting.md](hosting.md)) |
| Repository          | `AdrienLcp/portfolio` on GitHub; a push runs `.github/workflows/ci.yml` and, on its own, a Cloudflare Pages build         |
| Secrets             | None: see [secrets.md](secrets.md)                                                                                        |
| Hosting identifiers | `scripts/operations/hosting.ts`                                                                                           |

## Tools on the machine

- Node 26 and pnpm through corepack (`corepack enable`), as `package.json` pins them.
- The GitHub CLI, `gh`, logged in (`gh auth status`) — `pnpm ship` uses it to
  follow the CI run and the Cloudflare Pages check. Without it, `pnpm ship`
  still pushes and prints the pages to watch.
