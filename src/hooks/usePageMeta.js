import { useEffect } from 'react'

// Lightweight per-route <title>/meta description management. No router
// head library is installed (offline environment, no npm access for this
// build), so this does the same job directly against the DOM and restores
// the previous values on unmount/navigation.
export default function usePageMeta(title, description) {
  useEffect(() => {
    const prevTitle = document.title
    if (title) document.title = title

    const meta = document.querySelector('meta[name="description"]')
    const prevDescription = meta ? meta.getAttribute('content') : null
    if (description && meta) meta.setAttribute('content', description)

    return () => {
      document.title = prevTitle
      if (meta && prevDescription !== null) meta.setAttribute('content', prevDescription)
    }
  }, [title, description])
}
