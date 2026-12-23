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
  setup: {
    title: '{name} einrichten',
    lead: 'Gib ein, was das Plugin braucht, und füge es dann zu Comic Universe hinzu. Diese Seite sendet und speichert nichts: Deine Einstellungen stehen im Link, der die App öffnet. Die App speichert sie auf diesem Gerät und schickt sie nur an dieses Plugin.',
    button: 'Zu Comic Universe hinzufügen',
    required: 'Pflichtfeld',
    show: 'Anzeigen',
    hide: 'Verbergen',
    missing: 'Fülle zuerst die Pflichtfelder aus.',
    tooLong: 'Diese Einstellungen sind zu lang für die App.',
    replaces: 'Schon hinzugefügt? Das ersetzt die Einstellungen auf diesem Gerät.',
    otherDevices: 'Einstellungen bleiben auf dem Gerät, auf dem du sie hinzufügst. Für ein anderes Gerät öffne diese Seite dort.',
    start: 'Einrichten und hinzufügen',
    startLead: 'Dieses Plugin braucht zuerst ein paar Einstellungen, zum Beispiel einen API-Schlüssel.',
    back: 'Zurück zum Plugin'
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
      getPages: 'Seiten eines Kapitels',
      getFiles: 'Wo die Datei eines Kapitels liegt'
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
