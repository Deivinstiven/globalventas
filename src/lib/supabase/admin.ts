import { createClient } from '@supabase/supabase-js'

// Cliente con service_role key para operaciones de administrador
// NOTA: Solo usar en el servidor, nunca exponer al cliente
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}
