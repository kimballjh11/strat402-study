import { useEffect } from 'react'

/**
 * The STRAT 401 tab shows only the midterm walkthrough page (public/401/midterm-walkthrough.html),
 * unchanged, filling the window. The older 401 modules stay in the repo but are not routed.
 */
export default function App401() {
  useEffect(() => {
    document.title = 'STRAT 401 · Midterm Walkthrough'
  }, [])
  return (
    <iframe
      src="./401/midterm-walkthrough.html"
      title="STRAT 401 Midterm Walkthrough"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  )
}
