type Props = {
  items: string[]
  tone: 'orange' | 'mint' | 'blush'
  tilt: number
  reverse?: boolean
}

/** Cinta con texto en bucle infinito (CSS). */
export function Marquee({ items, tone, tilt, reverse }: Props) {
  const run = [...items, ...items, ...items]
  return (
    <div className={`marquee marquee--${tone}`} style={{ rotate: `${tilt}deg` }} aria-hidden="true">
      <div className={`marquee__track${reverse ? ' marquee__track--reverse' : ''}`}>
        {[0, 1].map((copy) => (
          <span key={copy} className="marquee__group">
            {run.map((item, i) => (
              <span key={i} className="marquee__item">
                {item}
                <span className="marquee__star">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
