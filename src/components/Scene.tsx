import type { RefObject } from 'react'
import { ContactShadows, Environment, Float, Lightformer, PresentationControls } from '@react-three/drei'
import { ShoeRig } from './ShoeRig'
import { Shoe } from './Shoe'
import type { Pose } from '../scroll/keyframes'
import { palette } from '../theme'

type Props = {
  poseRef: RefObject<Pose>
  reducedMotion: boolean
}

export function Scene({ poseRef, reducedMotion }: Props) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} />
      {/* Contraluces de color de la paleta para que los bordes brillen en naranja y menta */}
      <pointLight position={[-4, 1.5, -2]} intensity={18} color={palette.orange} />
      <pointLight position={[4, -1, -2]} intensity={18} color={palette.mint} />

      {/* Estudio local: sin descargar HDRI externos */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3.2} position={[0, 4, 2]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2.4} color={palette.orange} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={2.4} color={palette.mint} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="circle" intensity={2.2} color={palette.blush} position={[0, -3, 4]} scale={3} />
      </Environment>

      <ShoeRig poseRef={poseRef}>
        <PresentationControls
          global={false}
          cursor
          snap
          speed={1.6}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Infinity, Infinity]}
        >
          <Float enabled={!reducedMotion} speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
            <Shoe />
          </Float>
        </PresentationControls>
      </ShoeRig>

      <ContactShadows position={[0, -1.25, 0]} opacity={0.6} scale={14} blur={2.4} far={3} color={palette.ink} />
    </>
  )
}
