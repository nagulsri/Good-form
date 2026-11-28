import { useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { CONTACT_LINKS } from '../config.js'

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [product, onClose])

  if (!product) return null
  const message = encodeURIComponent(`Hi, I'm interested in ${product.name}.`)
  const whatsappUrl = `${CONTACT_LINKS.whatsapp}?text=${message}`

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Close product details" onClick={onClose}><X size={19} /></button>
        <div className="modal-image">
          {product.image_url ? <img src={product.image_url} alt={product.name} /> : <div className="image-empty"><b>G.</b></div>}
        </div>
        <div className="modal-info">
          <p className="eyebrow">{product.category}</p>
          <h2 id="modal-title">{product.name}</h2>
          {product.price != null && <p className="modal-price">₹{Number(product.price).toLocaleString('en-IN')}</p>}
          <p className="modal-description">{product.description || 'A considered essential for the everyday.'}</p>
          <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">
            Enquire on WhatsApp <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </div>
  )
}
