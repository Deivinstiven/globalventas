import { createClient } from './server'
import type { Database } from '@/types/database'

type Product = Database['public']['Tables']['products']['Row']
type Category = Database['public']['Tables']['categories']['Row']

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('products')
    .select('*, categories(name)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
    return []
  }

  return data || []
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('order_index')

  if (error) {
    console.error('Error fetching categories:', error)
    return []
  }

  return data || []
}

export async function getSettings() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('settings')
    .select('*')

  if (error) {
    console.error('Error fetching settings:', error)
    return {}
  }

  const settings: Record<string, any> = {}
  data?.forEach((s) => {
    settings[s.key] = s.value
  })

  return settings
}
