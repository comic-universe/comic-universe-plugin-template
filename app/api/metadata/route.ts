import { NextResponse } from 'next/server'
import { plugin } from '../../lib/plugin'

/** What Comic Universe stores when the plugin is installed (see app/lib/plugin.ts). */
export async function GET() {
  return NextResponse.json(plugin)
}
