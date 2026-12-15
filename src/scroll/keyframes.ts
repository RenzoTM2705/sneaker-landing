/** Pose de la zapatilla. x/y en fracción del viewport; rotaciones en radianes. */
export type Pose = {
  x: number
  y: number
  rx: number
  ry: number
  rz: number
  scale: number
}

// Orientación del modelo: la punta mira a −X y el talón a +X; vista lateral por defecto.
const TAU = Math.PI * 2
const SIDE = 0.22 // desplazamiento lateral (fracción del ancho del viewport)

export const poses = {
  hero: { x: 0, y: -0.04, rx: 0.15, ry: 0.4, rz: 0.05, scale: 1.3 },
  // Suela hacia la cámara
  sole: { x: SIDE, y: 0, rx: -1.15, ry: 0.25, rz: 0.3, scale: 1.0 },
  // Vista superior del upper
  upper: { x: -SIDE, y: 0, rx: 0.95, ry: -0.3, rz: -0.15, scale: 1.05 },
  // Talón hacia la cámara
  heel: { x: SIDE, y: 0, rx: 0.2, ry: -1.25, rz: 0, scale: 1.15 },
  // Lado medial: mediasuela de perfil
  midsole: { x: -SIDE, y: -0.02, rx: 0.1, ry: Math.PI + 0.25, rz: -0.08, scale: 1.05 },
  // Vuelta completa para cerrar
  finale: { x: 0, y: 0.12, rx: 0.15, ry: TAU + 0.4, rz: 0.05, scale: 1.1 },
} satisfies Record<string, Pose>

export const heroPose: Pose = poses.hero
