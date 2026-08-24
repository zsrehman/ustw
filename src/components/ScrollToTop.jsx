import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// With HashRouter, the URL's # is already used for routing, so a link like
// "/services#sys-02" won't trigger the browser's native anchor-scroll
// behavior. This handles it manually: scroll to the target id on route
// change, or back to the top if there's no hash.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, '')
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo(0, 0)
        }
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
