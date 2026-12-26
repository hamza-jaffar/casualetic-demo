import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Customization from './pages/Customization'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      const anchor = target.closest('a')
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return
      const url = new URL(anchor.href)
      if (url.origin !== window.location.origin) return
      event.preventDefault()
      const nextPath = url.pathname + url.hash
      window.history.pushState({}, '', nextPath)
      setPath(url.pathname)
      window.scrollTo({ top: 0 })
      if (url.hash) requestAnimationFrame(() => document.querySelector(url.hash)?.scrollIntoView())
    }
    const handlePopState = () => setPath(window.location.pathname)
    document.addEventListener('click', handleClick)
    window.addEventListener('popstate', handlePopState)
    return () => {
      document.removeEventListener('click', handleClick)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  let page
  switch (path) {
    case '/products': page = <Products />; break
    case '/customization': page = <Customization />; break
    case '/reviews': page = <Reviews />; break
    case '/contact': page = <Contact />; break
    case '/privacy': page = <Privacy />; break
    default: page = <Home />
  }

  return <div className="min-h-screen overflow-x-clip"><Header /><div key={path}>{page}</div><Footer /></div>
}

export default App
