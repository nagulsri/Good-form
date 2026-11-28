import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES } from '../config.js'
import { fetchProducts } from '../lib/supabase.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import Reveal from '../components/Reveal.jsx'
import { ErrorState, LoadingState } from '../components/LoadState.jsx'

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const category = searchParams.get('category') || 'All'

  useEffect(() => {
    fetchProducts().then(setProducts).catch(setError).finally(() => setLoading(false))
  }, [])

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || product.category?.toLowerCase() === category.toLowerCase()
    const term = query.trim().toLowerCase()
    const matchesQuery = !term || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term)
    return matchesCategory && matchesQuery
  }), [category, products, query])

  const chooseCategory = (nextCategory) => {
    if (nextCategory === 'All') setSearchParams({})
    else setSearchParams({ category: nextCategory })
  }

  return (
    <main className="page-main">
      <section className="page-hero products-hero">
        <Reveal>
          <p className="eyebrow">The whole shelf, thoughtfully edited</p>
          <h1>Good things<br /><em>for every day.</em></h1>
          <p>Skin, hair, beard, scent, clothing and the small things that make a difference.</p>
        </Reveal>
        <span className="page-number">01 / PRODUCTS</span>
      </section>
      <section className="section-pad products-page-section">
        <div className="products-toolbar">
          <div className="filter-chips" aria-label="Filter by category">
            {['All', ...CATEGORIES].map((item) => (
              <button type="button" key={item} className={category.toLowerCase() === item.toLowerCase() ? 'filter-chip active' : 'filter-chip'} onClick={() => chooseCategory(item)}>
                {item}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the edit" aria-label="Search products" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
          </label>
        </div>
        <div className="results-count">{loading ? 'Gathering the edit…' : `${visibleProducts.length} ${visibleProducts.length === 1 ? 'essential' : 'essentials'}`}</div>
        {loading ? <LoadingState /> : error ? <ErrorState error={error} /> : visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} index={index} />)}
          </div>
        ) : <div className="empty-results"><span>Nothing on this shelf just yet.</span><p>Try another category or search, or check back soon.</p></div>}
      </section>
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  )
}
