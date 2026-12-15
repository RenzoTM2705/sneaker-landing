import { poses, type Pose } from './scroll/keyframes'
import { palette, type Halo } from './theme'

export type Feature = {
  id: string
  /** Lado donde va el texto; la zapatilla ocupa el contrario. */
  side: 'left' | 'right'
  title: string
  /** Parte del título que se resalta con el color de acento. */
  highlight: string
  body: string
  specs: { value: string; label: string }[]
  pose: Pose
  /** Color de acento del texto y stickers. */
  accent: string
  /** Disco de color detrás de la zapatilla: elegido para contrastar con la parte que se ve. */
  halo: Halo
}

export const heroHalo: Halo = [palette.violet, palette.cobalt]
export const finaleHalo: Halo = [palette.blush, palette.cobalt]

export const features: Feature[] = [
  {
    id: 'suela',
    side: 'left',
    title: 'Tracción que lee el terreno',
    highlight: 'lee el terreno',
    body: 'La goma Kí-Grip combina tacos multidireccionales con canales de evacuación: agarre firme en asfalto mojado y salida limpia en tierra compacta.',
    specs: [
      { value: '4 mm', label: 'Profundidad de taco' },
      { value: '+38%', label: 'Agarre en mojado' },
    ],
    pose: poses.sole,
    accent: palette.blush,
    halo: [palette.violet, palette.deep],
  },
  {
    id: 'upper',
    side: 'right',
    title: 'Una malla que respira contigo',
    highlight: 'respira',
    body: 'Upper tejido en una sola pieza, con zonas abiertas donde el pie se calienta y refuerzos donde necesita sujeción. Sin costuras que rocen.',
    specs: [
      { value: '218 g', label: 'Peso (talla 42)' },
      { value: '62%', label: 'Fibra reciclada' },
    ],
    pose: poses.upper,
    accent: palette.mint,
    halo: [palette.mint, palette.cobalt],
  },
  {
    id: 'talon',
    side: 'left',
    title: 'Estabilidad en cada aterrizaje',
    highlight: 'aterrizaje',
    body: 'Un contrafuerte de TPU abraza el talón y guía la pisada sin rigidez. El tirador trasero te deja calzarte en un segundo.',
    specs: [
      { value: '8 mm', label: 'Drop' },
      { value: 'TPU', label: 'Contrafuerte' },
    ],
    pose: poses.heel,
    accent: palette.orange,
    halo: [palette.tangerine, palette.orange],
  },
  {
    id: 'mediasuela',
    side: 'right',
    title: 'Espuma de doble densidad',
    highlight: 'doble densidad',
    body: 'Una capa blanda absorbe el impacto y otra más firme devuelve la energía. Entre ambas, una placa flexible de nylon impulsa la transición.',
    specs: [
      { value: '82%', label: 'Retorno de energía' },
      { value: '36/28', label: 'Stack en mm' },
    ],
    pose: poses.midsole,
    accent: palette.tangerine,
    halo: [palette.blush, palette.violet],
  },
]
