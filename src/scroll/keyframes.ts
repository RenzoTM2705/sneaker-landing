/** Pose de la zapatilla. x/y en fracción del viewport; rotaciones en radianes. */
export type Pose = {
  x: number
  y: number
  rx: number
  ry: number
  rz: number
  scale: number
}

export const heroPose: Pose = { x: 0, y: -0.06, rx: 0.25, ry: -0.55, rz: 0.08, scale: 1.25 }
