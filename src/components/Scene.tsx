import type { RefObject } from 'react'
import { ContactShadows, Environment, Float, Lightformer, PresentationControls } from '@react-three/drei'
import { ShoeRig } from './ShoeRig'
import { Shoe } from './Shoe'
import type { Pose } from '../scroll/keyframes'

type Props = {
  poseRef: RefObject<Pose>
  reducedMotion: boolean
}

export function Scene({ poseRef, reducedMotion }: Props) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />

      {/* Estudio local: sin descargar HDRI externos */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffd9b8" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#b8d4ff" position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="circle" intensity={2} position={[0, -3, 4]} scale={3} />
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

      <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={14} blur={2.6} far={3} />
    </>
  )
}
