import { useEffect, useState } from 'react'
import logo from '../assets/logo.jpeg'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Sportswear', href: '/products' },
  { label: 'Customization', href: '/customization' },
  { label: 'Custom Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const updatePath = () => setPath(window.location.pathname)
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [])

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Casualetic home">
          <img src={logo} alt="" />
          <span>CASUALETIC</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id="primary-navigation" className={open ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} className={path === item.href ? 'active' : ''} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="button button-primary header-cta" href="/contact">Request a Quote</a>
        </nav>
      </div>
    </header>
  )
}
