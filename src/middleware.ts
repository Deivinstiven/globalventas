import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: any) {
          request.cookies.delete({
            name,
            ...options,
          })
          response.cookies.delete({
            name,
            ...options,
          })
        },
      },
    }
  )

  // Verificar autenticación para rutas de admin
  if (request.nextUrl.pathname.startsWith('/panel-admin')) {
    // Redirigir a login si no está autenticado
    if (request.nextUrl.pathname === '/panel-admin/login') {
      const { data } = await supabase.auth.getUser()
      if (data.user) {
        return NextResponse.redirect(new URL('/panel-admin/dashboard', request.url))
      }
      return response
    }

    // Proteger todas las rutas de admin excepto login
    const { data, error } = await supabase.auth.getUser()
    if (error || !data.user) {
      return NextResponse.redirect(new URL('/panel-admin/login', request.url))
    }

    // Verificar que el usuario tenga permisos de admin
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single()

    if (!profile || !['admin', 'editor'].includes(profile.role)) {
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  return response
}

export const config = {
  matcher: ['/panel-admin/:path*'],
}
