/** The home page's text in English. Other languages copy this shape (see Dictionary). */
export const en = {
  meta: { title: '{name} · Comic Universe plugin' },
  header: { plugin: 'Plugin', getApp: 'Get the app', language: 'Language' },
  hero: { badge: 'Comic Universe plugin', contentFrom: 'Content from {source}' },
  add: {
    title: 'Add it to the app',
    lead: 'With Comic Universe installed, this button opens it and asks you to confirm.',
    button: 'Add to Comic Universe',
    nothingOpened: 'Nothing opened? {install} first, or paste the address below in the app.',
    install: 'Install Comic Universe',
    byHand: 'Or add it by hand',
    steps: [
      'In Comic Universe, open the menu and choose Plugins.',
      'Paste the address and press Add.',
      'The app shows what this plugin is. Check it, then add it.'
    ],
    copy: 'Copy',
    copied: 'Copied'
  },
  builtIn: {
    title: 'Already in the app',
    body: 'This plugin comes with Comic Universe, so there’s nothing to add. It’s on as soon as you sign in, on every device.',
    badge: 'Built in'
  },
  does: {
    title: 'What it does',
    metadataTitle: 'Titles and covers',
    metadataBody: 'Search, descriptions and covers for {types}.',
    contentTitle: 'Chapters to read',
    contentBody: 'Chapter lists and pages, opened in the app’s reader.',
    languages: 'Languages',
    contentTypes: { comic: 'comics', manga: 'manga' }
  },
  dev: {
    title: 'For developers',
    lead: 'The app calls these under {api}.',
    reference: 'API reference',
    endpoints: {
      metadata: 'What this plugin is',
      search: 'Find titles',
      getList: 'Titles to show before searching',
      getDetails: 'A title’s description and cover',
      getChapters: 'A title’s chapters',
      getPages: 'A chapter’s pages'
    }
  },
  footer: {
    tagline: 'A plugin for Comic Universe. Not affiliated with {source}.',
    website: 'Comic Universe',
    plugins: 'Plugins',
    contentPolicy: 'Content policy',
    source: 'Source code'
  },
  notFound: { title: 'Page not found', back: 'Back to the plugin' }
}

type Widen<T> = T extends string
  ? string
  : T extends readonly string[]
    ? string[]
    : { [K in keyof T]: Widen<T[K]> }

/** Every language has every text: TypeScript reports one that's missing. */
export type Dictionary = Widen<typeof en>
