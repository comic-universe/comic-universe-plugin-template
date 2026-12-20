import { readBody, respond, text } from '../../lib/http'
import { searchComics } from '../../lib/source'

/** POST { search, languageCodes? } → ComicSummary[] */
export async function POST(request: Request) {
  const body = await readBody(request)
  const search = text(body.search)
  return respond('search', [], async () => (search ? searchComics(search) : []))
}
