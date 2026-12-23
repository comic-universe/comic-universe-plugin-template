/**
 * Where the comics come from. Replace these functions with calls to your source (an API, a
 * website you parse, ...); the routes in app/api only translate HTTP to and from them.
 *
 * Images must be https URLs: the app on Android blocks plain http.
 */

export interface ComicSummary {
  /** The comic's id on your source, as a string; the app sends it back to getDetails/getChapters. */
  siteId: string
  name: string
  cover: string
  synopsis?: string
  status?: string
  publisher?: string
  chapterCount?: number
  /** Languages of the chapters, e.g. ['en', 'pt-BR']. */
  languages?: string[]
}

export interface ComicDetails extends ComicSummary {
  author?: string
  artist?: string
  genres?: string[]
  siteLink?: string
  type?: 'comic' | 'manga'
}

export interface Page {
  filename: string
  /** https URL of the page image. */
  path: string
}

/**
 * One place to get a chapter as a file (CBZ, CB7, CBT, PDF) or, in a torrent, as loose images.
 * `paths` picks files inside the torrent, without the torrent's own name; all of them if missing.
 */
export type ChapterFile =
  | { url: string }
  | { magnet: string; paths?: string[] }
  | { torrent: string; paths?: string[] }

export interface Chapter {
  /** The chapter's id on your source; the app sends it back to getPages as chapterSiteId. */
  siteId: string
  comicSiteId: string
  name: string
  number: string
  language?: string
  siteLink?: string
  /** Leave empty with features.onDemandPageList: the app calls getPages when the chapter opens. */
  pages: Page[]
}

// Sample data so the template works out of the box. Delete it with your first real source.
const sampleComics: ComicDetails[] = [
  {
    siteId: '1',
    name: 'Example Comic',
    cover: 'https://placehold.co/600x900/png?text=Example+Comic',
    synopsis: 'A comic served by the Comic Universe plugin template.',
    status: 'Ongoing',
    publisher: 'Example Publisher',
    chapterCount: 2,
    languages: ['en'],
    type: 'comic'
  }
]

const samplePages = (chapter: string): Page[] =>
  Array.from({ length: 5 }, (_, index) => ({
    filename: `${chapter}-${index + 1}.png`,
    path: `https://placehold.co/800x1200/png?text=Chapter+${chapter}+Page+${index + 1}`
  }))

/** A default list, shown before the user searches. */
export async function listComics(): Promise<ComicSummary[]> {
  return sampleComics
}

export async function searchComics(query: string): Promise<ComicSummary[]> {
  const needle = query.toLowerCase()
  return sampleComics.filter((comic) => comic.name.toLowerCase().includes(needle))
}

export async function getComicDetails(siteId: string): Promise<ComicDetails | null> {
  return sampleComics.find((comic) => comic.siteId === siteId) ?? null
}

export async function getChapters(comicSiteId: string): Promise<Chapter[]> {
  if (!sampleComics.some((comic) => comic.siteId === comicSiteId)) return []
  return ['1', '2'].map((number) => ({
    siteId: `${comicSiteId}-${number}`,
    comicSiteId,
    name: `Chapter ${number}`,
    number,
    language: 'en',
    pages: []
  }))
}

export async function getPages(chapterSiteId: string): Promise<Page[]> {
  const number = chapterSiteId.split('-').pop() ?? '1'
  return samplePages(number)
}

/**
 * Only with features.files (plugin.ts): where a chapter's file is. Each entry is another place
 * for the same chapter; the app tries them in order, so put a direct link before a torrent.
 */
export async function getFiles(chapterSiteId: string): Promise<ChapterFile[]> {
  void chapterSiteId // The sample gives pages, not files.
  return []
}
