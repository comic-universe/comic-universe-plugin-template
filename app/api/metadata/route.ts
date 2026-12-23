import { NextResponse } from 'next/server'
import { plugin } from '../../lib/plugin'
import { settings } from '../../lib/settings'

/**
 * What Comic Universe stores when the plugin is installed (see app/lib/plugin.ts). With settings
 * (settings.ts), `setup` points the app to the setup page, on this same site.
 */
export async function GET(request: Request) {
  if (settings.fields.length === 0) return NextResponse.json(plugin)
  const url = new URL('/setup', request.url).toString()
  return NextResponse.json({
    ...plugin,
    setup: { url, required: settings.fields.some((field) => field.required) }
  })
}
