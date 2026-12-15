import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { NeutralToneMapping } from 'three'
import { Badge } from './components/Badge'
import { Loader } from './components/Loader'
import { Marquee } from './components/Marquee'
import { Scene } from './components/Scene'
import { features, finaleHalo, heroHalo, type Feature } from './content'
import { useReducedMotion } from './hooks/useReducedMotion'
import { poses, type Pose } from './scroll/keyframes'
import { useScrollChoreography, type Stage } from './scroll/useScrollChoreography'

const STAGES: Stage[] = [
  { pose: poses.hero, halo: heroHalo },
  ...features.map((f) => ({ pose: f.pose, halo: f.halo })),
  { pose: poses.finale, halo: finaleHalo },
]

const BAND_A = ['Vuelo 01', 'Kíneta', 'Corre más ligero', 'Doble densidad']
const BAND_B = ['Edición limitada', 'Marzo', '149 €', 'Kí-Grip']

function Title({ feature }: { feature: Feature }) {
  const [before, after] = feature.title.split(feature.highlight)
  return (
    <h2 className="feature__title">
      {before}
      <mark style={{ color: feature.accent }}>{feature.highlight}</mark>
      {after}
    </h2>
  )
}

export default function App() {
  const poseRef = useRef<Pose>({ ...poses.hero })
  const mainRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useScrollChoreography({ container: mainRef, background: bgRef, poseRef, stages: STAGES, reducedMotion })

  return (
    <>
      {/* Capas: fondo + halo (0) · lienzo 3D (1) · contenido (2) · grano (4) */}
      <div className="bg" ref={bgRef} aria-hidden="true">
        <div className="bg__mesh" />
        <div className="halo" />
        <div className="halo-ring" />
      </div>

      <div className="backdrop" aria-hidden="true">
        <span className="backdrop__word">VUELO</span>
        <span className="backdrop__num">01</span>
      </div>

      <Canvas
        className="stage"
        camera={{ position: [0, 0, 5], fov: 35 }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          // Neutral conserva el tono y la saturación de las texturas (ACES las apaga)
          gl.toneMapping = NeutralToneMapping
          gl.toneMappingExposure = 1.05
        }}
      >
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
          <Badge />
          <div className="hero">
            <div>
              <h1 className="hero__title">
                Vuelo <span className="hero__num">01</span>
              </h1>
              <p className="hero__lead">La zapatilla de running que se adapta a cada zancada. Arrástrala para verla de cerca.</p>
            </div>
            <span className="scroll-hint">Desliza ↓</span>
          </div>
          <div className="bands">
            <Marquee items={BAND_A} tone="orange" tilt={-3} />
            <Marquee items={BAND_B} tone="mint" tilt={2.5} reverse />
          </div>
        </section>

        {features.map((f) => (
          <section key={f.id} id={f.id} className={`panel panel--${f.side}`}>
              <div className="feature" data-reveal style={{ ['--accent' as string]: f.accent }}>
                <Title feature={f} />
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
          <div className="bands bands--top">
            <Marquee items={BAND_B} tone="blush" tilt={2} />
          </div>
          <div className="finale" data-reveal>
            <h2 className="finale__title">
              Despega <span>en marzo</span>
            </h2>
            <p className="finale__body">Primera edición limitada. Reserva hoy y recibe tu par antes que nadie.</p>
            <a className="button" href="#reservar">
              Reservar por 149 €
            </a>
          </div>
        </section>
      </main>

      <div className="grain" aria-hidden="true" />
    </>
  )
}
