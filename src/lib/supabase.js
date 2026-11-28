import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null

export const PRODUCT_FIELDS = 'id,name,description,price,category,image_url,is_featured,created_at'

export async function fetchProducts({ featured = false } = {}) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Add the project URL and publishable key to .env.')
  }

  let query = supabase.from('products').select(PRODUCT_FIELDS).order('created_at', { ascending: false })
  if (featured) query = query.eq('is_featured', true).limit(8)

  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function fetchOccasions() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Add the project URL and publishable key to .env.')
  }

  const { data: occasions, error: occasionsError } = await supabase
    .from('occasions')
    .select('id,title,description,sort_order')
    .order('sort_order', { ascending: true })
  if (occasionsError) throw occasionsError

  const { data: links, error: linksError } = await supabase
    .from('occasion_products')
    .select('occasion_id,product_id,sort_order')
    .order('sort_order', { ascending: true })
  if (linksError) throw linksError

  const productIds = [...new Set((links ?? []).map((link) => link.product_id))]
  let products = []
  if (productIds.length) {
    const { data, error } = await supabase
      .from('products')
      .select(PRODUCT_FIELDS)
      .in('id', productIds)
    if (error) throw error
    products = data ?? []
  }
  const productsById = new Map(products.map((product) => [product.id, product]))
  const linksByOccasion = new Map()
  for (const link of links ?? []) {
    const occasionLinks = linksByOccasion.get(link.occasion_id) ?? []
    occasionLinks.push(link)
    linksByOccasion.set(link.occasion_id, occasionLinks)
  }

  return (occasions ?? []).map((occasion) => ({
    ...occasion,
    products: (linksByOccasion.get(occasion.id) ?? [])
      .map((link) => productsById.get(link.product_id))
      .filter(Boolean),
  }))
}
