import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { fetchOccasions } from '../lib/supabase.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import Reveal from '../components/Reveal.jsx'
import { ErrorState, LoadingState } from '../components/LoadState.jsx'

export default function SuggestionsPage() {
  const [occasions, setOccasions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    fetchOccasions().then(setOccasions).catch(setError).finally(() => setLoading(false))
  }, [])

  return (
    <main className="page-main">
      <section className="page-hero suggestions-hero">
        <Reveal>
          <p className="eyebrow">A considered edit for every occasion</p>
          <h1>Wherever you’re going,<br /><em>start here.</em></h1>
          <p>Occasion-led essentials, thoughtfully arranged from the first step to the finishing touch.</p>
        </Reveal>
        <a className="page-scroll" href="#edits"><ArrowDown size={16} />FIND YOUR EDIT</a>
        <span className="page-number">02 / SUGGESTIONS</span>
      </section>
      <section className="section-pad suggestions-page-section" id="edits">
        <div className="suggestions-intro">
          <Reveal>
            <p className="eyebrow">Good preparation, no guesswork</p>
            <h2>Made for the<br /><em>moment you’re in.</em></h2>
          </Reveal>
          <p>Each list is built to take you from head to toe, in the order that makes getting ready feel easy.</p>
        </div>
        {loading ? <LoadingState label="Putting the edits together" /> : error ? <ErrorState error={error} /> : occasions.length ? (
          <div className="suggestions-list">
            {occasions.map((occasion, index) => (
              <section className="suggestion-block" key={occasion.id}>
                <Reveal className="suggestion-block-heading">
                  <span className="suggestion-count">0{index + 1}</span>
                  <div><h3>{occasion.title}</h3><p>{occasion.description}</p></div>
                  <a href={`#occasion-${occasion.id}`} aria-label={`Jump to ${occasion.title}`}><ArrowUpRight size={18} /></a>
                </Reveal>
                <div className="suggestion-products" id={`occasion-${occasion.id}`}>
                  {occasion.products.length ? occasion.products.map((product, productIndex) => (
                    <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} index={productIndex} />
                  )) : <p className="empty-note">This edit is being put together. Check back soon.</p>}
                </div>
              </section>
            ))}
          </div>
        ) : <div className="empty-results"><span>Your next good idea is on its way.</span><p>Occasion edits will appear here as soon as they’re ready.</p></div>}
      </section>
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  )
}
