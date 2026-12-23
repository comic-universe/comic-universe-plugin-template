import type { Dictionary } from './en'

export const es: Dictionary = {
  meta: { title: '{name} · plugin de Comic Universe' },
  header: { plugin: 'Plugin', getApp: 'Descargar la app', language: 'Idioma' },
  hero: { badge: 'Plugin de Comic Universe', contentFrom: 'Contenido de {source}' },
  add: {
    title: 'Agrégalo a la app',
    lead: 'Con Comic Universe instalado, este botón abre la app y te pide que confirmes.',
    button: 'Agregar a Comic Universe',
    nothingOpened: '¿No se abrió nada? {install} primero, o pega la dirección de abajo en la app.',
    install: 'Instala Comic Universe',
    byHand: 'O agrégalo a mano',
    steps: [
      'En Comic Universe, abre el menú y elige Plugins.',
      'Pega la dirección y pulsa Agregar.',
      'La app muestra qué es este plugin. Revísalo y agrégalo.'
    ],
    copy: 'Copiar',
    copied: 'Copiado'
  },
  setup: {
    title: 'Configura {name}',
    lead: 'Rellena lo que necesita el plugin y añádelo a Comic Universe. Esta página no envía ni guarda nada: tus ajustes van en el enlace que abre la app, que los guarda en este dispositivo y solo los envía a este plugin.',
    button: 'Añadir a Comic Universe',
    required: 'Obligatorio',
    show: 'Mostrar',
    hide: 'Ocultar',
    missing: 'Rellena primero los campos obligatorios.',
    tooLong: 'Estos ajustes son demasiado largos para la app.',
    replaces: '¿Ya lo añadiste? Esto sustituye los ajustes que tiene en este dispositivo.',
    otherDevices: 'Los ajustes se quedan en el dispositivo donde los añades. Para usar el plugin en otro dispositivo, abre esta página allí.',
    start: 'Configurar y añadir',
    startLead: 'Este plugin necesita algunos ajustes primero, como una clave de API.',
    back: 'Volver al plugin'
  },
  builtIn: {
    title: 'Ya viene en la app',
    body: 'Este plugin viene con Comic Universe, así que no hay nada que agregar. Se activa en cuanto inicias sesión, en todos tus dispositivos.',
    badge: 'Incluido'
  },
  does: {
    title: 'Qué hace',
    metadataTitle: 'Títulos y portadas',
    metadataBody: 'Búsqueda, sinopsis y portadas de {types}.',
    contentTitle: 'Capítulos para leer',
    contentBody: 'Listas de capítulos y páginas, que se abren en el lector de la app.',
    languages: 'Idiomas',
    contentTypes: { comic: 'cómics', manga: 'mangas' }
  },
  dev: {
    title: 'Para desarrolladores',
    lead: 'La app llama a estos endpoints en {api}.',
    reference: 'Referencia de la API',
    endpoints: {
      metadata: 'Qué es este plugin',
      search: 'Buscar títulos',
      getList: 'Títulos que se muestran antes de buscar',
      getDetails: 'Sinopsis y portada de un título',
      getChapters: 'Capítulos de un título',
      getPages: 'Páginas de un capítulo',
      getFiles: 'Dónde está el archivo de un capítulo'
    }
  },
  footer: {
    tagline: 'Un plugin para Comic Universe. Sin relación con {source}.',
    website: 'Comic Universe',
    plugins: 'Plugins',
    contentPolicy: 'Política de contenido',
    source: 'Código fuente'
  },
  notFound: { title: 'Página no encontrada', back: 'Volver al plugin' }
}
