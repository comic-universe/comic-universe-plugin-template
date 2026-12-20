import { respond } from '../../lib/http'
import { listComics } from '../../lib/source'

/** POST {} → ComicSummary[] */
export async function POST() {
  return respond('getList', [], listComics)
}
