import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Background from './components/layout/Background'
import Shelf from './components/layout/Shelf'
import LanguageToggle from './components/ui/LanguageToggle'
import AudioPlayer from './components/ui/AudioPlayer'

// The open book (and every section inside it) is only needed after a click,
// so it lives in its own chunk that is prefetched once the page is idle.
const loadBookOpen = () => import('./components/book/BookOpen')
const BookOpen = lazy(loadBookOpen)

export default function App() {
  const [activeBook, setActiveBook] = useState<string | null>(null)
  const hideUI = !!activeBook
  const close = useCallback(() => setActiveBook(null), [])

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500))
    idle(() => void loadBookOpen())
  }, [])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
          <Background />

          <LanguageToggle hidden={hideUI} />
          <AudioPlayer hidden={hideUI} />

          <main
            aria-hidden={hideUI || undefined}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'opacity 0.35s',
              opacity: activeBook ? 0.35 : 1,
              pointerEvents: activeBook ? 'none' : 'auto',
            }}
          >
            <Shelf onBookClick={setActiveBook} onBookIntent={loadBookOpen} />
          </main>

          <Suspense fallback={null}>
            <AnimatePresence>
              {activeBook && <BookOpen key={activeBook} bookId={activeBook} onClose={close} />}
            </AnimatePresence>
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
