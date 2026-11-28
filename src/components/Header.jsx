import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BRAND_NAME } from '../config.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/suggestions', label: 'Suggestions' },
  { to: '/contact', label: 'Contact us' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand-mark" to="/" onClick={closeMenu} aria-label={`${BRAND_NAME} home`}>
          <span className="brand-symbol">g.</span>
          <span>{BRAND_NAME}<small>MEN'S GOODS, WELL CHOSEN</small></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={closeMenu}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
          <Link className="nav-cta" to="/products" onClick={closeMenu}>
            Find your essentials <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
