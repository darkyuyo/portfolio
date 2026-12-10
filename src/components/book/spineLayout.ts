import type { Book } from '../../data/books'

export const BOOK_HEIGHT_MAP: Record<string, number> = {
  about: 290,
  stack: 315,
  experience: 285,
  projects: 340,
  experimental: 278,
  education: 288,
  courses: 272,
  contact: 294,
}

export const SPINE_WIDTH_FACTOR = 1.35

// Approximate advance of an uppercase Playfair Display glyph, in em.
const GLYPH_EM = 0.72
const MIN_FONT = 8

export function spineMetrics(book: Book, widthScale: number, heightScale: number) {
  const height = Math.round((BOOK_HEIGHT_MAP[book.id] ?? 230) * heightScale)
  const width = Math.max(36, Math.round(book.spine.thickness * SPINE_WIDTH_FACTOR * widthScale))
  const compact = heightScale < 0.85 || widthScale < 0.9
  const letterSpacing = compact ? 0.04 : 0.12
  const baseFont = compact ? 11.5 : 13.6
  // Room left for the title once the numeral and the gold rule are placed.
  const available = Math.max(40, height - (compact ? 16 + 30 : 46))
  return { height, width, compact, letterSpacing, baseFont, available }
}

type Metrics = ReturnType<typeof spineMetrics>

function longestHalf(title: string) {
  const mid = title.length / 2
  let best = -1
  for (let i = 0; i < title.length; i++) {
    if (title[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i
  }
  return best < 0 ? title.length : Math.max(best, title.length - best - 1)
}

const sizeFor = (m: Metrics, chars: number) => m.available / (chars * (GLYPH_EM + m.letterSpacing))

/** Largest font size at which the title fits the spine, in one or two columns. */
export function maxTitleSize(title: string, m: Metrics) {
  const oneLine = sizeFor(m, title.length)
  const twoLines = title.includes(' ')
    ? Math.min(sizeFor(m, longestHalf(title)), (m.width - 10) / 2.4)
    : 0
  return Math.max(MIN_FONT, Math.min(m.baseFont, Math.max(oneLine, twoLines)))
}

/** How many columns the title needs at a given font size. */
export function titleLines(title: string, m: Metrics, fontSize: number) {
  return fontSize <= sizeFor(m, title.length) + 0.01 ? 1 : 2
}
