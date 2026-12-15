import { useLayoutEffect } from 'react'
import { Center, useGLTF } from '@react-three/drei'
import type { Mesh } from 'three'

const MODEL_URL = '/models/shoe.glb'

/** Zapatilla centrada en el origen; mide ~2 unidades de largo. */
export function Shoe() {
  const { scene } = useGLTF(MODEL_URL)

  useLayoutEffect(() => {
    scene.traverse((obj) => {
      const mesh = obj as Mesh
      if (mesh.isMesh) mesh.castShadow = true
    })
  }, [scene])

  return (
    <Center>
      <primitive object={scene} scale={1.05} />
    </Center>
  )
}

useGLTF.preload(MODEL_URL)
