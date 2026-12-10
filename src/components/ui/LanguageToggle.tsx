import { m } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useViewport } from '../../hooks/useIsMobile'

const LANGS = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
] as const

export default function LanguageToggle({ hidden }: { hidden?: boolean }) {
  const { i18n } = useTranslation()
  const { isMobile } = useViewport()
  const currentLang = i18n.language

  if (hidden) return null

  return (
    <m.div
      role="group"
      aria-label="Language"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="glass-pill"
      style={{
        position: 'fixed',
        top: 'max(12px, env(safe-area-inset-top, 0px))',
        right: 'max(12px, env(safe-area-inset-right, 0px))',
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        padding: 4,
        gap: 2,
        borderRadius: 999,
      }}
    >
      {LANGS.map(({ code, label }) => {
        const isActive = currentLang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => !isActive && i18n.changeLanguage(code)}
            aria-pressed={isActive}
            aria-label={label}
            className="lang-btn"
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: isMobile ? '0.78rem' : '0.85rem',
              letterSpacing: '0.1em',
              padding: isMobile ? '6px 12px' : '6px 14px',
              cursor: isActive ? 'default' : 'pointer',
              border: 'none',
              borderRadius: 999,
              background: isActive ? 'rgba(201,162,39,0.24)' : 'transparent',
              color: isActive ? 'var(--color-gold-accent)' : 'rgba(245,230,200,0.5)',
              fontWeight: isActive ? 700 : 400,
              transition: 'color 0.2s, background 0.2s',
            }}
          >
            {code.toUpperCase()}
          </button>
        )
      })}
    </m.div>
  )
}
