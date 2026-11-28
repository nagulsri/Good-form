import { ArrowUpRight } from 'lucide-react'

export default function ProductCard({ product, onSelect, index = 0 }) {
  return (
    <button className="product-card text-left" type="button" onClick={() => onSelect(product)}>
      <div className={`product-image product-tone-${index % 4}`}>
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <div className="image-empty"><span>{product.category || 'GOOD FORM'}</span><b>G.</b></div>
        )}
        <span className="product-open"><ArrowUpRight size={17} /></span>
      </div>
      <div className="product-meta">
        <div>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
        </div>
        <span className="product-price">
          {product.price == null ? 'Ask us' : `₹${Number(product.price).toLocaleString('en-IN')}`}
        </span>
      </div>
    </button>
  )
}
