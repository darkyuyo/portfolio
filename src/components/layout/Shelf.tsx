import { m } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { BOOKS, type Book } from '../../data/books'
import BookSpine from '../book/BookSpine'
import { BOOK_HEIGHT_MAP, SPINE_WIDTH_FACTOR, maxTitleSize, spineMetrics } from '../book/spineLayout'
import { useViewport } from '../../hooks/useIsMobile'

type ShelfProps = {
  onBookClick: (bookId: string) => void
  onBookIntent?: () => void
}

const BOOK_GAP = 4
const ROW_PADDING_X = 24
const PLANK_HEIGHT = 46
const ROW_GAP = 16

function WoodPlank() {
  return (
    <>
      <div
        style={{
          height: '6px',
          background: 'linear-gradient(180deg, var(--color-wood-light) 0%, var(--color-wood-medium) 100%)',
          borderRadius: '2px 2px 0 0',
          boxShadow: '0 -2px 8px rgba(0,0,0,0.4)',
          position: 'relative',
          zIndex: 3,
        }}
      />
      <div
        style={{
          height: '28px',
          background: 'linear-gradient(180deg, var(--color-wood-medium) 0%, var(--color-wood-dark) 60%, #2a1d13 100%)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
          position: 'relative',
          zIndex: 3,
        }}
      >
        {[15, 35, 55, 75, 90].map((pct) => (
          <div
            key={pct}
            style={{
              position: 'absolute',
              top: `${20 + Math.sin(pct) * 4}%`,
              left: `${pct}%`,
              width: '18%',
              height: '1px',
              background: 'rgba(0,0,0,0.15)',
              borderRadius: '1px',
            }}
          />
        ))}
      </div>
      <div
        style={{
          height: '12px',
          background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 100%)',
        }}
      />
    </>
  )
}

function ShelfRow({
  books,
  startIndex,
  onBookClick,
  onBookIntent,
  widthScale,
  heightScale,
  rowPadX,
  titleSize,
}: {
  books: Book[]
  startIndex: number
  onBookClick: (bookId: string) => void
  onBookIntent?: () => void
  widthScale: number
  heightScale: number
  rowPadX: number
  titleSize: number
}) {
  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: `${BOOK_GAP}px`,
          padding: `0 ${rowPadX}px`,
          position: 'relative',
          zIndex: 2,
        }}
      >
        {books.map((book, index) => (
          <BookSpine
            key={book.id}
            book={book}
            index={startIndex + index}
            onClick={() => onBookClick(book.id)}
            onIntent={onBookIntent}
            widthScale={widthScale}
            heightScale={heightScale}
            titleSize={titleSize}
          />
        ))}
      </div>
      <WoodPlank />
    </div>
  )
}

