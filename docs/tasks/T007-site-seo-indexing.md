# T007 — site: make amir-khosravi.de fully indexable

Status: ready | Est: 0.5d | PR 1

## Goal

Every main page of `site/` can be crawled, understood and indexed by Google.

## Files

- `site/**` (generated pages, catalogs, tile images, tools, checks)
- `infra/amir-khosravi.de.Caddyfile` (reference vhost: 404 status, 301 redirects)

## Spec

- Project tiles are prerendered links, not JS-only buttons. The gallery still opens on click.
- `site/tools/build-en.mjs` owns head tags, JSON-LD, tiles, case-study list and related projects.
  Edit the catalogs or the tool and re-run it, never the generated blocks.
- `qr.html` and `404.html` are `noindex` and stay out of the sitemap.
- Search Console token: `GOOGLE_VERIFICATION` in `site/tools/build-en.mjs`.
- `offers` in JSON-LD only where the price is visible on the page.

## Verify

```bash
node site/tools/build-en.mjs && node site/tools/build-sitemap.mjs
node site/tests/check-build.mjs
bash site/scripts/guards.sh --self-test
caddy validate --config infra/amir-khosravi.de.Caddyfile --adapter caddyfile
```

## Out of scope

Deploying to the VPS, Search Console account steps, new landing-page copy.
