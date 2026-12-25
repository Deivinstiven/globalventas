import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Temporalmente desactivado para diagnóstico
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
