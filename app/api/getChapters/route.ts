import { readBody, respond, text } from '../../lib/http'
import { getChapters } from '../../lib/source'

/** POST { siteId } → Chapter[] */
export async function POST(request: Request) {
  const siteId = text((await readBody(request)).siteId)
  return respond('getChapters', [], async () => (siteId ? getChapters(siteId) : []))
}
