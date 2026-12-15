/** Sello circular con texto girando. */
export function Badge() {
  const text = 'EDICIÓN LIMITADA ✦ NUEVO ✦ EDICIÓN LIMITADA ✦ NUEVO ✦ '
  return (
    <div className="badge" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="badge__ring">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="488">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="badge__center">
        149<small>€</small>
      </span>
    </div>
  )
}
