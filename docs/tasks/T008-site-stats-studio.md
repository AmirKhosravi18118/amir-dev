# T008 — site + api: statistics that arrive, AK Studio as the only home

Status: ready | Depends: — | Est: 0.5d | PR 1 of 1

## Goal

Messages and statistics of amir-khosravi.de depend on AK Studio only, the
statistics really arrive, and the privacy policy says what the code does.

## Files (create/modify ONLY these)

- docs/tasks/T008-site-stats-studio.md, docs/OWNER-SETUP.md
- api/main.go, api/main_test.go, api/README.md, api/.env.example
- site/js/analytics.js, site/js/main.js
- site/i18n/de.json, site/i18n/en.json
- site/datenschutz.html, site/en/datenschutz.html
- site/tests/analytics.test.mjs
- .github/workflows/amir-site.yml

## Spec

1. The browser sends `{type, name, ts}` with `ts` in seconds. Before, it sent
   `{event, ts, path}` and the API answered 400 to every event.
2. New events: `page_view` on every page that loads `main.js`, `form_submit`
   after an accepted form. Nothing is sent with Do Not Track.
3. Events have their own limit of 30 per minute per IP.
4. Only one destination is left: `STUDIO2_INGEST_URL` with `INGEST_KEY_STUDIO`.
   `STUDIO_INGEST_URL` and `INGEST_KEY_AMIRSITE` are no longer read.
5. Inquiries older than 24 months are deleted once a day.
6. Privacy policy: page views, hashed IP address, csrf cookie.

## Verify (paste output in PR)

```bash
node site/tests/check-build.mjs
node --test site/tests/gallery-actions.test.cjs site/tests/analytics.test.mjs
bash site/scripts/guards.sh --self-test
bash scripts/check-ci-contract.sh
(cd api && go vet ./... && go test ./...)
```

## Out of scope

SMTP settings, texts and pictures about Nelurio, retry of failed forwards (the
inquiry stays in the site database).
