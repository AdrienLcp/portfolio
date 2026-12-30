# Operations

Everything needed to run this site without help: one page per action, each
with its prerequisites, the exact command, what a good run prints, and the
errors met most often.

| Action                        | Command             | Page                                                 |
| ----------------------------- | ------------------- | ---------------------------------------------------- |
| Deploy                        | `pnpm ship`         | [deploying.md](deploying.md)                         |
| Update the dependencies       | `pnpm deps:upgrade` | [updating-dependencies.md](updating-dependencies.md) |
| Look up the hosting           | —                   | [hosting.md](hosting.md)                             |
| Set or renew the CI's secrets | `pnpm secrets:sync` | [secrets.md](secrets.md)                             |
| A step broke                  | —                   | [troubleshooting.md](troubleshooting.md)             |

## Scripts

Every operation is one command; `--help` on any of them but `deps:upgrade`
(a chain of pnpm commands, which runs anyway) says what it does,
what it needs and how it exits. Exit codes: `0` done, `1` a step failed or
the state was refused (the message says which); `ci:watch` exits `2` on a bad
option and, with `--no-wait`, `3` on a run still going.

| Command                     | What it is for, and when                                                                                     | Writes                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `pnpm ship`                 | Push `main` and follow the CI run that deploys it; to deploy                                                 | pushes `main`                                         |
| `pnpm ci:watch [<sha>]`     | The CI run of a commit, job by job, and the failing log when it is red; after a push, or to read a failure   | nothing                                               |
| `pnpm secrets:sync`         | The CI's Cloudflare secrets, from Bitwarden; once, then after renewing the token                             | GitHub repository secrets                             |
| `pnpm deps:upgrade`         | Every dependency, pnpm and Biome's config to their latest; when updating them                                | `package.json`, the lockfile                          |
| `pnpm lighthouse [<path>…]` | Accessibility, best practices and SEO at 100 on every page of the built `dist`; before shipping a UI change  | `lighthouse-reports/` (ignored)                       |
| `pnpm cv:pdf`               | The CV's four PDFs, each checked to fit one A4 sheet; after a change to the CV's content, layout or photo    | `public/cv/*.pdf`                                     |
| `pnpm share:images`         | The link-preview card and the bitmap icons; after a change to `scripts/share-card.*` or `public/favicon.svg` | `public/og.png`, the touch icon, `favicon-96`, `.ico` |
| `pnpm coverage:read`        | Each showcased project's line coverage, read by running its `test:coverage` in the clone beside this one     | `src/features/projects/test-coverage-figures.ts`      |

## Where things live

| What                  | Where                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| The site              | https://adrienlcp.com — Cloudflare Worker `portfolio` (`cloudflare.config.ts`), deployed by CI ([hosting.md](hosting.md)) |
| Repository            | `AdrienLcp/portfolio` on GitHub; a push to `main` runs `.github/workflows/ci.yml`, which deploys it                       |
| Secrets               | The personal Bitwarden account, read at run time; never a file here: [secrets.md](secrets.md)                             |
| Bitwarden entry names | `scripts/operations/secret-entries.ts`                                                                                    |
| Hosting identifiers   | `scripts/operations/hosting.ts`                                                                                           |

## Tools on the machine

- Node 26 and pnpm through corepack (`corepack enable`), as `package.json` pins them.
- The GitHub CLI, `gh`, logged in (`gh auth status`) — `pnpm ship` uses it to
  follow the CI run. Without it, `pnpm ship` still pushes and prints the
  Actions page to watch.
- The Bitwarden CLI, `bw`, for `pnpm secrets:sync` only — [secrets.md](secrets.md).
