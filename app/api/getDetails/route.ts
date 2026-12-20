import { NextResponse } from 'next/server'
import { readBody, text } from '../../lib/http'
import { getComicDetails } from '../../lib/source'

/** POST { siteId } → ComicDetails (400 without a siteId, 404 if the source doesn't have it) */
export async function POST(request: Request) {
  const siteId = text((await readBody(request)).siteId)
  if (!siteId) return NextResponse.json({}, { status: 400 })
  try {
    const details = await getComicDetails(siteId)
    return details ? NextResponse.json(details) : NextResponse.json({}, { status: 404 })
  } catch (error) {
    console.error('Error in getDetails:', error)
    return NextResponse.json({}, { status: 500 })
  }
}
