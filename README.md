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
3. **`app/lib/site.ts`**: what the home page says: a short description (in every language
   the page comes in, see below), the site you read from (credited in the footer as "not
   affiliated with…") and your repository.
4. Replace `public/icon.svg` with your plugin's icon.
5. Run it: `npm install`, then `npm run dev` and open http://localhost:3000.

The routes in `app/api` only translate HTTP to and from `source.ts`; you rarely need to touch them.

## API

All under `/api`, `POST` with a JSON body unless noted. The app calls these and nothing else.
CORS is open (`proxy.ts`) so the endpoints can be tried from a browser and `/swagger`.

| Endpoint | Body | Returns |
| --- | --- | --- |
| `GET metadata` | | the plugin description from `plugin.ts` |
| `search` | `{ search, languageCodes? }` | `ComicSummary[]` |
| `getList` | `{}` | `ComicSummary[]` (shown before searching) |
| `getDetails` | `{ siteId }` | `ComicDetails` (404 if unknown) |
| `getChapters` | `{ siteId }` | `Chapter[]` |
| `getPages` | `{ chapterSiteId }` | `Page[]` |
| `getFiles` | `{ chapterSiteId }` | `{ files: ChapterFile[] }` (only with `features.files`, see below) |

`/swagger` shows the OpenAPI description (`app/api/openapi/route.ts`).

### Chapters as files

If your source gives whole files instead of page images, set `files: true` in `features`
(`plugin.ts`) and answer `getFiles`. The app (3.1 or later) downloads the file, shows its pages
while it arrives, in the same reader, and can keep it for reading offline.

```json
{ "files": [
  { "url": "https://files.example.com/chapter-1.cbz" },
  { "magnet": "magnet:?xt=urn:btih:…", "paths": ["Volume 1/Chapter 1.cbz"] },
  { "torrent": "https://example.com/pack.torrent", "paths": ["1/001.jpg", "1/002.jpg"] }
] }
```

- Each entry is another place to get **the same chapter**, tried in order (10 at most): put a
  direct link before a torrent. Someone who keeps torrents to Wi-Fi gets the link on mobile data.
- **Formats:** CBZ/ZIP, CB7/7z, CBT/TAR and PDF, recognized by their content, or a torrent's loose
  images. CBR/RAR isn't supported.
- **Links** are public `https`, at most 4 GB. A server that answers `Range` requests lets people
  read before the download ends. A link may expire: the app asks `getFiles` again when needed.
- **Torrents:** `paths` picks the chapter's files, written without the torrent's own name; without
  it the app downloads everything. The app
  stops sharing when the download ends and takes no incoming connections.
- An API key for a debrid service belongs in the settings (`app/lib/settings.ts`).
- Apps before 3.1 never call `getFiles`. Also answer `getPages` if you want them to read.

## Installing it in the app

The home page follows the Comic Universe website's look and has an **Add to Comic
Universe** button. It opens `comic-universe://plugin/install?url=<origin>/api`; people can also
paste the site's address in the app's Plugins window. Either way the app reads `/api/metadata`
itself and shows the plugin's name, version, address and capabilities before saving anything.
Any name or tag in the link is ignored.

## Home page languages

The home page comes in English and in every language your plugin's content is in
(`languageCodes` in `plugin.ts`, by language: `pt-br` and `pt-pt` share the Portuguese page).
Pages live at `/en`, `/pt`, and so on; `/` sends visitors to their browser's language when the
page has it, and to English otherwise.

The page's text is in `app/i18n/dictionaries`, already written in English, Portuguese, Spanish,
French, German, Italian, Russian and Japanese. For another language, copy `en.ts`, translate it
and list it in `app/i18n/locales.ts`. The build stops and names the language if a dictionary or
a `site.ts` description is missing, so a plugin can't ship a page in fewer languages than it
serves.

## What the app requires

Comic Universe checks every plugin, so a plugin that breaks these rules won't install or load:

- **A public https address with a domain name.** No IP addresses, local or private hosts, logins
  in the address, or `?query` / `#fragment`.
- **A unique `tag` that never changes.** It says what the plugin is; the address only says where.
  If a person already has a plugin with that tag at another address, the app asks whether this is
  its new address. Built-in plugins (AniList) can't be replaced.
- **JSON answers** with a JSON `Content-Type`, at most 16 MB. The app gives up after 10 seconds
  to connect and 30 seconds to answer. Request bodies are at most 64 KB.
- **Plain data.** Answers are cleaned before the app uses them: strings longer than 50,000
  characters, lists longer than 20,000 items, objects with more than 500 keys and anything nested
  deeper than 12 levels are cut; keys longer than 100 characters and `__proto__`, `constructor`
  and `prototype` are dropped; control characters are stripped; links with schemes such as
  `javascript:`, `data:`, `file:` or the app's own, and links to local or private hosts, are
  removed. Use https for everything, images included.
- **Public image hosts.** Pages and covers are loaded through the app, which refuses local and
  private addresses too.
- **Settings, if the plugin needs them** (an API key, a login). Declare them in
  `app/lib/settings.ts`; leave `fields` empty if it needs none. The setup page (`/<lang>/setup`)
  puts them in the install link, `comic-universe://plugin/install?url=<address>&config=<value>`,
  and `/api/metadata` adds `setup: { url, required }`. The app keeps the value on that device
  only (it never syncs and never reaches the Comic Universe website) and sends it unchanged in
  the `X-Comic-Universe-Config` header of every call to this address. The value is at most
  4,096 characters of printable ASCII without spaces (the template uses base64url JSON), and the
  setup page must be on the plugin's own site (same scheme, host and port). With settings
  attached, the app never follows a redirect, so answer from the address itself. Read them with
  `currentSettings()`; until required ones are set, the template answers 401. On another device,
  or in an app before 3.1, the plugin installs without settings: the app shows "Needs setup" and
  a button to this page.

## Moving to another address

Comic Universe 3.0.1 and later follow a plugin that moves, keeping people's comics, progress,
downloads and settings. Both addresses have to say so, so nobody can take over a plugin:

1. Deploy the plugin at the new address with the same `tag`, and in `app/lib/plugin.ts` set
   `address` to the new one and `previousAddresses` to every one it had.
2. Keep the old address answering with the same metadata. The easiest way is to have it pass
   requests on to the new one (a rewrite, not a redirect: the app doesn't follow redirects when it
   sends someone's settings).

Apps from 3.0.1 on ask each plugin when they open, and switch by themselves. Apps before 3.0.1 go on
using the old address, so keep it as long as you can. If it's already gone, people open the new
address's page and add it: the app asks them to confirm the new address.

## Versioning

The version the app shows comes from `package.json`. For a release: `npm version patch` (or
`minor` / `major`), add a `CHANGELOG.md` section, commit, `git push --follow-tags`, and deploy.
