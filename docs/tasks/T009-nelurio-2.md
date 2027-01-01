# T009 — site: show Nelurio 2

Status: ready | Depends: T007, release of Nelurio 2 | Est: 0.5d | PR 1 of 1

## Goal

The site describes and shows version 2 of Nelurio. Merge and deploy on the day
version 2 is live at app.nelurio.com, not before.

## Files (create/modify ONLY these)

- docs/tasks/T009-nelurio-2.md
- site/js/projects-data.js, site/i18n/de.json, site/i18n/en.json
- site/tools/build-en.mjs and the pages it writes
- site/projekte/nelurio/index.html
- site/img/nelurio.jpg, site/img/tiles/nelurio-\*, site/shots/nelurio/\*\*

## Spec

- No claim about AI functions: version 2 has none connected.
- Price: free. The structured data says the same.
- Links go to app.nelurio.com. The link to nelurio.com is gone, because that
  page still describes version 1.
- Nine pictures from the real app with invented data, in German.

## Verify (paste output in PR)

```bash
node site/tools/build-en.mjs && git diff --exit-code
node site/tests/check-build.mjs
node --test site/tests/gallery-actions.test.cjs
bash site/scripts/guards.sh --self-test
```

## Out of scope

The page nelurio.com itself.
