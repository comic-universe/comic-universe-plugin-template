import { NextResponse } from 'next/server'

/** Reads the JSON body; an empty or invalid body is an empty object. */
export async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = await request.json()
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

export const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : String(value ?? '').trim())

/** Runs a handler; a failure is logged and answered with `fallback`, so the app never sees a crash. */
export async function respond<T>(name: string, fallback: T, handler: () => Promise<T>, status = 500) {
  try {
    return NextResponse.json(await handler())
  } catch (error) {
    console.error(`Error in ${name}:`, error)
    return NextResponse.json(fallback, { status })
  }
}
