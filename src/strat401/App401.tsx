import { useEffect } from 'react'

/**
 * The site shows the full-course walkthrough page (public/401/midterm-walkthrough.html,
 * Sessions 1 to 27; the file keeps its original name), filling the window. The older 401 modules stay in the repo but are not routed.
 */
export default function App401() {
  useEffect(() => {
    document.title = 'STRAT 401 · Course Walkthrough'
  }, [])
  return (
    <iframe
      src="./401/midterm-walkthrough.html"
      title="STRAT 401 Course Walkthrough"
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  )
}
