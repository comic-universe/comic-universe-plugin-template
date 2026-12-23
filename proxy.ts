import { NextRequest, NextResponse } from 'next/server'
import { isPageLocale, preferredLocale } from './app/i18n'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Comic-Universe-Config',
  'Access-Control-Max-Age': '86400'
}

/** The API answers anyone (it's public data); so the endpoints work from a browser and /swagger. */
function api(request: NextRequest) {
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
  }
  const response = NextResponse.next()
  for (const [key, value] of Object.entries(CORS_HEADERS)) response.headers.set(key, value)
  return response
}

/** Pages live under a language (/en, /pt…): anything else goes to the visitor's language. */
function page(request: NextRequest) {
  const [, first] = request.nextUrl.pathname.split('/')
  if (isPageLocale(first)) return NextResponse.next()
  const url = request.nextUrl.clone()
  const locale = preferredLocale(request.headers.get('accept-language'))
  url.pathname = `/${locale}${request.nextUrl.pathname === '/' ? '' : request.nextUrl.pathname}`
  const response = NextResponse.redirect(url)
  response.headers.set('Vary', 'Accept-Language')
  return response
}

export function proxy(request: NextRequest) {
  return request.nextUrl.pathname.startsWith('/api') ? api(request) : page(request)
}

export const config = {
  // Everything but the API reference, Next's own files and files in public/ (they have a dot).
  matcher: ['/api/:path*', '/((?!swagger|_next|.*\\..*).*)']
}
