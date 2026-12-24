# Configuración de Supabase para GlobalVentas

## Paso 1: Crear proyecto en Supabase

1. Ve a https://supabase.com
2. Inicia sesión o crea una cuenta
3. Clic en **"New Project"**
4. Completa:
   - **Name**: `globalventas-catalog`
   - **Database Password**: Crea una contraseña segura y guárdala
   - **Region**: South America (sa-east-1) o US East
5. Clic en **"Create new project"**
6. Espera ~2 minutos mientras se crea el proyecto

## Paso 2: Obtener credenciales

Una vez creado el proyecto:

1. En el dashboard, ve a **Settings → API** (menú lateral)
2. Copia estos valores:

   ```
   Project URL: https://xxxxx.supabase.co
   anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## Paso 3: Ejecutar esquema SQL

1. En el dashboard, ve a **SQL Editor** (icono de código SQL)
2. Clic en **"New query"**
3. Copia todo el contenido del archivo `supabase/schema.sql`
4. Pégalo en el editor
5. Clic en **"Run"** (o presiona Ctrl+Enter)
6. Verifica que no haya errores

## Paso 4: Crear usuario administrador

Una vez ejecutado el SQL, crea el usuario admin:

```sql
-- Esto se hará desde la aplicación de Next.js
-- pero también puedes hacerlo manualmente desde el dashboard:

-- Ve a Authentication → Users → Add user
-- Email: admin@globalventas.com (o tu email)
-- Password: tu contraseña segura
-- Auto Confirm User: ✅
```

## Paso 5: Configurar variables de entorno

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Copia el contenido de `.env.example`
3. Reemplaza los valores con tus credenciales de Supabase:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   WHATSAPP_NUMBER=573217303174
   ```

## Paso 6: Reiniciar el servidor

```bash
npm.cmd run dev
```

---

## Estructura de base de datos creada

### Tablas:
- **profiles**: Perfiles de usuarios con roles (admin, editor, viewer)
- **categories**: Categorías del catálogo
- **products**: Productos con todos los campos necesarios
- **settings**: Configuración general del catálogo

### Seguridad:
- Row Level Security (RLS) activado
- Permisos por rol desde la base de datos
- Autenticación segura con Supabase Auth

---

## Notas importantes

- **No compartas** el `SUPABASE_SERVICE_ROLE_KEY` públicamente
- El `NEXT_PUBLIC_SUPABASE_ANON_KEY` es seguro para usar en el frontend
- Guarda la contraseña de la base de datos de Supabase
- Las políticas RLS permiten:
  - Cualquier persona puede ver productos activos y categorías
  - Solo admins pueden editar categorías y settings
  - Admins y editors pueden gestionar productos
