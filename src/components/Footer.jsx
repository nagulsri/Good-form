import { ArrowUpRight, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BRAND_NAME, CONTACT_LINKS } from '../config.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">Good habits. Good goods.</p>
          <h2>Make room<br />for your ritual.</h2>
        </div>
        <a className="footer-social" href={CONTACT_LINKS.instagram} target="_blank" rel="noreferrer">
          Follow along <Instagram size={17} />
        </a>
      </div>
      <div className="footer-bottom">
        <Link className="footer-brand" to="/">{BRAND_NAME}<span>© {new Date().getFullYear()}</span></Link>
        <div className="footer-links">
          <Link to="/products">Products</Link>
          <Link to="/suggestions">Suggestions</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <span className="footer-note">Considered essentials, every day.</span>
      </div>
      <a className="back-top" href="#top" aria-label="Back to top"><ArrowUpRight size={16} /></a>
    </footer>
  )
}
