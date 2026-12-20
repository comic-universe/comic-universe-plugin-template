import { readBody, respond, text } from '../../lib/http'
import { getPages } from '../../lib/source'

/** POST { chapterSiteId } → Page[] */
export async function POST(request: Request) {
  const chapterSiteId = text((await readBody(request)).chapterSiteId)
  return respond('getPages', [], async () => (chapterSiteId ? getPages(chapterSiteId) : []))
}
