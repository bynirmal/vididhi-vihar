import { AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'

import { Loader } from './components/Loader'
import { Admin } from './pages/Admin'
import { Home } from './pages/Home'

const INTRO_KEY = 'vv.intro'

// The site may sit under a base path (GitHub Pages), so drop that prefix first.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '')

function readRoute() {
  const path = window.location.pathname.replace(/\/+$/, '')
  const rest = BASE && path.startsWith(BASE) ? path.slice(BASE.length) : path
  return rest || '/'
}

export function App() {
  const [route, setRoute] = useState(readRoute)
  const [intro, setIntro] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_KEY)
    } catch {
      return true
    }
  })
  const [ready, setReady] = useState(!intro)

  // A tiny listener keeps /admin working with the browser back button.
  useEffect(() => {
    const onPop = () => setRoute(readRoute())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (!intro) return
    const id = window.setTimeout(() => finishIntro(), 3000)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intro])

  const finishIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* private mode */
    }
    setIntro(false)
    setReady(true)
  }

  if (route === '/admin') return <Admin />

  return (
    <>
      <AnimatePresence>{intro && <Loader key="loader" onDone={finishIntro} />}</AnimatePresence>
      <Home ready={ready} />
    </>
  )
}
