import { useRef, type ReactNode, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, type Group } from 'three'
import type { Pose } from '../scroll/keyframes'

type Props = {
  poseRef: RefObject<Pose>
  children: ReactNode
}

const MOBILE_BREAKPOINT = 768
/** Elevación fija en móvil (fracción del alto). Debe coincidir con `.halo { top: 34% }` del CSS: 50% − 16%. */
const MOBILE_LIFT = 0.16

/**
 * Aplica la pose actual (que GSAP interpola con el scroll) al grupo de la zapatilla.
 * x e y vienen como fracción del viewport para que el lado alterno se adapte a cualquier ancho.
 */
export function ShoeRig({ poseRef, children }: Props) {
  const group = useRef<Group>(null)
  const placed = useRef(false)
  const viewport = useThree((s) => s.viewport)
  const size = useThree((s) => s.size)

  useFrame((_, delta) => {
    const g = group.current
    const p = poseRef.current
    if (!g || !p) return

    const mobile = size.width < MOBILE_BREAKPOINT
    // En móvil la zapatilla no alterna ni sube/baja: queda fija en el centro del halo y el texto debajo.
    const x = mobile ? 0 : p.x * viewport.width
    const y = mobile ? MOBILE_LIFT * viewport.height : p.y * viewport.height
    const s = mobile ? Math.min(p.scale, 1.05) * Math.min(1, viewport.width / 3.2) : p.scale

    // Primer frame: colocar sin amortiguar para que no aparezca creciendo desde escala 1
    if (!placed.current) {
      g.position.set(x, y, 0)
      g.rotation.set(p.rx, p.ry, p.rz)
      g.scale.setScalar(s)
      placed.current = true
      return
    }

    const k = 6
    g.position.x = MathUtils.damp(g.position.x, x, k, delta)
    g.position.y = MathUtils.damp(g.position.y, y, k, delta)
    g.rotation.x = MathUtils.damp(g.rotation.x, p.rx, k, delta)
    g.rotation.y = MathUtils.damp(g.rotation.y, p.ry, k, delta)
    g.rotation.z = MathUtils.damp(g.rotation.z, p.rz, k, delta)
    g.scale.setScalar(MathUtils.damp(g.scale.x, s, k, delta))
  })

  return <group ref={group}>{children}</group>
}
