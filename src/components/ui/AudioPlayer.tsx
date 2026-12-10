import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { useViewport } from '../../hooks/useIsMobile'

const IconPlay = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <polygon points="5,3 19,12 5,21"/>
  </svg>
)

const IconPause = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <rect x="5" y="3" width="4" height="18" rx="1"/>
    <rect x="15" y="3" width="4" height="18" rx="1"/>
  </svg>
)

export default function AudioPlayer({ hidden }: { hidden?: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)
  const [volume, setVolume] = useState(0.2)
  const { width, isMobile } = useViewport()
  const dockDesktop = width >= 1100

  // The track (3.5 MB) is created on the first play, so visitors who never
  // press play never download it.
  useEffect(() => () => {
    audioRef.current?.pause()
    audioRef.current = null
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = volume
  }, [volume])

  const toggle = () => {
    if (!available) return
    if (!audioRef.current) {
      const created = new Audio('/audio/ambient.mp3')
      created.loop = true
      created.volume = volume
      created.addEventListener('error', () => setAvailable(false))
      audioRef.current = created
    }
    const audio = audioRef.current
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => setAvailable(false))
    }
  }

  if (!available || hidden) return null

  return (
    <div style={{
      position: 'fixed',
      top: dockDesktop ? 'auto' : 'max(12px, env(safe-area-inset-top, 0px))',
      bottom: dockDesktop ? 'max(16px, env(safe-area-inset-bottom, 0px))' : 'auto',
      left: dockDesktop ? 'auto' : 'max(12px, env(safe-area-inset-left, 0px))',
      right: dockDesktop ? 'max(16px, env(safe-area-inset-right, 0px))' : 'auto',
      zIndex: 30,
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    }}>
      <div className="glass-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px 6px 6px', borderRadius: '999px' }}>
        <m.button
          type="button"
          onClick={toggle}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label={playing ? 'Pause ambient music' : 'Play ambient music'}
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: playing ? 'rgba(201,162,39,0.18)' : 'transparent',
            border: `1px solid ${playing ? 'rgba(201,162,39,0.55)' : 'rgba(201,162,39,0.16)'}`,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-gold-accent)',
          }}
        >
          {playing ? <IconPause /> : <IconPlay />}
        </m.button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <input
            aria-label="Volume"
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={(e) => setVolume(Number(e.target.value) / 100)}
            style={{ width: isMobile ? '72px' : '110px', accentColor: 'var(--color-gold-accent)' }}
          />
        </div>
      </div>
    </div>
  )
}
