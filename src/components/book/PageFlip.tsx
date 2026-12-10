import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useViewport } from '../../hooks/useIsMobile'

type PageFlipProps = {
  pages: ReactNode[]
  bookColor: string
  bookHighlight: string
}

export default function PageFlip({ pages, bookColor }: PageFlipProps) {
  const { t } = useTranslation()
  const { isMobile } = useViewport()
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)

  const totalPages = pages.length
  const canPrev = currentPage > 0
  const canNext = currentPage < totalPages - 1

  const goTo = (next: number, dir: 1 | -1) => {
    setDirection(dir)
    setCurrentPage(next)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.tagName === 'INPUT') return
      if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        setDirection(1)
        setCurrentPage(currentPage + 1)
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        setDirection(-1)
        setCurrentPage(currentPage - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentPage, totalPages])

  const pageVariants = {
    enter: (d: number) => ({ rotateY: d > 0 ? 90 : -90, opacity: 0 }),
    center: { rotateY: 0, opacity: 1 },
    exit: (d: number) => ({ rotateY: d > 0 ? -90 : 90, opacity: 0 }),
  }

  return (
    <div className="flex flex-col h-full" style={{ flex: 1, minHeight: 0, minWidth: 0 }}>
      <div
        className="book-perspective"
        style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden' }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <m.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
          >
            <div
              className="book-scroll"
              style={{
                height: '100%',
                overflowY: 'auto',
                overflowX: 'hidden',
                padding: isMobile ? '20px 16px 28px' : '40px 48px',
                color: '#2a1d13',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {pages[currentPage]}
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            padding: isMobile ? '10px 12px' : '12px 24px 16px',
            paddingBottom: isMobile
              ? 'max(10px, env(safe-area-inset-bottom, 0px))'
              : '16px',
            borderTop: '1px solid rgba(92,58,30,0.3)',
            background: 'rgba(232,213,163,0.4)',
            flexShrink: 0,
          }}
        >
          <m.button
            type="button"
            className="page-nav-btn"
            aria-label={t('ui.prev')}
            onClick={() => canPrev && goTo(currentPage - 1, -1)}
            disabled={!canPrev}
            whileHover={canPrev ? { x: -2 } : {}}
            whileTap={canPrev ? { scale: 0.95 } : {}}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: isMobile ? '0.8rem' : '0.9rem',
              color: canPrev ? bookColor : 'rgba(92,58,30,0.35)',
              background: 'none',
              border: 'none',
              cursor: canPrev ? 'pointer' : 'default',
              letterSpacing: '0.05em',
              padding: isMobile ? '8px 10px' : '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              minWidth: isMobile ? 72 : undefined,
            }}
          >
            <span aria-hidden style={{ fontSize: '1.1em', lineHeight: 1 }}>←</span>
            {!isMobile && t('ui.prev')}
          </m.button>

          <div
            role="status"
            aria-label={`${t('ui.page')} ${currentPage + 1} ${t('ui.of')} ${totalPages}`}
            style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}
          >
            {totalPages <= 8 && (
              <div style={{ display: 'flex', gap: 6 }} aria-hidden>
                {pages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    tabIndex={-1}
                    onClick={() => i !== currentPage && goTo(i, i > currentPage ? 1 : -1)}
                    style={{
                      width: i === currentPage ? 18 : 6,
                      height: 6,
                      padding: 0,
                      border: 'none',
                      borderRadius: 999,
                      cursor: 'pointer',
                      background: i === currentPage ? bookColor : 'rgba(92,58,30,0.25)',
                      transition: 'width 0.3s ease, background 0.3s ease',
                    }}
                  />
                ))}
              </div>
            )}
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: isMobile ? '0.72rem' : '0.78rem',
                color: 'rgba(92,58,30,0.6)',
                letterSpacing: '0.08em',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {`${currentPage + 1} / ${totalPages}`}
            </span>
          </div>

          <m.button
            type="button"
            className="page-nav-btn"
            aria-label={t('ui.next')}
            onClick={() => canNext && goTo(currentPage + 1, 1)}
            disabled={!canNext}
            whileHover={canNext ? { x: 2 } : {}}
            whileTap={canNext ? { scale: 0.95 } : {}}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: isMobile ? '0.8rem' : '0.9rem',
              color: canNext ? bookColor : 'rgba(92,58,30,0.35)',
              background: 'none',
              border: 'none',
              cursor: canNext ? 'pointer' : 'default',
              letterSpacing: '0.05em',
              padding: isMobile ? '8px 10px' : '6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '6px',
              minWidth: isMobile ? 72 : undefined,
            }}
          >
            {!isMobile && t('ui.next')}
            <span aria-hidden style={{ fontSize: '1.1em', lineHeight: 1 }}>→</span>
          </m.button>
        </div>
      )}
    </div>
  )
}
