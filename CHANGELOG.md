# Changelog

## Unreleased

- Settings people give the plugin (an API key, a login), declared in `app/lib/settings.ts`. A
  setup page puts them in the install link; Comic Universe 3.1 keeps them on that device and
  sends them in the `X-Comic-Universe-Config` header. The sample needs none, so nothing changes
  for it.

## 1.0.0

- Rebuilt for Comic Universe 3: a plugin is now a Next.js HTTP API (search, details, chapters,
  pages and metadata endpoints) instead of an npm package loaded by the app.
- Works out of the box with sample data in `app/lib/source.ts`; `app/lib/plugin.ts` holds the
  plugin's name, tag, languages and capabilities.
- The version reported to the app comes from `package.json`.
