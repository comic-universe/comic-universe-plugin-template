import { NextResponse } from 'next/server'

/** POST { chapter } → { success }. Downloads are done by the app from getPages; nothing to do here. */
export async function POST() {
  return NextResponse.json({ success: true })
}
