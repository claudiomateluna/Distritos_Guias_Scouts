import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const rateLimit = new Map<string, { count: number; timestamp: number }>()
const WINDOW_MS = 60 * 1000 // 1 minute
const MAX_REQUESTS = 30

export function proxy(request: NextRequest) {
  // 1. Rate limiting para rutas de API
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    const now = Date.now()
    const record = rateLimit.get(ip)

    if (record && now - record.timestamp < WINDOW_MS) {
      if (record.count >= MAX_REQUESTS) {
        return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
      }
      record.count++
    } else {
      rateLimit.set(ip, { count: 1, timestamp: now })
    }
  }

  // 2. Detección de Subdominios Multi-Tenant (Distrito vs Grupo)
  const hostname = request.headers.get('host') || 'localhost:3000'
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'

  const hostWithoutPort = hostname.split(':')[0].toLowerCase()
  const rootWithoutPort = rootDomain.split(':')[0].toLowerCase()

  let currentSubdomain: string | null = null

  if (hostWithoutPort.endsWith('.localhost')) {
    currentSubdomain = hostWithoutPort.replace('.localhost', '')
  } else if (hostWithoutPort.endsWith(`.${rootWithoutPort}`)) {
    currentSubdomain = hostWithoutPort.replace(`.${rootWithoutPort}`, '')
  }

  if (currentSubdomain === 'www' || currentSubdomain === '') {
    currentSubdomain = null
  }

  const requestHeaders = new Headers(request.headers)

  if (currentSubdomain) {
    requestHeaders.set('x-grupo-subdomain', currentSubdomain)
    requestHeaders.delete('x-is-distrito')
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }

  requestHeaders.set('x-is-distrito', 'true')
  requestHeaders.delete('x-grupo-subdomain')
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|[\\w-]+\\.\\w+).*)',
  ],
}
