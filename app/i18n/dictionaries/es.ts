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
      getPages: 'Páginas de un capítulo'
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
