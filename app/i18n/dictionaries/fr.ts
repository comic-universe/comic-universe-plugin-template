import type { Dictionary } from './en'

export const fr: Dictionary = {
  meta: { title: '{name} · plugin Comic Universe' },
  header: { plugin: 'Plugin', getApp: 'Télécharger l’app', language: 'Langue' },
  hero: { badge: 'Plugin Comic Universe', contentFrom: 'Contenu de {source}' },
  add: {
    title: 'L’ajouter à l’app',
    lead: 'Si Comic Universe est installé, ce bouton l’ouvre et vous demande de confirmer.',
    button: 'Ajouter à Comic Universe',
    nothingOpened: 'Rien ne s’est ouvert ? {install} d’abord, ou collez l’adresse ci-dessous dans l’app.',
    install: 'Installez Comic Universe',
    byHand: 'Ou l’ajouter à la main',
    steps: [
      'Dans Comic Universe, ouvrez le menu et choisissez Plugins.',
      'Collez l’adresse et appuyez sur Ajouter.',
      'L’app montre ce qu’est ce plugin. Vérifiez, puis ajoutez-le.'
    ],
    copy: 'Copier',
    copied: 'Copié'
  },
  setup: {
    title: 'Configurer {name}',
    lead: 'Remplissez ce dont le plugin a besoin, puis ajoutez-le à Comic Universe. Cette page n’envoie et ne garde rien : vos réglages passent dans le lien qui ouvre l’app, qui les garde sur cet appareil et ne les envoie qu’à ce plugin.',
    button: 'Ajouter à Comic Universe',
    required: 'Obligatoire',
    show: 'Afficher',
    hide: 'Masquer',
    missing: 'Remplissez d’abord les champs obligatoires.',
    tooLong: 'Ces réglages sont trop longs pour l’app.',
    replaces: 'Déjà ajouté ? Ceci remplace les réglages qu’il a sur cet appareil.',
    otherDevices: 'Les réglages restent sur l’appareil où vous les ajoutez. Pour utiliser le plugin sur un autre appareil, ouvrez cette page sur celui-ci.',
    start: 'Configurer et ajouter',
    startLead: 'Ce plugin a d’abord besoin de quelques réglages, comme une clé d’API.',
    back: 'Retour au plugin'
  },
  builtIn: {
    title: 'Déjà dans l’app',
    body: 'Ce plugin est fourni avec Comic Universe : il n’y a rien à ajouter. Il est actif dès que vous vous connectez, sur tous vos appareils.',
    badge: 'Intégré'
  },
  does: {
    title: 'Ce qu’il fait',
    metadataTitle: 'Titres et couvertures',
    metadataBody: 'Recherche, résumés et couvertures de {types}.',
    contentTitle: 'Des chapitres à lire',
    contentBody: 'Listes de chapitres et pages, ouvertes dans le lecteur de l’app.',
    languages: 'Langues',
    contentTypes: { comic: 'bandes dessinées', manga: 'mangas' }
  },
  dev: {
    title: 'Pour les développeurs',
    lead: 'L’app appelle ces points d’accès sous {api}.',
    reference: 'Référence de l’API',
    endpoints: {
      metadata: 'Ce qu’est ce plugin',
      search: 'Chercher des titres',
      getList: 'Titres affichés avant une recherche',
      getDetails: 'Résumé et couverture d’un titre',
      getChapters: 'Chapitres d’un titre',
      getPages: 'Pages d’un chapitre',
      getFiles: 'Où se trouve le fichier d’un chapitre'
    }
  },
  footer: {
    tagline: 'Un plugin pour Comic Universe. Sans lien avec {source}.',
    website: 'Comic Universe',
    plugins: 'Plugins',
    contentPolicy: 'Politique de contenu',
    source: 'Code source'
  },
  notFound: { title: 'Page introuvable', back: 'Retour au plugin' }
}
