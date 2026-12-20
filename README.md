# Comic Universe Plugin Template

A starting point for [Comic Universe](https://github.com/comic-universe/comic-universe) 3 plugins.

A plugin is a small web service: Comic Universe calls its HTTP API to search for comics and to
load their chapters and pages. This template is a Next.js app that works as-is with sample data;
deploy it anywhere that runs Next.js (Vercel works out of the box).

## Make it yours

1. **`app/lib/plugin.ts`**: the plugin's name, unique `tag`, languages and capabilities
   (`metadata` for titles and covers, `content` for chapters and pages).
2. **`app/lib/source.ts`**: replace the sample functions with calls to your source. The types in
   that file are what the app expects. Images must be **https** (Android blocks plain http).
3. Run it: `npm install`, then `npm run dev` and open http://localhost:3000.

The routes in `app/api` only translate HTTP to and from `source.ts`; you rarely need to touch them.

## API

All under `/api`, `POST` with a JSON body unless noted. CORS is open (`proxy.ts`), as the app calls
the plugin from its webview.

| Endpoint | Body | Returns |
| --- | --- | --- |
| `GET metadata` | | the plugin description from `plugin.ts` |
| `search` | `{ search, languageCodes? }` | `ComicSummary[]` |
| `getList` | `{}` | `ComicSummary[]` (shown before searching) |
| `getDetails` | `{ siteId }` | `ComicDetails` (404 if unknown) |
| `getChapters` | `{ siteId }` | `Chapter[]` |
| `getPages` | `{ chapterSiteId }` | `Page[]` |
| `downloadChapter` | `{ chapter }` | `{ success }` |

`/swagger` shows the OpenAPI description (`app/api/openapi/route.ts`).

## Installing it in the app

The home page (`/`) has an **Install Plugin** button: it opens
`comic-universe://plugin/install?url=<origin>/api&metadataUrl=<origin>/api/metadata&name=…&tag=…`,
which adds the plugin to Comic Universe. You can also paste the plugin's URL in the app's Plugins
window.

## Versioning

The version the app shows comes from `package.json`. For a release: `npm version patch` (or
`minor` / `major`), add a `CHANGELOG.md` section, commit, `git push --follow-tags`, and deploy.
