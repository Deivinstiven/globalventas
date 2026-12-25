import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Obtener estadísticas
  const [{ count: totalProducts }, { count: activeProducts }, { count: totalCategories }] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
  ])

  // Obtener últimos productos
  const { data: recentProducts } = await supabase
    .from('products')
    .select('name, created_at')
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = [
    { name: 'Total productos', value: totalProducts || 0, color: 'bg-indigo-500' },
    { name: 'Productos activos', value: activeProducts || 0, color: 'bg-emerald-500' },
    { name: 'Categorías', value: totalCategories || 0, color: 'bg-amber-500' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <h1 className="text-xl font-bold text-slate-950">Dashboard</h1>
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-950">{stat.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-full ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">Acciones rápidas</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <a
              href="/panel-admin/products"
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:border-indigo-300 hover:bg-slate-50"
            >
              <div>
                <p className="font-medium text-slate-950">Gestionar productos</p>
                <p className="text-sm text-slate-600">Agregar, editar o eliminar productos</p>
              </div>
              <span className="text-slate-400">→</span>
            </a>
            <a
              href="/panel-admin/categories"
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:border-indigo-300 hover:bg-slate-50"
            >
              <div>
                <p className="font-medium text-slate-950">Gestionar categorías</p>
                <p className="text-sm text-slate-600">Crear y organizar categorías</p>
              </div>
              <span className="text-slate-400">→</span>
            </a>
            <a
              href="/panel-admin/settings"
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:border-indigo-300 hover:bg-slate-50"
            >
              <div>
                <p className="font-medium text-slate-950">Configuración</p>
                <p className="text-sm text-slate-600">Personalizar el catálogo</p>
              </div>
              <span className="text-slate-400">→</span>
            </a>
            <a
              href="/"
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:border-indigo-300 hover:bg-slate-50"
            >
              <div>
                <p className="font-medium text-slate-950">Ver catálogo público</p>
                <p className="text-sm text-slate-600">Abrir el catálogo en nueva pestaña</p>
              </div>
              <span className="text-slate-400">→</span>
            </a>
          </div>
        </div>

        {recentProducts && recentProducts.length > 0 && (
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Últimos productos agregados</h2>
            <ul className="mt-4 space-y-2">
              {recentProducts?.map((product: any) => (
                <li key={product.name} className="flex justify-between text-sm">
                  <span className="text-slate-700">{product.name}</span>
                  <span className="text-slate-400">
                    {new Date(product.created_at).toLocaleDateString('es-CO')}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
