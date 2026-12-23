import { readBody, respond, text } from '../../lib/http'
import { getFiles } from '../../lib/source'

/** POST { chapterSiteId } → { files: ChapterFile[] }. Only called with features.files (plugin.ts). */
export async function POST(request: Request) {
  const chapterSiteId = text((await readBody(request)).chapterSiteId)
  return respond('getFiles', { files: [] }, async () => ({
    files: chapterSiteId ? await getFiles(chapterSiteId) : []
  }))
}
