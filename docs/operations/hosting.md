# Hosting

One Cloudflare Worker with no code serves the built `dist/` as static assets.
All of it is declared in `cloudflare.config.ts`; the response headers are in
`public/_headers`, the redirects of old addresses in `public/_redirects`.

| Piece           | Provider                                | Identifier                                                              |
| --------------- | --------------------------------------- | ----------------------------------------------------------------------- |
| The site        | Cloudflare Workers, account `431a5290…` | `portfolio` (`name`); an unknown address answers `404.html` with a 404  |
| Its address     | Custom domain, zone `adrienlcp.com`     | the apex `adrienlcp.com` (`domains`), its DNS record kept by Cloudflare |
| The other hosts | Redirect rules, zone `adrienlcp.com`    | `www.adrienlcp.com` and `http://` answer 301 to `https://adrienlcp.com` |

The redirect rules are set in the Cloudflare dashboard, not in this repository.
The CI secrets that let GitHub deploy to Cloudflare are covered in
[secrets.md](secrets.md).

The deploy job runs `pnpm build:site`: `pnpm build` (type-check, client, server
entry, prerender), then Storybook into `dist/storybook`, served at
https://adrienlcp.com/storybook/.

Hashed files are revalidated, never `immutable`: while a deploy spreads, a new
file's address can answer the 404 page, which a browser would then keep.

## See it as Cloudflare serves it

After `pnpm build`, the Workers runtime on the built `dist`, with its headers,
redirects and 404 page:

```powershell
pnpm preview:worker --port 8790
```

Expected: `Local: http://127.0.0.1:8790/`. The end-to-end journeys and
Lighthouse start the same command on ports of their own.

## Create or recreate it

Nothing to run apart from a deploy: it creates the Worker if it is missing,
its custom domain and the DNS record. After deleting the Worker by mistake,
re-run the last CI run (`gh run rerun <id>`). The domain answers once its
certificate is issued, a few minutes after the first deploy.

## Deploy by hand

The last resort, when CI cannot deploy: from a clean clone of `main` only (it
ships whatever the folder holds). Unlock first ([secrets.md](secrets.md),
_Unlocking_), then in that terminal:

```powershell
pnpm install --frozen-lockfile; pnpm build:site
```

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = "431a529079f2d76802b95056e39950f0"; $env:CLOUDFLARE_API_TOKEN = bw get password "Cloudflare Pages token"; pnpm exec cf deploy ./dist
```

Close the terminal afterwards: it holds the token.

## Common errors

| Message                                       | Fix                                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| A `Bitwarden …` message                       | See [secrets.md](secrets.md).                                                                                                                |
| `Authentication error [code: 10000]`          | The Cloudflare token lacks a permission listed in [secrets.md](secrets.md), or expired: renew it.                                            |
| A record for `adrienlcp.com` already exists   | Another record holds the name: dashboard → _adrienlcp.com → DNS → Records_, delete it, deploy again.                                         |
| The site answers `522` or a certificate error | The certificate is not issued yet: wait ten minutes. Still failing: dashboard → _Workers & Pages → portfolio → Settings → Domains & Routes_. |
