import { NextResponse } from 'next/server'
import { needsSetup } from './requestSettings'

/** Reads the JSON body; an empty or invalid body is an empty object. */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = await request.json()
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

export const text = (value: unknown): string =>
  typeof value === 'string' ? value.trim() : String(value ?? '').trim()

/**
 * Runs a handler; a failure is logged and answered with `fallback`, so the app never sees a crash.
 * Until its required settings are set (settings.ts), the plugin answers 401 and runs nothing.
 */
export async function respond<T>(
  name: string,
  fallback: T,
  handler: () => Promise<T>,
  status = 500
) {
  if (await needsSetup()) {
    return NextResponse.json(
      { error: 'This plugin needs to be set up on its page first' },
      { status: 401 }
    )
  }
  try {
    return NextResponse.json(await handler())
  } catch (error) {
    console.error(`Error in ${name}:`, error)
    return NextResponse.json(fallback, { status })
  }
}
