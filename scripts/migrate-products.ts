import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { products, PRODUCT_CATEGORIES } from '../src/data/products'

config({ path: '.env.local' })

const staticProducts = products

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseKey)

async function migrateProducts() {
  console.log('🚀 Iniciando migración de productos...')

  // Primero crear categorías
  console.log('📁 Creando categorías...')
  const categoryMap = new Map<string, string>()

  for (const categoryName of PRODUCT_CATEGORIES) {
    const slug = categoryName.toLowerCase().replace(/\s+/g, '-')
    const { data, error } = await supabase
      .from('categories')
      .upsert(
        {
          name: categoryName,
          slug,
          order_index: PRODUCT_CATEGORIES.indexOf(categoryName),
          is_active: true,
        },
        { onConflict: 'slug' }
      )
      .select()

    if (error) {
      console.error(`❌ Error creando categoría ${categoryName}:`, error)
    } else if (data && data[0]) {
      categoryMap.set(categoryName, data[0].id)
      console.log(`✅ Categoría creada: ${categoryName}`)
    }
  }

  // Luego migrar productos
  console.log('📦 Migrando productos...')
  let successCount = 0
  let errorCount = 0

  for (const product of staticProducts) {
    const categoryId = categoryMap.get(product.category)

    const { error } = await supabase.from('products').upsert(
      {
        name: product.name,
        description: product.description,
        category_id: categoryId || null,
        price: product.price || null,
        old_price: product.oldPrice || null,
        sku: product.sku || null,
        image_url: product.image || null,
        accent: product.accent,
        cta: product.cta || 'whatsapp',
        is_featured: product.featured || false,
        is_active: true,
        tags: [],
        stock: 0,
      },
      { onConflict: 'sku' }
    )

    if (error) {
      console.error(`❌ Error migrando producto ${product.name}:`, error)
      errorCount++
    } else {
      successCount++
      console.log(`✅ Producto migrado: ${product.name}`)
    }
  }

  console.log('\n📊 Resumen:')
  console.log(`✅ Productos migrados: ${successCount}`)
  console.log(`❌ Errores: ${errorCount}`)
  console.log(`📁 Categorías creadas: ${categoryMap.size}`)
}

migrateProducts()
  .then(() => {
    console.log('\n✅ Migración completada')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n❌ Error en migración:', error)
    process.exit(1)
  })
