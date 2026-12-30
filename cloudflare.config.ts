import { defineConfig } from 'cf/config'

// Assets only: `cf deploy ./dist` uploads what `pnpm build:site` wrote,
// `_headers` and `_redirects` included.
export default defineConfig({
  worker: {
    assets: { notFoundHandling: '404-page' },
    compatibilityDate: '2026-12-30',
    domains: ['adrienlcp.com'],
    name: 'portfolio'
  }
})
