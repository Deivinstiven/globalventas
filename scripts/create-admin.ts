import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseKey)

async function createAdminUser() {
  const email = process.argv[2]
  const password = process.argv[3]

  if (!email || !password) {
    console.log('❌ Uso: npm run create-admin <email> <password>')
    console.log('Ejemplo: npm run create-admin admin@globalventas.com miContraseñaSegura123')
    process.exit(1)
  }

  console.log('🔐 Creando usuario administrador...')

  // Crear usuario en Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: 'Administrador',
      role: 'admin',
    },
  })

  if (authError) {
    console.error('❌ Error creando usuario en Auth:', authError)
    process.exit(1)
  }

  console.log('✅ Usuario creado en Supabase Auth')
  console.log(`📧 Email: ${email}`)
  console.log(`🔑 Contraseña: ${password}`)
  console.log(`🆔 ID: ${authData.user.id}`)

  // El profile se crea automáticamente por el trigger
  console.log('✅ Profile creado automáticamente por trigger')
  console.log('\n🎉 Usuario administrador creado exitosamente')
  console.log('🌐 Puedes iniciar sesión en: /admin/login')
}

createAdminUser()
  .then(() => {
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Error:', error)
    process.exit(1)
  })