export default function Shelf({ onBookClick, onBookIntent }: ShelfProps) {
  const { t } = useTranslation()
  const { width, height, isMobile, isShort } = useViewport()

  const twoRows = isMobile && !isShort
  const rows = twoRows
    ? [BOOKS.slice(0, 4), BOOKS.slice(4)]
    : [BOOKS]

  const padTop = isMobile ? 84 : 72
  const padBottom = isMobile ? 12 : 88
  // On phones with little height the intro line is dropped so the books stay tall.
  const tight = isMobile && height < 760
  const introSpace = isMobile ? (isShort ? 64 : tight ? 104 : 160) : isShort ? 96 : 150
  const rowPadX = isMobile ? 10 : ROW_PADDING_X
  const availableW = Math.max(240, width - (isMobile ? 12 : 32))
  const availableH = Math.max(160, height - padTop - padBottom - introSpace)

  const spineSum = (books: Book[]) =>
    books.reduce((sum, book) => sum + book.spine.thickness * SPINE_WIDTH_FACTOR, 0)

  let widthScale = 1
  let heightScale = 1

  if (twoRows) {
    const maxSpineRow = Math.max(spineSum(rows[0]), spineSum(rows[1]))
    const gaps = BOOK_GAP * 3
    widthScale = Math.min(1, (availableW - rowPadX * 2 - gaps) / maxSpineRow)
    const booksBudget = availableH - PLANK_HEIGHT * 2 - ROW_GAP
    const tallSum =
      Math.max(...rows[0].map((book) => BOOK_HEIGHT_MAP[book.id] ?? 230)) +
      Math.max(...rows[1].map((book) => BOOK_HEIGHT_MAP[book.id] ?? 230))
    heightScale = Math.min(0.8, booksBudget / tallSum)
  } else {
    const gaps = BOOK_GAP * Math.max(0, BOOKS.length - 1)
    widthScale = Math.min(1, (availableW - rowPadX * 2 - gaps) / spineSum(BOOKS))
    const tallest = Math.max(...BOOKS.map((book) => BOOK_HEIGHT_MAP[book.id] ?? 230))
    const fitH = (availableH - PLANK_HEIGHT) / tallest
    heightScale = Math.min(1, isShort ? Math.min(fitH, 0.7) : fitH)
  }

  widthScale = Math.max(0.35, widthScale)
  heightScale = Math.max(0.38, heightScale)

  // One title size for every spine: the largest that fits all of them.
  const titleSize = Math.min(
    ...BOOKS.map((book) =>
      maxTitleSize(t(book.spine.titleKey as Parameters<typeof t>[0]), spineMetrics(book, widthScale, heightScale)),
    ),
  )

  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full"
      style={{
        zIndex: 1,
        position: 'relative',
        paddingTop: `max(${padTop}px, calc(env(safe-area-inset-top, 0px) + 56px))`,
        paddingBottom: isMobile
          ? `max(${padBottom}px, calc(env(safe-area-inset-bottom, 0px) + 16px))`
          : `max(${padBottom}px, calc(env(safe-area-inset-bottom, 0px) + 64px))`,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {!isShort || !isMobile ? (
        <m.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: tight ? 22 : isMobile ? 10 : 14 }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: isMobile ? 'clamp(1.6rem, 8vw, 2.1rem)' : isShort ? '2rem' : 'clamp(2.2rem, 4vw, 3rem)',
              lineHeight: 1.1,
              color: 'var(--color-text-light)',
              letterSpacing: '0.01em',
              textShadow: '0 2px 18px rgba(201,162,39,0.18)',
            }}
          >
            Alfredo Llanos
          </h1>
          <p
            style={{
              margin: '8px 0 0',
              fontFamily: 'var(--font-sans)',
              fontSize: isMobile ? '0.68rem' : '0.76rem',
              fontWeight: 600,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: 'var(--color-gold-accent)',
            }}
          >
            {t('ui.role')}
          </p>
        </m.header>
      ) : null}

      {!tight && (
      <m.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        style={{
          margin: 0,
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: isMobile ? 'clamp(0.85rem, 3.6vw, 1.05rem)' : '1.15rem',
          marginBottom: twoRows ? '1.35rem' : isMobile ? '1rem' : '2.5rem',
          letterSpacing: '0.02em',
          textAlign: 'center',
          padding: '0 12px',
          maxWidth: 640,
          lineHeight: 1.45,
        }}
      >
        {t('ui.intro')}
      </m.p>
      )}

      <m.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: twoRows ? ROW_GAP : 0,
          maxWidth: '100%',
        }}
      >
        {rows.map((books, rowIndex) => (
          <ShelfRow
            key={rowIndex}
            books={books}
            startIndex={rowIndex === 0 ? 0 : rows[0].length}
            onBookClick={onBookClick}
            onBookIntent={onBookIntent}
            widthScale={widthScale}
            heightScale={heightScale}
            rowPadX={rowPadX}
            titleSize={titleSize}
          />
        ))}
      </m.div>
    </div>
  )
}
