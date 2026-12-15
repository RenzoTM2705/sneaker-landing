import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Scene } from './components/Scene'
import { heroPose, type Pose } from './scroll/keyframes'

export default function App() {
  const poseRef = useRef<Pose>({ ...heroPose })

  return (
    <Canvas className="stage" camera={{ position: [0, 0, 5], fov: 35 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <Scene poseRef={poseRef} reducedMotion={false} />
      </Suspense>
    </Canvas>
  )
}
