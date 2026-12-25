# CLAUDE.md

Guidance for AI coding agents (Claude Code, Codex, ...) working in this
repository. `AGENTS.md` is a symlink to this file. The README is for plugin
users and authors; this file is the working rules.

## What this is

This is the template for [Comic Universe](https://github.com/comic-universe/comic-universe) plugins.
A plugin is a small web service: the app calls its HTTP API to search for comics and load
their chapters and pages. It works as-is with sample comics; plugin authors copy it and replace `app/lib/source.ts`, `plugin.ts`, `site.ts` and the icon.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.

## Layout

- `app/api/<endpoint>/route.ts`: `metadata` (GET) and `search`, `getList`,
  `getDetails`, `getChapters`, `getPages`, `getFiles` (POST, JSON). `openapi` describes
  them; `/swagger` shows it.
- `app/lib/plugin.ts`: who the plugin is (name, tag, version from
  `package.json`, capabilities, languages), served unchanged at
  `/api/metadata`. The app saves the plugin from this answer.
- `app/lib/site.ts`: the home page's text (description in each language, the
  source site, the repository).
- `app/lib/source.ts` (sample data: what plugin authors replace) and `app/lib/http.ts`.
- `app/lib/settings.ts`: what people give the plugin (API keys, logins), empty
  in the sample. `setup.ts` encodes and reads them, `requestSettings.ts` gives
  a route its request's settings; `app/[lang]/setup` is the setup page.
- The home page: `app/[lang]/` (one page per language), `app/components/home`,
  `app/components/sky`, `app/i18n`, `app/globals.css`, `app/fonts.ts`.
  `proxy.ts` sets CORS on `/api` and sends other paths to `/<language>`;
  `app/swagger/layout.tsx` gives the API reference its own root layout.

## Commands

Use Node 26 (`nvm use 26`).

```sh
npm ci
npm run dev                  # http://localhost:3000
npm run build
npx eslint app proxy.ts
npx tsc --noEmit
```

## Hard rules

* **Follow what the app requires** (the README's "What the app requires"
  lists it): a public `https` address with a domain name, JSON
  answers within the size and time limits, plain data, https images. The app
  refuses plugins that break these and cleans every answer.
* **Only these seven endpoints.** The app calls nothing else and refuses other
  actions; don't add endpoints the app doesn't use. `getFiles` is only called
  with `features.files` (app 3.1 or later), for sources that give whole files
  (a link or a torrent); the sample leaves it off, so its metadata is unchanged.
* **Never change the tag.** It says what the plugin is. The address can move
  (`address` and `previousAddresses` in `plugin.ts`, README "Moving to another
  address"), but the old one has to go on answering: apps before 3.0.1 only know
  that one.
* **`/api/metadata` stays the same** unless the plugin really changes. After a
  change, compare it with the live one.
* **The home page comes in English and in every language the plugin serves**
  (`languageCodes` in `plugin.ts`, by base language: `pt-br` is the `pt`
  page). The text is in `app/i18n/dictionaries`; the description in
  `site.ts`. The build stops if one is missing.
* **The home page code is shared.** `app/[lang]`, `app/components/home`,
  `app/components/sky`, `app/i18n`, `app/globals.css`, `app/fonts.ts`,
  `app/swagger/layout.tsx`, `app/lib/setup.ts`, `app/lib/requestSettings.ts`
  and `proxy.ts` are the same in the template and
  every plugin: change them in the template first, then copy them over. Their
  look follows the website's (`src/app/globals.css` there).
* **Settings stay between the person and the plugin.** The setup page puts
  them in the install link and nowhere else: never send them to this site,
  store them in the browser, log them or put them in an answer. They arrive in
  `X-Comic-Universe-Config` (read with `currentSettings()`); answer from the
  plugin's address itself, since the app won't follow a redirect with them.
  Without the required ones, answer 401: an app before 3.1, or another device,
  installs the plugin without settings.
* **Content policy:** no links to, or mentions of, unauthorized copies. The
  page credits the source and says the plugin isn't affiliated with it.
* **License: MIT** (`LICENSE`).
* **Commits** end with the co-author line the session gives you. Ask the
  maintainer before pushing, tagging or deploying.
* **This is where plugins start,** so changes here reach every future plugin. Keep the README (for plugin authors) in step with the code, especially "What the app requires", which must match the app's checks (`src-tauri/src/plugins/` in the app).

## Testing in the app

Run `npm run dev`, then in a debug build of the app (`npm run tauri dev` in the
app repository) paste `http://localhost:3000` in the Plugins window: debug
builds accept local and `http` addresses, release builds only public `https`
ones.

## Branches

`master` is what's released and deployed, `staging` holds the next release.
New work goes on a feature branch from `staging` and merges into it; a
release merges `staging` into `master` (or cherry-picks from it), tags the
version there, and merges `master` back into `staging`. Delete feature
branches once merged. Only the maintainer merges into `master`, tags, pushes
and deploys.

## Releases

`npm version patch` (or `minor` / `major`), a section in `CHANGELOG.md`,
commit, `git push --follow-tags`. The version the app shows comes from
`package.json`. Plugin authors deploy their copy anywhere that runs Next.js; the template itself isn't deployed.
