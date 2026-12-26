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
    <header className="relative z-50 h-[84px] border-b border-line bg-white max-md:h-[72px]">
      <div className="mx-auto flex h-full w-[calc(100%-2rem)] max-w-[1280px] items-center justify-between md:w-[calc(100%-4rem)]">
        <a className="inline-flex items-center gap-2.5 font-display text-xl tracking-[.04em] text-casual-black no-underline" href="/" aria-label="Casualetic home">
          <img className="h-[58px] w-[58px] rounded-full object-cover max-md:h-12 max-md:w-12" src={logo} alt="" />
          <span className="max-md:text-base">CASUALETIC</span>
        </a>
        <button
          className="h-11 w-11 border-0 bg-transparent lg:hidden"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="mx-auto my-1.5 block h-0.5 w-6 bg-casual-black" aria-hidden="true" />
          <span className="mx-auto my-1.5 block h-0.5 w-6 bg-casual-black" aria-hidden="true" />
        </button>
        <nav id="primary-navigation" className={`${open ? 'absolute left-0 right-0 top-[72px] flex flex-col items-stretch gap-0 border-b border-line bg-white px-4 pt-3 pb-6' : 'hidden'} z-50 lg:static lg:flex lg:h-full lg:flex-row lg:items-center lg:gap-[26px] lg:border-0 lg:bg-transparent lg:p-0`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} className={`relative flex h-12 items-center text-[13px] font-medium no-underline after:absolute after:bottom-0 after:left-0 after:h-px after:bg-casual-black after:transition-[right] lg:h-full ${path === item.href ? 'text-casual-orange after:right-0' : 'text-casual-black after:right-full hover:after:right-0'}`} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="mt-3 inline-flex min-h-12 items-center justify-center gap-4 bg-casual-orange px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-casual-dark-orange lg:mt-0 lg:min-h-12 lg:px-4" href="/contact">Request a Quote</a>
        </nav>
      </div>
    </header>
  )
}
