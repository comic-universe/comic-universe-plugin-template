import type { Dictionary } from './en'

export const it: Dictionary = {
  meta: { title: '{name} · plugin di Comic Universe' },
  header: { plugin: 'Plugin', getApp: 'Scarica l’app', language: 'Lingua' },
  hero: { badge: 'Plugin di Comic Universe', contentFrom: 'Contenuti da {source}' },
  add: {
    title: 'Aggiungilo all’app',
    lead: 'Con Comic Universe installato, questo pulsante apre l’app e ti chiede di confermare.',
    button: 'Aggiungi a Comic Universe',
    nothingOpened: 'Non si è aperto nulla? {install} prima, oppure incolla l’indirizzo qui sotto nell’app.',
    install: 'Installa Comic Universe',
    byHand: 'Oppure aggiungilo a mano',
    steps: [
      'In Comic Universe, apri il menu e scegli Plugin.',
      'Incolla l’indirizzo e premi Aggiungi.',
      'L’app mostra cos’è questo plugin. Controlla e aggiungilo.'
    ],
    copy: 'Copia',
    copied: 'Copiato'
  },
  setup: {
    title: 'Configura {name}',
    lead: 'Compila ciò che serve al plugin, poi aggiungilo a Comic Universe. Questa pagina non invia né conserva nulla: le tue impostazioni vanno nel link che apre l’app, che le conserva su questo dispositivo e le invia solo a questo plugin.',
    button: 'Aggiungi a Comic Universe',
    required: 'Obbligatorio',
    show: 'Mostra',
    hide: 'Nascondi',
    missing: 'Compila prima i campi obbligatori.',
    tooLong: 'Queste impostazioni sono troppo lunghe per l’app.',
    replaces: 'Già aggiunto? Questo sostituisce le impostazioni che ha su questo dispositivo.',
    otherDevices: 'Le impostazioni restano sul dispositivo in cui le aggiungi. Per usare il plugin su un altro dispositivo, apri questa pagina lì.',
    start: 'Configura e aggiungi',
    startLead: 'Questo plugin ha bisogno prima di alcune impostazioni, come una chiave API.',
    back: 'Torna al plugin'
  },
  builtIn: {
    title: 'Già nell’app',
    body: 'Questo plugin è incluso in Comic Universe, quindi non c’è niente da aggiungere. È attivo appena accedi, su ogni dispositivo.',
    badge: 'Incluso'
  },
  does: {
    title: 'Cosa fa',
    metadataTitle: 'Titoli e copertine',
    metadataBody: 'Ricerca, trame e copertine di {types}.',
    contentTitle: 'Capitoli da leggere',
    contentBody: 'Elenchi di capitoli e pagine, aperti nel lettore dell’app.',
    languages: 'Lingue',
    contentTypes: { comic: 'fumetti', manga: 'manga' }
  },
  dev: {
    title: 'Per sviluppatori',
    lead: 'L’app chiama questi endpoint sotto {api}.',
    reference: 'Riferimento API',
    endpoints: {
      metadata: 'Cos’è questo plugin',
      search: 'Cerca titoli',
      getList: 'Titoli mostrati prima di cercare',
      getDetails: 'Trama e copertina di un titolo',
      getChapters: 'Capitoli di un titolo',
      getPages: 'Pagine di un capitolo',
      getFiles: 'Dove si trova il file di un capitolo'
    }
  },
  footer: {
    tagline: 'Un plugin per Comic Universe. Non affiliato con {source}.',
    website: 'Comic Universe',
    plugins: 'Plugin',
    contentPolicy: 'Norme sui contenuti',
    source: 'Codice sorgente'
  },
  notFound: { title: 'Pagina non trovata', back: 'Torna al plugin' }
}
