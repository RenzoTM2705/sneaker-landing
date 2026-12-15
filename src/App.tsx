import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader } from './components/Loader'
import { Scene } from './components/Scene'
import { features } from './content'
import { poses, type Pose } from './scroll/keyframes'
import { useScrollChoreography } from './scroll/useScrollChoreography'
import { useReducedMotion } from './hooks/useReducedMotion'

const POSES: Pose[] = [poses.hero, ...features.map((f) => f.pose), poses.finale]
export default function App() {
  const poseRef = useRef<Pose>({ ...poses.hero })
  const mainRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useScrollChoreography({ container: mainRef, poseRef, poses: POSES, reducedMotion })

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        VUELO
      </div>

      <Canvas className="stage" camera={{ position: [0, 0, 5], fov: 35 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <Scene poseRef={poseRef} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>

      <Loader />

      <header className="nav">
        <span className="nav__brand">Kíneta</span>
        <a className="nav__cta" href="#reservar">
          Reservar
        </a>
      </header>

      <main ref={mainRef}>
        <section className="panel panel--hero">
          <div className="hero">
            <div>
              <h1 className="hero__title">Vuelo 01</h1>
              <p className="hero__lead">La zapatilla de running que se adapta a cada zancada. Arrástrala para verla de cerca.</p>
            </div>
            <div className="hero__aside">
              <span className="price">149 €</span>
              <span className="scroll-hint">Desliza para descubrirla</span>
            </div>
          </div>
        </section>

        {features.map((f) => (
          <section key={f.id} id={f.id} className={`panel panel--${f.side}`}>
            <div className="feature" data-reveal>
              <h2 className="feature__title">{f.title}</h2>
              <p className="feature__body">{f.body}</p>
              <dl className="specs">
                {f.specs.map((s) => (
                  <div key={s.label} className="spec">
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}

        <section id="reservar" className="panel panel--finale">
          <div className="finale" data-reveal>
            <h2 className="finale__title">Despega en marzo</h2>
            <p className="finale__body">Primera edición limitada. Reserva hoy y recibe tu par antes que nadie.</p>
            <a className="button" href="#reservar">
              Reservar por 149 €
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
