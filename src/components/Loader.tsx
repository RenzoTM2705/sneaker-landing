import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

/** Overlay de carga del modelo; desaparece con un fundido al llegar al 100%. */
export function Loader() {
  const { active, progress } = useProgress()
  const done = !active && progress >= 100
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!done) return
    const t = window.setTimeout(() => setHidden(true), 700)
    return () => window.clearTimeout(t)
  }, [done])

  if (hidden) return null

  return (
    <div className={`loader${done ? ' loader--done' : ''}`} role="status" aria-live="polite">
      <span className="loader__brand">Kíneta</span>
      <div className="loader__bar">
        <div className="loader__fill" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <span className="loader__pct">{Math.round(progress)}%</span>
    </div>
  )
}
