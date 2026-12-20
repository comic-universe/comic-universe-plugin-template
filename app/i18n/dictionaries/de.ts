import type { Dictionary } from './en'

export const de: Dictionary = {
  meta: { title: '{name} · Comic-Universe-Plugin' },
  header: { plugin: 'Plugin', getApp: 'App holen', language: 'Sprache' },
  hero: { badge: 'Comic-Universe-Plugin', contentFrom: 'Inhalte von {source}' },
  add: {
    title: 'Zur App hinzufügen',
    lead: 'Ist Comic Universe installiert, öffnet dieser Button die App und fragt nach deiner Bestätigung.',
    button: 'Zu Comic Universe hinzufügen',
    nothingOpened: 'Nichts passiert? {install} zuerst, oder füge die Adresse unten in der App ein.',
    install: 'Installiere Comic Universe',
    byHand: 'Oder von Hand hinzufügen',
    steps: [
      'Öffne in Comic Universe das Menü und wähle Plugins.',
      'Füge die Adresse ein und tippe auf Hinzufügen.',
      'Die App zeigt, was dieses Plugin ist. Prüfe es und füge es hinzu.'
    ],
    copy: 'Kopieren',
    copied: 'Kopiert'
  },
  builtIn: {
    title: 'Schon in der App',
    body: 'Dieses Plugin ist in Comic Universe enthalten, du musst nichts hinzufügen. Es ist aktiv, sobald du dich anmeldest, auf jedem Gerät.',
    badge: 'Integriert'
  },
  does: {
    title: 'Was es kann',
    metadataTitle: 'Titel und Cover',
    metadataBody: 'Suche, Beschreibungen und Cover für {types}.',
    contentTitle: 'Kapitel zum Lesen',
    contentBody: 'Kapitellisten und Seiten, geöffnet im Reader der App.',
    languages: 'Sprachen',
    contentTypes: { comic: 'Comics', manga: 'Manga' }
  },
  dev: {
    title: 'Für Entwickler',
    lead: 'Die App ruft diese Endpunkte unter {api} auf.',
    reference: 'API-Referenz',
    endpoints: {
      metadata: 'Was dieses Plugin ist',
      search: 'Titel suchen',
      getList: 'Titel, die vor der Suche erscheinen',
      getDetails: 'Beschreibung und Cover eines Titels',
      getChapters: 'Kapitel eines Titels',
      getPages: 'Seiten eines Kapitels'
    }
  },
  footer: {
    tagline: 'Ein Plugin für Comic Universe. Nicht mit {source} verbunden.',
    website: 'Comic Universe',
    plugins: 'Plugins',
    contentPolicy: 'Inhaltsrichtlinie',
    source: 'Quellcode'
  },
  notFound: { title: 'Seite nicht gefunden', back: 'Zurück zum Plugin' }
}
